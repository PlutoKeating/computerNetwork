> 🎯 **本章考点**：[带宽与傅里叶级数](#fourier) · [Hz 与 bps](#hz-bps) · [截止频率](#cutoff) · [奈奎斯特定理](#nyquist) · [香农定理](#shannon) · [UTP vs 同轴电缆](#utp-coax) · [铜线 vs 光纤](#copper-fiber) · [调制解调器](#modem) · [AM / FM / PM](#am-fm-pm) · [QPSK](#qpsk) · [QAM16/64](#qam) · [波特率与数据速率](#baud-rate) · [主干复用技术 FDM/TDM](#multiplexing) · [电路交换、报文交换、分组交换](#switching) · [移动电话系统](#mobile) · [码分多址 CDMA](#cdma) · [**课堂小测真题**](#quiz)

## 2.1 [带宽](term:bandwidth)与[傅里叶级数](term:fourier-series) {#fourier}

**带宽是[信道](term:channel)能够传输的频率范围，单位 Hz。** 它决定一个[数字](term:digital)信号经过信道后还剩多少“细节”。

原理分两步：

1. **傅里叶级数**：任何周期信号都能分解成一串正弦波的叠加，即[基频](term:fundamental-frequency) $f$ 加上各次[谐波](term:harmonic) $2f, 3f, 4f, \dots$：
   $$g(t) = \frac{c}{2} + \sum_{n=1}^{\infty} a_n \sin(2\pi n f t) + \sum_{n=1}^{\infty} b_n \cos(2\pi n f t)$$
2. **信道只让一部分频率通过**：高于[截止频率](term:cutoff-frequency)的谐波被衰减掉。通过的谐波越多，接收端还原的波形越接近原来的方波；通过的越少，失真越严重。

拖动滑块，或点比特率按钮看电话线（3000 Hz）上的效果：

```viz
fourier
```

**例子**：电话线带宽 3000 Hz，以 $b$ bps 发送 8 比特的字符。发完 8 比特用时 $8/b$ 秒，所以基频 $f = b/8$ Hz，能通过的谐波数 $N = 3000 \div (b/8)$。

| 比特率 b (bps) | 基频 b/8 (Hz) | 能通过的谐波数 |
|---|---|---|
| 300 | 37.5 | 80 |
| 2400 | 300 | 10 |
| 9600 | 1200 | 2 |
| 38400 | 4800 | 0（无法传输） |

比特率越高，基频越高，能通过的谐波越少。这就是带宽限制[数据速率](term:data-rate)的原因。

## 2.2 Hz 与 bps {#hz-bps}

**[Hz](term:hz) 描述信号（频率），[bps](term:bps) 描述数据（速率）。两者不同，但[带宽](term:bandwidth)（Hz）决定了最高[数据速率](term:data-rate)（bps）。**

| 单位 | 测量什么 | 属于 |
|---|---|---|
| Hz（赫兹） | 每秒周期数；用来表示信道能通过的频率范围，即带宽 | [模拟](term:analog)概念（频域） |
| bps（比特每秒） | 每秒传输的比特数，即数据速率 | [数字](term:digital)概念 |

两者的联系：带宽为 $H$ 的信道每秒最多传 $2H$ 个[符号](term:symbol)（奈奎斯特），每个符号用 $V$ 个电平可携带 $\log_2 V$ 比特，所以：

$$\text{数据速率 (bps)} = 2 \times \text{带宽 (Hz)} \times \log_2 V$$

**例子**：3 kHz 的信道，用 4 种电平（每个符号 2 比特），最高 $2 \times 3000 \times 2 = 12\ \text{kbps}$。带宽没变，电平数从 2 变成 4，bps 翻倍。这说明 Hz 和 bps 不是同一个量。

## 2.3 [截止频率](term:cutoff-frequency) {#cutoff}

**截止频率是信号功率下降到最大值一半（−3 dB）时的频率，它标出信道带宽的边界。**

- 功率减半：$10\log_{10}(0.5) \approx -3$ [dB](term:db)；对应振幅降为原来的 $1/\sqrt{2} \approx 0.707$。
- 高于截止频率的分量被显著衰减，无法有效通过信道（[2.1 节动画](#fourier)中红线右侧的灰色谐波）。
- 截止频率决定了带宽的上限，也就直接限制了最大数据速率。

**例子**：一条线路在 0～4000 Hz 范围内功率基本不衰减，到 4000 Hz 时输出功率降为一半，那么截止频率是 4000 Hz，带宽记为 4 kHz。

## 2.4 [奈奎斯特定理](term:nyquist-theorem) {#nyquist}

**[无噪声信道](term:noiseless-channel)的最大数据速率由带宽和信号电平数决定。**

$$\text{MaxDataRate} = 2H \log_2 V \quad \text{bits/sec}$$

- $H$：带宽（Hz）；$V$：[离散信号电平](term:signal-level)数。
- 最大符号速率 = $2H$ 波特（带宽的两倍）。
- 二进制信号（$V=2$）：最大速率 = $2H$。

**例子**：3 kHz 无噪声信道。
- 二进制：$2 \times 3000 \times \log_2 2 = 6\ \text{kbps}$
- 16 电平：$2 \times 3000 \times \log_2 16 = 24\ \text{kbps}$

奈奎斯特公式说明，只要电平数无限增加，速率可以无限提高。现实中有噪声，电平太密就分不清，这个限制由香农定理给出。

## 2.5 [香农定理](term:shannon-theory) {#shannon}

**[有噪声信道](term:noisy-channel)的最大数据速率（[信道容量](term:channel-capacity)）由带宽和[信噪比](term:snr)决定，与采用多少电平无关。**

$$\text{MaxDataRate} = H \log_2\left(1 + \frac{S}{N}\right) \quad \text{bits/sec}$$

$$\text{SNR}_{dB} = 10\log_{10}\frac{S}{N}\ \text{dB}$$

- $S/N$ 是**功率比**，代入公式前要先把 [dB](term:db) 换算回来：10 dB → 10，20 dB → 100，30 dB → 1000。
- 带宽再大，容量也受噪声限制；这是理论上限，实际系统达不到。

**例 1（正算）**：3 kHz，SNR = 30 dB。$S/N = 1000$，$C = 3000 \times \log_2 1001 \approx 29.9\ \text{kbps}$。

**例 2（反算）**：带宽 10 kHz，要达到 300 kbps，最小信噪比是多少？

$$300\,000 = 10\,000 \times \log_2(1+S/N) \Rightarrow 1 + S/N = 2^{30} \Rightarrow S/N \approx 1.07\times 10^9 \approx 90.3\ \text{dB}$$

**例 3（两定理联用）**：带宽 1 MHz，SNR = 24 dB，求容量和所需电平数。

1. $S/N = 10^{2.4} \approx 251$，$C = 10^6 \times \log_2 252 \approx 8\ \text{Mbps}$
2. 由[奈奎斯特定理](term:nyquist-theorem) $8\times10^6 = 2\times10^6 \times \log_2 V$ 得 $\log_2 V = 4$，$V = 16$ 个电平。

```viz
capacity-calc
```

## 2.6 [非屏蔽双绞线](term:utp)与[同轴电缆](term:coaxial-cable) {#utp-coax}

**UTP 便宜灵活但没有屏蔽；同轴电缆有屏蔽层，带宽更高、距离更远，但更贵更硬。**

```viz
media
```

| 对比项 | 非屏蔽双绞线 UTP | 同轴电缆 Coaxial cable |
|---|---|---|
| 结构 | 成对绞合的铜线 | 中心导体 + 绝缘层 + 屏蔽层（外导体）+ 护套 |
| 抗[电磁干扰 EMI](term:emi) | 无屏蔽，易受干扰（靠绞合抵消一部分） | 屏蔽好 |
| 带宽与距离 | 较低；以太网中最长约 100 m | 更高、更远 |
| 成本与安装 | 便宜、轻、灵活 | 更贵、不够灵活 |
| 典型应用 | 以太网（Cat5、Cat6） | 有线电视、早期以太网（10Base2、10Base5） |

## 2.7 [铜线](term:copper-wire)与[光纤](term:optical-fiber) {#copper-fiber}

**铜线传电信号，便宜好装，适合局域网；光纤传光信号，带宽大、距离远、不受电磁干扰，适合骨干网。**

| 对比项 | 铜线（双绞线/同轴电缆） | 光纤 |
|---|---|---|
| 传输信号 | 电信号 | 光信号（光子） |
| 带宽 | 较低（短距离约 10 Gbps） | 高得多（可达 Tbps） |
| 抗干扰 | 易受 [EMI](term:emi) 和[串扰](term:crosstalk)影响 | 不受 EMI 和串扰影响 |
| 距离 | 有限（UTP 约 100 m） | 公里到数百公里 |
| 成本 | 便宜，安装简单 | 贵，需要专用设备，质脆 |
| 应用 | 局域网 | 广域网、骨干网、海底电缆 |

光纤分两种：**[多模光纤](term:multimode-fiber)**（[LED](term:led) 光源，光以多个角度反射，距离短）和**[单模光纤](term:single-mode-fiber)**（激光光源，纤芯极细，距离长、带宽高）。

## 2.8 [调制解调器](term:modem) Understand modem {#modem}

**调制解调器把[数字](term:digital)数据转换成[模拟](term:analog)信号送上模拟信道，并在接收端转换回来。**

- **[调制](term:modulation)（数字 → 模拟）**：改变[载波](term:carrier-wave)的某个特性（幅度、频率或相位）来表示数据。
- **[解调](term:demodulation)（模拟 → 数字）**：从收到的已调信号中取出数字数据。
- 需要它的原因：电话线、无线电等信道传的是模拟信号，计算机处理的是数字数据。

```mermaid
flowchart LR
    PC1["计算机 A<br/>数字数据 1011"] --> M1["Modem<br/>调制"]
    M1 -- "模拟信号<br/>电话线" --> M2["Modem<br/>解调"]
    M2 --> PC2["计算机 B<br/>数字数据 1011"]
```

## 2.9 [幅度调制](term:am)、[频率调制](term:fm)、[相位调制](term:pm) {#am-fm-pm}

**三种基本调制方法分别改变[载波](term:carrier-wave)的幅度、频率、相位来表示 0 和 1。** 二进制形式也叫 [ASK](term:ask) / [FSK](term:fsk) / [PSK](term:psk)（幅移键控 / 频移键控 / 相移键控）。

```viz
modulation
```

| 方法 | 改变什么 | 二进制规则 | 特点 | 应用 |
|---|---|---|---|---|
| 幅度调制 AM | 振幅 | 高振幅 = 1，低振幅 = 0 | 实现简单；易受噪声影响（噪声直接改变振幅）；带宽效率不高 | AM 广播 |
| 频率调制 FM | 频率 | 高频 = 1，低频 = 0（FSK） | 比 AM 抗噪声；需要更多带宽 | FM 广播、部分无线通信 |
| 相位调制 PM | 相位 | 相移 180° = 1，不移 = 0（PSK） | 带宽利用率比 AM/FM 高；抗噪声比 AM 好 | 数字通信、Wi-Fi、卫星 |

## 2.10 [正交相移键控](term:qpsk) {#qpsk}

**QPSK 用 4 种相位（0°、90°、180°、270°）表示 4 种[符号](term:symbol)，每个符号携带 2 比特。**

- 4 个符号对应 00、01、10、11。
- 数据速率 = 2 × 符号速率。
- 比只有 2 种相位的 [BPSK](term:bpsk) [频谱效率](term:spectral-efficiency)高一倍。
- 应用：卫星通信、3G、[DVB-S](term:dvb-s)。

**例子**：QPSK 以 1200 波特发送，数据速率 = $1200 \times 2 = 2400$ bps。在下方[星座图](term:constellation-diagram)中切换到 QPSK 查看 4 个点。

## 2.11 [正交幅度调制](term:qam) QAM16 / QAM64 {#qam}

**QAM 同时改变振幅和相位**，组合出更多种符号，每个符号携带更多比特。

| 方案 | 符号种数 M | 每符号比特数 log₂M |
|---|---|---|
| [QPSK](term:qpsk) | 4 | 2 |
| QAM16 | 16 | 4 |
| QAM64 | 64 | 6 |
| QAM256 | 256 | 8 |

- 优点：[频谱效率](term:spectral-efficiency)高，用于 Wi-Fi（802.11）、电缆调制解调器、[DSL](term:dsl)。
- 代价：点越密，相邻点越近，噪声更容易让接收方判错；需要更高的[信噪比](term:snr)和更复杂的接收器。

[星座图](term:constellation-diagram)中每个点就是一个符号，点击查看它的振幅和相位：

```viz
constellation
```

## 2.12 [波特率](term:baud-rate)与[数据速率](term:data-rate) {#baud-rate}

- **波特率**：每秒信号变化（[符号](term:symbol)）的次数，单位 baud。
- **数据速率**（也叫比特率 Bit Rate）：每秒传输的比特数，单位 [bps](term:bps)。

$$\text{数据速率} = \text{波特率} \times \text{每符号比特数} = \text{波特率} \times \log_2 V$$

只有每个符号携带 1 比特（二进制）时，波特率才等于比特率。

| 调制 | 每符号比特 | 数据速率 |
|---|---|---|
| [BPSK](term:bpsk) | 1 | = 波特率 |
| [QPSK](term:qpsk) | 2 | = 2 × 波特率 |
| QAM16 | 4 | = 4 × 波特率 |
| QAM64 | 6 | = 6 × 波特率 |

**例 1**：QAM16，28 kbaud → $28\,000 \times 4 = 112\ \text{kbps}$。

**例 2**：QAM64，2400 baud → $2400 \times 6 = 14\,400\ \text{bps}$。

**例 3（反算）**：用 QPSK 传 9600 bps，波特率 = $9600 \div 2 = 4800$ baud。

## 2.13 主干复用技术 Master trunk multiplex technology {#multiplexing}

**[复用](term:multiplexing)让多路信号共享一条通信信道，提高信道利用率。** 长途[干线](term:trunk)昂贵，复用让很多用户分摊一条干线。主干复用技术有三种：[频分复用 FDM](term:fdm)、[时分复用 TDM](term:tdm)、[波分复用 WDM](term:wdm)（用于光纤）。

```viz
multiplex
```

### [频分复用](term:fdm) {#fdm}

**把信道总带宽分成多个互不重叠的频带，每路信号占一个频带，所有信号同时传输。**

- 频带之间留**[保护频带](term:guard-band)**，防止相互干扰。
- 属于模拟复用。应用：无线电/电视广播、AM/FM 广播、有线电视。
- 例子：3 路话音各占 4 kHz（3.1 kHz 话音 + 保护频带），合起来占 12 kHz。

### [时分复用](term:tdm) {#tdm}

**把时间分成[时隙](term:time-slot)，各路信号轮流在短时间内使用整条信道的全部带宽。** 所有信号使用相同频率，只是时间不同。属于数字复用。

| 类型 | 时隙分配 | 特点 |
|---|---|---|
| [同步 TDM](term:synchronous-tdm) | 每路固定一个时隙 | 简单；某路没数据时时隙空着，造成浪费 |
| [统计 TDM](term:statistical-tdm) | 按需动态分配 | 效率更高；每个时隙要带地址信息 |

应用：数字电话（T1/E1 线路）、蜂窝网络。

**例子**：T1 线路复用 24 路话音，每帧 24 × 8 比特 + 1 位帧同步位 = 193 比特，每 125 μs 一帧（每秒 8000 帧），速率 = $193 \times 8000 = 1.544\ \text{Mbps}$。

### [波分复用](term:wdm) {#wdm}

**光纤上的频分复用：不同波长的光同时在一根[光纤](term:optical-fiber)里传输**，发送端合波、接收端分波。

## 2.14 [电路交换](term:circuit-switching)、[报文交换](term:message-switching)和[分组交换](term:packet-switching) {#switching}

**三种交换方式的区别在于：传数据前是否建立专用通路，以及中间节点是否[存储转发](term:store-and-forward)、存储的单位多大。**

```viz
switching
```

动画中的参数：报文发送时间 60，每跳[传播时延](term:propagation-delay) 10，节点处理时延 8；分组交换把报文分成 3 个分组（每个加 4 单位头部开销）。结果：分组交换 166 < 电路交换 182 < 报文交换 226。报文越长，电路交换建立连接的开销占比越小，长时间通话适合电路交换。

| 对比项 | 电路交换 Circuit Switching | 报文交换 Message Switching | 分组交换 Packet Switching |
|---|---|---|---|
| 工作方式 | 通信前建立专用物理通路，全程独占资源 | 整个[报文](term:message)在每个中间节点存储后转发 | 报文切成小[分组](term:packet)，每个分组独立转发（存储转发） |
| 例子 | 传统电话网 [PSTN](term:pstn) | 早期电报、电子邮件 | Internet |
| 优点 | 带宽有保证、时延低、通话中无拥塞 | 不需要专用通路，资源使用效率较高 | 资源利用率高、健壮、适合[突发流量](term:bursty-traffic) |
| 缺点 | 资源利用率低，需要建立时间 | 时延大，节点要大缓冲区 | 时延不固定，分组可能乱序，有头部开销 |

分组交换有两种方式：

| 方式 | 是否建立连接 | 路由 | 顺序 |
|---|---|---|---|
| [数据报](term:datagram) | [无连接](term:connectionless) | 每个分组独立选路 | 可能乱序 |
| [虚电路](term:virtual-circuit) | [面向连接](term:connection-oriented)（先建立逻辑连接） | 所有分组走同一条路径 | 按序到达 |

**计算例子**（忽略传播时延）：报文 6000 比特，链路 1 Mbps，经过 3 段链路。
- 报文交换：每段都要发完整报文 6 ms，共 $3 \times 6 = 18$ ms。
- 分组交换：分成 3 个 2000 比特分组，每个 2 ms。第一个分组 6 ms 到达，其余分组紧跟其后，共 $6 + 2 \times 2 = 10$ ms。

## 2.15 [移动电话系统](term:mobile-phone-system) {#mobile}

**移动电话系统采用蜂窝结构**：把地理区域划分成许多[小区](term:cell)，每个小区有一个[基站](term:base-station)。

- **[频率复用](term:frequency-reuse)**：同一组频率可以在不相邻的小区中重复使用，有限的频率能服务大量用户。
- **[切换](term:handoff)**：用户从一个小区移动到另一个小区时，通话转交给新的基站。
- **多址技术**：[FDMA](term:fdma)（频分多址）、[TDMA](term:tdma)（时分多址）、[CDMA](term:cdma)（码分多址）、[OFDMA](term:ofdma)（正交频分多址）。

```viz
cells
```

| 代际 | 特点 | 代表技术 |
|---|---|---|
| 1G | 模拟话音 | [AMPS](term:amps) |
| 2G | 数字话音 | [GSM](term:gsm)（TDMA）、IS-95（CDMA） |
| 3G | 数字话音 + 数据 | [CDMA2000](term:cdma2000)、[WCDMA](term:wcdma) |
| 4G | 高速数据，全 IP | [LTE](term:lte)（OFDMA） |
| 5G | 更高速率、更低时延 | [NR](term:nr) |

## 2.16 [码分多址](term:cdma) {#cdma}

**CDMA 让所有用户在同一时间使用同一频带，靠每个用户唯一的编码（[扩频码](term:spreading-code)）区分信号。**

- 每个站分配一个**[码片序列](term:chip-sequence)**，例如 8 个码片。
- 发送 1：发出自己的码片序列；发送 0：发出码片序列的反码；不发送：什么也不发。
- 不同站的码片序列**[正交](term:orthogonal)**：任意两个不同站的[规格化内积](term:inner-product)为 0，自己和自己的内积为 1。
- 接收方把收到的叠加信号与目标站的码片序列做规格化内积：**+1 → 发送了 1；−1 → 发送了 0；0 → 没有发送**。
- 优点：容量大、[软切换](term:soft-handoff)、抗干扰（基于[扩频](term:spread-spectrum)技术）。应用：3G（CDMA2000、WCDMA）、[GPS](term:gps)。

**解码步骤**：
1. 把码片序列中的 0 写成 −1，1 写成 +1（双极性）。
2. 收到的信号 S 与目标站码片逐位相乘后求和。
3. 除以码片数 m，得到 +1、−1 或 0。

```viz
cdma
```

**例子**：站 P 的码片序列为 `0100 0010`，收到的信号为 $(-1, +1, -1, +1, +1, +1, -1, -1)$，判断 P 发了什么。

1. P 的双极性形式：$(-1, +1, -1, -1, -1, -1, +1, -1)$
2. 规格化内积：
   $$\frac{(+1)+(+1)+(+1)+(-1)+(-1)+(-1)+(-1)+(+1)}{8} = \frac{0}{8} = 0$$
3. 结果为 0：**P 没有发送数据**。（收到的信号恰好是码片 `01011100` 的站发送 1 的结果，它与 P 的码片正交。）

## 2.17 课堂小测真题 Cha2 quiz {#quiz}

> 🎯 以下 5 题来自第 2 章课堂小测（Cha2-quiz），考试会出同类题。

**小测 1**：带宽 10 kHz 的信道要达到 300 kbps，最低[信噪比](term:snr)是多少 dB？

用[香农定理](term:shannon-theory)反算（详见 [2.5 例 2](#shannon)）：$300\,000 = 10\,000 \times \log_2(1+S/N)$，得 $S/N = 2^{30} - 1 \approx 1.07\times10^9$，$SNR_{dB} = 10\log_{10}(S/N) \approx$ **90.3 dB**。

**小测 2**：信道带宽 100 kHz，实测信噪比 $S/N = 255$。
1. 用香农定理求理论最大容量（kbps）。
2. 要达到这个容量，至少要用多少个[离散信号电平](term:signal-level)？

1. $C = 100\,000 \times \log_2(1 + 255) = 100\,000 \times 8 =$ **800 kbps**。
2. [奈奎斯特定理](term:nyquist-theorem)：$800\,000 = 2 \times 100\,000 \times \log_2 V$，$\log_2 V = 4$，$V =$ **16** 个电平。

注意 255 是功率比，不是 dB，直接代入。

**小测 3**：28 kbaud 的链路采用 16-QAM，比特率是多少？

16-[QAM](term:qam) 每符号 $\log_2 16 = 4$ 位，比特率 $= 28\,000 \times 4 =$ **112 kbps**。

**小测 4**：QAM-64 系统定义了多少种信号？若数据速率为 4 kbps，[波特率](term:baud-rate)是多少？

QAM-64 有 **64** 种信号（下图星座图中 8×8 = 64 个点），每个信号携带 $\log_2 64 = 6$ 位。波特率 $= 4000 \div 6 \approx$ **666.7 baud**。

```viz
constellation
```

**小测 5**：站 P 的[码片序列](term:chip-sequence)为 `0100 0010`，收到 $(-1\ {+1}\ {-1}\ {+1}\ {+1}\ {+1}\ {-1}\ {-1})$，P 发送的是 1 还是 0？

[规格化内积](term:inner-product)为 0（步骤见 [2.16 例子](#cdma)）。结果既不是 +1 也不是 −1，所以 **P 没有发送**（既不是 1 也不是 0）。答题时写出内积计算过程和这条判断规则：+1 → 1，−1 → 0，0 → 未发送。

## 附录：暂未被考试重点覆盖 {#appendix}

> 📎 以下内容未出现在 Review 2026 IFT 考点中，保留供查阅。

### 物理层的四个特性

物理层规定接口的**机械特性**（插头形状、针脚数）、**电气特性**（电压范围）、**功能特性**（每根线的用途）和**规程特性**（各信号出现的顺序）。

### 屏蔽双绞线 STP 与线缆规格

- **[屏蔽双绞线](term:shielded-twisted-pair)**：带金属屏蔽层，抗干扰比 UTP 强。
- 常见规格：Cat5/Cat5e、Cat6/Cat6a。
- 同轴电缆：50 Ω 用于数字传输，75 Ω 用于有线电视。

### 无线传输

| 类型 | 特点 | 应用 |
|---|---|---|
| 无线电 Radio | 全向传播，能穿透建筑 | AM/FM 广播、Wi-Fi |
| 微波 Microwave | 沿直线定向传播 | 长途通信、卫星 |
| 红外线 Infrared | 距离短，不能穿墙 | 遥控器 |
