> 🎯 **本章考点**（Review 2026 IFT · Chapter 6）
> - [TCP](#tcp)：[服务与特性](#tcp-features) · [头部字段](#tcp-header) · [三次握手](#three-way-handshake) · [序列号与确认号](#seq-ack) · [四次挥手](#four-way-handshake) · [滑动窗口流量控制](#flow-control) · [拥塞控制](#congestion-control)
> - [UDP](#udp)：[特性与头部](#udp) · [TCP 与 UDP 对比](#tcp-vs-udp)
> - [伪头部 Pseudo-head](#pseudo-header) · [校验和计算](#checksum)
> - 实验相关：[三次握手抓包](/lab#three-way-handshake) · [TCP 序列号](/lab#tcp-seq) · [Socket](/lab#socket)

## 6.1 传输层做什么 {#overview}

[传输层](term:transport-layer)在两台主机的**进程**之间传数据。网络层（IP）只负责把分组送到目的主机，传输层再用**[端口号](term:port)**把数据交给主机上的某个进程。

```mermaid
flowchart LR
    subgraph H1["主机 A"]
      P1["浏览器进程<br/>端口 50000"]
    end
    subgraph H2["主机 B"]
      P2["Web 服务器进程<br/>端口 80"]
      P3["DNS 服务器进程<br/>端口 53"]
    end
    P1 -- "TCP 段 Segment" --> P2
    P1 -. "UDP 数据报 Datagram" .-> P3
```

TCP/IP 的传输层有两个协议：

| 协议 | 一句话 | 传输单位（PDU） |
|------|--------|----------------|
| **[传输控制协议](term:tcp)** | [面向连接](term:connection-oriented)、[可靠](term:reliable) | [段](term:segment) |
| **[用户数据报协议](term:udp)** | [无连接](term:connectionless)、[不可靠](term:unreliable) | [数据报](term:datagram) |

---

## 6.2 TCP 传输控制协议 {#tcp}

### TCP 的服务与特性 {#tcp-features}

[TCP](term:tcp) 是**[面向连接](term:connection-oriented)**、**[可靠](term:reliable)**的传输协议。它提供四项服务：

| 服务 | 靠什么实现 |
|------|-----------|
| **[可靠交付](term:reliable-delivery)** | [序列号](term:sequence-number) + [确认号](term:acknowledgment-number) + 超时重传 |
| **[流量控制](term:flow-control)** | [滑动窗口](term:sliding-window)，接收方用“[窗口大小](term:window-size)”字段限速 |
| **[拥塞控制](term:congestion-control)** | [慢启动](term:slow-start)、[拥塞避免](term:congestion-avoidance)、[快速重传](term:fast-retransmit)、[快速恢复](term:fast-recovery) |
| **[差错恢复](term:error-recovery)** | [校验和](term:checksum)发现错误段，丢弃后由[重传](term:retransmission)补回 |

其他特性：
- **[三次握手](term:three-way-handshake)**建立连接，**[四次挥手](term:four-way-handshake)**终止连接。
- **[全双工](term:full-duplex)**：连接建立后两个方向可以同时传数据。
- **[点对点](term:point-to-point)**：一条连接只有两个端点，不支持广播和组播。
- **[字节流](term:byte-stream)**：TCP 给每个字节编号，不保留应用层报文的边界。
- [头部](term:header) **20–60 字节**。
- 使用 TCP 的应用：[HTTP](term:http)、[FTP](term:ftp)、[SMTP](term:smtp)、[SSH](term:ssh) 等。

### TCP 头部 {#tcp-header}

```viz
tcp-header
```

| 字段 | 位数 | 作用 |
|------|------|------|
| [源端口](term:source-port) / [目的端口](term:destination-port) | 各 16 | 标识两端进程 |
| **序列号** | 32 | 本段第一个数据字节的编号 |
| **确认号** | 32 | 期望收到的下一个字节编号 |
| **[数据偏移](term:data-offset)** | 4 | 头部长度，单位 4 字节 |
| **[标志](term:flags)** | 6 | URG、ACK、PSH、RST、SYN、FIN |
| **窗口大小** | 16 | 接收方还能收多少字节，用于流量控制 |
| **校验和** | 16 | 覆盖伪头部 + 头部 + 数据 |
| **[紧急指针](term:urgent-pointer)** | 16 | URG=1 时指出紧急数据末尾 |
| **[选项](term:options)** | 可变 | 如[最大报文段长度](term:mss) |

**例**：数据偏移字段为 `0101`（5），头部长度 = 5 × 4 = 20 字节，没有选项；字段为 `1111`（15）时头部长度达到上限 60 字节。

| 标志 | 置 1 的含义 |
|------|------------|
| [SYN](term:syn) | 请求建立连接（同步序列号） |
| [ACK](term:ack) | 确认号字段有效（连接建立后所有段都置 1） |
| [FIN](term:fin) | 本方数据发完，请求释放连接 |
| [RST](term:rst) | 出现严重错误，立即重置连接 |
| [PSH](term:psh) | 接收方尽快把数据交给应用 |
| [URG](term:urg) | 紧急指针有效 |

### 三次握手 Three-way Handshake {#three-way-handshake}

建立连接要交换三个段。点击播放查看双方状态变化：

```viz
handshake
```

| 次序 | 方向 | 标志 | 序列号 | 确认号 |
|------|------|------|--------|--------|
| ① | 客户端 → 服务器 | SYN=1 | seq = x（随机 ISN） | — |
| ② | 服务器 → 客户端 | SYN=1, ACK=1 | seq = y（随机 ISN） | ack = x+1 |
| ③ | 客户端 → 服务器 | ACK=1 | seq = x+1 | ack = y+1 |

- **[初始序列号 ISN](term:isn)**随机选取，降低旧连接的段被误认和被攻击者猜中的可能。
- SYN 段不带数据，但要消耗 1 个序列号，所以对方确认号是 ISN + 1。

**三次握手的原因**：防止**已失效的连接请求**突然到达服务器，造成错误连接。

> **例**：客户端发出 SYN（seq=100），这个段在网络中滞留。客户端[超时](term:timeout)后重发 SYN 并正常完成通信、关闭连接。之后旧 SYN 才到达服务器。
> - 如果只握手两次：服务器回一个 SYN+ACK 就认为连接已建立，一直为它保留资源。
> - 三次握手：服务器回 SYN+ACK（ack=101）后要等客户端的第三个段。客户端知道自己没有发起这次连接，不会确认（或回 RST），服务器就不会建立这条连接。

### 序列号与确认号 {#seq-ack}

TCP 给**每个字节**编号。
- **序列号** = 本段第一个数据字节的编号。
- **确认号** = 期望收到的下一个字节编号 = 收到的序列号 + 数据长度。

**例**（与实验 t1 一致）：客户端 ISN = 1000，服务器 ISN = 5000。

| 段 | 方向 | seq | 数据长度 | 对方回的 ack |
|----|------|-----|----------|-------------|
| 客户端数据 | C → S | 1000 | 100 字节（1000–1099） | 1000 + 100 = **1100** |
| 服务器数据 | S → C | 5000 | 50 字节（5000–5049） | 5000 + 50 = **5050** |

可以在[实验页的序列号计算器](/lab#tcp-seq)里换数字练习。

### 四次挥手 Four-way Handshake {#four-way-handshake}

TCP 是全双工的，两个方向要**分别关闭**：每个方向一个 FIN 加一个 ACK，共四个段。

```viz
teardown
```

1. 客户端发 FIN（seq=u），进入 [FIN-WAIT-1](term:fin-wait-1)。
2. 服务器回 ACK（ack=u+1）。此时**[半关闭](term:half-close)**：客户端不再发数据，服务器还可以继续发。
3. 服务器数据发完，发 FIN（seq=w）。
4. 客户端回 ACK（ack=w+1），进入 [TIME-WAIT](term:time-wait)，等待 2[MSL](term:msl)（报文最大生存时间的 2 倍）后关闭。等待是为了在最后一个 ACK 丢失时还能重传它。

第 2、3 步之间服务器可能还有数据要发，所以这两个段一般不能合并，挥手要四次。

### 滑动窗口与流量控制 {#flow-control}

**流量控制**防止发送方发得太快、淹没接收方。接收方在每个段的**窗口大小**字段里写上自己缓存还剩多少空间（[接收窗口 rwnd](term:rwnd)），发送方已发送但未确认的数据量不能超过它。

```viz
flow-window
```

要点：
- 窗口左边沿随确认号右移，右边沿 = 确认号 + rwnd。
- rwnd = 0 时发送方停发，并用**[持续计时器](term:persist-timer)**定期发探测段，避免窗口更新丢失后双方互相等待。

### 拥塞控制 {#congestion-control}

**拥塞控制**防止发送方把**网络**（路由器）塞满。发送方维护**[拥塞窗口 cwnd](term:cwnd)**，实际发送窗口取 min(cwnd, rwnd)。四个算法（教材中也叫慢开始、拥塞避免、快重传、快恢复）：

| 算法 | 何时用 | cwnd 怎么变 |
|------|--------|-------------|
| **慢启动** | 连接开始或超时后，cwnd < [ssthresh](term:ssthresh) | 从 1 开始，每轮**翻倍** |
| **拥塞避免** | cwnd ≥ ssthresh | 每轮**加 1** |
| **快速重传** | 连续收到 **3 个[重复 ACK](term:duplicate-ack)** | 不等超时，立即重传缺失的段 |
| **快速恢复** | 快速重传之后 | ssthresh = cwnd/2，cwnd = ssthresh，进入拥塞避免 |

**超时**说明网络可能严重拥塞：ssthresh = cwnd/2，cwnd 回到 1，重新慢启动。**3 个重复 ACK** 说明后面的段还能到达，只丢了个别段，所以用快速恢复，不必从 1 开始。

```viz
congestion
```

**例**：ssthresh 初值 16，cwnd 从 1 开始（单位：报文段）。

| 轮次 | 1 | 2 | 3 | 4 | 5 | 6 | … | 13 | 14 | 15 | 16 | 17 | 18 | … | 22 | 23 |
|------|---|---|---|---|---|---|---|----|----|----|----|----|----|---|----|----|
| cwnd | 1 | 2 | 4 | 8 | 16 | 17 | … | 24 | 1 | 2 | 4 | 8 | 12 | … | 16 | 8 |

- 1–5 轮慢启动，翻倍到 ssthresh = 16；6–13 轮拥塞避免，每轮 +1 到 24。
- 第 13 轮**超时**：ssthresh = 24/2 = 12，cwnd = 1，第 14 轮重新慢启动；1→2→4→8 后，下一次翻倍会超过 12，所以第 18 轮取 12，之后每轮 +1。
- 第 22 轮 cwnd = 16 时收到 **3 个重复 ACK**：快速重传丢失段，快速恢复后 ssthresh = 8，cwnd = 8，第 23 轮从 8 开始线性增长。

**快速重传的例子**：发送方连续发 M1–M6，M3 丢失。接收方收到 M2 时确认“期望 M3”；之后每收到 M4、M5、M6，都再发一次“期望 M3”的确认，这就是 3 个**重复 ACK**。发送方收到 3 个重复 ACK 后立即重传 M3，不等计时器超时。

---

## 6.3 UDP 用户数据报协议 {#udp}

[UDP](term:udp) 是**[无连接](term:connectionless)**、**[不可靠](term:unreliable)**的传输协议，在 IP 之上只加了端口和校验和。

UDP **没有**：
- 连接建立和拆除
- 确认和[重传](term:retransmission)
- [流量控制](term:flow-control)和[拥塞控制](term:congestion-control)
- 顺序保证

UDP 有：
- [端口号](term:port)（区分进程）
- [校验和](term:checksum)（差错检测；IPv4 中可选，IPv6 中强制）
- 只有 **8 字节**的[头部](term:header)

```viz
udp-header
```

| 字段 | 位数 | 说明 |
|------|------|------|
| [源端口](term:source-port) | 16 | 不需要回复时可为 0 |
| [目的端口](term:destination-port) | 16 | 接收进程 |
| 长度 | 16 | UDP 头部 + 数据的总字节数，最小 8 |
| 校验和 | 16 | 覆盖伪头部 + 头部 + 数据 |

**使用 UDP 的应用**：[DNS](term:dns)、[DHCP](term:dhcp)、[VoIP](term:voip)、视频流、在线游戏、[SNMP](term:snmp)。这些应用要么一问一答（DNS 查询丢了重发即可），要么更在乎延迟（语音晚到的数据没有用），TCP 的重传和拥塞控制对它们反而是负担。

### TCP 与 UDP 对比 {#tcp-vs-udp}

| 特性 | TCP | UDP |
|------|-----|-----|
| 连接 | 面向连接（三次握手） | 无连接 |
| 可靠性 | 可靠：确认 + 重传 | 不可靠 |
| 顺序 | 按序交付 | 不保证 |
| 流量控制 / 拥塞控制 | 有 | 无 |
| 头部 | 20–60 字节 | 8 字节 |
| 数据单位 | [字节流](term:byte-stream) | [数据报](term:datagram)（保留报文边界） |
| 速度与开销 | 较慢、开销大 | 较快、开销小 |
| 典型应用 | HTTP、FTP、SMTP、SSH | DNS、DHCP、VoIP、视频流、游戏、SNMP |

---

## 6.4 伪头部 Pseudo-head {#pseudo-header}

**[伪头部](term:pseudo-header)**是 TCP 和 UDP 计算[校验和](term:checksum)时临时加在前面的 12 字节，内容取自 IP 头部。它**不在网络中传输**，发送方和接收方各自构造。

```viz
pseudo-header
```

| 字段 | 位数 |
|------|------|
| 源 IP 地址 | 32 |
| 目的 IP 地址 | 32 |
| 保留（全 0） | 8 |
| 协议（TCP = 6，UDP = 17） | 8 |
| TCP/UDP 长度 | 16 |

**作用**：防止**[误交付](term:misdelivery)**。端口号只在一台主机内有意义；如果分组因为 IP 地址出错被送到了别的主机，只校验 UDP/TCP 自身的内容发现不了。把源/目的 IP 和协议号放进校验和后，接收方用自己收到的 IP 头部重建伪头部，地址或协议不符时校验失败，分组被丢弃。这样校验和同时覆盖了传输层和网络层的关键信息。

### 校验和计算 {#checksum}

方法：所有内容按 **16 位**分组，用**[反码求和](term:ones-complement-sum)**（进位加回最低位），最后**取反**。

**例**：主机 192.168.1.2 端口 5000 向 192.168.1.1 端口 53 发送 UDP 数据 "Hi"（0x48 0x69）。UDP 长度 = 8 + 2 = 10。

| 部分 | 16 位字 |
|------|---------|
| 伪头部：源 IP | 0xC0A8, 0x0102 |
| 伪头部：目的 IP | 0xC0A8, 0x0101 |
| 伪头部：0 + 协议 17 | 0x0011 |
| 伪头部：UDP 长度 | 0x000A |
| UDP 头部：源端口、目的端口、长度、校验和（先填 0） | 0x1388, 0x0035, 0x000A, 0x0000 |
| 数据 "Hi" | 0x4869 |

1. 相加：和为 0x1DF9E。
2. 进位回卷：0xDF9E + 0x1 = 0xDF9F。
3. 取反：校验和 = **0x2060**。

接收方验证：把所有字（校验和换成 0x2060）相加并回卷，结果为 0xFFFF，表示没有检测到差错。

```viz
udp-checksum
```

---

## 6.5 端口号 {#ports}

[端口号](term:port) 16 位（0–65535）。课件规定：**小于 1024 的是[熟知端口](term:well-known-port)**，留给标准服务。现行 [IANA](term:iana) 划分：

| 范围 | 名称 |
|------|------|
| 0–1023 | 熟知端口 Well-known |
| 1024–49151 | [登记端口](term:registered-port) Registered |
| 49152–65535 | [动态](term:dynamic-port)/私有端口 Dynamic（客户端临时使用） |

| 服务 | 端口 | 传输协议 |
|------|------|---------|
| [FTP](term:ftp) | 20（数据）/ 21（控制） | TCP |
| [SSH](term:ssh) | 22 | TCP |
| [SMTP](term:smtp) | 25 | TCP |
| [DNS](term:dns) | 53 | UDP（查询）/ TCP（区域传输） |
| [DHCP](term:dhcp) | 67（服务器）/ 68（客户端） | UDP |
| [TFTP](term:tftp) | 69 | UDP |
| [HTTP](term:http) | 80 | TCP |
| [SNMP](term:snmp) | 161 | UDP |
| [BGP](term:bgp) | 179 | TCP |
| [HTTPS](term:https) | 443 | TCP |

---

## 6.6 典型例题 {#examples}

**例 1**：TCP 段的[序列号](term:sequence-number)为 300，携带 200 字节数据。接收方正确收到后，[确认号](term:acknowledgment-number)是多少？

确认号 = 300 + 200 = **500**（已收到 300–499，期望 500）。

**例 2**：主机 A 向 B 连续发两个段，序列号分别为 70 和 100。第一个段携带多少字节？若第一个段丢失、第二个段到达，B 回的确认号是多少？

第一个段携带 100 − 70 = **30** 字节。第一个段丢失时 B 仍期望字节 70，确认号为 **70**。

**例 3**：TCP 头部[数据偏移](term:data-offset)字段为 8，头部多长？选项有多长？

头部 = 8 × 4 = **32 字节**，选项 = 32 − 20 = **12 字节**。

**例 4**：UDP 校验和为什么要用[伪头部](term:pseudo-header)？

伪头部带有源/目的 IP 和协议号，接收方用实际收到的 IP 头部重建伪头部再校验，能发现分组被送到错误主机或错误协议（误交付）。伪头部只参与计算，不发送。

**例 5**：[cwnd](term:cwnd) = 20 时发生[超时](term:timeout)，[ssthresh](term:ssthresh) 和 cwnd 变为多少？如果是收到 3 个[重复 ACK](term:duplicate-ack) 呢？

超时：ssthresh = 10，cwnd = 1，重新慢启动。3 个重复 ACK：快速重传后快速恢复，ssthresh = 10，cwnd = 10，进入拥塞避免。

---

## 附录：暂未被考试重点覆盖 {#appendix}

> 📎 以下内容未出现在 Review 2026 IFT 考点中，保留供查阅。

- **[TPDU](term:tpdu)**：传输层实体之间交换的数据单元的通用名称，在 TCP 中叫段，在 UDP 中叫数据报。
- **[Nagle 算法](term:nagle-algorithm)**：数据一次只到达一个字节时（如远程终端逐键输入），先发第一个字节，其余字节缓存起来，等收到确认后再合成一个段发出，减少小分组数量。
- **[糊涂窗口综合征](term:silly-window-syndrome)**：接收方应用每次只读走 1 字节，就通告 1 字节的窗口，发送方随即发 1 字节的段，效率极低。Clark 的解法：接收方等缓存空出足够大（一个 MSS 或缓存的一半）后再通告窗口。
