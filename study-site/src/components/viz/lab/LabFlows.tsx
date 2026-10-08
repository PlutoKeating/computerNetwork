import React, { useState } from 'react';
import { Seg } from '../kit';
import MsgFlow, { type FlowStep } from '../ch6/MsgFlow';

/* ---------------- TCP handshake failure scenarios (Task 1) ---------------- */

type FailMode = 'rst' | 'timeout' | 'synack';

const FAIL: Record<FailMode, { title: string; right: string; steps: FlowStep[] }> = {
  rst: {
    title: '握手失败①：目的端口没有进程监听 → RST',
    right: '服务器 :8080 未监听',
    steps: [
      { left: 'CLOSED', right: '无 LISTEN', note: '客户端执行 telnet 192.168.1.20 8080，但服务器上没有程序监听 8080 端口。' },
      {
        msg: { from: 'L', label: 'SYN', sub: 'seq=x', color: 'blue' },
        left: 'SYN-SENT',
        note: '客户端照常发出 SYN。',
      },
      {
        msg: { from: 'R', label: 'RST, ACK', sub: 'seq=0, ack=x+1', color: 'red' },
        note: '服务器的 TCP 发现该端口没有进程，立即回 RST+ACK 拒绝连接。Wireshark 中这一行显示 [RST, ACK]，通常标红。',
      },
      {
        left: 'CLOSED',
        note: '客户端收到 RST，connect() 立即失败，报错 “Connection refused”（连接被拒绝）。整个过程只有两个段，不重传。',
      },
    ],
  },
  timeout: {
    title: '握手失败②：SYN 没有回应 → 指数退避重传后放弃',
    right: '服务器（无回应）',
    steps: [
      { left: 'CLOSED', right: '收不到', note: '目的主机关机、IP 不可达，或防火墙直接丢弃 SYN，客户端收不到任何回应。' },
      {
        msg: { from: 'L', label: 'SYN（t=0 s）', sub: 'seq=x', color: 'blue', dashed: true },
        left: 'SYN-SENT',
        note: 't = 0 s：发出第一个 SYN，启动重传计时器，初始超时 1 s（Linux）。',
      },
      {
        msg: { from: 'L', label: 'SYN 重传（t=1 s）', sub: 'seq=x 不变', color: 'amber', dashed: true },
        note: 't = 1 s 超时，重传 SYN。序列号不变。Wireshark 标注 [TCP Retransmission]。超时时间翻倍为 2 s。',
      },
      {
        msg: { from: 'L', label: 'SYN 重传（t=3 s）', sub: '超时 2 s', color: 'amber', dashed: true },
        note: 't = 3 s 再次重传，下一次超时 4 s。每次超时时间翻倍，这叫指数退避。',
      },
      {
        msg: { from: 'L', label: 'SYN 重传（t=7 s）', sub: '超时 4 s', color: 'amber', dashed: true },
        note: '之后依次在 t = 15、31、63 s 重传（Linux 默认 tcp_syn_retries = 6，共重传 6 次）。',
      },
      {
        msg: { from: 'L', label: '…… t=15、31、63 s', sub: '超时 8、16、32 s', color: 'amber', dashed: true },
        note: '第 6 次重传后再等 64 s 仍无回应。',
      },
      {
        left: 'CLOSED',
        note: 't = 1+2+4+8+16+32+64 = 127 s，客户端放弃，connect() 报错 “Connection timed out”（连接超时）。Windows 默认只重传 2 次，失败得更快。',
      },
    ],
  },
  synack: {
    title: '握手失败③：SYN-ACK 丢失 → 双方各自超时重传',
    right: '服务器 Server',
    steps: [
      { left: 'CLOSED', right: 'LISTEN', note: '服务器正常监听。' },
      {
        msg: { from: 'L', label: 'SYN', sub: 'seq=x', color: 'blue' },
        left: 'SYN-SENT',
        note: '客户端发出 SYN，服务器收到。',
      },
      {
        msg: { from: 'R', label: 'SYN, ACK（丢失）', sub: 'seq=y, ack=x+1', color: 'red', dashed: true },
        right: 'SYN-RCVD',
        note: '服务器回 SYN-ACK，进入 SYN-RCVD，并为这个半开连接（half-open）分配资源。这个段在途中丢失。',
      },
      {
        msg: { from: 'L', label: 'SYN 重传', sub: 'seq=x', color: 'amber' },
        note: '客户端等不到 SYN-ACK，超时后重传 SYN。服务器同样会超时重传 SYN-ACK，哪一方先重传都可以把握手接上。',
      },
      {
        msg: { from: 'R', label: 'SYN, ACK 重传', sub: 'seq=y, ack=x+1', color: 'violet' },
        note: '服务器重发 SYN-ACK（Wireshark 标注 [TCP Retransmission]）。',
      },
      {
        msg: { from: 'L', label: 'ACK', sub: 'seq=x+1, ack=y+1', color: 'green' },
        left: 'ESTABLISHED',
        right: 'ESTABLISHED',
        note: '第三个 ACK 到达，连接建立。若第三个 ACK 丢失，服务器停在 SYN-RCVD 重传 SYN-ACK，多次失败后释放这个半开连接。大量伪造的 SYN 让服务器堆满半开连接，就是 SYN Flood 攻击。',
      },
    ],
  },
};

