---
title: 夜莺数据源管理
sidebar_position: 5
description: 接入 Prometheus、VictoriaMetrics、Elasticsearch 等数据源，并治理多环境查询权限。
---

# 夜莺数据源管理

数据源连接定义了夜莺能查询和评估哪些数据。连接成功不代表数据链路可靠，仍需验证采集、标签、权限、TLS、租户和查询性能。

## 1. Prometheus 接入

在数据源管理中配置名称、Prometheus 地址和认证，使用夜莺服务可访问的内网 DNS：

```text
名称：production-prometheus
类型：Prometheus
地址：http://prometheus.monitoring.svc:9090
```

```promql
up
up{job="node-exporter", environment="production"}
```

## 2. VictoriaMetrics 接入

VictoriaMetrics 提供 Prometheus 兼容查询接口。接入前确认单机/集群地址、租户参数、认证、查询限制和保留策略。Dashboard 与规则使用的 PromQL 需要在目标后端验证兼容性。

## 3. Elasticsearch 接入

若当前版本支持 Elasticsearch 数据源，明确索引、时间字段、只读账号、查询范围和敏感日志脱敏。不要将 Elasticsearch 管理员凭据赋给夜莺。

## 4. 多数据源管理

为生产、预发、开发使用清晰命名和独立凭据，限制团队只访问其授权数据域。定期审查失效数据源、证书、Token 与负责人；数据源变更需验证 Dashboard、规则和通知的影响。
