---
title: Docker 常用命令与配置指南
sidebar_position: 1
---

# Docker 常用命令与配置指南

Docker 是目前最流行的轻量级容器化技术。本文记录了 Docker 引擎的常见配置优化，以及日常运维中高频使用的容器、镜像和卷管理命令。

---

## 1. 生产环境配置（daemon.json）

为了确保 Docker 在生产环境中的稳定性和安全性，建议对 `/etc/docker/daemon.json` 进行如下优化配置：

```json
{
  "registry-mirrors": [
    "https://docker.m.daocloud.io",
    "https://registry.docker-cn.com"
  ],
  "exec-opts": ["native.cgroupdriver=systemd"],
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "100m",
    "max-file": "3"
  },
  "max-concurrent-downloads": 10,
  "max-concurrent-uploads": 5,
  "storage-driver": "overlay2"
}
```

:::note[配置说明]

* `native.cgroupdriver=systemd`：在使用 Kubernetes 时，必须保证 Docker 与 Kubelet 的 cgroup 驱动一致。
* `log-opts`：配置日志文件最大为 100M，最多保留 3 个归档，防止容器日志占满磁盘。

:::

应用配置并重启 Docker：
```bash
sudo systemctl daemon-reload
sudo systemctl restart docker
```

---

## 2. 常用运维命令

### 容器管理
```bash
# 启动一个容器并在后台运行，配置自动重启和限制物理内存
docker run -d --name web-app -p 8080:80 --restart=always -m 512m nginx

# 查看正在运行的容器及资源占用
docker ps -a
docker stats --no-stream

# 强行删除所有处于 Exited (退出) 状态的容器
docker rm $(docker ps -a -q -f status=exited)
```

### 镜像管理
```bash
# 构建镜像并打上标签
docker build -t my-app:v1.0.0 .

# 清理无用的虚悬镜像 (dangling images)
docker image prune -f

# 清理所有未使用的镜像、容器和卷（释放磁盘空间的终极利器）
docker system prune -a --volumes -f
```

### 卷与网络管理
```bash
# 创建一个持久化卷
docker volume create app-data

# 查看卷占用的物理路径
docker volume inspect app-data

# 创建自定义网桥（提供容器间的 DNS 互解析）
docker network create --driver bridge my-net
```
