# 第5章 网络层：路由算法与 IP 地址

## 5.1 网络层概述

> 🟢 **来自资料**：课件 Chapter5-1 ~ Chapter5-7

**网络层（Network Layer）** 的核心任务是将分组（packet）从源主机（source host）传输到目的主机（destination host），跨越多个网络。

### 路由器的主要功能
- **路由选择（Routing）**：确定分组传输路径。
- **分组转发（Forwarding）**：根据路由表（routing table）将分组从输入端口转发到输出端口。
- 拆开帧头部，根据 IP 头部选择输出线路，再重新封装成帧。

### 主要功能
- **路由选择 Routing**：确定分组传输路径。
- **分组转发 Forwarding**：根据路由表将分组从输入端口转发到输出端口。

### 服务类型
| 类型 | 英文 | 特点 | 代表 |
|------|------|------|------|
| 面向连接 | Connection-Oriented | 先建立虚电路，分组按序到达 | X.25、ATM |
| 无连接 | Connectionless | 每个分组独立路由 | IP |

### 子网类型
- **虚电路子网（Virtual-Circuit Subnet）**
- **数据报子网（Datagram Subnet）**

---

## 5.2 路由算法

### 被路由协议 vs 路由协议
- **被路由协议（Routed Protocol）**：承载用户数据的网络层协议，如 IP、IPv6、IPX。
- **路由协议（Routing Protocol）**：路由器之间交换路由信息、构建路由表的协议，如 RIP、OSPF、BGP。

### IGP 与 EGP
- **IGP（Interior Gateway Protocol，内部网关协议）**：自治系统 AS（Autonomous System）内部使用，如 RIP、OSPF。
- **EGP（Exterior Gateway Protocol，外部网关协议）**：自治系统之间使用，如 BGP。

### 静态路由 vs 动态路由
| 特性 | 静态路由 Static Routing | 动态路由 Dynamic Routing |
|------|------------------------|--------------------------|
| 配置方式 | 管理员手动配置 | 路由协议自动学习 |
| 适用场景 | 小型稳定网络 | 大型变化网络 |
| 开销 | 小 | 大 |

### 路由度量 Metric
常见度量（metric/cost）：跳数（hop count）、带宽（bandwidth）、延迟（delay）、可靠性（reliability）、负载（load）。

### 最优化原理与汇集树
- **最优化原理（Optimization Principle）**：若 J 在 I 到 K 的最优路径上，则 J 到 K 的路径也最优。
- **汇集树（Sink Tree）**：到某个目的节点的所有最优路径形成的树。

### Dijkstra 最短路径算法

```mermaid
graph TD
    A[路由算法 Routing Algorithm] --> B[静态路由 Static]
    A --> C[动态路由 Dynamic]
    C --> D[距离向量 DV]
    C --> E[链路状态 LS]
    D --> F[RIP]
    E --> G[OSPF]
```

**步骤**：
1. 初始化：源节点距离为 0，其他节点距离为 ∞。
2. 每次选择距离最小的未访问节点加入集合。
3. 更新其邻居节点的距离。
4. 重复直到所有节点都被访问。

### 距离向量路由 DV
每个路由器维护到所有目的地的距离向量（distance vector），与邻居交换并更新：
$$
d_{ij} = \min_x (d_{ix} + d_{xj})
$$

典型协议：**RIP（Routing Information Protocol）**，以跳数（hop count）作为度量，最大 15 跳。

#### DV 的问题
- **计数到无穷 Count to Infinity**
- **路由环路 Routing Loop**
- **收敛慢 Slow Convergence**

### 链路状态路由 LS
每个路由器：
1. 发现邻居（discover neighbors）
2. 测量链路代价（measure link cost）
3. 构造链路状态分组 LSP（Link State Packet）
4. 泛洪 LSP（flooding）
5. 用 Dijkstra 计算最短路径

典型协议：**OSPF（Open Shortest Path First）**，使用带宽作为度量（$10^8 / BW$）。

### BGP
- **边界网关协议（Border Gateway Protocol）**
- 用于自治系统 AS 之间
- 基于路径向量（path vector），考虑策略（policy）

