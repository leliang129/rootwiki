---
title: Redis 高可用架构与日常维护
sidebar_position: 3
---

# Redis 高可用架构与日常维护

Redis 是一种极其高效的内存数据库与缓存组件。本文梳理了生产环境下的 Redis 配置加固、持久化机制选择以及高频排查命令。

---

## 1. 生产环境配置优化（redis.conf）

```ini
# 1. 基础与安全加固
bind 0.0.0.0                  # 限制只在局域网网卡或 127.0.0.1 监听
port 6379
requirepass SecurePassword123 # 必须配置复杂的访问密码

# 2. 禁用高风险命令（防止未授权漏洞直接清空数据或提权）
rename-command FLUSHALL ""
rename-command FLUSHDB  ""
rename-command KEYS     ""
rename-command CONFIG   "REDIS_CONFIG"

# 3. 持久化策略 (混合持久化：RDB + AOF)
save 900 1
save 300 10
appendonly yes
appendfsync everysec           # 每秒同步一次，平衡性能与数据安全
aof-use-rdb-preamble yes       # 开启混合持久化

# 4. 内存逐出策略 (最大内存限制与淘汰算法)
maxmemory 4gb                  # 设置 Redis 最大占用物理内存
maxmemory-policy volatile-lru  # 在过期的 key 中使用 LRU 算法逐出
```

---

## 2. 常用维护命令与状态诊断

通过命令行终端连接 Redis 实例：
```bash
redis-cli -h 127.0.0.1 -p 6379 -a SecurePassword123
```

连接后的诊断指令：
```bash
# 1. 检查 Redis 节点的运行状态及内存使用
info memory
info stats

# 2. 统计当前正在执行的慢指令 (默认耗时超过 10 毫秒)
slowlog get 10

# 3. 统计热 Key（在高并发下非常有用，会导致单实例 CPU 爆满）
# 注意：该命令是高风险命令，应在业务低峰期使用，它会扫描整个 keyspace
redis-cli --hotkeys

# 4. 实时监控 Redis 收到的所有请求指令
monitor
```

---

## 3. 高可用架构选择

| 模式 | 优点 | 缺点 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **主从复制 (Master-Slave)** | 读写分离，备份简单 | 无法自动 Failover 故障转移 | 仅作为数据容灾备份 |
| **哨兵模式 (Sentinel)** | 自动发现主库故障并提升从库 | 无法解决写性能和存储容量单机上限 | 中等规模、对高可用要求高 |
| **集群模式 (Redis Cluster)** | 自动数据分片，横向无缝扩容 | 客户端路由较复杂，不支持多 key 批量操作 | 大规模、高并发数据量 |
