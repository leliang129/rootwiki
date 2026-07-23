---
title: 系列导读与学习路线
sidebar_position: 1
---

# 系列导读与学习路线

本系列面向**运维 / DevOps**，用 Ansible 做**配置管理与批量编排**：装软件、改配置、滚动重启、标准化初始化，强调幂等与可审计。

同属导航「运维自动化」。与 [Python 运维自动化](/automation/python/overview)（通用脚本）、[Terraform 基础设施](/automation/terraform/overview)（资源声明）分工如下：

| 工具 | 更擅长 |
| :--- | :--- |
| Ansible | 已有机器上的配置、包、服务、文件状态 |
| Terraform | 云主机、网络、负载均衡、DNS 等基础设施生命周期 |
| Python | 灵活逻辑、API 粘合、临时巡检与定制流程 |

---

## 文档路线图

1. **安装与控制节点规范** — 版本、依赖、目录约定、密钥管理
2. **Inventory 与主机分组** — 静态/动态清单、变量优先级
3. **Playbook 基础** — task、handler、条件、循环、标签
4. **模块速查（运维高频）** — `copy` / `template` / `systemd` / `apt`/`yum` 等
5. **角色（Role）与复用** — 目录结构、defaults、对外接口
6. **幂等与变更安全** — check mode、diff、串行与批次
7. **Vault 与密钥** — 加密变量、与 CI 集成注意点
8. **生产模式** — AWX/Tower 可选、日志、回滚思路

---

## 目录约定

```text
docs/automation/ansible/     # 本系列 Markdown
```

下一章从「安装与控制节点规范」起笔（待补）。