---

## 5.3 IPv4 地址

### IPv4 地址结构
32 位，分为网络号（network number）和主机号（host number），常用点分十进制（dotted decimal notation）表示。

### 地址分类
| 类别 | 首字节范围 | 网络位 | 主机位 | 默认掩码 |
|------|------------|--------|--------|----------|
| A | 0 ~ 127 | 8 | 24 | 255.0.0.0 |
| B | 128 ~ 191 | 16 | 16 | 255.255.0.0 |
| C | 192 ~ 223 | 24 | 8 | 255.255.255.0 |
| D | 224 ~ 239 | 组播 | - | - |
| E | 240 ~ 255 | 保留 | - | - |

### 特殊地址
| 地址 | 英文 | 含义 |
|------|------|------|
| 0.0.0.0 | Default Route | 默认路由 / 本网络本主机 |
| 255.255.255.255 | Limited Broadcast | 本地广播（本网广播） |
| 网络号全 0、主机号全 0 | Network Address | 网络地址 |
| 网络号全 0、主机号全 1 | Directed Broadcast | 直接广播地址 |
| 127.0.0.1 | Loopback Address | 回环地址 |

### 私有地址
| 类别 | 范围 |
|------|------|
| A | 10.0.0.0 ~ 10.255.255.255 |
| B | 172.16.0.0 ~ 172.31.255.255 |
| C | 192.168.0.0 ~ 192.168.255.255 |

---

## 5.4 IP 分组格式

IPv4 分组头部主要字段：

| 字段 | 英文 | 长度 | 说明 |
|------|------|------|------|
| 版本 | Version | 4 bits | IPv4=0100，IPv6=0110 |
| 首部长度 | Header Length | 4 bits | 单位为 32 位字 |
| 服务类型 | Type of Service / DSCP | 8 bits | 优先级/区分服务 |
| 总长度 | Total Length | 16 bits | 头部+数据，单位字节 |
| 标识 | Identification | 16 bits | 分片标识 |
| 标志 | Flags | 3 bits | DF（Don't Fragment）、MF（More Fragments） |
| 片偏移 | Fragment Offset | 13 bits | 分片在原始数据中的位置 |
| 生存时间 | TTL（Time to Live） | 8 bits | 每经一跳减 1，到 0 丢弃 |
| 协议 | Protocol | 8 bits | 上层协议号，如 6=TCP，17=UDP |
| 首部校验和 | Header Checksum | 16 bits | 只校验头部 |
| 源地址 | Source Address | 32 bits | 发送方 IP |
| 目的地址 | Destination Address | 32 bits | 接收方 IP |
| 选项 | Options | 可变 | 安全、严格/松散源路由等 |

---

## 5.5 子网划分

### 子网掩码 Subnet Mask
子网掩码用于区分 IP 地址中的网络位和主机位。
- 网络位和子网位对应掩码为 1
- 主机位对应掩码为 0

### CIDR
**无类别域间路由（Classless Inter-Domain Routing）**：
- 用前缀长度（prefix length）表示网络位，如 `202.38.197.0/24`。
- 支持路由聚合（route aggregation / summarization），减少路由表项。
- 匹配时选择**最长前缀（Longest Prefix Match）**。

### 子网计算
对于网络 `202.38.197.0/24`，若借 2 位主机位作为子网位：
- 子网数：$2^2 = 4$
- 每个子网主机数：$2^{8-2} - 2 = 62$
- 可用主机总数：$4 \times 62 = 248$

---

## 5.6 IPv6

### 为什么需要 IPv6
- IPv4 地址枯竭（address exhaustion）。
- IPv6 地址 128 位，地址空间 $2^{128}$，约 $3.4 \times 10^{38}$。
- 简化头部、更好安全性、支持 QoS、便于移动性。

### IPv6 地址表示
使用**冒分十六进制（colon-hexadecimal）**，8 组 16 位，如：
```
2001:0DB8:0000:0000:0000:FF00:0042:8329
```
可压缩前导 0，连续全 0 组可用 `::` 代替一次：
```
2001:DB8::FF00:42:8329
```

