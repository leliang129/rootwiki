---
title: Grafana 插件管理
sidebar_position: 8
description: 管理 Panel、Data Source 与 App 插件的安装、升级、删除和供应链安全。
---

# Grafana 插件管理

插件扩展 Grafana 的可视化、数据源和应用功能，但也增加供应链、权限、兼容性和升级风险。生产环境只安装经过评审且确有用途的插件。

## 1. 插件类型

| 类型 | 作用 | 示例用途 |
| --- | --- | --- |
| Panel Plugin | 新增图表能力 | 拓扑、流程、专用热力图 |
| Data Source Plugin | 连接新的后端系统 | 云监控、SQL、专有时序库 |
| App Plugin | 一组页面、Dashboard 和配置 | 领域集成或运维应用 |

## 2. 插件安装

实验环境可使用 CLI 安装：

```bash
grafana-cli plugins install <plugin-id>
```

容器环境应将插件版本固定在镜像构建或部署清单中，例如使用 `GF_PLUGINS_PREINSTALL`。不要在运行中的生产容器手工安装后依赖本地文件系统状态；重建容器会丢失变更且无法审计。

## 3. 插件治理

- 仅从可信来源获取插件，记录插件 ID、版本、用途和负责人。
- 在预发验证 Grafana 版本、数据源、Dashboard 和告警兼容性。
- 检查插件需要的外部网络访问、后端凭据和浏览器权限。
- 升级或删除前评估引用它的 Panel、Dashboard 与数据源。
- 通过镜像、Helm values 或配置管理工具可重复安装，不使用临时手工操作。

无法启动、面板渲染失败或升级后异常时，优先检查插件版本与 Grafana 发布说明，再按经过验证的回滚路径恢复。
