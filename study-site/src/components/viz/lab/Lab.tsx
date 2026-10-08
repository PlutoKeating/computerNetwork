import React, { useState } from 'react';
import { ArrowDefs, C, StepControls, TextInput, VizCard, useStepper } from '../kit';
import MsgFlow, { type FlowStep } from '../ch6/MsgFlow';
import MovingDot from '../ch6/MovingDot';

/* ---------------- Delayed duplicate SYN ---------------- */

export const OldSyn: React.FC = () => {
  const steps: FlowStep[] = [
    { left: 'CLOSED', right: 'LISTEN', note: '服务器在 LISTEN 状态等待连接。' },
    {
      msg: { from: 'L', label: '旧 SYN seq=100', sub: '途中滞留，暂未到达', color: 'slate', dashed: true },
      left: 'SYN-SENT',
      note: '客户端发出 SYN（seq=100），这个段在某个路由器上滞留了很久。',
    },
    { left: 'CLOSED', note: '客户端超时，重发 SYN，正常完成了一次连接、传完数据并关闭。客户端现在没有任何连接请求。' },
    {
      msg: { from: 'L', label: '旧 SYN seq=100 迟到', sub: '服务器以为是新请求', color: 'amber' },
      note: '那个滞留的旧 SYN 此时才到达服务器。',
    },
    {
      msg: { from: 'R', label: 'SYN=1, ACK=1', sub: 'seq=300, ack=101', color: 'violet' },
      right: 'SYN-RCVD',
      note: '服务器回 SYN+ACK。如果只有两次握手，服务器此时就认为连接已建立，会一直为它保留资源。',
    },
    {
      msg: { from: 'L', label: 'RST', sub: '我没有请求过这个连接', color: 'red' },
      right: 'LISTEN',
      note: '三次握手要求客户端再确认一次。客户端发现 ack=101 对应的不是自己当前的请求，回 RST（或不回应），服务器放弃这次连接。',
    },
  ];
  return <MsgFlow title="已失效的连接请求：三次握手的原因" leftName="客户端" rightName="服务器" steps={steps} />;
};

/* ---------------- Seq / Ack calculator ---------------- */

export const SeqAck: React.FC = () => {
  const [cs, setCs] = useState('1000');
  const [cl, setCl] = useState('100');
  const [ss, setSs] = useState('5000');
  const [sl, setSl] = useState('50');
  const c = Number(cs) || 0;
  const a = Number(cl) || 0;
  const s = Number(ss) || 0;
  const b = Number(sl) || 0;
  const steps: FlowStep[] = [
    { note: '连接已建立。下面的序列号都是“本段第一个数据字节的编号”。' },
    {
      msg: { from: 'L', label: `seq=${c}, 数据 ${a} 字节`, sub: `字节 ${c} … ${c + a - 1}`, color: 'blue' },
      note: `客户端发送 ${a} 字节，序列号 ${c}。下一个段将从 ${c} + ${a} = ${c + a} 开始。`,
    },
    {
      msg: { from: 'R', label: `ACK=${c + a}; seq=${s}, 数据 ${b} 字节`, sub: `ack = ${c} + ${a}`, color: 'violet' },
      note: `服务器确认号 = ${c} + ${a} = ${c + a}，表示期望下一个字节 ${c + a}。它顺带（捎带确认）发出自己的 ${b} 字节，序列号 ${s}。`,
    },
    {
      msg: { from: 'L', label: `ACK=${s + b}`, sub: `ack = ${s} + ${b}`, color: 'green' },
      note: `客户端确认号 = ${s} + ${b} = ${s + b}。规律：ACK = 对方 SEQ + 数据长度。`,
    },
  ];
  return (
    <MsgFlow
      title="序列号 / 确认号计算器"
      leftName="客户端"
      rightName="服务器"
      steps={steps}
      extraControls={
        <>
          <TextInput label="C seq" value={cs} onChange={(e) => setCs(e.target.value)} className="w-16" />
          <TextInput label="C 字节" value={cl} onChange={(e) => setCl(e.target.value)} className="w-12" />
          <TextInput label="S seq" value={ss} onChange={(e) => setSs(e.target.value)} className="w-16" />
          <TextInput label="S 字节" value={sl} onChange={(e) => setSl(e.target.value)} className="w-12" />
        </>
      }
    />
  );
};

/* ---------------- ARP + ICMP on a LAN ---------------- */

const HOSTS = [
  { id: 'A', ip: '192.168.1.10', mac: 'AA-AA-AA-AA-AA-AA', x: 90 },
  { id: 'B', ip: '192.168.1.20', mac: 'BB-BB-BB-BB-BB-BB', x: 230 },
  { id: 'C', ip: '192.168.1.30', mac: 'CC-CC-CC-CC-CC-CC', x: 370 },
  { id: 'D', ip: '192.168.1.40', mac: 'DD-DD-DD-DD-DD-DD', x: 510 },
];
const SW = { x: 300, y: 60 };
const HY = 190;

interface ArpStep {
  /** Packets moving this step: from host id (or 'SW') to host id (or 'SW'). */
  moves: [string, string][];
  color: keyof typeof C;
  label: string;
  dropped?: string[];
  cacheA?: boolean;
  cacheC?: boolean;
  note: string;
}

