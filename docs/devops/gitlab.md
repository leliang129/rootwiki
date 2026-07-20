---
title: GitLab Runner 部署与流水线优化
sidebar_position: 1
---

# GitLab Runner 部署与流水线优化

GitLab CI/CD 是目前主流的 CI 系统，依靠在服务器上注册 GitLab Runner 来执行 `.gitlab-ci.yml` 脚本中定义的构建和发布工作。

---

## 1. 注册专属的 GitLab Runner

在 Linux 系统上，建议将 Runner 安装为系统服务并使用 Docker 执行器来隔离构建环境：

### 安装 Runner
```bash
# 下载二进制包 (CentOS/RHEL)
curl -L --output /usr/local/bin/gitlab-runner https://gitlab-runner-downloads.s3.amazonaws.com/latest/binaries/gitlab-runner-linux-amd64
chmod +x /usr/local/bin/gitlab-runner

# 安装并启动
gitlab-runner install --user=gitlab-runner --working-directory=/home/gitlab-runner
systemctl start gitlab-runner
```

### 注册服务
在 GitLab 仓库的 **Settings** -> **CI/CD** -> **Runners** 下获取注册 Token 和 URL：
```bash
gitlab-runner register \
  --non-interactive \
  --url "https://gitlab.com/" \
  --registration-token "PROJECT_REGISTRATION_TOKEN" \
  --executor "docker" \
  --docker-image "docker:stable" \
  --description "ops-shared-docker-runner" \
  --tag-list "docker,shared" \
  --docker-volumes "/var/run/docker.sock:/var/run/docker.sock" \
  --docker-volumes "/cache"
```

:::tip[挂载 Docker 套接字]

注册参数中挂载了 `/var/run/docker.sock`，这使 Runner 能够在 Docker 执行器内使用 **Docker-in-Docker (dind)** 技术执行 `docker build` 镜像打包任务。

:::

---

## 2. 流水线配置文件（.gitlab-ci.yml）

以下是一个前后端通用的流水线模版，涵盖了编译、打包和缓存：

```yaml
stages:
  - test
  - build

variables:
  IMAGE_TAG: $CI_REGISTRY_IMAGE:$CI_COMMIT_REF_SLUG-$CI_COMMIT_SHORT_SHA

# 缓存 node_modules 提速构建
cache:
  key: ${CI_COMMIT_REF_SLUG}
  paths:
    - node_modules/

# 单元测试
run-tests:
  stage: test
  image: node:18-alpine
  script:
    - npm install
    - npm run test
  tags:
    - docker

# 构建 Docker 镜像并推送至 GitLab 镜像仓库
build-docker:
  stage: build
  image: docker:stable
  services:
    - docker:dind
  script:
    - docker login -u $CI_REGISTRY_USER -p $CI_REGISTRY_PASSWORD $CI_REGISTRY
    - docker build -t $IMAGE_TAG .
    - docker push $IMAGE_TAG
  tags:
    - docker
  only:
    - main
```
