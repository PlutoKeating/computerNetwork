# 第3章 数据链路层

## 3.1 数据链路层概述

> 🟢 **来自资料**：课件 Chapter3-1 / Chapter3.2 / Chapter3.3

**数据链路层（Data Link Layer, DLL）** 负责将网络层传来的分组封装成**帧（Frame）**，在相邻节点（adjacent nodes）间实现可靠、高效的数据传输。

### 主要功能
1. **成帧（Framing）**：将比特流划分为帧。
2. **差错控制（Error Control）**：检测并纠正传输错误。
3. **流量控制（Flow Control）**：防止发送方淹没接收方。

### 提供的服务类型
| 服务类型 | 英文 | 特点 |
|----------|------|------|
| 无确认无连接 | Unacknowledged Connectionless | 不保证可靠，适用于低误码率网络 |
| 有确认无连接 | Acknowledged Connectionless | 每帧单独确认，适用于无线等不可靠信道 |
| 有确认面向连接 | Acknowledged Connection-Oriented | 建立连接、编号、确认、释放，最可靠 |

---

## 3.2 成帧方法

### 1. 字符计数法 Character Count
帧头用一个字段表示帧中字符数。
- **缺点**：计数字段一旦出错，后续帧全部错位。

### 2. 带字节填充的分界符法 Flag Bytes with Byte Stuffing
用特殊标志字节（flag byte，如 `01111110`）标识帧边界，数据中出现标志字节前加转义字符（escape character）。

### 3. 带位填充的分界标志法 Bit Stuffing
标志位模式（flag pattern） `01111110`。发送方遇到 5 个连续 1 后自动插入一个 0；接收方收到 5 个连续 1 后的 0 自动删除。

### 4. 物理层编码违例法 Physical Layer Coding Violations
利用物理层编码中的冗余模式标识帧边界，如曼彻斯特编码（Manchester encoding）中的违例码。

---

## 3.3 差错控制

### 差错类型
- **单个比特错误（Single-bit Error）**
- **突发错误（Burst Error）**

### 两种策略
| 策略 | 英文 | 特点 |
|------|------|------|
| 纠错码 | FEC（Forward Error Correction） | 增加冗余，接收方直接纠正，适合高误码率信道 |
| 检错码 | Error Detection Code | 只检测错误，要求重传，适合可靠信道 |

### 海明距离 Hamming Distance
两个码字（codewords）不同比特的个数。
- 要检测 $d$ 个错误，需要海明距离 $\ge d+1$
- 要纠正 $d$ 个错误，需要海明距离 $\ge 2d+1$

### 奇偶校验 Parity
- 在数据后附加一个校验位，使 1 的个数为偶数（偶校验 even parity）或奇数（奇校验 odd parity）。
- 海明距离为 2，只能检测单个比特错误。

---

## 3.4 海明码 Hamming Code

> 🟢 **来自资料**：课件 Chapter3-1

**海明码（Hamming Code）** 可以纠正单个比特错误。

### 校验位数量
若数据位为 $m$，校验位为 $r$，则需满足：
$$
m + r + 1 \le 2^r
$$

常见对应关系：
| m | r | n = m + r |
|---|---|-----------|
| 1 | 2 | 3 |
| 4 | 3 | 7 |
| 11 | 4 | 15 |
| 26 | 5 | 31 |

### 校验位位置
编号为 $2^k$ 的位置是校验位：1, 2, 4, 8, 16, ...

### 校验集合
- P1：位置 1, 3, 5, 7, 9, 11, ...
- P2：位置 2, 3, 6, 7, 10, 11, ...
- P4：位置 4, 5, 6, 7, 12, 13, 14, 15, ...
- P8：位置 8, 9, 10, 11, 12, 13, 14, 15, ...

### 纠错方法
接收方检查每个校验位，若错误则将其编号加到计数器（counter）中，计数器值即为错误位位置。

### 例题
**题目**：原始数据为 `10101111`，采用偶校验海明码，纠正单比特错误，求海明码。

**解析**：
1. $m = 8$，由 $m + r + 1 \le 2^r$ 得 $r = 4$。
2. 排列为：P1 P2 D1 P3 D2 D3 D4 P4 D5 D6 D7 D8
3. 计算各校验位（偶校验）：
   - P1 = D1⊕D2⊕D4⊕D5⊕D7 = 1⊕0⊕1⊕1⊕1 = 0
   - P2 = D1⊕D3⊕D4⊕D6⊕D7 = 1⊕1⊕1⊕1⊕1 = 1
   - P3 = D2⊕D3⊕D4⊕D8 = 0⊕1⊕1⊕1 = 1
   - P4 = D5⊕D6⊕D7⊕D8 = 1⊕1⊕1⊕1 = 0
4. 海明码为：`0 1 1 1 0 1 1 0 1 1 1 1`

---

## 3.5 循环冗余校验 CRC

> 🟢 **来自资料**：课件 Chapter3-1

**CRC（Cyclic Redundancy Check，循环冗余校验）** 将比特串看作多项式（polynomial），用模 2 运算进行除法。

### 计算步骤
1. 设生成多项式（generator polynomial） $G(x)$ 的最高次为 $r$，在原始数据后补 $r$ 个 0。
2. 用模 2 除法除以 $G(x)$ 对应的比特串。
3. 余数（remainder）即为 CRC 校验位，替换补的 $r$ 个 0。

