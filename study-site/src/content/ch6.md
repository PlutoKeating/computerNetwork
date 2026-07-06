# 第6章 传输层：UDP 与 TCP

## 6.1 传输层概述

> 🟢 **来自资料**：课件 Chapter6

**传输层（Transport Layer）** 是协议层次结构的核心，为应用进程（application processes）提供**端到端（end-to-end）**的通信服务。

### 为什么需要传输层？
- 网络层由运营商路由器控制，用户无法保证服务质量（QoS, Quality of Service）。
- 传输层在用户主机上实现，可提供额外的可靠性（reliability）、流量控制（flow control）等。

### 服务类型
| 类型 | 代表 | 英文 | 特点 |
|------|------|------|------|
| 无连接 | UDP | User Datagram Protocol | 不建立连接，开销小，不可靠 |
| 面向连接 | TCP | Transmission Control Protocol | 三次握手建立连接，可靠传输 |

### 封装关系
- 应用层数据 → **TPDU（Transport Protocol Data Unit）/ 段（Segment）**
- 段装入 IP **分组（Packet）**
- 分组装入数据链路层 **帧（Frame）**

### TCP 三次握手

```mermaid
sequenceDiagram
    participant C as 客户端 Client
    participant S as 服务器 Server
    C->>S: SYN, seq=x
    S->>C: SYN+ACK, seq=y, ack=x+1
    C->>S: ACK, seq=x+1, ack=y+1
```

---

## 6.2 UDP

### 特点
- 无连接（connectionless）、不可靠（unreliable）。
- 开销小，首部仅 8 字节。
- 适合一次请求-一次响应的应用，如 DNS。

### UDP 首部格式
```
| 源端口 Source Port 16位 | 目的端口 Destination Port 16位 |
| 长度 Length 16位        | 校验和 Checksum 16位          |
```

- **长度（Length）**：包括首部和数据，单位为字节。
- **校验和（Checksum）**：可选；真正计算结果为 0 时存储为全 1。
- 校验和计算时使用**伪首部（Pseudo-Header）**，包含源 IP、目的 IP、协议号、UDP 长度等信息。

### 端口范围
| 范围 | 英文 | 说明 |
|------|------|------|
| 0 ~ 255 | Well-known Ports | 知名端口 |
| 256 ~ 1023 | Application Ports | 应用端口 |
| 1024 ~ 65535 | Dynamic/Private Ports | 自由/动态端口 |

常见知名端口：DNS 53、DHCP 67/68、TFTP 69、HTTP 80、HTTPS 443。

---

## 6.3 TCP

### 特点
- 面向连接（connection-oriented）、可靠（reliable）、全双工（full-duplex）、点对点（point-to-point）。
- 提供**字节流（byte stream）**服务，而非消息流（message stream）。

### TCP 首部格式
重要字段：
- **源端口 / 目的端口（Source Port / Destination Port）**：各 16 位
- **序列号 Sequence Number（Seq）**：32 位，标识字节流位置
- **确认号 Acknowledgement Number（Ack）**：32 位，期望收到的下一个字节序号
- **首部长度 Data Offset**：4 位，单位为 32 位字
- **控制位 Control Flags**：URG、ACK、PSH、RST、SYN、FIN
- **窗口大小 Window Size**：16 位，用于流量控制
- **校验和 Checksum**：16 位，含伪首部
- **选项 Options**：如最大报文段长度 MSS（Maximum Segment Size）、窗口扩大因子（Window Scale）等

### 控制位含义
| 标志 | 英文 | 含义 |
|------|------|------|
| SYN | Synchronize | 同步，建立连接 |
| ACK | Acknowledgement | 确认号有效 |
| FIN | Finish | 释放连接 |
| RST | Reset | 重置连接 |
| PSH | Push | 立即交付数据 |
| URG | Urgent | 紧急指针有效 |

### 三次握手 Three-Way Handshake
1. 客户端 → 服务器：SYN = 1, seq = x
2. 服务器 → 客户端：SYN = 1, ACK = 1, seq = y, ack = x + 1
3. 客户端 → 服务器：ACK = 1, seq = x + 1, ack = y + 1

### 四次挥手 Four-Way Handshake
1. 主动方 → 被动方：FIN = 1, seq = u
2. 被动方 → 主动方：ACK = 1, ack = u + 1
3. 被动方 → 主动方：FIN = 1, seq = w
4. 主动方 → 被动方：ACK = 1, ack = w + 1

### 流量控制 Flow Control
TCP 使用**滑动窗口（Sliding Window）**进行流量控制：
- 接收方通过 Window Size 字段告知发送方自己的接收能力（接收缓冲区剩余空间）。
- 发送方不能发送超过窗口大小的数据。

### 拥塞控制 Congestion Control
- **慢开始 Slow Start**
- **拥塞避免 Congestion Avoidance**
- **快重传 Fast Retransmit**
- **快恢复 Fast Recovery**

> 🟡 AI 补充，可能与你老师讲的不完全一致

---

## 6.4 可靠传输机制

### 确认与重传
- 接收方发送 ACK 确认已正确接收的数据。
- 发送方超时未收到 ACK 则重传（retransmission）。

### Nagle 算法
- 减少小分组（small packets）数量。
- 当数据以一次一个字节的方式到达时，先发送第一个字节，其余缓存直到确认收到。

### 糊涂窗口综合征 Silly Window Syndrome
接收方每次只读取少量数据，导致窗口更新很小。解决方案：
- **Clark 解法（Clark's Solution）**：接收方不发送小窗口更新。
- 发送方也避免发送过小的报文段。

---

## 6.5 UDP vs TCP 对比

| 特性 | UDP | TCP |
|------|-----|-----|
| 连接 | 无连接 Connectionless | 面向连接 Connection-Oriented |
| 可靠性 | 不可靠 Unreliable | 可靠 Reliable |
| 有序性 | 不保证 Not Guaranteed | 保证 Guaranteed |
| 流量控制 | 无 None | 有 Sliding Window |
| 拥塞控制 | 无 None | 有 |
| 首部开销 | 8 字节 | 20+ 字节 |
| 传输方式 | 数据报 Datagram | 字节流 Byte Stream |
| 适用场景 | DNS、视频流、游戏 | HTTP、FTP、邮件 |

---

## 6.6 典型例题与解析

### 例题1：TCP 序列号与确认号
**题目**：TCP 连接中，客户端发送的第一个字节序列号为 100，发送了 200 字节数据，求服务器确认号。

**解析**：
服务器期望收到的下一个字节序号为：
$$
100 + 200 = 300
$$
确认号为 300。

### 例题2：TCP 三次握手
**题目**：简述 TCP 三次握手过程。

**解析**：
1. SYN：客户端请求建立连接，携带初始序列号 ISN（Initial Sequence Number）。
2. SYN-ACK：服务器确认并请求建立连接，携带自己的 ISN 和期望的下一个序号。
3. ACK：客户端确认，连接建立完成。

### 例题3：UDP 校验和
**题目**：为什么 UDP 校验和计算要使用伪首部？

**解析**：
伪首部（Pseudo-Header）包含源 IP、目的 IP、协议号和 UDP 长度，用于验证 UDP 数据报是否被送到了正确的目的地和正确的协议，增加传输可靠性。
