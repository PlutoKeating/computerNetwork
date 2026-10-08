> 🎯 **本章考点**（Review 2026 IFT · Chapter 7）
> - [DNS 是什么](#dns) · [端口：UDP 53 / TCP 53](#dns-port) · [层次结构](#dns-hierarchy) · [解析过程](#dns-resolution) · [记录类型](#dns-records)

## 7.1 DNS 域名系统 {#dns}

**[域名系统](term:dns)** 把人记得住的**[域名](term:domain-name)**翻译成机器通信用的 **IP 地址**，例如 `www.scut.edu.cn` → `202.38.x.x`。

DNS 是一个**[层次分布式命名系统](term:hierarchical-distributed-naming-system)**：
- **层次**：域名按树状分级管理，每一级只负责自己下面的一层。
- **分布式**：全世界的记录分散保存在大量服务器上，没有一台服务器保存全部记录。

DNS 属于[应用层](term:application-layer)协议，其他应用（浏览器、邮件程序）在通信前先调用它查地址。

### DNS 使用的端口 {#dns-port}

| 用途 | 传输协议 | 端口 |
|------|---------|------|
| 普通查询（一问一答，报文小） | **[UDP](term:udp)** | **53** |
| **[区域传输](term:zone-transfer)**（主服务器把整个区的记录复制给从服务器，数据量大、要求可靠） | **[TCP](term:tcp)** | **53** |

查询用 UDP 是因为一次查询只有一来一回，丢了重发即可，省去 TCP [三次握手](term:three-way-handshake)的开销。

---

## 7.2 DNS 层次结构 {#dns-hierarchy}

域名从右往左级别依次降低：`www.scut.edu.cn.` 最右边的点是**根域**。

```viz
dns-tree
```

| 层级 | 例子 | 说明 |
|------|------|------|
| **[根域](term:root-domain)** | `.` | 树的顶端，由根服务器负责 |
| **[顶级域](term:tld)** | `.com` `.org` `.net` `.edu` `.cn` `.uk` | 通用顶级域和国家/地区顶级域 |
| **[二级域](term:second-level-domain)** | `scut.edu.cn`、`google.com` | 机构申请到的域名 |
| **[子域](term:subdomain)** | `www.scut.edu.cn`、`mail.google.com` | 机构在自己的域下自行划分 |

> ⚠️ 考试文档把 `scut.edu.cn` 作为二级域的例子。严格按层数数，`.cn` 下面的 `edu.cn` 是第二级，`scut.edu.cn` 是第三级。答题时按文档的说法写，理解时知道“每多一个标号就低一级”。

---

## 7.3 DNS 解析过程 {#dns-resolution}

以查询 `www.scut.edu.cn` 为例，涉及四类角色：

| 角色 | 作用 |
|------|------|
| **[本地DNS解析器](term:local-dns-resolver)** | 替客户端完成查询，并缓存结果；一般由学校或运营商提供 |
| **[根服务器](term:root-server)** | 知道所有顶级域服务器的地址 |
| **[TLD服务器](term:tld-server)** | 知道其下各域的权威服务器地址 |
| **[权威服务器](term:authoritative-server)** | 保存某个域的真实记录，给出最终答案 |

六个步骤：
1. 客户端向本地DNS解析器发**[递归查询](term:recursive-query)**。
2. 本地解析器**[缓存](term:cache)**里没有，就去问**根服务器**。
3. 根服务器返回 **TLD服务器**的地址。
4. TLD服务器返回**权威服务器**的地址。
5. 权威服务器返回 **IP 地址**。
6. 本地解析器**缓存**结果，再返回给客户端。

切换下面的模式，对比两种查询方式和缓存命中：

```viz
dns-resolve
```

| 查询方式 | 被问的服务器做什么 | 用在哪一段 |
|---------|------------------|-----------|
| **递归查询** | 负责查到最终结果再返回 | 客户端 → 本地DNS解析器 |
| **[迭代查询](term:iterative-query)** | 只告诉对方“下一步去问谁” | 本地DNS解析器 → 根 / TLD / 权威服务器 |

**缓存**让大多数查询在第 1 步就结束：本地解析器保存查过的记录，在记录的 [TTL](term:ttl)（生存时间）内再次查询直接回答。

---

## 7.4 DNS 记录类型 {#dns-records}

权威服务器以**[资源记录](term:resource-record)**的形式保存数据。每条记录：`域名  TTL  类型  值`。

| 类型 | 含义 | 例子 |
|------|------|------|
| **[A](term:dns-a)** | 域名 → **IPv4** 地址 | `www.scut.edu.cn  A  202.38.x.x` |
| **[AAAA](term:dns-aaaa)** | 域名 → **IPv6** 地址 | `www.example.com  AAAA  2001:db8::1` |
| **[CNAME](term:dns-cname)** | 规范名称（别名 → 真名） | `www.example.com  CNAME  web1.example.com` |
| **[MX](term:dns-mx)** | 邮件交换：该域的邮件服务器 | `scut.edu.cn  MX  10 mail.scut.edu.cn` |
| **[NS](term:dns-ns)** | 名称服务器：该域的权威服务器 | `scut.edu.cn  NS  ns1.scut.edu.cn` |
| **[PTR](term:dns-ptr)** | 指针：IP → 域名（[反向解析](term:reverse-dns)） | `1.0.0.10.in-addr.arpa  PTR  host.example.com` |
| **[SOA](term:dns-soa)** | 权威起始：该区的主服务器、管理员、序列号、刷新时间等 | 每个区有且只有一条 |
| **[TXT](term:dns-txt)** | 文本记录：任意说明文字，常用于域名验证、反垃圾邮件 | `example.com  TXT  "v=spf1 …"` |

**例**：给 `alice@scut.edu.cn` 发邮件时，发送方先查 `scut.edu.cn` 的 **MX** 记录得到邮件服务器名 `mail.scut.edu.cn`，再查它的 **A** 记录得到 IP 地址。

---

## 7.5 典型例题 {#examples}

**例 1**：DNS 查询和[区域传输](term:zone-transfer)分别用什么传输协议？

查询用 **UDP 53**：报文小、一问一答，丢失后重发即可。区域传输用 **TCP 53**：要复制整个区的记录，数据量大，需要可靠传输。

**例 2**：主机第一次访问 `www.scut.edu.cn`，[本地DNS解析器](term:local-dns-resolver)缓存为空，采用“客户端[递归](term:recursive-query) + 解析器[迭代](term:iterative-query)”，本地解析器一共要发出几次查询？

3 次：根服务器、TLD服务器、权威服务器各一次。再次访问时缓存命中，0 次。

**例 3**：把 `www.example.com` 解析为 IPv6 地址查什么记录？查某 IP 对应的域名呢？

IPv6 查 **[AAAA](term:dns-aaaa)** 记录；由 IP 查域名用 **[PTR](term:dns-ptr)** 记录（反向解析）。

---

## 附录：暂未被考试重点覆盖 {#appendix}

> 📎 以下内容未出现在 Review 2026 IFT 考点中，保留供查阅。

- **其他应用层协议**：[HTTP](term:http)（Web，TCP 80）、[FTP](term:ftp)（文件传输，TCP 20/21）、[SMTP](term:smtp)（发送邮件，TCP 25）、[POP3](term:pop3) / [IMAP](term:imap)（收取邮件）、[DHCP](term:dhcp)（动态分配 IP，UDP 67/68）。
- **DNS 报文结构**：头部（标识、标志、问题数、回答数等）、问题区（要查的域名和类型）、回答区（结果记录）、授权区与附加区（相关服务器信息）。查询和响应使用同一格式，用标识字段配对。
