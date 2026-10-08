> 🎯 **本章考点**：[什么是计算机网络](#what-is-network) · [网络分类 LAN/MAN/WAN](#network-category) · [拓扑结构 Topology](#topology) · [参考模型 Reference model](#reference-model) · [TCP/IP VS. OSI](#tcpip-vs-osi) · [分层结构的优点](#layer-benefits) · [各层 PDU 名称](#pdu) · [服务与协议 Service VS. Protocol](#service-vs-protocol) · [DLL & NL：逐跳与端到端](#dll-vs-nl)

## 1.1 什么是计算机网络 What is computer network {#what-is-network}

**[计算机网络](term:computer-network)是一组[互连](term:interconnected)的、[自主](term:autonomous)的计算机，它们可以互相交换数据、[共享资源](term:resource-sharing)。**

> A computer network is a collection of interconnected autonomous computers that can exchange data and share resources with each other.

中文教材的完整说法：把地理位置不同、具有独立功能的多台计算机及外部设备，用通信线路和通信设备连起来，在网络操作系统、网络管理软件和**[网络通信协议](term:protocol)**的管理下，实现**资源共享**和**信息传递**的计算机系统。

抓住三个关键词：

| 关键词 | 含义 | 判断方法 |
|---|---|---|
| 自主 autonomous | 每台计算机能独立工作 | 拔掉网线后它还能自己运行程序 |
| 互连 interconnected | 通过线路和设备连接，能交换信息 | 两台机器之间能收发数据 |
| 共享 sharing | 目标是资源共享和信息传递 | 共享文件、打印机、数据 |

网络由两部分组成：**硬件**（计算机、[路由器](term:router)、[交换机](term:switch)、线缆）和**软件**（协议、应用程序）。

**例子**：宿舍里两台笔记本用网线连到同一台交换机，能互传文件，这是计算机网络。一台大型主机带几十个只能显示字符的终端，终端离开主机无法工作（不自主），这不算计算机网络。

## 1.2 网络分类：LAN / MAN / WAN {#network-category}

按**地理范围**分为三类。范围越大，速度越低、越依赖公共设施。

| 类型 | 英文 | 覆盖范围 | 速度 | 成本与归属 | 例子 |
|---|---|---|---|---|---|
| [局域网](term:lan) | LAN | 一栋楼、一个校园 | 高 | 低成本，私有 | 实验室、宿舍网 |
| [城域网](term:man) | MAN | 一个城市 | 中等 | 连接多个 LAN | 城市有线电视网、高校城域网 |
| [广域网](term:wan) | WAN | 国家、大陆 | 较低 | 使用公共基础设施（运营商线路） | Internet 骨干网 |

## 1.3 [拓扑结构](term:topology) Topology {#topology}

拓扑结构描述设备之间**怎样连线**。考试要求认识五种：

```viz
topologies
```

| 拓扑 | 连接方式 | 优点 | 缺点 |
|---|---|---|---|
| [总线型](term:bus-topology) | 所有设备共享一条通信线路 | 布线简单、省线 | 同一时刻只能一台发送；主干断了全网断 |
| [星型](term:star-topology) | 所有设备连到中心[集线器](term:hub)/交换机 | 易管理、单点故障只影响一台设备 | 中心设备坏了全网断 |
| [环型](term:ring-topology) | 设备首尾相连成闭合环路，数据单向传输 | 无冲突，传输时间可预测 | 一处断开影响整个环 |
| [网状型](term:mesh-topology) | 每台设备都与其他所有设备相连 | 路径多，可靠性最高 | 链路多、成本高：n 台需 n(n−1)/2 条 |
| [树型](term:tree-topology) | 层次结构，结合总线和星型 | 易扩展，适合分级管理 | 根节点故障影响下层 |

现代局域网主要用星型（交换机在中心），WAN 骨干多用网状型。

## 1.4 [参考模型](term:reference-model) Reference model：OSI 七层 {#reference-model}

**参考模型是一个概念框架，用来说明网络通信分成哪些层、每层做什么。** 考试中的参考模型指 **[OSI](term:osi) 模型**，它把通信分为 7 层。

| 层 | 名称 | 核心功能 | 典型协议/设备 |
|---|---|---|---|
| 7 | [应用层](term:application-layer) | 为应用程序提供网络服务 | HTTP、FTP、SMTP、DNS |
| 6 | [表示层](term:presentation-layer) | 数据格式转换、加密、压缩 | [JPEG](term:jpeg)、[TLS](term:tls) |
| 5 | [会话层](term:session-layer) | 建立、管理、结束会话 | [RPC](term:rpc) |
| 4 | [传输层](term:transport-layer) | 进程到进程（端到端）的传输 | TCP、UDP |
| 3 | [网络层](term:network-layer) | 寻址和路由，把分组从源主机送到目的主机 | IP、路由器 |
| 2 | [数据链路层](term:data-link-layer) | 成帧、差错检测，在相邻节点间传帧 | Ethernet、PPP、交换机 |
| 1 | [物理层](term:physical-layer) | 在介质上传输比特 | 双绞线、光纤、集线器 |

记忆口诀（自上而下）：**应 表 会 传 网 数 物**。

## 1.5 TCP/IP 与 OSI 对比 TCP/IP VS. OSI {#tcpip-vs-osi}

[TCP/IP](term:tcp-ip) 模型有 4 层：**[网络接口层](term:network-interface-layer) → [网际层](term:internet-layer) → 传输层 → 应用层**（自下而上）。OSI 的会话层、表示层并入 TCP/IP 的应用层；OSI 的物理层、数据链路层对应 TCP/IP 的网络接口层。

```viz
osi-tcpip
```

**五点主要区别**（来自考试文档）：

| # | OSI | TCP/IP |
|---|---|---|
| 1 | 理论/标准模型 | 实际实现，广泛使用 |
| 2 | 7 层 | 4 层（会话层、表示层并入应用层） |
| 3 | 传输层只支持[面向连接](term:connection-oriented) | 传输层同时支持面向连接（[TCP](term:tcp)）和[无连接](term:connectionless)（[UDP](term:udp)） |
| 4 | 先有模型，后有协议 | 先有协议，模型与协议同步形成 |
| 5 | 更通用、更全面 | 更具体，只适合 TCP/IP 协议族 |

补充第 3 点的完整对照：网络层上 OSI 两种服务都支持，TCP/IP 只有无连接的 [IP](term:ip)；传输层上 OSI 只有面向连接，TCP/IP 两种都有。

## 1.6 [分层结构](term:layered-structure)的优点 Benefits of layered structure {#layer-benefits}

分层把复杂的通信问题拆成几个小问题，每层只管一件事。考试文档列出 6 点：

| 优点 | 含义 | 例子 |
|---|---|---|
| 1. [模块化](term:modularity) | 每层功能明确，易设计、易维护 | 写 TCP 的人不用懂网卡电路 |
| 2. [抽象性](term:abstraction) | 下层对上层隐藏复杂性 | 浏览器只调用 socket，看不到路由过程 |
| 3. [互操作性](term:interoperability) | 标准接口让不同厂商的设备协同工作 | 华为路由器和思科路由器能互通 |
| 4. [灵活性](term:flexibility) | 一层的变化不影响其他层 | 网线换成 Wi-Fi，浏览器和 TCP 不用改 |
| 5. [易于故障排查](term:troubleshooting) | 问题可以定位到具体某一层 | 能 ping 通 IP 但打不开网页 → 查应用层/DNS |
| 6. [协议独立性](term:protocol-independence) | 上层不需要知道下层如何实现 | 同一个 HTTP 跑在 IPv4 或 IPv6 上都可以 |

## 1.7 各层 PDU 名称 PDU names {#pdu}

**[PDU](term:pdu)（协议数据单元）是每一层交换的数据单位。** 数据向下传递时，每层加上自己的[头部](term:header)（数据链路层还加尾部），这个过程叫**[封装](term:encapsulation)**；接收方逐层去掉头部，叫**[解封装](term:decapsulation)**。

| 层 | PDU 名称 | 英文 |
|---|---|---|
| 应用层 / 表示层 / 会话层 | [报文](term:message) / 数据 | Message / Data |
| 传输层 | [段](term:segment)（TCP）/ [数据报](term:datagram)（UDP） | Segment / Datagram |
| 网络层 | [分组](term:packet) / 数据报 | Packet / Datagram |
| 数据链路层 | [帧](term:frame) | Frame |
| 物理层 | [比特](term:bit) / [符号](term:symbol) | Bit / Symbol |

“数据报”一词出现两次：UDP 的 PDU 和 IP 的 PDU 都可以叫数据报，答题时注明是哪一层。

**例子**：浏览器发出请求 `GET /`（报文）→ 加 TCP 头成为段 → 加 IP 头成为分组 → 加以太网帧头和 FCS 帧尾成为帧 → 网卡把帧变成比特发出。下面 [1.9 节的动画](#dll-vs-nl) 逐步展示了这个过程。

## 1.8 服务与协议 Service VS. Protocol {#service-vs-protocol}

- **[服务](term:service)**：某一层**向它的上一层**提供的功能，定义上层能用哪些操作。服务是**垂直**的（相邻层之间）。
- **[协议](term:protocol)**：**不同机器上同一层**的[对等实体](term:peer-entities)之间，关于数据格式、发送和接收的一组规则。协议是**水平**的。

关键区别：**服务定义“做什么”（WHAT），协议定义“怎么做”（HOW）。**

```viz
service-protocol
```

| 对比项 | 服务 Service | 协议 Protocol |
|---|---|---|
| 方向 | 垂直：第 N 层 → 第 N+1 层 | 水平：机器 1 的第 N 层 ↔ 机器 2 的第 N 层 |
| 关注点 | 做什么（WHAT） | 怎么做（HOW） |
| 对上层是否可见 | 可见（通过层间接口调用） | 不可见 |
| 能否更换 | 服务不变时上层不受影响 | 可以换协议，只要提供的服务不变 |

**例子**：传输层向应用层提供“可靠、有序的字节流”服务（做什么）。TCP 协议用序列号、确认和超时重传来实现这个服务（怎么做）。

## 1.9 DLL & NL：逐跳与端到端 {#dll-vs-nl}

复习 PPT 专门用一页图对比数据链路层（DLL）和网络层（NL）：

- **[数据链路层](term:data-link-layer)只负责一段链路（[hop-to-hop](term:hop-to-hop)）**：把帧从一个节点送到**相邻**节点。每过一个路由器，旧帧被拆掉，新帧重新封装，帧头里的地址每跳都变。
- **[网络层](term:network-layer)负责从源主机到目的主机（[host-to-host](term:host-to-host)）**：分组经过多个[路由器](term:router)，每个路由器查路由表选下一跳。IP 头中的源/目的地址全程不变。
- **路由器只实现 1–3 层**；传输层及以上只在两端主机上运行（[端到端](term:end-to-end)）。

点击播放，观察 PDU 名称的变化和帧头地址的变化：

```viz
layer-journey
```

| 对比项 | 数据链路层 DLL | 网络层 NL |
|---|---|---|
| 范围 | 相邻两节点，一跳 | 源主机到目的主机，多跳 |
| PDU | [帧](term:frame) Frame | [分组](term:packet) Packet |
| 地址 | [MAC 地址](term:mac-address)，每跳改变 | [IP 地址](term:ip-address)，全程不变 |
| 设备 | 交换机、网卡 | 路由器 |
| 主要任务 | [成帧](term:framing)、[差错检测](term:error-detection)、[流量控制](term:flow-control) | [路由选择](term:routing)、[分组转发](term:packet-forwarding) |

## 附录：暂未被考试重点覆盖 {#appendix}

> 📎 以下内容未出现在 Review 2026 IFT 考点中，保留供查阅。

### 个域网 PAN

[个域网](term:pan)覆盖身边几米，如蓝牙耳机、手环。

### 按通信方式分类

- **[单播](term:unicast)**：一对一。
- **[广播](term:broadcast)**：一对所有。
- **[组播](term:multicast)**：一对一组。

### 吞吐量与数据速率

- **[吞吐量](term:throughput)**：实际测得的传输速率，受拥塞和协议开销影响，通常小于链路速率。
- 网络中速率单位用十进制：$1\ \text{Kbps} = 10^3\ \text{bps}$，$1\ \text{Mbps} = 10^6\ \text{bps}$。
- 带宽（Hz）与数据速率（bps）的区别见 [第 2 章 Hz 与 bps](/chapter-2#hz-bps)。

### 标准化组织

| 组织 | 全称 | 作用 |
|---|---|---|
| [ISO](term:iso) | International Organization for Standardization | 制定 OSI 模型 |
| [IEEE](term:ieee) | Institute of Electrical and Electronics Engineers | 802 系列局域网标准（如 802.3 以太网） |
| [IETF](term:ietf) | Internet Engineering Task Force | 发布 RFC，制定 TCP/IP 协议 |
| [ITU-T](term:itu-t) | International Telecommunication Union – Telecommunication Standardization Sector | 电信标准 |
