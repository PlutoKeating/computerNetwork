# 第4章 介质访问控制子层与局域网

## 4.1 MAC 子层概述

> 🟢 **来自资料**：课件 Chapter4-1 / Chapter4-2 / Chapter4-3

在广播网络（broadcast network）中，多个站点（stations）共享同一信道，需要**介质访问控制（Medium Access Control, MAC）**协议来决定谁可以使用信道。

### 信道分配方式
| 方式 | 英文 | 特点 |
|------|------|------|
| 静态分配 | Static Allocation | FDM/TDM，资源固定，效率低 |
| 动态分配 | Dynamic Allocation | 按需使用，竞争或预约 |

### 动态分配的五点假设
1. **站模型（Station Model）**：N 个独立站点，生成帧后阻塞直到发送成功。
2. **单信道假设（Single Channel Assumption）**：所有站共享一条信道。
3. **冲突假设（Collision Assumption）**：两帧同时发送会冲突，需重传。
4. **连续/时隙时间（Continuous/Slotted Time）**：帧可在任意时刻或只在时隙开始时发送。
5. **载波侦听/非载波侦听（Carrier Sense/No Carrier Sense）**：发送前是否检测信道。

---

## 4.2 ALOHA 协议

### Pure ALOHA（纯 ALOHA）
- 想发就发。
- 冲突危险期（vulnerable period）为 $2T$（$T$ 为帧时）。
- 吞吐量：
  $$
  S = G e^{-2G}
  $$
- 最大吞吐量：当 $G = 0.5$ 时，$S_{max} \approx 0.184 = 18.4\%$。

### Slotted ALOHA（时隙 ALOHA）
- 时间分为等长时隙（slots），帧只能在时隙开始时发送。
- 冲突危险期为 $T$。
- 吞吐量：
  $$
  S = G e^{-G}
  $$
- 最大吞吐量：当 $G = 1$ 时，$S_{max} = 1/e \approx 0.368 = 36.8\%$。

---

## 4.3 CSMA 协议

**CSMA（Carrier Sense Multiple Access，载波侦听多路访问）** 核心思想：**先听后发（Listen Before Talk）**。

| 类型 | 英文 | 特点 |
|------|------|------|
| 非坚持 CSMA | Nonpersistent CSMA | 信道忙时等待随机时间再侦听，减少冲突但延迟大 |
| 1-坚持 CSMA | 1-persistent CSMA | 信道忙时持续侦听，空闲立即发送，冲突概率高 |
| p-坚持 CSMA | p-persistent CSMA | 信道空闲时以概率 p 发送，以概率 1-p 延迟 |

### CSMA/CD

```mermaid
flowchart TD
    A[站点有数据要发送] --> B{信道空闲?}
    B -- 是 --> C[开始发送]
    B -- 否 --> D[持续监听]
    D --> B
    C --> E{检测到冲突?}
    E -- 是 --> F[发送干扰信号 Jam Signal]
    F --> G[二进制指数退避 Binary Exponential Backoff]
    G --> B
    E -- 否 --> H[发送完成]
```

**CSMA/CD（CSMA with Collision Detection，带冲突检测的 CSMA）**：**先听后发、边发边听**。

- 发送数据同时检测信道，若检测到冲突立即中止并发送干扰信号（jam signal）。
- 采用**二进制指数退避算法（Binary Exponential Backoff）**选择重传时间。

### 冲突窗口
设最远两端传播时延为 $\tau$，则冲突检测最长需要 $2\tau$ 时间。

### 最小帧长
以太网要求帧发送时间 $\ge 2\tau$，以保证发送方在帧发送完之前能检测到冲突。

10 Mbps 以太网：
$$
L_{min} = 10\ \text{Mbps} \times 2\tau = 64\ \text{bytes}
$$

---

## 4.4 以太网 Ethernet

### IEEE 802.3 命名规则
例如 `10Base-T`：
- `10`：速率 10 Mbps
- `Base`：基带传输（Baseband Transmission）
- `T`：双绞线（Twisted Pair）