const ARP_STEPS: ArpStep[] = [
  { moves: [], color: 'slate', label: '', note: 'A 要 ping 192.168.1.30。同一网段可以直接交付，但封装以太网帧需要 C 的 MAC 地址，A 的 ARP 缓存是空的。' },
  {
    moves: [['A', 'SW'], ['SW', 'B'], ['SW', 'C'], ['SW', 'D']],
    color: 'amber',
    label: 'ARP 请求（广播 FF-FF-FF-FF-FF-FF）：谁是 192.168.1.30？请告诉 192.168.1.10 / AA-AA…',
    note: 'A 发送 ARP 请求，目的 MAC 为广播地址，交换机把它转发到所有端口。',
  },
  {
    moves: [],
    color: 'amber',
    label: 'B、D：目标 IP 不是我，丢弃；C：是我，先记下 A 的 IP–MAC',
    dropped: ['B', 'D'],
    cacheC: true,
    note: 'B 和 D 对比目标 IP 后丢弃请求。C 发现是问自己，并顺便把 A 的映射记入自己的缓存。',
  },
  {
    moves: [['C', 'SW'], ['SW', 'A']],
    color: 'green',
    label: 'ARP 响应（单播给 AA-AA…）：192.168.1.30 的 MAC 是 CC-CC…',
    cacheC: true,
    note: 'C 用单播回 ARP 响应，只有 A 收到。',
  },
  {
    moves: [['A', 'SW'], ['SW', 'C']],
    color: 'blue',
    label: 'ICMP 回显请求 Echo Request（类型 8），目的 MAC = CC-CC…',
    cacheA: true,
    cacheC: true,
    note: 'A 把映射存入 ARP 缓存（arp -a 可以看到），然后发出 ping 的 ICMP 回显请求。',
  },
  {
    moves: [['C', 'SW'], ['SW', 'A']],
    color: 'violet',
    label: 'ICMP 回显应答 Echo Reply（类型 0）',
    cacheA: true,
    cacheC: true,
    note: 'C 回 ICMP 回显应答，ping 成功。下次再 ping C，A 直接查缓存，不再发 ARP 请求（缓存项过期后才重新请求）。',
  },
];

const posOf = (id: string) => (id === 'SW' ? { x: SW.x, y: SW.y + 18 } : { x: HOSTS.find((h) => h.id === id)!.x, y: HY - 22 });

export const ArpIcmp: React.FC = () => {
  const st = useStepper(ARP_STEPS.length, 2200);
  const s = ARP_STEPS[st.step];
  return (
    <VizCard
      title="ARP 解析 + ping（ICMP）抓包过程"
      controls={<StepControls st={st} />}
      hint={
        <div>
          <div>{s.note}</div>
          {s.label && <div className="mt-1 text-xs font-mono" style={{ color: C[s.color] }}>{s.label}</div>}
        </div>
      }
    >
      <svg viewBox="0 0 600 330" width="100%" style={{ maxWidth: 680 }} className="mx-auto block">
        <ArrowDefs />
        <rect x={SW.x - 50} y={SW.y - 18} width={100} height={36} rx={6} fill={C.slateSoft} stroke={C.slate} />
        <text x={SW.x} y={SW.y + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>交换机</text>
        {HOSTS.map((h) => {
          const dropped = s.dropped?.includes(h.id);
          return (
            <g key={h.id}>
              <line x1={SW.x} y1={SW.y + 18} x2={h.x} y2={HY - 22} stroke={C.line} strokeWidth={2} />
              <rect x={h.x - 55} y={HY - 22} width={110} height={44} rx={6} fill={dropped ? C.slateSoft : 'white'} stroke={h.id === 'A' || h.id === 'C' ? C.blue : C.slate} strokeWidth={1.5} />
              <text x={h.x} y={HY - 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>主机 {h.id}</text>
              <text x={h.x} y={HY + 12} textAnchor="middle" fontSize={10} fontFamily="monospace" fill={C.slate}>{h.ip}</text>
              {dropped && (
                <text x={h.x + 44} y={HY - 12} fontSize={18} fontWeight={700} fill={C.red}>✕</text>
              )}
            </g>
          );
        })}
        {s.moves.map(([f, t], i) => {
          const a = posOf(f);
          const b = posOf(t);
          const d = `M${a.x},${a.y} L${b.x},${b.y}`;
          return (
            <g key={`${st.step}-${i}`}>
              <path d={d} stroke={C[s.color]} strokeWidth={2.5} fill="none" markerEnd={`url(#arrow-${s.color})`} />
              <MovingDot x1={a.x} y1={a.y} x2={b.x} y2={b.y} color={C[s.color]} r={7} dur={800} delay={f === 'SW' ? 800 : 0} />
            </g>
          );
        })}
        {[
          { host: 'A', x: 20, show: s.cacheA, entry: '192.168.1.30  CC-CC-CC-CC-CC-CC' },
          { host: 'C', x: 310, show: s.cacheC, entry: '192.168.1.10  AA-AA-AA-AA-AA-AA' },
        ].map((c) => (
          <g key={c.host} transform={`translate(${c.x},240)`}>
            <rect width={270} height={70} rx={6} fill={c.show ? C.greenSoft : C.slateSoft} stroke={c.show ? C.green : C.line} />
            <text x={10} y={18} fontSize={11} fontWeight={600} fill={C.ink}>主机 {c.host} 的 ARP 缓存（arp -a）</text>
            <text x={10} y={36} fontSize={10} fontFamily="monospace" fill={C.slate}>IP 地址        物理地址</text>
            <text x={10} y={54} fontSize={10} fontFamily="monospace" fill={c.show ? C.green : C.slate}>
              {c.show ? c.entry : '（无条目）'}
            </text>
          </g>
        ))}
      </svg>
    </VizCard>
  );
};
