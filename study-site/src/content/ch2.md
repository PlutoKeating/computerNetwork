# 第2章 物理层与数据通信基础

## 2.1 物理层概述

> 🟢 **来自资料**：课件 Chapter2-1

**物理层（Physical Layer）** 定义了网络设备的**机械特性（mechanical characteristics）、电气特性（electrical characteristics）、功能特性（functional characteristics）和规程特性（procedural characteristics）**，负责在传输介质（transmission medium）上传输原始比特流（raw bit stream）。

物理层涉及的问题包括：
- 用什么信号表示 0 和 1
- 一个比特持续多长时间
- 传输是否双向
- 接口有多少针脚、各针脚功能

---

## 2.2 数据通信理论基础

### 傅里叶分析（Fourier Analysis，了解）
任何周期性信号都可以分解为不同频率正弦波（sine wave）和余弦波（cosine wave）的叠加：

$$
g(t) = \frac{1}{2}c + \sum_{n=1}^{\infty} a_n \sin(2\pi n f t) + \sum_{n=1}^{\infty} b_n \cos(2\pi n f t)
$$

数字信号（digital signal）包含大量高频谐波（high-frequency harmonics），信道带宽不足会导致高频分量被衰减，从而引起信号失真（distortion）。

### 带宽与截止频率（Bandwidth & Cutoff Frequency）
- **带宽（Bandwidth）**：信号频率范围或信道传输能力，单位 Hz 或 bps。
- **截止频率（Cutoff Frequency）**：信道能有效通过的频率上限；超过该频率的分量会被显著衰减。

### 信噪比 SNR（Signal-to-Noise Ratio）
信号功率（signal power）与噪声功率（noise power）之比：

$$
\text{SNR} = \frac{S}{N}, \qquad \text{SNR(dB)} = 10 \log_{10}\frac{S}{N}
$$

例如，$S/N = 1000$ 对应 $30\ \text{dB}$。

---

## 2.3 信道容量定理

### 奈奎斯特定理（Nyquist Theorem，无噪声信道）
若信道带宽为 $H$，信号离散电平数（discrete signal levels）为 $V$，则最大数据率为：

$$
C = 2H \log_2 V\ \text{(bps)}
$$

### 香农定理（Shannon Theorem，有噪声信道）
若信道带宽为 $H$，信噪比为 $S/N$，则信道容量（channel capacity）为：

$$
C = H \log_2\left(1 + \frac{S}{N}\right)\ \text{(bps)}
$$

> **关键理解**：香农给出的是理论上限（theoretical upper bound），奈奎斯特给出的是无噪声情况下带宽与信号电平的限制。实际系统要同时满足两者，取较小值。

### 例题
**题目**：信道带宽 $H = 1\ \text{MHz}$，SNR = $24\ \text{dB}$。
1. 信道容量是多少？
2. 要达到该容量，需要多少离散电平？

**解析**：
1. $24\ \text{dB} = 10\log_{10}(S/N) \Rightarrow S/N = 10^{2.4} \approx 251$
   $$
   C = 10^6 \times \log_2(1+251) = 10^6 \times \log_2 252 \approx 10^6 \times 7.98 \approx 8\ \text{Mbps}
   $$
2. 由 $C = 2H\log_2 V$ 得：
   $$
   8 \times 10^6 = 2 \times 10^6 \times \log_2 V \Rightarrow \log_2 V = 4 \Rightarrow V = 16
   $$
   需要 16 个离散电平。

---

## 2.4 调制与编码

### 调制解调器（Modem）
**调制解调器（Modulator-Demodulator，Modem）** 负责在数字数据与模拟信号之间转换，实现计算机通过模拟信道（如电话线）通信。

### 基本调制方式
数字数据 → 模拟信号：

| 调制方式 | 英文 | 调制对象 |
|----------|------|----------|
| 幅移键控 | ASK（Amplitude-Shift Keying） | 振幅（Amplitude） |
| 频移键控 | FSK（Frequency-Shift Keying） | 频率（Frequency） |
| 相移键控 | PSK（Phase-Shift Keying） | 相位（Phase） |

也可对模拟信号进行振幅调制 AM（Amplitude Modulation）、频率调制 FM（Frequency Modulation）、相位调制 PM（Phase Modulation）。

### QPSK 与 QAM
- **QPSK（Quadrature Phase-Shift Keying，四相/正交相移键控）**：4 个相位，每个符号（symbol）传输 2 比特。
- **QAM-64（Quadrature Amplitude Modulation，正交幅度调制）**：64 种组合，每个符号传输 6 比特。

### 波特率 vs 比特率
- **波特率（Baud rate）**：每秒传输的符号数（symbols per second）。
- **比特率（Bit rate）**：每秒传输的比特数（bits per second）。

关系：
$$
\text{Bit rate} = \text{Baud rate} \times \log_2 V
$$

### 双工方式
- **单工（Simplex）**：单向传输。
- **半双工（Half Duplex）**：双向交替传输。
- **全双工（Full Duplex）**：双向同时传输。

---

## 2.5 传输介质

### 双绞线 Twisted Pair
- **UTP（Unshielded Twisted Pair，非屏蔽双绞线）**：便宜、易安装。
- **STP（Shielded Twisted Pair，屏蔽双绞线）**：抗干扰更强。
- 常见标准：Cat5/Cat5e、Cat6/Cat6a、Cat7。

