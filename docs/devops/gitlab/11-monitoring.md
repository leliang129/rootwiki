---
title: 11. GitLab 监控体系
sidebar_position: 12
description: 基于 Prometheus、Grafana 与 Alertmanager 构建 GitLab 监控与告警，覆盖 PostgreSQL、Redis、Sidekiq 与 Gitaly 关键指标。
---

# GitLab 监控体系

GitLab Omnibus 内置 **Prometheus + Alertmanager + Grafana（可选）** 监控栈。生产环境建议将指标接入现有 Prometheus/Grafana，而不是仅依赖 GitLab 自带 UI。

## 1. GitLab监控介绍

GitLab 各组件均暴露 Prometheus metrics：

| 组件 | 默认端口 | 指标前缀示例 |
| --- | --- | --- |
| gitlab-workhorse | 9229 | `gitlab_workhorse_*` |
| Rails (Puma) | 8080/metrics | `http_*`, `ruby_*` |
| Sidekiq | 8082 | `sidekiq_*` |
| Gitaly | 9236 | `gitaly_*` |
| PostgreSQL (postgres_exporter) | 9187 | `pg_*` |
| Redis (redis_exporter) | 9121 | `redis_*` |
| Node Exporter | 9100 | `node_*` |

查看 Omnibus 内置监控服务状态：

```bash
sudo gitlab-ctl status prometheus
sudo gitlab-ctl status grafana
sudo gitlab-ctl status alertmanager
sudo gitlab-ctl status node-exporter
```

Admin Area → **Monitoring → System information** 可快速确认各 exporter 是否在线。

## 2. Prometheus监控

### 2.1 启用内置 Prometheus

编辑 `/etc/gitlab/gitlab.rb`：

```ruby
prometheus['enable'] = true
prometheus['listen_address'] = '127.0.0.1:9090'

# 允许外部 Prometheus 抓取（按需限制 IP）
prometheus['monitor_kubernetes'] = false
```

```bash
sudo gitlab-ctl reconfigure
curl -s http://127.0.0.1:9090/-/healthy
```

### 2.2 外部 Prometheus 抓取

在独立 Prometheus 的 `scrape_configs` 中添加（通过防火墙或 Nginx 反代暴露 metrics 端点）：

```yaml
scrape_configs:
  - job_name: gitlab-rails
    static_configs:
      - targets: ['gitlab.example.com:8080']
    metrics_path: /-/metrics
    scheme: http

  - job_name: gitlab-sidekiq
    static_configs:
      - targets: ['gitlab.example.com:8082']

  - job_name: gitlab-gitaly
    static_configs:
      - targets: ['gitlab.example.com:9236']

  - job_name: gitlab-node
    static_configs:
      - targets: ['gitlab.example.com:9100']
```

验证抓取目标：

```bash
curl -s 'http://127.0.0.1:9090/api/v1/targets' | jq '.data.activeTargets[] | {job: .labels.job, health: .health}'
```

## 3. Grafana Dashboard

### 3.1 启用内置 Grafana

```ruby
grafana['enable'] = true
grafana['admin_password'] = 'ChangeMeStrong!'
```

```bash
sudo gitlab-ctl reconfigure
# 默认通过 GitLab 代理访问：Admin → Monitoring → Dashboards
```

### 3.2 导入社区 Dashboard

常用 Dashboard ID（Grafana.com）：

| ID | 名称 |
| --- | --- |
| 18901 | GitLab Omnibus Overview |
| 18902 | GitLab Gitaly |
| 9628 | PostgreSQL Database |

导入步骤：Grafana → Dashboards → Import → 输入 ID → 选择 Prometheus 数据源。

### 3.3 接入外部 Grafana

```ruby
grafana['enable'] = false  # 关闭内置，使用外部实例
prometheus['enable'] = true
```

在外部 Grafana 添加 Data Source：`http://<gitlab-host>:9090`（需网络可达）。

## 4. GitLab关键指标

| 指标 | PromQL 示例 | 告警阈值建议 |
| --- | --- | --- |
| HTTP 5xx 比例 | `rate(http_requests_total{status=~"5.."}[5m]) / rate(http_requests_total[5m])` | > 1% 持续 5min |
| Puma 队列深度 | `puma_running` / `puma_max_threads` | 线程利用率 > 80% |
| Sidekiq 队列积压 | `sidekiq_queue_size{queue="default"}` | > 1000 持续 10min |
| Gitaly RPC 延迟 | `histogram_quantile(0.99, rate(gitaly_service_client_duration_seconds_bucket[5m]))` | P99 > 1s |
| 磁盘使用率 | `100 - (node_filesystem_avail_bytes{mountpoint="/var/opt/gitlab"} / node_filesystem_size_bytes * 100)` | > 85% |
| 备份状态 | 自定义脚本 + `gitlab_backup_success` pushgateway | 24h 内无成功备份 |

