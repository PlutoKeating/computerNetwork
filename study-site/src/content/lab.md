> 🎯 **实验课考点**（Labs-2026 任务书 + Review 2026 IFT · Lab sessions，实验内容必考）
> - [Task 1 网络流量分析](#task1)：[Wireshark 基本操作](#wireshark) · [三次握手](#three-way-handshake) · [TCP 序列号](#tcp-seq) · [握手失败及处理](#handshake-failure) · [ARP](#arp) · [ICMP](#icmp)
> - [Task 2 路由器基本操作与静态路由](#task2)：[什么是路由器](#what-is-router) · [远程登录](#remote-login) · [工作模式](#router-modes) · [配置接口 IP](#router-basic) · [show 命令](#show-commands) · [手工配置路由表项](#routing-table) · [实验拓扑与地址规划](#task2-topology)
> - [Task 3 动态路由](#task3)：[RIP 配置](#rip-config) · [OSPF 配置](#ospf-config) · [测试与确认](#testing)
> - [Task 4 Socket 编程](#task4)：[C 语言套接字 API](#socket-api) · [类 FTP 程序设计](#ftp-design) · [QA 文档中的 Python 示例](#socket)

| 任务 | 内容 | 时间（D3-b319） |
|---|---|---|
| Task 1 | 网络流量分析（[Wireshark](term:wireshark)） | 第 14 周 周一上午 |
| Task 2 | [路由器](term:router)基本操作与[静态路由](term:static-route) | 第 14 周 周三上午 |
| Task 3 | [动态路由](term:dynamic-routing)（[RIP](term:rip) / [OSPF](term:ospf)） | 第 16 周 周一上午 |
| Task 4 | Socket 编程（类 [FTP](term:ftp) 文件传输） | 第 16 周 周三上午 |

每个任务在课上演示并答辩（Demo & QA）。全部完成后提交实验报告：用学校实验报告模板，2–4 人一组做实验、每人独立写报告，禁止抄袭，文件夹命名为“学号-姓名”，考试前提交。

---

## Task 1 [网络流量分析](term:network-traffic-analysis) {#task1}

**目的**：（1）学会使用 [Wireshark](term:wireshark)；（2）学会分析抓到的流量；（3）解释 [TCP](term:tcp) 握手过程；（4）了解 TCP 握手失败如何处理；（5）分析 ARP [分组](term:packet)。

**步骤**：1 搭建环境（Wireshark + 连入有线或[无线局域网](term:wlan)的 PC）→ 2 Wireshark 基本操作 → 3 记录一次成功的三次握手 → 4 记录一次握手失败 → 5 监视 ARP 分组 → 6 监视 ICMP 分组。

### Wireshark 基本操作 {#wireshark}

1. **选择[网卡](term:network-interface)**：启动后列出本机所有[接口](term:interface)，接口旁的波形表示当前有流量。连有线选“以太网”，连无线选 “WLAN”，双击开始抓包。
2. **只抓或只看特定分组**：

| 过滤器 | 作用时机 | 语法 | 例子 |
|---|---|---|---|
| **[捕获过滤器](term:capture-filter)** | 抓包前设置，不匹配的分组不保存 | [BPF](term:bpf) 语法 | `tcp port 80`、`host 192.168.1.20`、`arp` |
| **[显示过滤器](term:display-filter)** | 抓包后随时输入，只隐藏不匹配的行 | Wireshark 字段语法 | `tcp.port == 80`、`tcp.flags.syn == 1`、`arp`、`icmp`、`ip.addr == 192.168.1.20` |

3. **读三个窗格**：

| 窗格 | 内容 |
|---|---|
| [分组列表](term:packet-list) | 每行一个分组：序号、时间、源、目的、协议、长度、Info 摘要 |
| [分组详情](term:packet-details) | 选中分组的逐层解析：Frame → Ethernet II → IP → TCP/UDP/ICMP → 应用层，可展开每个字段 |
| [字节](term:packet-bytes) | 原始十六进制字节；在详情里点一个字段，对应字节会高亮 |

**例**：在浏览器打开一个 http 网站，输入显示过滤器 `tcp.port == 80`，最前面三行就是三次握手。右键某个分组 → “[追踪流 → TCP 流](term:follow-tcp-stream)”可以看到整条连接的往来数据。

### [三次握手](term:three-way-handshake) {#three-way-handshake}

**目的**：在[客户端](term:client)和[服务器](term:server)之间建立可靠连接，双方交换并确认各自的[初始序列号](term:isn)。

| 次序 | 段 | 标志 | 序列号 | [确认号](term:acknowledgment-number) |
|------|----|------|--------|--------|
| 1 | [SYN](term:syn) | SYN=1 | ISN_C（随机） | — |
| 2 | SYN-ACK | SYN=1, [ACK](term:ack)=1 | ISN_S（随机） | ISN_C + 1 |
| 3 | ACK | ACK=1 | ISN_C + 1 | ISN_S + 1（这一段可以携带数据） |

```viz
handshake
```

**三次握手的原因**：防止**延迟的连接请求**造成混乱。下面是一个旧 SYN 迟到的例子：

```viz
old-syn
```

**Wireshark 观察要点**：
- 过滤器输入 `tcp.flags.syn == 1` 可以只看握手的前两个段；输入 `tcp.port == 80` 看某个连接的全部段。
- 在 Info 列看 `[SYN]`、`[SYN, ACK]`、`[ACK]`，展开 Transmission Control Protocol 看 Flags 各位。
- Wireshark 默认显示**[相对序列号](term:relative-sequence-number)**，SYN 的 seq 显示为 0、第三个段显示 seq=1 ack=1。要看真实的随机 ISN，看 “Sequence Number (raw)” 一行。

详细状态变化见[第 6 章 三次握手](/chapter-6#three-way-handshake)。

### TCP [序列号](term:sequence-number) {#tcp-seq}

- TCP 给数据的**每个字节**编一个序列号。
- **初始序列号 ISN** 随机选取，提高安全性。
- 头部的**序列号** = 本段数据第一个字节的编号。
- **确认号** = 期望收到的下一个序列号 = 已收到的最后一个字节编号 + 1。

**例**：

| 事件 | 序列号 | 数据 | 对方的确认号 |
|------|--------|------|-------------|
| 客户端 ISN = 1000，发送 100 字节 | Seq = 1000 | 1000–1099 | 服务器 ACK = **1100** |
| 服务器 ISN = 5000，发送 50 字节 | Seq = 5000 | 5000–5049 | 客户端 ACK = **5050** |

实验中验证的规律：**ACK = 前一个 SEQ + 数据长度**。修改下面的数字自己验证：

```viz
seq-ack
```

> ⚠️ 真实抓包里，SYN 本身消耗 1 个序列号，所以握手后第一个数据字节的序号是 ISN + 1。上表按文档的写法把 ISN 当作第一个数据字节的编号，两种写法的计算规律相同。

### TCP [握手失败](term:handshake-failure)及处理 {#handshake-failure}

握手失败分三种情况，客户端的表现和 Wireshark 里看到的分组各不相同：

| 情况 | 原因 | Wireshark 中看到 | 客户端结果 |
|---|---|---|---|
| ① [端口](term:port)没有进程[监听](term:listen) | 服务器主机在线，但目的端口没开 | `[SYN]` 之后紧跟 `[RST, ACK]` | 立即失败：**[Connection refused](term:connection-refused)** |
| ② SYN 没有任何回应 | 目的主机关机、IP 不可达，或防火墙丢弃 SYN | 同一个 SYN 反复出现，标注 `[TCP Retransmission]`，间隔 1、2、4、8… 秒 | [重传](term:retransmission)若干次后放弃：**[Connection timed out](term:connection-timed-out)** |
| ③ SYN-ACK 或最后的 ACK 丢失 | 网络丢包 | 服务器的 `[SYN, ACK]` 出现 `[TCP Retransmission]` | 重传成功则连接建立，否则服务器释放[半开连接](term:half-open-connection) |

**处理方式**：

- **[RST](term:rst)**：收到 RST 的一方立即放弃这次连接，不重传。
- **超时重传 + [指数退避](term:exponential-backoff)**：SYN 发出后启动计时器，超时就重传，每次超时时间翻倍。Linux 初始超时 1 s，默认重传 6 次：在 1、3、7、15、31、63 s 重传，到 1+2+4+8+16+32+64 = **127 s** 时放弃。Windows 默认只重传 2 次，失败得更快。
- **半开连接**：服务器回了 SYN-ACK 但还没收到第三个 ACK 时处于 [SYN-RCVD](term:syn-rcvd)，为它保留资源；多次重传 SYN-ACK 仍无回应就释放。攻击者大量发送伪造源地址的 SYN、从不回第三个 ACK，让服务器的半开连接队列被占满，这就是 **[SYN Flood](term:syn-flood)**。

```viz
handshake-fail
```

**实验中如何复现**：
- 情况 ①：`telnet 192.168.1.20 8080`（或 `nc -v 192.168.1.20 8080`），选一个对方没有开放的端口。Windows 自带防火墙可能直接丢弃 SYN，此时会看到情况 ② 的重传。
- 情况 ②：连接一个同网段内不存在的 IP 的任意端口，或在对方防火墙上丢弃该端口的入站分组。
- 抓包时用显示过滤器 `tcp.flags.reset == 1` 找 RST，用 `tcp.analysis.retransmission` 找重传。

### ARP / ICMP {#arp-icmp}

#### [ARP 地址解析协议](term:arp) {#arp}

**ARP** 在**同一个[局域网](term:lan)**内把 **[IP 地址](term:ip-address)映射为 [MAC 地址](term:mac-address)**。发送以太网帧需要目的 MAC，主机只知道目的 IP 时就用 ARP 查。

| 报文 | 发送方式 | 内容 |
|------|---------|------|
| **[ARP 请求](term:arp-request)** | **[广播](term:broadcast)**（目的 MAC = FF-FF-FF-FF-FF-FF） | “谁有 IP X？请告诉 MAC Y” |
| **[ARP 响应](term:arp-reply)** | **[单播](term:unicast)**（直接回给请求者） | “IP X 在 MAC Z” |

查到的结果存入 **ARP 表（[ARP 缓存](term:arp-cache)）**，用 `arp -a` 查看；表项一段时间后过期。目的主机在别的网段时，主机 ARP 查询的是**[默认网关](term:default-gateway)**的 MAC。

**Wireshark 中的 ARP 分组**：过滤器 `arp`。请求的 Info 显示 `Who has 192.168.1.30? Tell 192.168.1.10`，以太网目的地址为 `ff:ff:ff:ff:ff:ff`；响应显示 `192.168.1.30 is at 00:11:22:33:44:55`。展开 Address Resolution Protocol 可见 Opcode（1 = 请求，2 = 响应）、发送方/目标的 MAC 和 IP。先执行 `arp -d`（需要管理员权限）清空缓存再通信，才能抓到 ARP 请求。

#### [ICMP 互联网控制消息协议](term:icmp) {#icmp}

**ICMP** 用于**差错报告和诊断**，报文封装在 IP 分组中（IP 协议号 1）。

| 类型 | 名称 | 何时出现 |
|------|------|---------|
| 8 | **[回显请求](term:echo-request)** | `ping` 发出 |
| 0 | **[回显应答](term:echo-reply)** | 目的主机回应 `ping` |
| 3 | **[目的不可达](term:destination-unreachable)** | [路由器](term:router)找不到路由、端口没有进程监听等 |
| 11 | **[超时](term:time-exceeded)** | 分组 [TTL](term:ttl) 减到 0 被丢弃 |
| 5 | **[重定向](term:redirect)** | 路由器告诉主机有更好的[下一跳](term:next-hop) |

**[traceroute](term:traceroute)（Windows 为 tracert）的原理**用到类型 11：依次发送 TTL = 1、2、3… 的分组，第 n 个路由器把 TTL 减到 0 后丢弃分组并回“超时”，源主机就知道了路径上第 n 跳的地址。

`ping 192.168.1.30` 时，Wireshark 先抓到 ARP 请求和响应，再抓到 ICMP 回显请求和应答：

```viz
arp-icmp
```

**Wireshark 中的 ICMP 分组**：过滤器 `icmp`，Info 显示 `Echo (ping) request` / `Echo (ping) reply`，展开可见 Type 8 / Type 0、标识符和序号（请求和应答的序号相同，用来配对）。

---

## Task 2 路由器基本操作与[静态路由](term:static-route) {#task2}

**目的**：熟悉 Cisco [Packet Tracer](term:packet-tracer) 和路由器；学会路由器基本命令；配置静态路由。下面按任务书要求报告回答的 6 个问题逐一说明。

### （1）什么是路由器 {#what-is-router}

**[路由器](term:router)是工作在网络层的设备，连接两个或多个网络，根据[分组](term:packet)的目的 [IP 地址](term:ip-address)查[路由表](term:routing-table)，把分组从合适的[接口](term:interface)转发出去。** 它的每个接口属于一个不同的网络（如[实验拓扑](#task2-topology)中 R1 的 G0/0 属于 192.168.1.0/24，S0/0/0 属于 192.168.2.0/24）。路由器还负责建立和维护路由表（静态配置或运行路由协议），并隔离[广播](term:broadcast)。7 项主要功能见[第 5 章 路由器的主要功能](/chapter-5#router-function)。

### （2）[远程登录](term:remote-login)路由器 {#remote-login}

新路由器没有任何 IP，**第一次配置必须用[控制台](term:console)**：用 Console 线连接 PC 的串口/USB 和路由器的 Console 口，在 PC 上用终端软件（PuTTY、SecureCRT，Packet Tracer 中为 PC 的 Terminal）登录。配好接口 IP 和 [VTY](term:vty) 线路后，就可以通过网络远程登录。

| 方式 | [端口](term:port) | 特点 | [客户端](term:client)工具 |
|---|---|---|---|
| **[Telnet](term:telnet)** | [TCP](term:tcp) 23 | 明文传输，密码可被抓包看到 | Windows `telnet` 命令、PuTTY、SecureCRT、Packet Tracer PC 的 Command Prompt |
| **[SSH](term:ssh)** | TCP 22 | 加密传输，推荐使用 | Windows/Linux `ssh` 命令、PuTTY、SecureCRT、Packet Tracer 中 `ssh -l admin 192.168.1.1` |

**配置 Telnet**：

```
R1(config)# enable secret cisco123        ! 进入特权模式的密码（远程登录后执行 enable 要用）
R1(config)# line vty 0 4                  ! 进入虚拟终端线路 0–4，即最多 5 个远程会话
R1(config-line)# password telnet123       ! 远程登录密码
R1(config-line)# login                    ! 登录时检查上面的密码
R1(config-line)# end
```

**配置 SSH**（要先生成 [RSA](term:rsa) 密钥）：

```
R1(config)# hostname R1                   ! SSH 生成密钥需要非默认主机名
R1(config)# ip domain-name lab.local      ! 以及域名
R1(config)# crypto key generate rsa       ! 生成 RSA 密钥，提示时输入 1024
R1(config)# ip ssh version 2
R1(config)# username admin secret admin123  ! 本地用户名和密码
R1(config)# enable secret cisco123
R1(config)# line vty 0 4
R1(config-line)# login local              ! 使用本地用户名数据库认证
R1(config-line)# transport input ssh      ! 只允许 SSH，拒绝 Telnet
```

**验证**：在 PC 上 `telnet 192.168.1.1` 或 `ssh -l admin 192.168.1.1`，出现 `R1>` [提示符](term:prompt)即登录成功。

### （3）路由器的工作模式 {#router-modes}

提示符表示当前所在的模式，不同命令只能在对应模式下执行：

| 模式 | 提示符 | 功能 | 进入 | 退出 |
|---|---|---|---|---|
| [用户模式](term:user-exec-mode) | `Router>` | 只能查看少量信息（[ping](term:ping)、部分 show） | 登录后默认 | `exit` / `logout` |
| **[特权模式](term:privileged-exec-mode)** | `Router#` | 查看全部信息（show、debug）、保存配置、重启 | `enable` | `disable` 回用户模式 |
| **[全局配置模式](term:global-configuration-mode)** | `Router(config)#` | 修改整台设备的配置：[主机名](term:hostname)、密码、静态路由 | `configure terminal` | `exit` 或 `end` |
| **[接口配置模式](term:interface-configuration-mode)** | `Router(config-if)#` | 配置某个接口：IP、开启/[关闭](term:shutdown)、[时钟频率](term:clock-rate) | `interface g0/0` | `exit` 回全局配置 |
| [线路配置模式](term:line-configuration-mode) | `Router(config-line)#` | 配置 Console、VTY 线路：密码、登录方式 | `line vty 0 4` / `line console 0` | `exit` |
| [路由协议配置模式](term:router-configuration-mode) | `Router(config-router)#` | 配置 [RIP](term:rip)、[OSPF](term:ospf) 等路由协议 | `router rip` / `router ospf 1` | `exit` |

在任何配置模式下，`end` 或 **Ctrl+Z** 直接回到特权模式。

```mermaid
flowchart LR
    U["用户模式<br/>Router#gt;"] -- "enable" --> P["特权模式<br/>Router#"]
    P -- "disable" --> U
    P -- "configure terminal" --> G["全局配置模式<br/>Router(config)#"]
    G -- "interface g0/0" --> I["接口配置<br/>(config-if)#"]
    G -- "line vty 0 4" --> L["线路配置<br/>(config-line)#"]
    G -- "router rip / router ospf 1" --> R["路由协议配置<br/>(config-router)#"]
    I -- "exit" --> G
    L -- "exit" --> G
    R -- "exit" --> G
    G -- "exit / end / Ctrl+Z" --> P
```

### （4）配置接口 IP 地址 {#router-basic}

步骤：进入特权模式 → 全局配置模式 → 接口配置模式 → 配 IP 和掩码 → `no shutdown` 开启接口 → 保存。

```
Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# interface gigabitEthernet 0/0
R1(config-if)# ip address 192.168.1.1 255.255.255.0
R1(config-if)# no shutdown
R1(config-if)# exit
R1(config)# interface serial 0/0/0
R1(config-if)# ip address 192.168.2.1 255.255.255.0
R1(config-if)# clock rate 64000          ! 只在 DCE 端配置：由 DCE 提供串行链路时钟
R1(config-if)# no shutdown
R1(config-if)# end
R1# copy running-config startup-config
```

| 命令 | 所在模式 | 作用 |
|------|---------|------|
| `enable` | 用户模式 | 进入**特权模式** |
| `configure terminal` | 特权模式 | 进入**全局配置模式** |
| `hostname R1` | 全局配置 | 设置路由器名称 |
| `interface gigabitEthernet 0/0` | 全局配置 | 进入**接口配置** |
| `ip address 192.168.1.1 255.255.255.0` | 接口配置 | 设置接口 IP 地址和掩码 |
| `clock rate 64000` | 接口配置（[串口](term:serial-interface) [DCE](term:dce) 端） | 设置串行链路时钟频率（bps）；[DTE](term:dte) 端不配 |
| `no shutdown` | 接口配置 | 启用接口（路由器接口默认[关闭](term:shutdown)） |
| `copy running-config startup-config` | 特权模式 | 把[当前运行配置](term:running-config)保存为[启动配置](term:startup-config)，存到 [NVRAM](term:nvram)，重启后仍有效 |

串口哪端是 DCE，由连接的线缆决定，用 `show controllers serial 0/0/0` 查看。常见错误：配了 IP 忘记 `no shutdown`，接口显示 administratively down；DCE 端没配 `clock rate`，串口 protocol 一直是 down；没有保存，重启后配置丢失。

### （5）用 [show 命令](term:show-command)查看信息 {#show-commands}

`show` 命令在特权模式下执行：

| 查看什么 | 命令 | 输出要点 |
|---|---|---|
| 路由器信息 | `show version` | [IOS](term:ios) 版本、型号、运行时间、内存、接口数量、配置寄存器 |
| | `show running-config` | 内存中正在生效的配置 |
| | `show startup-config` | NVRAM 中保存的配置（开机加载） |
| | `show flash` | Flash 中的 IOS 映像文件 |
| | `show history` | 最近输入的命令 |
| 接口信息/配置 | `show ip interface brief` | 每个接口一行：IP 地址、Status、Protocol（都为 up 才能通信） |
| | `show interfaces` | 所有接口详细信息：MAC、MTU、带宽、收发计数、错误数 |
| | `show interfaces serial 0/0/0` | 某一个接口的详细信息 |
| | `show controllers serial 0/0/0` | 串口线缆类型（DCE/DTE）和时钟频率 |
| 路由表 | `show ip route` | 所有路由及来源代码（C、S、R、O） |

`show ip interface brief` 输出示例：

```
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.1.1     YES manual up                    up
Serial0/0/0            192.168.2.1     YES manual up                    up
GigabitEthernet0/1     unassigned      YES unset  administratively down down
```

### （6）手工配置路由表项 {#routing-table}

**静态路由**格式（全局配置模式）：

```
ip route <目的网络> <子网掩码> <下一跳IP 或 出接口> [管理距离]
```

| 例子 | 含义 |
|------|------|
| `ip route 192.168.3.0 255.255.255.0 192.168.2.2` | 去 192.168.3.0/24 的分组交给[下一跳](term:next-hop) 192.168.2.2 |
| `ip route 0.0.0.0 0.0.0.0 192.168.2.2` | **[默认路由](term:default-route)**：找不到更具体路由的分组都交给 192.168.2.2 |
| `no ip route 192.168.3.0 255.255.255.0 192.168.2.2` | 删除这条静态路由 |

`show ip route` 中每行开头的代码表示路由来源：

| 代码 | 来源 | 默认管理距离 |
|------|------|-------------|
| **C** | **[直连](term:directly-connected)**：接口配置了 IP 并 up 后自动出现 | 0 |
| **S** | **静态**路由（`S*` 表示默认路由） | 1 |
| **R** | RIP | 120 |
| **O** | OSPF | 110 |
| **B** | BGP | 20（外部 BGP） |

**[管理距离](term:administrative-distance)**表示路由来源的可信度，越小越优先。同一目的网络从多个来源学到时，路由器选管理距离最小的。路由表中 `[1/0]` 表示 [管理距离/[度量值](term:metric)]。静态路由的原理与优缺点见[第 5 章 静态路由](/chapter-5#static-routing)。

### 实验[拓扑](term:network-topology)与地址规划 {#task2-topology}

任务书拓扑：每侧若干[工作站](term:workstation)接一台[交换机](term:switch)，交换机接路由器，R1 和 R2 之间是串行链路。给定 3 个 [C 类网络](term:c-class-network) 192.168.1.0、192.168.2.0、192.168.3.0，规划如下：

| 网络 | 用途 | 设备与接口 | IP 地址 / 掩码 | [默认网关](term:default-gateway) |
|---|---|---|---|---|
| 192.168.1.0/24 | R1 一侧[局域网](term:lan) | R1 G0/0 | 192.168.1.1 / 255.255.255.0 | — |
| | | PC1 | 192.168.1.10 / 255.255.255.0 | 192.168.1.1 |
| | | PC2 | 192.168.1.11 / 255.255.255.0 | 192.168.1.1 |
| 192.168.2.0/24 | R1–R2 串行链路 | R1 S0/0/0（DCE） | 192.168.2.1 / 255.255.255.0 | — |
| | | R2 S0/0/0（DTE） | 192.168.2.2 / 255.255.255.0 | — |
| 192.168.3.0/24 | R2 一侧局域网 | R2 G0/0 | 192.168.3.1 / 255.255.255.0 | — |
| | | PC3 | 192.168.3.10 / 255.255.255.0 | 192.168.3.1 |
| | | PC4 | 192.168.3.11 / 255.255.255.0 | 192.168.3.1 |

规划原则：PC 的默认网关 = 本网段路由器接口的地址；同一条链路两端的接口在同一网段；交换机只做二层转发，不需要配 IP。

**R1 完整配置**：

```
Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# interface g0/0
R1(config-if)# ip address 192.168.1.1 255.255.255.0
R1(config-if)# no shutdown
R1(config-if)# interface s0/0/0
R1(config-if)# ip address 192.168.2.1 255.255.255.0
R1(config-if)# clock rate 64000
R1(config-if)# no shutdown
R1(config-if)# exit
R1(config)# ip route 192.168.3.0 255.255.255.0 192.168.2.2
R1(config)# end
R1# copy running-config startup-config
```

**R2 完整配置**：

```
Router> enable
Router# configure terminal
Router(config)# hostname R2
R2(config)# interface g0/0
R2(config-if)# ip address 192.168.3.1 255.255.255.0
R2(config-if)# no shutdown
R2(config-if)# interface s0/0/0
R2(config-if)# ip address 192.168.2.2 255.255.255.0
R2(config-if)# no shutdown
R2(config-if)# exit
R2(config)# ip route 192.168.1.0 255.255.255.0 192.168.2.1
R2(config)# end
R2# copy running-config startup-config
```

每台路由器只**直连**两个网络，对端局域网必须靠静态路由才能到达。**两个方向都要配**：只配 R1 时，PC1 的请求能到 PC4，但 PC4 的应答在 R2 找不到回 192.168.1.0 的路由，ping 仍然失败。

**R1 的路由表**：

```
R1# show ip route
Codes: C - connected, S - static, R - RIP, O - OSPF
C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
C    192.168.2.0/24 is directly connected, Serial0/0/0
S    192.168.3.0/24 [1/0] via 192.168.2.2
```

点击播放观察 PC1 → PC4 一路上每台设备做什么；切换按钮可以看同一拓扑在 Task 3 中用 RIP、OSPF 学到的路由：

```viz
lab-topology
```

**验证**：在 PC1 的命令提示符执行 `ping 192.168.3.11`，收到 Reply 即连通（第一个包可能因 [ARP](term:arp) 而超时）；`tracert 192.168.3.11` 应依次显示 192.168.1.1、192.168.2.2、192.168.3.11 三跳。

---

## Task 3 [动态路由](term:dynamic-routing) {#task3}

### 动态路由配置 {#dynamic-routing}

**目的**：配置 [RIP](term:rip) 和 [OSPF](term:ospf)，让[路由器](term:router)自动交换路由信息，[拓扑](term:network-topology)变化时自动更新。拓扑和地址规划与 [Task 2](#task2-topology) 相同。先删除 Task 2 的[静态路由](term:static-route)，否则静态路由（[管理距离](term:administrative-distance) 1）比 RIP（120）和 OSPF（110）优先，[路由表](term:routing-table)里看不到动态学到的路由：

```
R1(config)# no ip route 192.168.3.0 255.255.255.0 192.168.2.2
R2(config)# no ip route 192.168.1.0 255.255.255.0 192.168.2.1
```

### RIP 配置 {#rip-config}

**RIP** 是距离向量协议：以**跳数**为度量，每 30 秒把整张路由表发给[邻居](term:neighbor)，最大 15 跳，16 表示不可达。原理见[第 5 章 RIP](/chapter-5#dv-rip)。

`network` 后面写**本路由器[直连](term:directly-connected)的网络**：

```
R1(config)# router rip
R1(config-router)# version 2
R1(config-router)# network 192.168.1.0
R1(config-router)# network 192.168.2.0
R1(config-router)# no auto-summary

R2(config)# router rip
R2(config-router)# version 2
R2(config-router)# network 192.168.2.0
R2(config-router)# network 192.168.3.0
R2(config-router)# no auto-summary
```

| 命令 | 作用 |
|------|------|
| `router rip` | 启动 RIP，进入[路由协议配置模式](term:router-configuration-mode) |
| `version 2` | 使用 [RIPv2](term:ripv2)（无类路由，更新中带[子网掩码](term:subnet-mask)，用组播 224.0.0.9 发送） |
| `network 192.168.1.0` | 宣告直连网络：属于该网络的[接口](term:interface)发送和接收 RIP 更新，并通告这个网络 |
| `no auto-summary` | 关闭[自动汇总](term:auto-summary)，按实际子网通告，避免按 A/B/C 类边界汇总后出错 |

配置完成后 R1 的路由表出现 `R 192.168.3.0/24 [120/1] via 192.168.2.2`：管理距离 120，跳数 1。

### OSPF 配置 {#ospf-config}

**OSPF** 是链路状态协议：每台路由器把链路状态通告 LSA 泛洪给[区域](term:area)内所有路由器，各自用 Dijkstra 计算最短路径，度量是基于带宽的**代价**。原理见[第 5 章 OSPF](/chapter-5#ls-ospf)。

```
R1(config)# router ospf 1
R1(config-router)# network 192.168.1.0 0.0.0.255 area 0
R1(config-router)# network 192.168.2.0 0.0.0.255 area 0

R2(config)# router ospf 1
R2(config-router)# network 192.168.2.0 0.0.0.255 area 0
R2(config-router)# network 192.168.3.0 0.0.0.255 area 0
```

QA 文档中的写法（串行链路用 /30 子网 10.0.0.0）：

```
R1(config)# router ospf 1
R1(config-router)# network 192.168.1.0 0.0.0.255 area 0
R1(config-router)# network 10.0.0.0 0.0.0.3 area 0
```

- `router ospf 1`：启动 OSPF，`1` 是本路由器上的[进程号](term:process-id)，只在本地有效，两台路由器可以不同。
- `network <网络> <通配符掩码> area <区域号>`：把匹配的接口放进指定区域。`area 0` 是**[骨干区域](term:backbone-area)**，相邻路由器的区域号必须一致。
- **[通配符掩码](term:wildcard-mask)** = 255.255.255.255 − 子网掩码，0 位表示“必须匹配”，1 位表示“不关心”。

| 子网掩码 | 前缀 | 通配符掩码 |
|----------|------|-----------|
| 255.255.255.0 | /24 | 0.0.0.255 |
| 255.255.255.252 | /30 | 0.0.0.3 |
| 255.255.0.0 | /16 | 0.0.255.255 |

**例**：`network 10.0.0.0 0.0.0.3 area 0` 匹配 10.0.0.0–10.0.0.3，也就是 10.0.0.0/30 这条点对点链路。

配置完成后 R1 的路由表出现 `O 192.168.3.0/24 [110/65] via 192.168.2.2`：管理距离 110，代价 65 = 串口 64（$10^8 / 1.544\text{ Mbps}$ 取整）+ R2 的 G0/0 接口 1。

### [测试与确认](term:testing-and-confirmation) {#testing}

| 命令 | 在哪执行 | 正确结果 |
|---|---|---|
| `ping 192.168.3.11` | PC1 | 收到 Reply from 192.168.3.11 |
| `tracert 192.168.3.11` | PC1 | 依次经过 192.168.1.1 → 192.168.2.2 → 192.168.3.11 |
| `show ip route` | R1 / R2 | 出现对端[局域网](term:lan)的路由：RIP 为 `R`，OSPF 为 `O` |
| `show ip protocols` | R1 / R2 | 显示正在运行的协议、宣告的网络、路由信息来源（邻居地址） |
| `show ip rip database` | R1 / R2 | RIP 学到的全部网络 |
| `show ip ospf neighbor` | R1 / R2 | 对端路由器状态为 **FULL**，表示邻接关系已建立 |
| `debug ip rip` | R1 / R2 | 每 30 秒显示一次 RIP 更新的发送（sending）和接收（received）；`undebug all` 关闭 |
| `debug ip ospf events` | R1 / R2 | 显示 Hello 收发、邻居状态变化等 OSPF 事件 |

排错顺序：先 `show ip interface brief` 确认接口都是 up/up，再用 `ping` 测相邻接口，最后看路由表里有没有对端网络。

---

## Task 4 [Socket 编程](term:socket-programming) {#task4}

**要求**：用 **C 或 C++**，在 Linux 或 Windows 上实现一个**类似 [FTP](term:ftp) 的[客户端](term:client)和[服务器](term:server)**，完成文件传输的基本功能，并现场演示：

- 列出文件/目录
- 切换工作目录
- 下载文件
- 上传文件
- 创建/删除文件和目录

**不能使用高层封装的 Socket**（如 Java 类库、MFC），必须直接调用 `socket.h`（Linux）或 `winsock.h`（Windows）。报告中要解释程序设计和 `socket.h` / `winsock.h` 的用法。参考书：《UNIX Network Programming》（Richard Stevens）等。

**[套接字](term:socket)**是两台机器之间通信的端点，由 **[IP 地址](term:ip-address) + [端口](term:port)号** 标识。一条 [TCP](term:tcp) 连接由两端的套接字唯一确定。

### C 语言套接字 [API](term:api) {#socket-api}

**地址结构**：

```c
struct sockaddr_in addr;
addr.sin_family = AF_INET;                        // IPv4
addr.sin_port = htons(2121);                      // 端口，主机字节序 → 网络字节序（大端）
inet_pton(AF_INET, "192.168.1.10", &addr.sin_addr); // 点分十进制 → 32 位二进制地址
// 旧写法：addr.sin_addr.s_addr = inet_addr("192.168.1.10");
// 服务器监听所有网卡：addr.sin_addr.s_addr = htonl(INADDR_ANY);
```

`htons` / `htonl` 把整数转成[网络字节序](term:network-byte-order)（[大端](term:big-endian)），`ntohs` / `ntohl` 反向转换。不同 CPU [字节序](term:byte-order)可能不同，端口、长度等多字节整数在网络上传输前都要转换。

**调用顺序**：

| 步骤 | 服务器 | 客户端 | 对应的 TCP 行为 |
|---|---|---|---|
| 1 | `socket(AF_INET, SOCK_STREAM, 0)` 创建[监听](term:listen)套接字 | `socket(...)` | — |
| 2 | `bind()` [绑定](term:bind) IP 和端口 | — | — |
| 3 | `listen(fd, 5)` 进入 LISTEN | — | — |
| 4 | `accept()` 阻塞等待并[接受](term:accept)连接，返回**新的已连接套接字** | `connect()` 发起[连接](term:connect) | [三次握手](term:three-way-handshake) |
| 5 | `recv()` / `send()` 循环 | `send()` / `recv()` 循环 | 数据段与 [ACK](term:ack) |
| 6 | `close()` | `close()` | 四次挥手 |

`recv`（[接收](term:recv)）返回 0 表示对方已[关闭](term:close)连接；返回 −1 表示出错。

**Windows（[Winsock](term:winsock)：winsock.h / winsock2.h）的差别**：

| 项目 | Linux `socket.h` | Windows `winsock2.h` |
|---|---|---|
| 初始化 | 不需要 | 先调用 `WSAStartup(MAKEWORD(2,2), &wsa)`，结束时 `WSACleanup()` |
| 套接字类型 | `int` | `SOCKET`，失败返回 `INVALID_SOCKET` |
| 关闭 | `close(fd)` | `closesocket(s)` |
| 错误码 | `errno` | `WSAGetLastError()` |
| 链接 | 不需要额外库 | 链接 `ws2_32.lib`（MinGW：`-lws2_32`） |

其余函数（`bind`、`listen`、`accept`、`connect`、`send`、`recv`、`htons`）用法相同。

### 类 FTP 程序设计 {#ftp-design}

程序在一条 TCP 连接上运行一个**自定义的[应用层协议](term:application-layer-protocol)**：客户端发一行文本命令，服务器执行后回一行[状态码](term:status-code)，需要传文件时再跟上数据。

| 命令 | 服务器动作 | 应答 |
|---|---|---|
| `LIST` | `opendir` / `readdir` 读当前目录 | `200` + 文件列表 |
| `CD <dir>` | `chdir(dir)` | `200 ok` 或 `550 fail` |
| `GET <file>` | 打开文件，先发 8 字节文件长度，再循环发内容 | `150 ok` + 长度 + 数据，或 `550 not found` |
| `PUT <file>` | 先收长度，再按长度收满写入文件 | `200 saved` |
| `MKDIR <dir>` / `RMDIR <dir>` | `mkdir` / `rmdir` | `200` 或 `550` |
| `DEL <file>` | `remove` | `200` 或 `550` |
| `QUIT` | 结束这个客户端的命令循环，`close` | — |

**设计要点**：

1. **[消息分界](term:message-framing)**：TCP 是**[字节流](term:byte-stream)**，不保留消息边界。一次 `send` 的数据可能被对方分几次 `recv` 收到，几次 `send` 也可能被一次收到。所以命令以 `\n` 结尾；文件数据前先发一个固定 8 字节的**[长度头](term:length-header)**，接收方按长度收满为止。
2. **收发要循环**：`send` 可能只发出一部分，`recv` 可能只收到一部分，都要写成循环（下面代码中的 `send_all` / `recv_all`）。
3. **状态码**：沿用 FTP 风格，2xx 成功，1xx 表示后面还有数据，5xx 失败，客户端据此判断是否继续接收。
4. **服务器主循环**：`accept` 得到一个客户端后进入命令循环，直到 `QUIT` 或 `recv` 返回 0，再回到 `accept`。要同时服务多个客户端，可以对每个连接 `fork()` 或创建线程。

```viz
ftp-session
```

**最简代码骨架**（Linux C，演示 GET 和 CD 的完整路径，已用 `gcc -Wall` 编译并实测传输 2500 字节文件）：

服务器 `server.c`：

```c
#include <stdio.h>
#include <string.h>
#include <stdint.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>

/* 发送 len 字节，直到全部发完（send 可能只发出一部分） */
static int send_all(int fd, const void *buf, size_t len) {
    const char *p = buf;
    while (len > 0) {
        ssize_t n = send(fd, p, len, 0);
        if (n <= 0) return -1;
        p += n; len -= (size_t)n;
    }
    return 0;
}

static void do_get(int conn, const char *name) {
    FILE *fp = fopen(name, "rb");
    if (!fp) { send_all(conn, "550 not found\n", 14); return; }
    fseek(fp, 0, SEEK_END);
    uint64_t size = (uint64_t)ftell(fp);
    rewind(fp);
    send_all(conn, "150 ok\n", 7);
    uint32_t hdr[2] = { htonl((uint32_t)(size >> 32)), htonl((uint32_t)size) };
    send_all(conn, hdr, sizeof hdr);                 /* 8 字节长度头 */
    char buf[1024];
    size_t n;
    while ((n = fread(buf, 1, sizeof buf, fp)) > 0)  /* 再发文件内容 */
        send_all(conn, buf, n);
    fclose(fp);
}

int main(void) {
    int lfd = socket(AF_INET, SOCK_STREAM, 0);       /* 1 socket */
    struct sockaddr_in addr = {0};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(2121);                     /* 端口转网络字节序 */
    addr.sin_addr.s_addr = htonl(INADDR_ANY);
    bind(lfd, (struct sockaddr *)&addr, sizeof addr); /* 2 bind */
    listen(lfd, 5);                                  /* 3 listen */
    for (;;) {
        int conn = accept(lfd, NULL, NULL);          /* 4 accept：三次握手完成 */
        char cmd[256];
        ssize_t n;
        while ((n = recv(conn, cmd, sizeof cmd - 1, 0)) > 0) { /* 5 命令循环 */
            cmd[n] = '\0';
            cmd[strcspn(cmd, "\r\n")] = '\0';
            if (strncmp(cmd, "GET ", 4) == 0) do_get(conn, cmd + 4);
            else if (strncmp(cmd, "CD ", 3) == 0) {
                const char *r = chdir(cmd + 3) == 0 ? "200 ok\n" : "550 fail\n";
                send_all(conn, r, strlen(r));
            }
            else if (strcmp(cmd, "QUIT") == 0) break;
            else send_all(conn, "500 unknown\n", 12);
        }
        close(conn);                                 /* 6 close：四次挥手 */
    }
}
```

客户端 `client.c`（下载一个文件）：

```c
#include <stdio.h>
#include <string.h>
#include <stdint.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>

/* 收满 len 字节：TCP 是字节流，一次 recv 可能只收到一部分 */
static int recv_all(int fd, void *buf, size_t len) {
    char *p = buf;
    while (len > 0) {
        ssize_t n = recv(fd, p, len, 0);
        if (n <= 0) return -1;
        p += n; len -= (size_t)n;
    }
    return 0;
}

/* 读一行状态码，如 "150 ok\n" */
static int recv_line(int fd, char *line, size_t max) {
    size_t i = 0;
    while (i + 1 < max && recv(fd, line + i, 1, 0) == 1)
        if (line[i++] == '\n') break;
    line[i] = '\0';
    return (int)i;
}

int main(int argc, char *argv[]) {
    if (argc < 3) { fprintf(stderr, "usage: %s <server_ip> <file>\n", argv[0]); return 1; }
    int fd = socket(AF_INET, SOCK_STREAM, 0);             /* 1 socket */
    struct sockaddr_in srv = {0};
    srv.sin_family = AF_INET;
    srv.sin_port = htons(2121);
    inet_pton(AF_INET, argv[1], &srv.sin_addr);           /* 点分十进制 → 32 位地址 */
    if (connect(fd, (struct sockaddr *)&srv, sizeof srv) < 0) { /* 2 connect：三次握手 */
        perror("connect");                                /* refused / timed out */
        return 1;
    }
    char cmd[256], line[64];
    snprintf(cmd, sizeof cmd, "GET %s\n", argv[2]);
    send(fd, cmd, strlen(cmd), 0);                        /* 3 发送命令 */
    recv_line(fd, line, sizeof line);
    if (strncmp(line, "150", 3) != 0) { printf("server: %s", line); close(fd); return 1; }
    uint32_t hdr[2];
    recv_all(fd, hdr, sizeof hdr);                        /* 4 先收 8 字节长度头 */
    uint64_t size = ((uint64_t)ntohl(hdr[0]) << 32) | ntohl(hdr[1]);
    FILE *fp = fopen(argv[2], "wb");
    char buf[1024];
    for (uint64_t got = 0; got < size; ) {                /* 5 按长度收满文件 */
        size_t want = size - got < sizeof buf ? (size_t)(size - got) : sizeof buf;
        ssize_t n = recv(fd, buf, want, 0);
        if (n <= 0) break;
        fwrite(buf, 1, (size_t)n, fp);
        got += (uint64_t)n;
    }
    fclose(fp);
    send(fd, "QUIT\n", 5, 0);
    close(fd);                                            /* 6 close：发 FIN */
    printf("received %llu bytes\n", (unsigned long long)size);
    return 0;
}
```

编译运行：`gcc -o server server.c && ./server`，另一个终端 `gcc -o client client.c && ./client 127.0.0.1 report.pdf`。服务器不存在该文件时回 `550 not found`。用 [Wireshark](term:wireshark) 过滤 `tcp.port == 2121` 可以看到握手、命令、长度头、数据和挥手。

### QA 文档中的 Python 套接字示例 {#socket}

Review 2026 QA 文档用 Python 说明套接字调用顺序，与 C API 一一对应。

TCP 服务器：

```python
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)   # IPv4 + TCP
s.bind(('0.0.0.0', 8080))      # 绑定本机所有地址的 8080 端口
s.listen(5)                     # 进入 LISTEN，最多排队 5 个连接
conn, addr = s.accept()         # 阻塞等待，三次握手完成后返回新套接字
data = conn.recv(1024)          # 接收最多 1024 字节
conn.send(b'Hello Client')
conn.close()
```

TCP 客户端：

```python
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.connect(('server_ip', 8080))  # 发起三次握手
s.send(b'Hello Server')
data = s.recv(1024)
s.close()                        # 发送 FIN，开始四次挥手
```

套接字调用与 TCP 报文的对应关系：

```mermaid
sequenceDiagram
    participant C as 客户端
    participant S as 服务器
    Note over S: socket() → bind() → listen()
    Note over S: accept() 阻塞等待
    Note over C: socket()
    C->>S: connect() 发出 SYN
    S->>C: SYN + ACK
    C->>S: ACK（connect 返回）
    Note over S: accept() 返回 conn
    C->>S: send(b'Hello Server')
    S->>C: conn.send(b'Hello Client')
    C->>S: close() 发出 FIN
    S->>C: ACK
    S->>C: conn.close() 发出 FIN
    C->>S: ACK
```

**[UDP](term:udp) 套接字**：

- 使用[数据报套接字](term:sock-dgram) `socket.SOCK_DGRAM`（C 中为 `SOCK_DGRAM`）代替[流式套接字](term:sock-stream) `SOCK_STREAM`。
- 不需要建立连接：没有 `listen()`、`accept()`、`connect()`。
- 用 `sendto(data, (ip, port))` [发送](term:send)，每次指明目的地址；用 `recvfrom(1024)` 接收，同时得到对方地址。

```python
# UDP 服务器
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.bind(('0.0.0.0', 9090))
data, addr = s.recvfrom(1024)
s.sendto(b'Hi', addr)

# UDP 客户端
c = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
c.sendto(b'Hello', ('server_ip', 9090))
data, addr = c.recvfrom(1024)
```

用 Wireshark 抓包对比：TCP 程序能看到握手、数据、挥手三组报文；UDP 程序只有数据报本身。