### 模 2 运算
加法、减法、乘法都按位异或（XOR）进行，不进位不借位。

### 例题
**题目**：数据 `10110`，生成多项式 $G(x) = x^3 + x + 1$，求最终发送比特序列。

**解析**：
1. $G(x)$ 对应比特串：`1011`（$x^3 + x + 1$），$r = 3$。
2. 数据后补 3 个 0：`10110000`
3. 模 2 除法：
   ```
   10110000 ÷ 1011
   ```
   计算得余数为 `111`。
4. 最终发送序列：`10110111`

---

## 3.6 基本数据链路协议

### 乌托邦式单工协议 Utopian Simplex Protocol
假设信道完美、接收方永远就绪、无需确认。仅用于理解基本概念，无实际价值。

### 停等协议 Stop-and-Wait Protocol
- 发送方发完一帧后等待确认（acknowledgement）才能发送下一帧。
- 解决接收方处理能力有限的问题。

### 有噪声信道的单工协议 Noisy Channel Protocol
- 引入**定时器（Timer）**和**序号（Sequence Number）**。
- **PAR（Positive Acknowledgement with Retransmission，主动确认重传）**：收到正确帧才确认，超时重传。
- **ARQ（Automatic Repeat reQuest，自动重复请求）**：通过确认与超时实现可靠传输。

---

## 3.7 滑动窗口协议

> 🟢 **来自资料**：课件 Chapter3.2

**滑动窗口协议（Sliding Window Protocol）** 用于实现流量控制和可靠传输。

### 基本概念
- **发送窗口（Sending Window）**：已发送未确认的帧集合。
- **接收窗口（Receiving Window）**：允许接收的帧集合。
- **捎带确认（Piggybacking）**：将确认信息附加在反向数据帧中。
- **流水线（Pipelining）**：允许连续发送多帧，提高信道利用率。

### 三种协议对比

```mermaid
graph LR
    subgraph 发送方
        S1[已确认 Acknowledged] --> S2[已发送未确认 Sent/Not Acked]
        S2 --> S3[可发送 Sendable]
        S3 --> S4[不可发送 Not Sendable]
    end
```

| 协议 | 英文 | 发送窗口 | 接收窗口 | 特点 |
|------|------|----------|----------|------|
| 1位滑动窗口 | One-Bit Sliding Window | 1 | 1 | 停等协议，简单低效 |
| Go-Back-N | Go-Back-N ARQ | $\le 2^n - 1$ | 1 | 出错后重传从错误帧开始的所有帧 |
| 选择重传 | Selective Repeat ARQ | $\le 2^{n-1}$ | $\le 2^{n-1}$ | 只重传丢失帧，接收方缓存乱序帧 |

> 注意：序列号用 $n$ 位时，最大序列号 $MAX\_SEQ = 2^n - 1$。

### 否定确认 NAK
接收方检测到错误时发送 **NAK（Negative Acknowledgement）**，请求立即重传指定帧，比等待超时更高效。

### 信道利用率
停等协议：
$$
U = \frac{T_f}{T_f + R}
$$
其中 $T_f$ 为帧发送时间，$R$ 为往返传播时延（round-trip propagation delay）。

流水线协议：
$$
U = \frac{W \cdot T_f}{T_f + R}
$$

### Go-Back-N 与 Selective Repeat 对比
| 特性 | Go-Back-N | Selective Repeat |
|------|-----------|------------------|
| 发送方缓存 | 较大 | 较大 |
| 接收方缓存 | 1 | 较大 |
| 重传量 | 大 | 小 |
| 适用场景 | 低误码率信道 | 高误码率/卫星信道 |

---

## 3.8 HDLC 与 PPP

### HDLC 帧格式
```
| Flag | Address | Control | Information | FCS | Flag |
```

- **Flag（标志）**：`01111110`，标识帧边界。
- **Address（地址字段）**：地址字段。
- **Control（控制字段）**：区分 I/S/U 帧。
  - **I 帧（Information Frame，信息帧）**：携带数据。
  - **S 帧（Supervisory Frame，监控帧）**：流量/差错控制，如 RR、RNR、REJ、SREJ。
  - **U 帧（Unnumbered Frame，无编号帧）**：链路建立/释放等控制。
- **FCS（Frame Check Sequence，帧校验序列）**：通常为 CRC。

### PPP 帧格式
- 字符定向（character-oriented），使用字节填充（byte stuffing）。
- 包含 Flag、Address、Control、Protocol、Payload、FCS。
- 典型应用：拨号上网、ADSL。

---

## 3.9 典型例题与解析

### 例题1：比特填充
**题目**：数据比特流为 `01111110 01111100`，采用 HDLC 的零比特填充后是什么？

**解析**：
发送方遇到 5 个连续 1 后插入一个 0：
- `01111110` → `011111010`
- `01111100` → `011111000`
结果：`011111010 011111000`

### 例题2：Go-Back-N 与 Selective Repeat 窗口
**题目**：若序列号用 8 位表示：
1. Go-Back-N 的最大发送窗口是多少？
2. Selective Repeat 的最大接收窗口是多少？

**解析**：
1. Go-Back-N：$W_{send} \le 2^8 - 1 = 255$
2. Selective Repeat：$W_{recv} \le 2^{8-1} = 128$