### 曼彻斯特编码 Manchester Encoding
- 每个比特中间都有跳变，便于同步。
- 1：高→低；0：低→高（或相反定义）。
- 波特率是比特率的 2 倍。

### 差分曼彻斯特编码 Differential Manchester Encoding
- 每比特中间必有跳变，用于同步。
- 比特开始处是否有跳变表示 0/1（有跳变表示 0，无跳变表示 1，或按老师约定）。
- 802.5 令牌环（Token Ring）使用。

### 以太网帧格式（DIX / IEEE 802.3）
```
| 前导码 Preamble | 目的地址 Destination Address | 源地址 Source Address | 类型/长度 Type/Length | 数据 Data | 填充 Pad | FCS |
```

- 最小帧长：64 字节
- 最大帧长：1518 字节
- 数据字段：46 ~ 1500 字节

### MAC 地址
- 48 位，前 24 位为厂商代码（OUI，Organizationally Unique Identifier），后 24 位为设备号。
- 示例：`00-60-8C-01-28-12`
- 单播（Unicast）：高位第 1 位为 0；组播（Multicast）：第 1 位为 1；广播（Broadcast）：全 1。

### 二进制指数退避
第 $i$ 次冲突后，等待 $0$ 到 $2^i - 1$ 个时隙时间，$i \le 10$ 后冻结在 1023，16 次后放弃。

---

## 4.5 二层交换与网桥

### 网桥 Bridge
- 连接多个 LAN，根据 MAC 地址转发帧。
- **自学习 / 逆向学习（Backward Learning）**：根据源 MAC 地址建立转发表。
- **泛洪（Flooding）**：目的地址未知时向除入端口外所有端口转发。
- **转发规则（Forwarding Rules）**：
  - 源端口和目的端口相同 → 丢弃（discard）
  - 源端口和目的端口不同 → 转发（forward）
  - 目的端口未知 → 泛洪（flood）

### 生成树协议 Spanning Tree Protocol
防止网桥环路，通过选举根网桥（root bridge）、计算无环路径。

### 交换机 Switch
- 多端口的网桥。
- 每个端口是一个独立的冲突域（collision domain）。
- 支持全双工（full duplex），消除冲突。

### 网络设备对比
| 设备 | 英文 | 工作层次 | 特点 |
|------|------|----------|------|
| 中继器 | Repeater | 物理层 | 放大信号，扩展距离 |
| 集线器 | Hub | 物理层 | 多端口中继器，一个冲突域 |
| 网桥 | Bridge | 数据链路层 | 按 MAC 地址转发，分割冲突域 |
| 交换机 | Switch | 数据链路层 | 多端口网桥，每个端口独立冲突域 |
| 路由器 | Router | 网络层 | 按 IP 地址转发，分割广播域 |
| 网关 | Gateway | 传输层及以上 | 协议转换 |

### VLAN
**VLAN（Virtual LAN，虚拟局域网）** 可按端口、MAC 地址、协议类型划分，提高安全性和灵活性。

---

## 4.6 典型例题与解析

### 例题1：CSMA/CD 最小帧长
**题目**：CSMA/CD 网络带宽 200 Mbps，最大距离 100 米，信号速度 200 m/μs，求最小帧长。

**解析**：
1. 往返传播时延：
   $$
   2\tau = \frac{2 \times 100}{200\ \text{m}/\mu\text{s}} = 1\ \mu\text{s}
   $$
2. 最小帧长：
   $$
   L_{min} = 200\ \text{Mbps} \times 1\ \mu\text{s} = 200\ \text{bits} = 25\ \text{bytes}
   $$

### 例题2：曼彻斯特编码
**题目**：画出比特串 `1010` 的曼彻斯特编码波形。

**解析**：
假设 1 = 高→低，0 = 低→高：
```
1: 高 低
0: 低 高
1: 高 低
0: 低 高
```
每个比特中间都有一次跳变。
