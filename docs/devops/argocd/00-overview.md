---
title: 00. Argo CD 概览与 GitOps 基础
sidebar_position: 1
description: 理解 Argo CD 的定位、GitOps 原则，以及它与 CI 和 Argo Rollouts 的协作边界。
---

# Argo CD 概览与 GitOps 基础

Argo CD 是 Kubernetes 的声明式持续交付控制器。它把 Git 中的清单视为目标环境的期望状态，持续比较 Git、渲染结果与集群实际状态，并在授权范围内同步差异。它不是替代构建系统的“发布脚本”，而是让部署状态可审阅、可追溯、可恢复的调谐器。

## 1. GitOps 的最小闭环

![Argo CD GitOps 交付闭环架构图](https://raw.githubusercontent.com/leliang129/img_picgo/main/gpt-image2_20260806_150355_1_1786001558_13206.png)

GitOps 的关键不是“YAML 放进 Git”，而是以下约束：

1. Git 是可审阅的期望状态来源；
2. 集群变更通过受控的同步器执行，而不是让每条 CI 都持有生产集群管理员权限；
3. Git 外的手工改动被识别为 drift，并有明确的处置策略；
4. 回滚优先通过回退 Git 提交或版本标签完成。

:::warning[GitOps 管理的资源不要长期手工修改]

紧急止血时可以临时 `kubectl scale` 或修复配置，但自动同步和 self-heal 可能覆盖该修改。处置完成后，应立刻把等效变更写回 Git、经 PR 合并，并记录临时操作。

:::

## 2. 与 Jenkins、Argo Rollouts 的分工

| 组件 | 主要职责 | 不应承担的职责 |
| --- | --- | --- |
| Jenkins / GitLab CI | 编译、测试、制品和镜像构建、更新部署仓库 | 直接长期管理生产集群资源 |
| Argo CD | 渲染、比较、同步 Git 声明到 Kubernetes | 编译业务代码、替代镜像构建 |
| Argo Rollouts | 金丝雀、蓝绿等渐进发布控制 | Git 仓库同步和多环境应用编排 |

典型流程是 CI 更新不可变镜像标签或 Helm/Kustomize 参数，Argo CD 检测 Git 变更后同步；需要渐进发布时，Argo CD 管理 Rollout CR，而 Argo Rollouts 控制流量与副本切换。

## 3. 核心对象

| 对象 | 作用 |
| --- | --- |
| `Application` | 一份源仓库、渲染方式、目标集群和同步策略的声明 |
| `AppProject` | 应用可访问的仓库、集群、Namespace 与资源白名单边界 |
| `ApplicationSet` | 按集群、目录、列表等生成大量 Application |
| Repository / Cluster Secret | Argo CD 访问 Git、Helm 仓库和目标集群的凭据 |

## 4. 学习路径

1. 先完成安装、CLI 登录和仓库接入；
2. 用一个手工同步的 Application 理解渲染与健康状态；
3. 再启用自动同步、Prune 与 Self Heal；
4. 使用 AppProject、RBAC 和多集群建立边界；
5. 最后引入 ApplicationSet、高可用、通知和运维治理。