### IPv6 地址类型
| 类型 | 英文 | 说明 |
|------|------|------|
| 单播 | Unicast | 一对一 |
| 组播 | Multicast | 一对多 |
| 任播 | Anycast | 一对最近 |

特殊地址：
- `::/128`：未指定地址（Unspecified Address）
- `::1/128`：环回地址（Loopback Address）
- `FE80::/10`：链路本地地址（Link-Local Address）
- `FF00::/8`：组播地址

### IPv4 向 IPv6 过渡
- **双协议栈（Dual Stack）**：设备同时支持 IPv4 和 IPv6。
- **隧道技术（Tunneling）**：IPv6 分组封装在 IPv4 数据报中穿越 IPv4 网络。

---

## 5.7 其他网络层协议

### ARP
**地址解析协议（Address Resolution Protocol）**：IP 地址 → MAC 地址。

### RARP
**反向地址解析协议（Reverse Address Resolution Protocol）**：MAC 地址 → IP 地址（已很少使用）。

### DHCP
**动态主机配置协议（Dynamic Host Configuration Protocol）**：自动分配 IP 地址。

### ICMP
**互联网控制报文协议（Internet Control Message Protocol）**：用于错误报告和诊断，如 ping、traceroute。

### NAT / PAT
- **NAT（Network Address Translation，网络地址转换）**：将私有 IP 转换为公有 IP。
- **PAT（Port Address Translation，端口地址转换）**：多个内部主机共享一个公有 IP，通过端口号区分。

---

## 5.8 典型例题与解析

### 例题1：IP 地址分析
**题目**：IP 地址 172.16.20.200，判断类别、网络地址、广播地址。

**解析**：
- 172 在 128~191 之间，属于 **B 类（Class B）**。
- 默认掩码：255.255.0.0
- 网络地址：172.16.0.0
- 广播地址：172.16.255.255

### 例题2：子网划分
**题目**：网络 IP 202.38.197.0，借 2 位作为子网 ID，可划分多少子网？共多少有效主机 IP？

**解析**：
- 子网数：$2^2 = 4$
- 每个子网可用主机：$2^{8-2} - 2 = 62$
- 总有效主机地址：$4 \times 62 = 248$

### 例题3：CIDR/VLSM 地址分配
**题目**：ISP 有地址块 172.20.0.0/16，客户需要：
- 网络 X：2000 台主机
- 网络 Y：1000 台主机
- 网络 Z：4000 台主机

用 CIDR/VLSM 分配子网。

**解析**：
1. 网络 Z 需要 4000 台主机，主机位至少 $\lceil \log_2(4000+2) \rceil = 12$，前缀 /20。
   - 172.20.0.0/20：可用主机 4094
2. 网络 X 需要 2000 台，主机位至少 11，前缀 /21。
   - 172.20.16.0/21：可用主机 2046
3. 网络 Y 需要 1000 台，主机位至少 10，前缀 /22。
   - 172.20.24.0/22：可用主机 1022

### 例题4：距离向量更新
**题目**：路由器 C 收到邻居路由向量：
- B：(A:5, B:0, C:8, D:12, E:6, F:2)
- D：(A:16, B:12, C:6, D:0, E:9, F:10)
- E：(A:7, B:6, C:3, D:9, E:0, F:4)

C 到 B/D/E 的延迟分别为 6/3/5，更新 C 的距离向量。

**解析**：
经由 B：
- A: 6+5=11, B: 6+0=6, C: 6+8=14, D: 6+12=18, E: 6+6=12, F: 6+2=8

经由 D：
- A: 3+16=19, B: 3+12=15, C: 3+6=9, D: 3+0=3, E: 3+9=12, F: 3+10=13

经由 E：
- A: 5+7=12, B: 5+6=11, C: 5+3=8, D: 5+9=14, E: 5+0=5, F: 5+4=9

取最小值：
- C 到各目的地的距离向量：(A:11, B:6, C:0, D:3, E:5, F:8)
- 下一跳：(B, B, -, D, E, B)