Rails 健康检查：

```bash
sudo gitlab-rake gitlab:check SANITIZE=true
curl -sf http://127.0.0.1/-/health | jq .
curl -sf http://127.0.0.1/-/readiness | jq .
```

## 5. PostgreSQL监控

GitLab 内置 `postgres_exporter`，端口 9187。

关键指标：

```promql
# 连接数
pg_stat_activity_count

# 复制延迟（HA 环境）
pg_replication_lag_seconds

# 事务 ID  wraparound 风险
pg_database_xid_age{datname="gitlabhq_production"}
```

命令行快速检查：

```bash
sudo gitlab-psql -c "SELECT count(*) FROM pg_stat_activity WHERE state = 'active';"
sudo gitlab-psql -c "SELECT pg_size_pretty(pg_database_size('gitlabhq_production'));"
sudo gitlab-psql -c "SELECT schemaname, relname, n_live_tup FROM pg_stat_user_tables ORDER BY n_live_tup DESC LIMIT 10;"
```

长事务排查：

```bash
sudo gitlab-psql -c "
SELECT pid, now() - xact_start AS duration, query
FROM pg_stat_activity
WHERE state != 'idle' AND xact_start IS NOT NULL
ORDER BY duration DESC LIMIT 10;"
```

## 6. Redis监控

GitLab 使用 Redis 存储缓存、会话与 ActionCable。内置 `redis_exporter` 端口 9121。

```bash
sudo gitlab-redis-cli INFO memory
sudo gitlab-redis-cli INFO stats
sudo gitlab-redis-cli INFO replication
```

| 指标 | 说明 | 关注阈值 |
| --- | --- | --- |
| `redis_memory_used_bytes` | 内存占用 | > maxmemory 80% |
| `redis_connected_clients` | 连接数 | 突增可能泄漏 |
| `redis_evicted_keys_total` | 淘汰 key 数 | 持续 > 0 需扩容 |
| `redis_master_link_status` | 主从状态（Sentinel HA） | != up |

## 7. Sidekiq监控

Sidekiq 处理异步任务（邮件、Webhook、CI 状态同步等），积压直接影响用户体验。

```bash
# 查看队列深度
sudo gitlab-rails runner "Sidekiq::Queue.all.each { |q| puts \"#{q.name}: #{q.size}\" }"

# Sidekiq 进程状态
sudo gitlab-ctl status sidekiq
curl -s http://127.0.0.1:8082/metrics | grep sidekiq_queue_size
```

高负载调优（`gitlab.rb`）：

```ruby
sidekiq['max_concurrency'] = 25
sidekiq['queue_groups'] = ['*']
```

修改后 `gitlab-ctl reconfigure`。若 `mailers` 或 `pipeline_processing` 队列持续积压，优先排查下游 SMTP、Runner 或 Gitaly 性能。

## 8. 告警规则设计

### 8.1 Alertmanager 配置

```ruby
alertmanager['enable'] = true
alertmanager['flags'] = {
  'web.external-url' => 'https://gitlab.example.com/alertmanager'
}
```

在 `/var/opt/gitlab/prometheus/rules/` 添加自定义规则文件，例如 `gitlab-alerts.yml`：

```yaml
groups:
  - name: gitlab
    rules:
      - alert: GitLabSidekiqQueueHigh
        expr: sidekiq_queue_size{queue="default"} > 1000
        for: 10m
        labels:
          severity: warning
        annotations:
          summary: "Sidekiq default 队列积压 {{ $value }}"

      - alert: GitLabDiskSpaceLow
        expr: (node_filesystem_avail_bytes{mountpoint="/var/opt/gitlab"} / node_filesystem_size_bytes{mountpoint="/var/opt/gitlab"}) < 0.15
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "GitLab 数据盘剩余空间不足 15%"

      - alert: GitLabBackupMissing
        expr: time() - gitlab_backup_last_success_timestamp > 86400
        for: 1h
        labels:
          severity: critical
        annotations:
          summary: "超过 24 小时未成功备份"
```

```bash
sudo gitlab-ctl reconfigure
sudo gitlab-ctl restart prometheus
```

### 8.2 告警分级建议

| 级别 | 场景 | 响应时间 |
| --- | --- | --- |
| P1 Critical | Web 不可用、数据库 down、磁盘 > 95% | 15 分钟 |
| P2 Warning | Sidekiq 积压、Gitaly 延迟高、备份延迟 | 1 小时 |
| P3 Info | 证书 30 天内过期、Runner 离线 | 下一工作日 |

备份成功时间戳可通过 cron 脚本在备份成功后写入 Pushgateway：

```bash
echo "gitlab_backup_last_success $(date +%s)" | curl --data-binary @- http://pushgateway:9091/metrics/job/gitlab_backup
```
