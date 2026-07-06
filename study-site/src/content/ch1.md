# 第1章 计算机网络概述与体系结构

## 1.1 什么是计算机网络

> 🟢 **来自资料**：课件 Chapter1-1 / Chapter1-2

**计算机网络（Computer Network）** 是自主计算机（autonomous computers）的互联集合，核心目标是实现信息交换与资源共享（information exchange and resource sharing）。

- **自主（Autonomous）**：每台计算机可独立运行，不依赖中央控制。
- **互联（Interconnected）**：通过传输介质（transmission media）、通信设备（communication devices）和协议（protocols）实现数据交换。

现代意义上的网络已演变为“网络就是计算机（The network is the computer）”——复杂、分布式、无处不在。

### 网络的演变
1. 通信网络（Telecommunication Network，如电话网）
2. 计算机网络（Computer Network，主机互联）
3. 互联网（Internet / NGI / NGN）
4. 传感器网络（Sensor Network）、物联网（Internet of Things, IoT）等

---

## 1.2 计算机网络的分类

### 按覆盖范围
| 类型 | 英文 | 范围 | 典型场景 |
|------|------|------|----------|
| 个域网 | PAN（Personal Area Network） | 身边几米 | 蓝牙（Bluetooth）、USB |
| 局域网 | LAN（Local Area Network） | 一栋楼/校园 | 办公室、宿舍 |
| 城域网 | MAN（Metropolitan Area Network） | 一个城市 | 高校城域网 |
| 广域网 | WAN（Wide Area Network） | 跨城市/国家 | Internet 骨干 |

### 按拓扑结构（Topology）
- **总线型（Bus）**：所有节点共享一条信道，早期以太网（Ethernet）。
- **星型（Star）**：所有节点连接中心设备（交换机/集线器），现代 LAN 主流。
- **环型（Ring）**：令牌环网（Token Ring）。
- **网状型（Mesh）**：WAN/骨干网，高可靠性。

### 按通信方式
- **单播（Unicast）**：一对一。
- **广播（Broadcast）**：一对所有。
- **组播（Multicast）**：一对一组。

---

## 1.3 带宽、吞吐量与速率

> 🟢 **来自资料**：课件 Chapter1-1

### 带宽 Bandwidth
带宽原指信号频率范围，单位为 Hz；在网络工程中常指**数据传输能力（data transmission capacity）**，单位为 bps（bits per second，比特每秒）。

### 吞吐量 Throughput
实际测得的传输速率，受网络拥塞（congestion）、协议开销（protocol overhead）等影响。

### 数据率 Data Rate
单位时间内传输的比特数，常见单位：
- Kbps、Mbps、Gbps
- 注意：$1\ \text{Kbps} = 10^3\ \text{bps}$（网络中通常用十进制）

---

## 1.4 网络体系结构

### 为什么分层？
网络通信复杂，分层（layering）可以：
1. 降低设计复杂度（reduce design complexity）
2. 各层独立演进（independent evolution）
3. 便于标准化（standardization）和互操作（interoperability）

### OSI 七层参考模型（OSI Seven-Layer Reference Model）
| 层号 | 名称 | 英文 | 核心功能 | 典型协议/设备 | PDU |
|------|------|------|----------|---------------|-----|
| 7 | 应用层 | Application Layer | 为应用程序提供网络服务 | HTTP、FTP、SMTP、DNS | 报文 Message |
| 6 | 表示层 | Presentation Layer | 数据格式转换、加密压缩 | JPEG、MPEG、SSL/TLS | 报文 Message |
| 5 | 会话层 | Session Layer | 建立、管理、终止会话 | NetBIOS、RPC | 报文 Message |
| 4 | 传输层 | Transport Layer | 端到端可靠/不可靠传输 | TCP、UDP | 段 Segment / 数据报 Datagram |
| 3 | 网络层 | Network Layer | 寻址、路由、分组转发 | IP、ICMP、OSPF、BGP、路由器（Router） | 分组 Packet / 数据报 Datagram |
| 2 | 数据链路层 | Data Link Layer | 成帧、差错控制、介质访问 | Ethernet、PPP、HDLC、交换机（Switch） | 帧 Frame |
| 1 | 物理层 | Physical Layer | 比特流传输、电气/机械特性 | 双绞线、光纤、集线器（Hub）、中继器（Repeater） | 比特 Bit |

> **PDU（Protocol Data Unit，协议数据单元）**：每一层对数据的称呼不同，见上表。

### 网络体系结构示意图

```mermaid
graph TD
    A[应用层 Application] --> B[表示层 Presentation]
    B --> C[会话层 Session]
    C --> D[传输层 Transport]
    D --> E[网络层 Network]
    E --> F[数据链路层 Data Link]
    F --> G[物理层 Physical]
```

### TCP/IP 四层模型
| 层 | 英文 | 对应 OSI | 核心协议 |
|----|------|----------|----------|
| 应用层 | Application Layer | 5-7 | HTTP、FTP、SMTP、DNS |
| 传输层 | Transport Layer | 4 | TCP、UDP |
| 网际层 | Internet Layer | 3 | IP、ICMP、ARP、OSPF、BGP |
| 网络接口层 | Network Interface Layer | 1-2 | Ethernet、Wi-Fi、PPP |

### 服务 vs 协议（Service vs. Protocol）
- **服务（Service）**：下层为上层提供的功能，垂直方向（vertical）。
- **协议（Protocol）**：对等实体（peer entities）间通信的规则，水平方向（horizontal）。

> 口诀：**协议管“怎么传”，服务管“传什么”。**

### 封装与解封装（Encapsulation / Decapsulation）
数据从上往下传递时逐层加头部（header）进行**封装（Encapsulation）**，从下往上传递时逐层去头部进行**解封装（Decapsulation）**。

---

## 1.5 标准化组织

| 组织 | 全称 | 英文全称 | 作用 |
|------|------|----------|------|
| ISO | 国际标准化组织 | International Organization for Standardization | OSI 模型 |
| IEEE | 电气电子工程师学会 | Institute of Electrical and Electronics Engineers | 802 系列局域网标准 |
| IETF | 互联网工程任务组 | Internet Engineering Task Force | RFC、TCP/IP 协议 |
| ITU-T | 国际电信联盟电信标准化部门 | International Telecommunication Union - Telecommunication Standardization Sector | 通信标准 |
| W3C | 万维网联盟 | World Wide Web Consortium | Web 标准 |

---

## 1.6 典型例题与解析

### 例题1：OSI 与 TCP/IP 对比
**题目**：OSI 模型和 TCP/IP 模型的主要区别是什么？

**解析**：
1. OSI 七层，TCP/IP 四层。
2. OSI 先有模型后有协议，TCP/IP 先有协议后有模型。
3. OSI 支持多种网络层服务（面向连接/无连接），TCP/IP 核心是无连接的 IP。
4. OSI 表示层、会话层在 TCP/IP 中并入应用层。

### 例题2：分层优点
**题目**：简述网络分层的好处。

**答案要点**：
- 各层独立，便于实现和维护
- 促进标准化
- 下层服务对上层透明（transparency）
- 便于故障定位（troubleshooting）
