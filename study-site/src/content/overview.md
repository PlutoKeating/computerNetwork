> 🎯 本页列出全部考点，来源：复习课 PPT（Review-2026-DS.pptx）、配套问答文档（Review_2026_IFT_Complete_QA.docx）、3 次课堂小测（Cha2-quiz、Cha3-quiz、Cha4-5-quiz）和实验指导书（Labs-2026.pdf，实验内容必考）。每一行链接到站内讲解位置，逐行点开、逐行打勾即可完成一轮复习。

复习顺序建议：先过一遍下方各章表格，确认每个考点都能用自己的话说出来；再做 [课堂小测真题](#quiz-items) 和 [计算公式速查](#formulas) 里的计算题；最后看 [实验课考点](#lab-items)。

## 第1章 计算机网络概论 Introduction {#ch1-items}

| 考点（PPT 原文） | 讲解位置 |
|---|---|
| What is computer network? 什么是[计算机网络](term:computer-network) | [1.1](/chapter-1#what-is-network) |
| Network category: LAN/MAN/WAN 网络分类 | [1.2](/chapter-1#network-category) |
| Topology [拓扑结构](term:topology)（总线/[星型](term:star-topology)/[环型](term:ring-topology)/网状/[树型](term:tree-topology)） | [1.3](/chapter-1#topology) |
| Reference model [参考模型](term:reference-model)（OSI 七层） | [1.4](/chapter-1#reference-model) |
| TCP/IP VS. OSI | [1.5](/chapter-1#tcpip-vs-osi) |
| Benefits of layered structure [分层结构](term:layered-structure)的优点 | [1.6](/chapter-1#layer-benefits) |
| PDU names 各层 PDU 名称 | [1.7](/chapter-1#pdu) |
| Service VS. Protocol [服务](term:service)与[协议](term:protocol) | [1.8](/chapter-1#service-vs-protocol) |
| PPT 第 3 页 DLL & NL 示意图（[逐跳](term:hop-to-hop)与[端到端](term:end-to-end)） | [1.9 动画](/chapter-1#dll-vs-nl)、[5.1 小结](/chapter-5#dll-nl-summary) |

## 第2章 物理层 Physical Layer {#ch2-items}

| 考点（PPT 原文） | 讲解位置 |
|---|---|
| Bandwidth – Fourier Series [带宽](term:bandwidth)与[傅里叶级数](term:fourier-series) | [2.1](/chapter-2#fourier) |
| Hz and bps (why?) | [2.2](/chapter-2#hz-bps) |
| Cutoff frequency [截止频率](term:cutoff-frequency) | [2.3](/chapter-2#cutoff) |
| Nyquist theorem [奈奎斯特定理](term:nyquist-theorem) | [2.4](/chapter-2#nyquist) |
| Shannon theory [香农定理](term:shannon-theory)（含 $SNR_{dB}=10\log_{10}(S/N)$） | [2.5](/chapter-2#shannon) |
| UTP v.s. Coaxial cable [非屏蔽双绞线](term:utp)与[同轴电缆](term:coaxial-cable) | [2.6](/chapter-2#utp-coax) |
| Copper wire v.s. Optical Fiber [铜线](term:copper-wire)与[光纤](term:optical-fiber) | [2.7](/chapter-2#copper-fiber) |
| Understand modem [调制解调器](term:modem) | [2.8](/chapter-2#modem) |
| Amplitude / Frequency / Phase modulation [幅度调制](term:am)/[频率调制](term:fm)/[相位调制](term:pm) | [2.9](/chapter-2#am-fm-pm) |
| QPSK [正交相移键控](term:qpsk) | [2.10](/chapter-2#qpsk) |
| QAM16/64 [正交幅度调制](term:qam) | [2.11](/chapter-2#qam) |
| Baud rate / data rate [波特率](term:baud-rate)与[数据速率](term:data-rate) | [2.12](/chapter-2#baud-rate) |
| Master trunk multiplex technology 主干[复用](term:multiplexing)技术 | [2.13](/chapter-2#multiplexing) |
| Frequency Division Multiplexing [频分复用](term:fdm) | [2.13 FDM](/chapter-2#fdm) |
| Time Division Multiplexing [时分复用](term:tdm) | [2.13 TDM](/chapter-2#tdm) |
| Circuit switching, message switching and packet switching | [2.14](/chapter-2#switching) |
| Mobile-phone system [移动电话系统](term:mobile-phone-system) | [2.15](/chapter-2#mobile) |
| Code division multiple Access (CDMA) [码分多址](term:cdma) | [2.16](/chapter-2#cdma) |

## 第3章 数据链路层 Data Link Layer {#ch3-items}

| 考点（PPT 原文） | 讲解位置 |
|---|---|
| Master framing：[字符计数法](term:character-count) / [带字符填充的首尾界符法](term:byte-stuffing) / [带位填充的首尾标志法](term:bit-stuffing) / [物理层编码违例法](term:physical-layer-coding-violations) | [3.1](/chapter-3#framing) |
| Master error detection and correction [差错检测](term:error-detection)与纠正 | [3.2](/chapter-3#error-control) |
| Hamming distance (definition) [汉明距离](term:hamming-distance) | [3.2](/chapter-3#hamming-distance) |
| 检测 d 个错误需距离 d+1，纠正 d 个错误需距离 2d+1 | [3.2](/chapter-3#distance-rules) |
| Error correction: hamming code [海明码](term:hamming-code) | [3.3](/chapter-3#hamming-code) |
| Correct one bit error：$m+r+1\le 2^r$ | [3.3](/chapter-3#correct-one-bit) |
| Error detection: Parity、CRC | [3.4](/chapter-3#parity-crc) |
| 6 个基本[协议](term:protocol)：Utopia / Stop and wait / Channel with noise / One-bit sliding window / Go back n / Selective repeat | [3.5](/chapter-3#dll-protocols) |
| Line utilization rate [线路利用率](term:line-utilization-rate) | [3.6](/chapter-3#utilization) |
| simplex -> duplex [单工](term:simplex)到[双工](term:full-duplex) | [3.7](/chapter-3#duplex) |
| piggybacking [捎带确认](term:piggybacking) | [3.8](/chapter-3#piggybacking) |
| Sliding window [滑动窗口](term:sliding-window) | [3.9](/chapter-3#sliding-window) |
| Window size restrictions [窗口大小](term:window-size)限制（[发送窗口](term:sending-window) / [接收窗口](term:receiving-window)） | [3.10](/chapter-3#window-size) |

## 第4章 MAC 子层 MAC Sublayer {#ch4-items}

| 考点（PPT 原文） | 讲解位置 |
|---|---|
| Multiple Access Protocols [多路访问协议](term:multiple-access-protocols) | [4.1](/chapter-4#multiple-access) |
| ALOHA：Pure ALOHA / Slotted ALOHA | [4.2](/chapter-4#aloha)、[纯ALOHA](/chapter-4#pure-aloha)、[时隙ALOHA](/chapter-4#slotted-aloha) |
| 1-persistent / nonpersistent / p-persistent CSMA | [4.3](/chapter-4#csma) |
| CSMA/CD [带冲突检测的CSMA](term:csma-cd) | [4.4](/chapter-4#csma-cd) |
| Ethernet and IEEE 802.3 | [4.5](/chapter-4#ethernet) |
| Manchester Encoding（PPT 第 14 页波形图、±0.85 V） | [4.6](/chapter-4#manchester) |
| Differences in frame format [帧格式](term:frame-format)差异 | [4.7](/chapter-4#frame-format) |
| MAC address（PPT 第 15 页 OUI 格式图） | [4.8](/chapter-4#mac-address) |
| Min frame length / max distance [最小帧长度](term:minimum-frame-length) / [最大距离](term:maximum-distance) | [4.9](/chapter-4#min-frame) |
| Flooding [泛洪](term:flooding) | [4.10](/chapter-4#flooding) |
| Backward learning [反向学习](term:backward-learning) | [4.11](/chapter-4#backward-learning) |

## 第5章 网络层 Network Layer {#ch5-items}

| 考点（PPT 原文） | 讲解位置 |
|---|---|
| Main function of router [路由器](term:router)的主要功能（含 PPT 第 2 页[路由](term:routing)示意图） | [5.1](/chapter-5#router-function) |
| Routing Protocol：IGP（DV:RIP, LS:OSPF）、BGP | [5.2](/chapter-5#routing-protocol) |
| Routed Protocol：[IPv4](term:ipv4)、[IPv6](term:ipv6) | [5.3](/chapter-5#routed-protocol) |
| Routing algorithm：静态（Dijkstra、flooding）/ 动态（DV-RIP、LS-OSPF、BGP） | [5.4](/chapter-5#routing-algorithm) |
| Static routing algorithm [静态路由算法](term:static-routing-algorithm) | [5.5](/chapter-5#static-routing) |
| Dijkstra [迪杰斯特拉算法](term:dijkstra) | [5.6](/chapter-5#dijkstra) |
| Flooding [泛洪](term:flooding)（[路由算法](term:routing-algorithm)） | [5.7](/chapter-5#flooding) |
| DV - RIP [距离向量](term:dv) | [5.8](/chapter-5#dv-rip) |
| LS - OSPF [链路状态](term:ls) | [5.9](/chapter-5#ls-ospf) |
| BGP [边界网关协议](term:bgp) | [5.10](/chapter-5#bgp)、[三者对比](/chapter-5#protocol-compare) |
| Learn IP | [5.12](/chapter-5#learn-ip) |
| IP packet format IP [分组](term:packet)格式 | [5.13](/chapter-5#ip-packet-format) |
| IP address and it's classification [IP 地址](term:ip-address)及其分类 | [5.14](/chapter-5#ip-class) |
| Reserved IPv4 address 保留 IPv4 地址 | [5.15](/chapter-5#reserved-ip) |
| Subneting [子网划分](term:subnetting) | [5.16](/chapter-5#subnetting) |
| CIDR、NAT | [5.17 CIDR](/chapter-5#cidr)、[5.18 NAT](/chapter-5#nat) |
| IPv6 address | [5.19](/chapter-5#ipv6-address) |
| Advantage of IPv6 | [5.20](/chapter-5#ipv6-advantage) |
| Differences with IPv4 | [5.21](/chapter-5#ipv6-vs-ipv4) |
| Migration from v4 to v6 | [5.22](/chapter-5#ipv6-migration) |

## 第6章 传输层 Transport Layer {#ch6-items}

| 考点（PPT 原文） | 讲解位置 |
|---|---|
| TCP（[服务](term:service)、特性、[头部](term:header)） | [6.2](/chapter-6#tcp)、[特性](/chapter-6#tcp-features)、[头部](/chapter-6#tcp-header) |
| TCP [三次握手](term:three-way-handshake) / [四次挥手](term:four-way-handshake) | [三次握手](/chapter-6#three-way-handshake)、[四次挥手](/chapter-6#four-way-handshake) |
| TCP [序列号](term:sequence-number)与[确认号](term:acknowledgment-number) | [序列号与确认号](/chapter-6#seq-ack) |
| TCP [滑动窗口](term:sliding-window)[流量控制](term:flow-control) | [流量控制](/chapter-6#flow-control) |
| TCP [拥塞控制](term:congestion-control)（[慢启动](term:slow-start)、[拥塞避免](term:congestion-avoidance)、[快速重传](term:fast-retransmit)、[快速恢复](term:fast-recovery)） | [拥塞控制](/chapter-6#congestion-control) |
| UDP | [6.3](/chapter-6#udp)、[TCP 与 UDP 对比](/chapter-6#tcp-vs-udp) |
| Pseudo-head [伪头部](term:pseudo-header) | [6.4](/chapter-6#pseudo-header)、[校验和计算](/chapter-6#checksum) |

## 第7章 应用层 Application Layer {#ch7-items}

| 考点（PPT 原文） | 讲解位置 |
|---|---|
| DNS：作用与[端口](term:port) | [7.1](/chapter-7#dns)、[端口](/chapter-7#dns-port) |
| DNS 层次结构 | [7.2](/chapter-7#dns-hierarchy) |
| DNS 解析过程（[递归查询](term:recursive-query) / [迭代查询](term:iterative-query)） | [7.3](/chapter-7#dns-resolution) |
| DNS 记录类型 | [7.4](/chapter-7#dns-records) |

## 课堂小测真题 Quizzes {#quiz-items}

| 小测题目 | 考点 | 题解 |
|---|---|---|
| Cha2-1：10 kHz [信道](term:channel)达到 300 kbps 的最低[信噪比](term:snr)（dB） | 香农定理反算 | [第2章小测](/chapter-2#quiz) |
| Cha2-2：100 kHz、S/N = 255 的容量与所需电平数 | 香农 + 奈奎斯特 | [第2章小测](/chapter-2#quiz) |
| Cha2-3：28 kbaud、16-QAM 的比特率 | 波特率与数据速率 | [第2章小测](/chapter-2#quiz) |
| Cha2-4：QAM-64 的信号数，4 kbps 对应的[波特率](term:baud-rate) | QAM | [第2章小测](/chapter-2#quiz) |
| Cha2-5：CDMA 站 P 码片 `0100 0010` 的解码 | 码分多址 | [第2章小测](/chapter-2#quiz) |
| Cha3-1：[字符计数法](term:character-count)切分 `03 CA 93 04 30 01 3C` | 帧定界 | [第3章小测](/chapter-3#quiz) |
| Cha3-2：[位填充](term:bit-stuffing)的还原（去填充） | 帧定界 | [第3章小测](/chapter-3#quiz) |
| Cha3-3：[海明码](term:hamming-code) `1011010` 是否正确 | 海明码 | [第3章小测](/chapter-3#quiz) |
| Cha3-4：CRC，G(x) = x³ + x + 1，数据 `10110` | CRC | [第3章小测](/chapter-3#quiz) |
| Cha3-5：8 位[序列号](term:sequence-number)的[回退N](term:go-back-n) [发送窗口](term:sending-window)、[选择性重传](term:selective-repeat)[接收窗口](term:receiving-window) | 窗口大小限制 | [第3章小测](/chapter-3#quiz) |
| Cha4-1：`1010` 的曼彻斯特与[差分曼彻斯特编码](term:differential-manchester-encoding) | 曼彻斯特编码 | [第4章小测](/chapter-4#quiz) |
| Cha4-2：[网桥](term:bridge) X11 收帧后的[转发](term:forwarding)与 MAC 表更新 | 反向学习、泛洪 | [第4章小测](/chapter-4#quiz) |
| Cha4-3：200 Mbps、100 m 的 CSMA/CD [最小帧长度](term:minimum-frame-length) | 最小帧长度 | [第4章小测](/chapter-4#quiz) |
| Cha5-1：Dijkstra 求以 A 为根的[汇集树](term:sink-tree) | Dijkstra | [第5章小测](/chapter-5#quiz) |
| Cha5-2：[路由器](term:router) C 的[距离向量](term:dv)更新 | DV | [第5章小测](/chapter-5#quiz) |
| Cha5-3：172.16.20.200 的类别、[网络地址](term:network-address)、[广播地址](term:broadcast-address) | IP 分类 | [第5章小测](/chapter-5#quiz) |
| Cha5-4：202.38.197.0 借 2 位的子网数与主机数 | 子网划分 | [第5章小测](/chapter-5#quiz) |
| Cha5-5：172.20.0.0/16 的 CIDR/VLSM 分配 | CIDR/VLSM | [第5章小测](/chapter-5#quiz) |

## 实验课 Lab sessions {#lab-items}

> ⚠️ 实验内容 100% 会考。下表合并了复习 PPT 第 22 页（t1–t4）和实验指导书 Labs-2026.pdf 的全部任务与报告问题。

| 考点（PPT / 实验指导书原文） | 讲解位置 |
|---|---|
| Task 1：Learn the use of wireshark；Monitor on a particular network interface；Capture particular packets | [Wireshark 基本操作](/lab#wireshark) |
| Three-way handshake (t1)；Record an example of a successful TCP three-hand-shaking | [三次握手](/lab#three-way-handshake) |
| TCP sequence number (t1) | [TCP 序列号](/lab#tcp-seq) |
| Learn how TCP hand-shaking failure can be handled；Record an example of hand-shaking failure | [握手失败及处理](/lab#handshake-failure) |
| ARP/ICMP (t1)；Monitoring ARP packets / ICMP packets | [ARP](/lab#arp)、[ICMP](/lab#icmp) |
| Task 2 (1) What is a router | [什么是路由器](/lab#what-is-router) |
| Task 2 (2) How can we remotely log onto a router? Tools? Configuration? | [远程登录](/lab#remote-login) |
| Task 2 (3) Working modes：prompts、meaning、switching | [工作模式](/lab#router-modes) |
| Router basic conf (t2)；Task 2 (4) setting IP address on an interface | [配置接口 IP](/lab#router-basic) |
| Task 2 (5) `show` commands：router / interface information | [show 命令](/lab#show-commands) |
| Routing table conf (t2)；Task 2 (6) manually configured routing entries | [手工配置路由](/lab#routing-table) |
| Task 2 实验：3 个 [C 类网络](term:c-class-network)的地址规划与[静态路由](term:static-routing) | [拓扑与地址规划](/lab#task2-topology) |
| Dynamic routing conf (t3)；Task 3 RIP configuration | [动态路由](/lab#dynamic-routing)、[RIP 配置](/lab#rip-config) |
| Task 3 OSPF configuration | [OSPF 配置](/lab#ospf-config) |
| Task 3 Testing and confirmation | [测试与确认](/lab#testing) |
| Socket (t4)；Task 4 socket.h / winsock.h 的用法 | [C 套接字 API](/lab#socket-api)、[Python 示例](/lab#socket) |
| Task 4 类 FTP 文件传输程序的设计（列目录、切换目录、上传、下载、增删文件） | [类 FTP 程序设计](/lab#ftp-design) |

## 计算公式速查 {#formulas}

考试计算题集中在下面这些公式。每个公式右侧链接到带例题的讲解。

| 公式 | 含义 | 讲解 |
|---|---|---|
| $C = 2H\log_2 V$ | 奈奎斯特：无噪声信道最大数据速率，$H$ 为带宽，$V$ 为离散电平数 | [2.4](/chapter-2#nyquist) |
| $C = H\log_2(1+S/N)$ | 香农：有噪声信道容量 | [2.5](/chapter-2#shannon) |
| $SNR_{dB} = 10\log_{10}(S/N)$ | 30 dB 对应 $S/N = 1000$ | [2.5](/chapter-2#shannon) |
| [数据速率](term:data-rate) = [波特率](term:baud-rate) × $\log_2 M$ | QPSK 每符号 2 位，QAM16 4 位，QAM64 6 位 | [2.12](/chapter-2#baud-rate) |
| 检测 $d$ 个错：$d_{min}=d+1$；纠正 $d$ 个错：$d_{min}=2d+1$ | 汉明距离与检错/纠错能力 | [3.2](/chapter-3#distance-rules) |
| $m + r + 1 \le 2^r$ | 海明码纠正 1 位错所需校验位数 $r$ | [3.3](/chapter-3#correct-one-bit) |
| $U = \dfrac{T_{frame}}{T_{frame} + 2T_{prop}}$ | 停等协议线路利用率 | [3.6](/chapter-3#utilization) |
| $U = \min\left(1, \dfrac{W\cdot T_{frame}}{T_{frame} + 2T_{prop}}\right)$ | 滑动窗口线路利用率 | [3.6](/chapter-3#utilization) |
| [回退N](term:go-back-n)：$W_s \le 2^n-1,\ W_r = 1$ | $n$ 位序列号 | [3.10](/chapter-3#window-size) |
| [选择性重传](term:selective-repeat)：$W_s, W_r \le 2^{n-1}$ | $n$ 位序列号 | [3.10](/chapter-3#window-size) |
| [纯ALOHA](term:pure-aloha) $S = Ge^{-2G}$，最大 18.4% | 脆弱期 $2T$ | [纯ALOHA](/chapter-4#pure-aloha) |
| [时隙ALOHA](term:slotted-aloha) $S = Ge^{-G}$，最大 36.8% | 脆弱期 $T$ | [时隙ALOHA](/chapter-4#slotted-aloha) |
| $L_{min} = 2\tau \times R$ | 最小帧长度；10 Mbps 以太网为 512 位 = 64 字节，对应 51.2 μs | [4.9](/chapter-4#min-frame) |
| 每子网可用主机数 $= 2^{h} - 2$ | $h$ 为主机位数 | [5.16](/chapter-5#subnetting) |
| [确认号](term:acknowledgment-number) = [序列号](term:sequence-number) + 数据字节数 | TCP 按字节编号 | [序列号与确认号](/chapter-6#seq-ack) |