export const HandshakeFail: React.FC = () => {
  const [mode, setMode] = useState<FailMode>('rst');
  const s = FAIL[mode];
  return (
    <MsgFlow
      key={mode}
      title={s.title}
      leftName="客户端 Client"
      rightName={s.right}
      steps={s.steps}
      extraControls={
        <Seg
          value={mode}
          onChange={setMode}
          options={[
            { value: 'rst', label: 'RST 拒绝' },
            { value: 'timeout', label: '无回应超时' },
            { value: 'synack', label: 'SYN-ACK 丢失' },
          ]}
        />
      }
    />
  );
};

/* ---------------- FTP-like session over one TCP connection (Task 4) ---------------- */

const FTP_STEPS: FlowStep[] = [
  { left: 'socket()', right: '/ （listen 中）', note: '服务器已执行 socket → bind → listen，阻塞在 accept()。服务器当前目录为 /。' },
  { msg: { from: 'L', label: 'SYN', sub: 'connect() 发起', color: 'blue' }, left: 'connect()', note: '客户端调用 connect()，内核发出 SYN，开始三次握手。' },
  { msg: { from: 'R', label: 'SYN, ACK', color: 'violet' }, note: '服务器内核回 SYN-ACK。' },
  { msg: { from: 'L', label: 'ACK', color: 'green' }, left: '已连接', right: '/ （accept 返回）', note: '握手完成：客户端 connect() 返回，服务器 accept() 返回一个新的已连接套接字，之后用它收发命令。' },
  { msg: { from: 'L', label: 'LIST', sub: 'send("LIST\\n")', color: 'blue' }, note: '客户端发送命令 LIST，请求列出服务器当前目录。' },
  { msg: { from: 'R', label: '200 docs/ a.txt b.c', sub: '目录列表', color: 'violet' }, note: '服务器调用 opendir/readdir 读目录，把列表和状态码 200 发回。' },
  { msg: { from: 'L', label: 'CD docs', color: 'blue' }, note: '客户端请求切换工作目录到 docs。' },
  { msg: { from: 'R', label: '200 OK', sub: 'chdir("docs")', color: 'violet' }, right: '/docs', note: '服务器调用 chdir 切换目录并回 200。服务器为这个客户端记住当前目录 /docs。' },
  { msg: { from: 'L', label: 'GET report.pdf', color: 'blue' }, note: '客户端请求下载 report.pdf。' },
  { msg: { from: 'R', label: 'SIZE 2500', sub: '先发 8 字节长度头', color: 'violet' }, right: '/docs（发送中）', note: 'TCP 是字节流，不保留消息边界，所以服务器先发文件长度 2500，客户端据此知道要收多少字节。' },
  { msg: { from: 'R', label: '数据 1024 B', sub: '0–1023', color: 'violet' }, note: '服务器循环 fread + send，每次发 1024 字节。' },
  { msg: { from: 'R', label: '数据 1024 B', sub: '1024–2047', color: 'violet' }, note: '客户端循环 recv，累计收到 2048 字节，还差 452。' },
  { msg: { from: 'R', label: '数据 452 B', sub: '2048–2499', color: 'violet' }, right: '/docs', note: '收满 2500 字节，客户端关闭本地文件，下载完成。' },
  { msg: { from: 'L', label: 'PUT a.txt', sub: '命令 + 长度 + 数据', color: 'blue' }, note: '上传方向相反：客户端发 PUT 命令、文件长度，再发文件内容。' },
  { msg: { from: 'R', label: '200 saved', color: 'violet' }, note: '服务器按长度收满后写入 /docs/a.txt，回 200。' },
  { msg: { from: 'L', label: 'QUIT → FIN', sub: 'close()', color: 'red' }, left: 'close()', note: '客户端发 QUIT 后调用 close()，内核发 FIN，开始四次挥手。' },
  { msg: { from: 'R', label: 'ACK', sub: '确认客户端的 FIN', color: 'red' }, note: '服务器内核先确认客户端的 FIN。此时 recv 返回 0（对方已关闭），服务器退出这个客户端的命令循环。' },
  { msg: { from: 'R', label: 'FIN', sub: '服务器 close()', color: 'red' }, right: '会话结束', note: '服务器 close 已连接套接字，发出自己的 FIN，然后回到 accept 等下一个客户端。' },
  { msg: { from: 'L', label: 'ACK', color: 'green' }, left: 'TIME-WAIT', note: '客户端确认服务器的 FIN，进入 TIME-WAIT。整个会话只用一条 TCP 连接。' },
];

export const FtpSession: React.FC = () => (
  <MsgFlow title="类 FTP 文件传输会话（单条 TCP 连接）" leftName="客户端 client" rightName="服务器 server" steps={FTP_STEPS} ms={1400} />
);
