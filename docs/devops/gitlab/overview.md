---
title: GitLab 运维实战手册
sidebar_position: 0
description: 面向运维与 SRE 的 GitLab 企业部署、CI/CD、备份与高可用实战指南。
---

# GitLab 运维实战手册

本手册面向 **运维工程师、SRE 与 DevOps 平台负责人**，覆盖从单机部署到生产级 GitLab 平台的完整生命周期。内容以 **Omnibus 安装包** 为主，兼顾 Kubernetes Helm 部署场景的通用原则。

## 手册覆盖范围

| 领域 | 说明 |
| --- | --- |
| 安装与架构 | Omnibus 部署、组件关系、资源规划 |
| Runner 与 CI/CD | Runner 注册、流水线设计、缓存与制品 |
| 备份与高可用 | `gitlab-backup`、PostgreSQL/Redis 复制、Gitaly 集群 |
| 监控与安全 | Prometheus/Grafana、告警、HTTPS、权限与审计 |
| 日常运维 | 巡检 SOP、故障排查、企业最佳实践 |

## 推荐阅读路径

按以下顺序阅读，可最快建立「能部署、能跑 Pipeline、能备份、能扩 HA」的能力：

1. **基础认知** → [00. GitLab 基础与架构介绍](./00-introduction.md)
2. **部署上线** → [01. GitLab 安装部署](./01-installation.md) → [02. GitLab 核心组件详解](./02-components.md) → [03. GitLab 配置管理](./03-configuration.md)
3. **用户与 CI** → [04. 用户与权限管理](./04-user-management.md) → [05. GitLab Runner 管理](./05-runner.md) → [06. GitLab CI/CD 实践](./06-ci-cd.md)
4. **制品与数据** → [07. GitLab Container Registry](./07-registry.md) → [08. GitLab 备份与恢复](./08-backup-recovery.md) → [09. GitLab 升级与迁移](./09-upgrade-migration.md)
5. **生产就绪** → [10. GitLab 高可用架构](./10-high-availability.md) → [11. GitLab 监控体系](./11-monitoring.md) → [12. GitLab 安全加固](./12-security.md)
6. **持续运营** → [13. GitLab 日常运维 SOP](./13-operation.md) → [14. GitLab 故障排查](./14-troubleshooting.md) → [15. GitLab 企业最佳实践](./15-best-practice.md) → [附录](./appendix.md)

## 章节索引

| 章节 | 主题 |
| --- | --- |
| [00. GitLab 基础与架构介绍](./00-introduction.md) | GitLab 组件、端口、存储布局 |
| [01. GitLab 安装部署](./01-installation.md) | Omnibus 安装、外部 URL、防火墙 |
| [02. GitLab 核心组件详解](./02-components.md) | Puma、Sidekiq、Gitaly、Workhorse |
| [03. GitLab 配置管理](./03-configuration.md) | `gitlab.rb`、SMTP、LDAP、对象存储 |
| [04. 用户与权限管理](./04-user-management.md) | 用户、组、角色、访问控制 |
| [05. GitLab Runner 管理](./05-runner.md) | Runner 注册、Executor、标签策略 |
| [06. GitLab CI/CD 实践](./06-ci-cd.md) | `.gitlab-ci.yml`、变量、缓存、制品 |
| [07. GitLab Container Registry](./07-registry.md) | 镜像仓库配置与运维 |
| [08. GitLab 备份与恢复](./08-backup-recovery.md) | 全量备份、恢复演练、异地复制 |
| [09. GitLab 升级与迁移](./09-upgrade-migration.md) | 版本路径、升级前检查、数据迁移 |
| [10. GitLab 高可用架构](./10-high-availability.md) | PostgreSQL HA、Redis Sentinel、Gitaly Cluster |
| [11. GitLab 监控体系](./11-monitoring.md) | Prometheus、Grafana、告警 |
| [12. GitLab 安全加固](./12-security.md) | HTTPS、SSH、Token、Runner 隔离 |
| [13. GitLab 日常运维 SOP](./13-operation.md) | 巡检清单、例行检查 |
| [14. GitLab 故障排查](./14-troubleshooting.md) | 典型故障症状与修复 |
| [15. GitLab 企业最佳实践](./15-best-practice.md) | 部署与治理规范 |
| [附录](./appendix.md) | 命令速查、配置参数、YAML 示例 |

## 环境与前提

- 操作系统：Ubuntu 22.04 / RHEL 8+（Omnibus 官方支持版本）
- GitLab 版本：建议跟踪当前 **稳定版（Stable）**，生产环境避免直接使用最新 minor 的首发周
- 权限：具备 root 或 sudo，以及 GitLab Admin 账号
- 网络：GitLab 主机可访问软件源、SMTP、对象存储（若启用）

## 约定说明

- 示例域名统一为 `gitlab.example.com`，请替换为实际域名
- 配置修改后需执行 `sudo gitlab-ctl reconfigure`，必要时 `gitlab-ctl restart <service>`
- 生产环境操作前先在预发环境验证，备份相关命令务必在变更窗口外做恢复演练
