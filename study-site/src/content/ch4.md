> 🎯 **本章考点**：[多路访问协议](#multiple-access) · [纯ALOHA](#pure-aloha) · [时隙ALOHA](#slotted-aloha) · [1-坚持/非坚持/p-坚持 CSMA](#csma) · [CSMA/CD](#csma-cd) · [以太网与 IEEE 802.3](#ethernet) · [曼彻斯特编码](#manchester) · [帧格式差异](#frame-format) · [MAC 地址](#mac-address) · [最小帧长度/最大距离](#min-frame) · [泛洪](#flooding) · [反向学习](#backward-learning) · [**课堂小测真题**](#quiz)

[MAC](term:mac) 子层是[数据链路层](term:dll)的下半部分。多个站点共用一条[广播信道](term:broadcast-channel)时，同一时刻只能有一个站成功发送，MAC 子层决定**谁、什么时候**可以发。

## 4.1 [多路访问协议](term:multiple-access-protocols) {#multiple-access}

多路访问协议协调多个设备共享一条信道，目标是减少[冲突](term:collision)并公平使用信道。分三类：

```mermaid
flowchart LR
    M["多路访问协议"] --> R["随机访问<br/>Random Access"]
    M --> K["受控访问<br/>Controlled Access"]
    M --> H["信道化<br/>Channelization"]
    R --> R1["ALOHA（纯 / 时隙）"]
    R --> R2["CSMA（1-坚持 / 非坚持 / p-坚持）"]
    R --> R3["CSMA/CD（以太网）"]
    K --> K1["令牌环、轮询"]
    H --> H1["FDMA、TDMA、CDMA"]
```

- **[随机访问](term:random-access)**：站点有数据就尝试发，冲突了再随机等待重发。本章重点。
- **[受控访问](term:controlled-access)**：轮到谁谁发，例如[令牌环](term:token-ring)中持有令牌的站才能发，或者[轮询](term:polling)。
- **[信道化](term:channelization)**：按频率、时间或编码把信道固定分给各站，即 [FDMA](term:fdma)、[TDMA](term:tdma)、[CDMA](term:cdma)（见第 2 章复用与 CDMA）。

## 4.2 [ALOHA](term:aloha) {#aloha}

ALOHA 是夏威夷大学开发的最简单的[随机访问](term:random-access)协议。先定义两个量（T = 一帧的发送时间，即帧时）：

- **[提供负载](term:offered-load) G**：每个帧时内所有站尝试发送的平均帧数（含重传）。
- **[吞吐量](term:throughput) S**：每个帧时内成功发送的平均帧数，最大为 1。

一帧成功的条件是它的**[脆弱期](term:vulnerable-period)**内没有其他站开始发送。

### [纯ALOHA](term:pure-aloha) {#pure-aloha}

- 有数据就立即发，站点之间不做任何同步。
- 冲突后等待随机时间重发。
- 脆弱期 = **2T**：在本帧开始前 T 内或开始后 T 内，只要有别的帧开始发送，两帧就会重叠。
- 吞吐量 $S = G e^{-2G}$，$G = 0.5$ 时最大：$S_{max} = \frac{1}{2e} \approx 0.184$（**18.4%**）。

### [时隙ALOHA](term:slotted-aloha) {#slotted-aloha}

- 时间划分为长度为 T 的[时隙](term:time-slot)，站点只能在**时隙起点**开始发送，需要全网时钟同步。
- 冲突只发生在同一时隙内，脆弱期 = **T**（纯ALOHA 的一半）。
- 吞吐量 $S = G e^{-G}$，$G = 1$ 时最大：$S_{max} = \frac{1}{e} \approx 0.368$（**36.8%**），是纯ALOHA 的两倍。

```viz
aloha
```

**例**：G = 0.5 时，时隙ALOHA 的 $S = 0.5e^{-0.5} \approx 0.303$，纯ALOHA 的 $S = 0.5e^{-1} \approx 0.184$。

## 4.3 [载波侦听多路访问](term:csma) {#csma}

CSMA 在 [ALOHA](term:aloha) 的基础上加了一条规则：**[先听后说](term:listen-before-talk)**。发送前先侦听信道，忙就不发。三种变体的区别在于“信道忙时怎么等”：

| 变体 | 信道空闲 | 信道忙 | 特点 |
|------|---------|-------|------|
| **[1-坚持CSMA](term:1-persistent-csma)** | 立即发送（概率 1） | 持续侦听，一空闲立即发送 | 等待的站会在信道空闲瞬间同时发，冲突概率最高；以太网采用（加冲突检测） |
| **[非坚持CSMA](term:nonpersistent-csma)** | 立即发送 | 不持续侦听，等随机时间后再侦听 | 冲突少，但信道空闲时可能没人用，利用率较低、时延较大；适合低负载 |
| **[p-坚持CSMA](term:p-persistent-csma)** | 以概率 p 在本时隙发送，以 1−p 推迟到下一时隙 | 等到空闲后按上面规则发 | 用于[时隙](term:time-slot)信道，在[冲突](term:collision)概率和利用率之间折中（p 常取 0.01–0.1） |

```mermaid
flowchart TD
    S["有帧要发：侦听信道"] --> Q{"信道空闲?"}
    Q -- "是" --> A1["1-坚持 / 非坚持：立即发送"]
    Q -- "是" --> A2["p-坚持：概率 p 发送<br/>概率 1-p 等下一时隙再判断"]
    Q -- "否" --> B1["1-坚持：一直侦听，空闲立即发"]
    Q -- "否" --> B2["非坚持：随机等待后重新侦听"]
    Q -- "否" --> B3["p-坚持：一直侦听到空闲，再按概率 p 发"]
```

**例**：两个站都在等一个正在发送的帧结束。1-坚持时，两者在信道空闲瞬间一起发送，必然冲突；非坚持时，两者各自随机等待，先醒来的站发现信道空闲就发送，另一站醒来发现信道忙，再次等待，避免了冲突。

## 4.4 [带冲突检测的CSMA](term:csma-cd) {#csma-cd}

CSMA/CD 让站点**边发边听**：发送时监测信道，一旦检测到冲突就立即停止，不再把整帧发完，节省被浪费的时间。停止后发送[干扰信号](term:jam-signal)，让所有站都知道发生了冲突。

- [吞吐量](term:throughput)比 ALOHA 和 CSMA 高，但负载越大吞吐量越低（冲突和退避越多）。
- 用于经典[以太网](term:ethernet)：10BASE5、10BASE2、10BASE-T。

```mermaid
flowchart TD
    A["有帧要发"] --> B{"侦听：信道空闲?"}
    B -- "否" --> B
    B -- "是" --> C["开始发送，同时监测信道"]
    C --> D{"检测到冲突?"}
    D -- "否" --> E["发送完毕，成功"]
    D -- "是" --> F["立即停止，发送干扰信号（Jam signal）<br/>让所有站都知道发生了冲突"]
    F --> G["二进制指数退避：等待随机时间"]
    G --> H{"冲突已达 16 次?"}
    H -- "否" --> B
    H -- "是" --> I["放弃，向上层报告失败"]
```

### [二进制指数退避](term:binary-exponential-backoff)

时间以[争用时隙](term:slot-time)（10 Mbps 以太网为 512 bit 时间 = 51.2 µs）为单位：

- 第 i 次冲突后，从 $0, 1, \dots, 2^i - 1$ 中随机选 k，等待 k 个时隙。
- 冲突 10 次后，范围固定在 0 ~ 1023。
- 冲突 16 次后放弃。

| 冲突次数 i | 随机范围 |
|----------|---------|
| 1 | 0–1 |
| 2 | 0–3 |
| 3 | 0–7 |
| 10~15 | 0–1023 |

冲突越多说明竞争的站越多，等待范围成倍扩大，冲突概率随之下降。

### 最坏情况下发现冲突要 2τ

设两端之间单程[传播时延](term:propagation-delay)为 τ。A 开始发送；就在 A 的信号到达 B 之前，B 侦听到信道空闲也开始发送。B 在约 τ 时检测到冲突，但 B 的信号还要再走 τ 才回到 A。所以 **A 最晚要在 2τ（[往返传播时延](term:round-trip-propagation-delay)）时才知道冲突**。如果 A 的帧在 2τ 之前就发完了，A 会误以为发送成功。这就是[最小帧长度](term:minimum-frame-length)的来源（见 [4.9](#min-frame)）。

```viz
csmacd
```

## 4.5 [以太网](term:ethernet)与 [IEEE 802.3](term:ieee-802-3) {#ethernet}

- 以太网最早由施乐（Xerox）开发，后由 DEC、Intel、Xerox 共同制定 **[DIX](term:dix) 标准**（[Ethernet II](term:ethernet-ii)）。
- **IEEE 802.3** 是 [IEEE](term:ieee) 在此基础上制定的以太网标准。
- 两者都用 **1-坚持 [CSMA/CD](term:csma-cd)** 做[介质访问控制](term:mac)，都用[曼彻斯特编码](term:manchester-encoding)（经典 10 Mbps），帧格式略有差别但可共存。
- 速率演进：10 Mbps → 100 Mbps（快速以太网）→ 1 Gbps（千兆）→ 10 Gbps → 100 Gbps。
- 命名规则：`10BASE5` = 10 Mbps、[基带](term:baseband)、每段最长 500 m（粗同轴电缆）；`10BASE2` 细同轴，约 200 m；`10BASE-T` 双绞线。

## 4.6 [曼彻斯特编码](term:manchester-encoding) {#manchester}

> 🎯 All Ethernet systems use Manchester encoding due to its simplicity（high at 0.85 V and low at −0.85 V）.

**曼彻斯特编码**：每一位的**中间都有一次[跳变](term:transition)**，跳变方向表示数据。课件图中 1 = 前半高、后半低（高→低），0 = 低→高（有的教材约定相反，按题目给定的约定画）。

**[差分曼彻斯特编码](term:differential-manchester-encoding)**：每位中间同样必有跳变，但只用来同步；数据由**位起点有无跳变**表示：起点有跳变 = 0，起点无跳变 = 1。

优点：

- **[自同步](term:self-clocking)**：每位都有跳变，接收方据此对准时钟，不需要单独的时钟线。
- **无[直流分量](term:dc-component)**：每位高低电平各占一半。
- 缺了中间跳变即可判定出错，这也是“[物理层编码违例法](term:physical-layer-coding-violations)”帧定界的基础。

缺点：每位需要两个信号单元，波特率是比特率的 **2 倍**，同样带宽下数据速率减半。例如 10 Mbps 以太网的信号速率是 20 MBaud。

**例**（课件图）：比特流 `10000101111`。曼彻斯特第 1 位（1）高→低，第 2 位（0）低→高。差分曼彻斯特第 2 位（0）起点跳变，第 6 位（1）起点不跳变。

```viz
manchester bits=10000101111
```

## 4.7 [帧格式](term:frame-format)差异 Differences in frame format {#frame-format}

| 字段 | 字节 | DIX 以太网 II | IEEE 802.3 |
|------|-----|--------------|-----------|
| [前导码](term:preamble) + [帧起始定界符](term:sfd) | 7 + 1 | 相同：10101010… 用于同步，SFD = 10101011 | 相同 |
| [目的MAC](term:destination-address) / [源MAC](term:source-address) | 6 / 6 | 相同 | 相同 |
| 第 13–14 字节 | 2 | **[类型字段](term:type-field)**：上层协议，0x0800 = IP，0x0806 = ARP | **[长度字段](term:length-field)**：数据字段字节数 |
| 上层协议标识 | — | 由类型字段给出，无 LLC 头 | 数据开头的 **[LLC](term:llc) 头**（[DSAP](term:dsap)、[SSAP](term:ssap)、控制）给出；DSAP/SSAP = 0xAA 时再加 [SNAP](term:snap) 扩展 |
| 数据 | 46–1500 | 不足 46 字节要[填充](term:padding) | 同左 |
| [FCS](term:fcs) | 4 | [CRC](term:crc)-32 | 同左 |

DIX 格式更简单，今天更常用（IP 包几乎都用 Ethernet II 封装）。两者如何区分：这 2 字节 ≤ 1500 当作长度，≥ 0x0600（1536）当作类型。

```viz
ethframe
```

## 4.8 [MAC 地址](term:mac-address) {#mac-address}

- **48 位**（6 字节）硬件地址，固化在[网卡](term:nic)中，写成 6 组十六进制，如 `00-60-2F-3A-07-BC`。
- 前 24 位：**[OUI](term:oui)**（组织唯一标识符），由 [IEEE](term:ieee) 分给厂商。课件例子 `00 60 2F` = Cisco。
- 后 24 位：厂商自行分配，标识具体网卡或接口（`3A 07 BC`）。

地址类型由第 1 个字节的最低位（即线路上最先发送的那一位）决定：

| 类型 | 规则 | 例子 |
|------|------|------|
| [单播](term:unicast) | 该位 = 0，发给一个站 | `00-60-2F-3A-07-BC` |
| [组播](term:multicast) | 该位 = 1，发给一组站 | `01-00-5E-00-00-01` |
| [广播](term:broadcast) | 全 1，发给局域网内所有站 | `FF-FF-FF-FF-FF-FF` |

```viz
macaddr
```

## 4.9 [最小帧长度](term:minimum-frame-length) / [最大距离](term:maximum-distance) {#min-frame}

为保证 [CSMA/CD](term:csma-cd) 能检测到[冲突](term:collision)，**发送一帧的时间（[帧传输时间](term:frame-transmission-time)）必须不小于[往返传播时延](term:round-trip-propagation-delay) 2τ**：

$$
\frac{L_{min}}{R} \ge 2\tau \quad\Longrightarrow\quad L_{min} = 2\tau \cdot R = \frac{2d}{v} \cdot R
$$

- 10 Mbps 以太网规定最小帧长度 **64 字节 = 512 bit**，发送时间 512 / 10 Mbps = **51.2 µs**，所以往返时延（含[中继器](term:repeater)等设备延迟）必须 ≤ 51.2 µs。
- 由此限定最大距离：10BASE5 每段 500 m，最多 5 段（4 个中继器），约 **2500 m**。纯传播计算可得更远的距离，标准留出的余量用于中继器和收发器延迟。
- 帧长不足 64 字节时，数据字段[填充](term:padding)到 46 字节。
- 速率越高，同样的最小帧长对应的最大距离越短；要保持距离就得加大最小帧长度。

**例 1**：CSMA/CD 网络速率 200 Mbps，最大距离 100 m，信号速度 200 m/µs，求最小帧长度。

- $2\tau = 2 × 100 / 200 = 1$ µs
- $L_{min} = 200\ \text{Mbps} × 1\ \mu s = 200$ bit = **25 字节**

**例 2**：速率提高到 1 Gbps，最小帧仍为 64 字节（512 bit），信号速度 200 m/µs，最大距离是多少？

- 发送时间 = 512 / 1 Gbps = 0.512 µs = $2\tau$
- $d_{max} = 0.512 × 200 / 2 = $ **51.2 m**。距离太短，千兆以太网因此把半双工下的最小帧时间扩展到 512 字节（载波扩展）。

```viz
minframe
```

## 4.10 [泛洪](term:flooding) {#flooding}

泛洪：把收到的帧（或分组）从**除入[端口](term:switch-port)外的所有端口**发出去。

- 不需要任何表，一定能送达目的地（若存在路径，也一定经过最短路径）。
- 代价：产生大量重复副本，有环路时会无限循环。网络层用跳数限制或序列号抑制（见第 5 章）。
- [交换机](term:switch)/[网桥](term:bridge)在**目的 MAC 不在[转发表](term:forwarding-table)中**或目的地址是[广播](term:broadcast)时使用泛洪。

## 4.11 [反向学习](term:backward-learning) {#backward-learning}

[交换机](term:switch)（[网桥](term:bridge)）用反向学习自动建立[转发表](term:forwarding-table)，不需要人工配置：

1. **学习**：帧到达时，记录“**源 MAC → 入端口**”。下次有发往这个 MAC 的帧，就知道从哪个端口发出。表项有老化时间，网络拓扑变化后会自动更新。
2. **转发**：按目的 MAC 查表：
   - 查到且端口 ≠ 入端口 → 只从该[端口](term:switch-port)**[转发](term:forwarding)**；
   - 查到且端口 = 入端口 → **[丢弃](term:discard)**（目的站和源站在同一侧，已经收到）；
   - 查不到或广播 → **[泛洪](term:flooding)**到除入端口外的所有端口。

**例**：交换机刚启动，表为空。A（端口 1）发帧给 D：记录 A→1，查不到 D，泛洪到端口 2、3、4。D（端口 4）回帧给 A：记录 D→4，查到 A 在端口 1，只从端口 1 转发。之后 A 与 D 之间的帧不再泛洪。

```viz
backwardlearning
```

## 4.12 课堂小测真题 Cha4 quiz {#quiz}

> 🎯 以下 3 题来自第 4–5 章课堂小测（Cha4-5-quiz）的第 4 章部分，考试会出同类题。第 5 章部分见 [第 5 章小测](/chapter-5#quiz)。

**小测 1**：用[曼彻斯特编码](term:manchester-encoding)和[差分曼彻斯特编码](term:differential-manchester-encoding)表示比特串 `1010`。

按课件图的约定（[4.6](#manchester)）：

| 位 | 1 | 0 | 1 | 0 |
|---|---|---|---|---|
| 曼彻斯特 | 高→低 | 低→高 | 高→低 | 低→高 |
| 差分曼彻斯特（设第 1 位之前线路为高电平，与课件图一致） | 高→低（起点不跳） | 高→低（起点跳） | 低→高（起点不跳） | 低→高（起点跳） |

画图要点：两种编码每位中间都有跳变；差分曼彻斯特看**位起点**，0 有跳变、1 无跳变。差分曼彻斯特的波形依赖前一位结束时的电平，答题时写明假设的起始电平。下图可直接切换查看：

```viz
manchester bits=1010
```

**小测 2**：网桥 X 的接口 X11 收到一帧，源地址 `0001-0001-0001`，目的地址 `0002-0002-0002`。网桥 MAC 表现有：`0003-0003-0003 → X12`，`0004-0004-0004 → X13`。网桥如何转发，MAC 表如何更新？

1. **[反向学习](term:backward-learning)**：用[源地址](term:source-address)更新 MAC 表（[转发表](term:forwarding-table)），新增 `0001-0001-0001 → X11`。
2. **查[目的地址](term:destination-address)**：`0002-0002-0002` 不在表中。
3. **[泛洪](term:flooding)**：把帧从除入接口 X11 外的所有接口发出，即 **X12 和 X13**。

更新后的 MAC 表：

| MAC Address | Port/Interface |
|---|---|
| 0003-0003-0003 | X12 |
| 0004-0004-0004 | X13 |
| **0001-0001-0001** | **X11** |

之后 `0002-0002-0002` 回复时，网桥会学到它所在的接口，再有发往它的帧就只从那个接口转发（规则见 [4.11](#backward-learning)）。

**小测 3**：[CSMA/CD](term:csma-cd) 网络带宽 200 Mbps，[最大距离](term:maximum-distance) 100 m，信号速度 200 m/μs，[最小帧长度](term:minimum-frame-length)是多少？

$2\tau = 2 \times 100 / 200 = 1\ \mu s$，$L_{min} = 200\ \text{Mbps} \times 1\ \mu s = 200$ bit = **25 字节**（推导见 [4.9](#min-frame)）。

## 附录：暂未被考试重点覆盖 {#appendix}

> 📎 以下内容未出现在 Review 2026 IFT 考点中，保留供查阅。

### 网络设备对比

| 设备 | 工作层次 | 特点 |
|------|----------|------|
| [中继器](term:repeater) | 物理层 | 放大再生信号，延长距离 |
| [集线器](term:hub) | 物理层 | 多端口中继器，所有端口是一个[冲突域](term:collision-domain) |
| [网桥](term:bridge) | 数据链路层 | 按 MAC 地址转发，分割冲突域 |
| [交换机](term:switch) | 数据链路层 | 多端口网桥，每个端口一个冲突域，可[全双工](term:full-duplex) |
| [路由器](term:router) | 网络层 | 按 IP 地址转发，分割[广播域](term:broadcast-domain) |

### [生成树协议](term:spanning-tree-protocol)

多个网桥连成环路时，泛洪的帧会无限循环。生成树协议选出一个根网桥，并关闭部分端口，使网桥之间只剩一棵无环的树。

### VLAN

[VLAN](term:vlan)（虚拟局域网）在一台或多台交换机上按端口、MAC 地址等把站点划分成多个逻辑局域网，每个 VLAN 是一个独立的广播域。