### 同轴电缆 Coaxial Cable
- 50Ω：数字信号。
- 75Ω：有线电视（Cable TV）。

### 光纤 Fiber Optics
- **多模光纤 MMF（Multimode Fiber）**：LED 光源，短距离。
- **单模光纤 SMF（Single-mode Fiber）**：激光光源，长距离、高带宽。
- 优点：带宽大、衰减小、不受电磁干扰（EMI）、重量轻。

### 铜线 vs 光纤
- **铜线（Copper Wire）**：成本低、易弯折，但带宽受限、易受干扰。
- **光纤（Optical Fiber）**：带宽高、衰减小、抗干扰，但成本高、易断裂。

### 无线传输
| 类型 | 英文 | 特点 | 应用 |
|------|------|------|------|
| 无线电 | Radio | 全向、穿透建筑 | AM/FM、Wi-Fi |
| 微波 | Microwave | 定向直线传播 | 长途电话、卫星 |
| 红外线 | Infrared | 短距、不能穿墙 | 遥控器 |
| 光波 | Lightwave | 高带宽、需对准 | 激光通信 |

---

## 2.6 多路复用与交换

### 多路复用（Multiplexing）

```mermaid
graph LR
    A[数据A] --> M[复用器 MUX]
    B[数据B] --> M
    C[数据C] --> M
    M --> L[共享信道 Shared Channel]
    L --> D[解复用器 DEMUX]
    D --> A2[数据A]
    D --> B2[数据B]
    D --> C2[数据C]
```

| 方式 | 英文 | 原理 |
|------|------|------|
| 频分复用 | FDM（Frequency Division Multiplexing） | 不同信号占用不同频带 |
| 时分复用 | TDM（Time Division Multiplexing） | 不同信号轮流占用信道 |
| 波分复用 | WDM（Wavelength Division Multiplexing） | 光纤中不同波长复用 |
| 码分复用 | CDMA（Code Division Multiple Access） | 不同编码区分用户 |

### 交换方式（Switching）
| 方式 | 英文 | 特点 |
|------|------|------|
| 电路交换 | Circuit Switching | 先建立专用通路，实时性好，资源独占 |
| 报文交换 | Message Switching | 存储转发（store-and-forward），报文大小不限 |
| 分组交换 | Packet Switching | 报文分片，固定或可变长度分组，适合突发数据（bursty data） |

---

## 2.7 移动通信系统（了解）

| 代际 | 代表技术 | 英文/说明 | 特点 |
|------|----------|-----------|------|
| 1G | AMPS | Advanced Mobile Phone System | 模拟语音 |
| 2G | GSM、CDMA | Global System for Mobile Communications | 数字语音 |
| 2.5G | GPRS、EDGE | General Packet Radio Service / Enhanced Data rates for GSM Evolution | 分组数据 |
| 3G | W-CDMA、CDMA2000 | Wideband CDMA | 数字语音+数据 |
| 4G/5G | LTE、NR | Long Term Evolution / New Radio | 高速数据 |

### CDMA 原理
每个站点分配唯一码片序列（chip sequence）：
- 发送 1 → 发送自身码片序列
- 发送 0 → 发送码片序列的反码

接收端用该站的码片序列与接收信号做内积（inner product），即可恢复出该站数据。

---

## 2.8 典型例题与解析

### 例题1：香农定理应用
**题目**：信道带宽 10 kHz，要达到 300 kbps 数据率，最小信噪比是多少 dB？

**解析**：
$$
300 \times 10^3 = 10 \times 10^3 \times \log_2(1 + S/N)
$$
$$
\log_2(1 + S/N) = 30 \Rightarrow 1 + S/N = 2^{30} \approx 1.07 \times 10^9
$$
$$
S/N \approx 1.07 \times 10^9
$$
$$
\text{SNR(dB)} = 10\log_{10}(1.07 \times 10^9) \approx 90.3\ \text{dB}
$$

### 例题2：QAM 计算
**题目**：16-QAM 调制，信号速率 28 kbaud，求比特率。

**解析**：
16-QAM 每个符号携带 $\log_2 16 = 4$ 比特。
$$
\text{Bit rate} = 28 \times 10^3 \times 4 = 112\ \text{kbps}
$$

### 例题3：CDMA 解码
**题目**：某站 P 分配的码片序列为 0100 0010，接收到的编码为 $(-1, +1, -1, +1, +1, +1, -1, -1)$，判断 P 发送的是 0 还是 1。

**解析**：
1. 将 P 的码片序列转换为双极性：0→-1，1→+1，得到：$(-1, +1, -1, -1, -1, -1, +1, -1)$
2. 与接收编码做规格化内积：
   $$
   \frac{(-1)(-1)+(+1)(+1)+(-1)(-1)+(-1)(+1)+(-1)(+1)+(-1)(+1)+(+1)(-1)+(-1)(-1)}{8}
   $$
   $$
   = \frac{1+1+1-1-1-1-1+1}{8} = \frac{0}{8} = 0
   $$
3. 结果为 0，说明 P 未发送数据或发送的是 0（取决于教材约定，通常发送 0 时内积为 -1，发送 1 时为 +1，此处因码片较短需按题目约定核对）。

> ⚠️ AI 生成答案，非老师/教材提供：上述 CDMA 例题需结合老师课上给出的具体码片映射规则核对。
