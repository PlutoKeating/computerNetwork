# 第7章 应用层：DNS

## 7.1 应用层概述

> 🟢 **来自资料**：Review PPT Chapter 7

**应用层（Application Layer）** 是 OSI 七层模型和 TCP/IP 四层模型的最上层，直接为用户应用程序提供网络服务。典型应用层协议包括：

- **DNS（Domain Name System，域名系统）**：域名 → IP 地址
- **HTTP（HyperText Transfer Protocol，超文本传输协议）**：Web 浏览
- **FTP（File Transfer Protocol，文件传输协议）**：文件传输
- **SMTP / POP3 / IMAP（Simple Mail Transfer Protocol / Post Office Protocol / Internet Message Access Protocol）**：电子邮件
- **DHCP（Dynamic Host Configuration Protocol）**：动态 IP 分配

---

## 7.2 DNS 域名系统

### 为什么需要 DNS
用户更容易记住**域名（Domain Name）**如 `www.scut.edu.cn`，但网络通信需要 **IP 地址（IP Address）**。**DNS** 负责完成域名到 IP 地址的解析（resolution）。

### 域名空间 Domain Name Space
DNS 采用层次树状结构，从右到左层级降低：

```
根域 Root (.)
 └── 顶级域 TLD（Top-Level Domain）
      ├── 国家/地区域：.cn, .uk, .jp
      ├── 通用域：.com, .edu, .org, .net, .gov
      └── 反向域：.in-addr.arpa
           └── 二级域 Second-Level Domain
                └── 子域 Subdomain
                     └── 主机 Host
```

### DNS 服务器类型
| 类型 | 英文 | 作用 |
|------|------|------|
| 根域名服务器 | Root Name Server | 管理根域，知道所有顶级域服务器地址 |
| 顶级域服务器 | TLD Server | 管理 .com、.edu、.cn 等顶级域 |
| 权威域名服务器 | Authoritative Name Server | 管理特定域的解析记录 |
| 本地域名服务器 | Local / Recursive DNS Server | 代理用户查询，缓存结果 |

### DNS 解析过程
1. 用户主机向**本地 DNS 服务器（Local DNS Server）**发起查询。
2. 若本地缓存无记录，本地服务器向**根服务器（Root Server）**查询。
3. 根服务器返回对应 **TLD 服务器**地址。
4. 本地服务器向 TLD 服务器查询，获得**权威服务器（Authoritative Server）**地址。
5. 本地服务器向权威服务器查询，获得最终 IP 地址。
6. 结果返回给用户主机，并在本地缓存。

### 递归查询与迭代查询
| 查询方式 | 英文 | 说明 |
|----------|------|------|
| 递归查询 | Recursive Query | 本地 DNS 服务器代替用户完成全部查询，返回最终结果 |
| 迭代查询 | Iterative Query | 上级服务器只返回下一步应查询的服务器地址，由本地服务器继续查询 |

### DNS 记录类型
| 记录类型 | 英文 | 用途 |
|----------|------|------|
| A | Address Record | 域名 → IPv4 地址 |
| AAAA | IPv6 Address Record | 域名 → IPv6 地址 |
| CNAME | Canonical Name Record | 别名 → 规范域名 |
| MX | Mail Exchange Record | 邮件服务器 |
| NS | Name Server Record | 指定该域的 DNS 服务器 |
| PTR | Pointer Record | IP 地址 → 域名（反向解析） |

### DNS 报文
DNS 使用 UDP 端口 53 进行查询，报文包括：
- **首部（Header）**：标识、标志、问题数、回答数等。
- **问题区（Question Section）**：待查询的域名和记录类型。
- **回答区（Answer Section）**：查询结果记录。
- **授权区（Authority Section）**与**附加区（Additional Section）**：提供相关服务器信息。

---

## 7.3 典型例题与解析

### 例题1：DNS 查询类型
**题目**：简述递归查询与迭代查询的区别。

**解析**：
- **递归查询**：本地 DNS 服务器负责全程查询并返回最终结果给用户。
- **迭代查询**：本地 DNS 服务器逐级询问，上级服务器只返回下一步查询目标，最终由本地服务器汇总结果。

### 例题2：DNS 记录
**题目**：将域名 `www.example.com` 解析为 IPv4 地址应使用什么 DNS 记录？

**解析**：
使用 **A 记录（Address Record）**。
