import React, { useState } from 'react';
import { C, VizCard } from '../kit';
import { BitRuler, FieldRows, rowsHeight, type Field } from './FieldGrid';

const W = 560;
const X = 40;

type DescField = Field & { desc: string };

const TCP_FIELDS: DescField[] = [
  { name: '源端口', bits: 16, sub: '16 位', desc: '发送进程的端口号。' },
  { name: '目的端口', bits: 16, sub: '16 位', desc: '接收进程的端口号，如 HTTP 用 80。' },
  { name: '序列号 Sequence Number', bits: 32, sub: '32 位', color: 'violet', desc: '本段数据第一个字节的编号。TCP 给每个字节编号。' },
  { name: '确认号 Acknowledgment Number', bits: 32, sub: '32 位', color: 'violet', desc: '期望收到的下一个字节编号，ACK=1 时有效。确认号 N 表示 N-1 及以前的字节都已收到。' },
  { name: '数据偏移', bits: 4, sub: '4', color: 'amber', desc: '头部长度，单位 4 字节。最小 5（20 字节），最大 15（60 字节），所以 TCP 头部为 20–60 字节。' },
  { name: '保留', bits: 6, sub: '6', color: 'slate', desc: '保留位，置 0。' },
  { name: '标志', bits: 6, sub: '6', color: 'red', desc: '6 个 1 位标志：URG（紧急指针有效）、ACK（确认号有效）、PSH（尽快交付）、RST（重置连接）、SYN（建立连接）、FIN（释放连接）。' },
  { name: '窗口大小', bits: 16, sub: '16 位', color: 'green', desc: '接收方还能接收的字节数（rwnd），用于流量控制。' },
  { name: '校验和', bits: 16, sub: '16 位', color: 'amber', desc: '覆盖伪头部 + TCP 头部 + 数据，用于差错检测。' },
  { name: '紧急指针', bits: 16, sub: '16 位', desc: 'URG=1 时有效，指出紧急数据的末尾位置。' },
  { name: '选项（可变，0–40 字节）', bits: 32, sub: '如 MSS、窗口扩大', color: 'slate', desc: '可选字段，如最大报文段长度 MSS。选项让头部从 20 字节增长到最多 60 字节。' },
];

export const TcpHeader: React.FC = () => {
  const [picked, setPicked] = useState<DescField>(TCP_FIELDS[2]);
  const h = rowsHeight(TCP_FIELDS) + 40;
  return (
    <VizCard title="TCP 头部（点击字段查看含义）" hint={<span><b>{picked.name}</b>：{picked.desc}</span>}>
      <svg viewBox={`0 0 ${W + 2 * X} ${h}`} width="100%" style={{ maxWidth: 680 }} className="mx-auto block">
        <BitRuler x={X} y={14} w={W} />
        <FieldRows fields={TCP_FIELDS} x={X} y={22} w={W} picked={picked.name} onPick={(f) => setPicked(f as DescField)} />
        <text x={X + W + 6} y={22 + 100} fontSize={11} fill={C.slate} transform={`rotate(90 ${X + W + 6} ${22 + 100})`} textAnchor="middle">
          固定 20 字节
        </text>
      </svg>
    </VizCard>
  );
};

const UDP_FIELDS: Field[] = [
  { name: '源端口', bits: 16, sub: '16 位' },
  { name: '目的端口', bits: 16, sub: '16 位' },
  { name: '长度', bits: 16, sub: '头部+数据，字节', color: 'green' },
  { name: '校验和', bits: 16, sub: 'IPv4 可选 / IPv6 强制', color: 'amber' },
  { name: '数据', bits: 32, sub: '应用层报文', color: 'slate' },
];

export const UdpHeader: React.FC = () => (
  <VizCard title="UDP 头部：只有 8 字节">
    <svg viewBox={`0 0 ${W + 2 * X} 150`} width="100%" style={{ maxWidth: 680 }} className="mx-auto block">
      <BitRuler x={X} y={14} w={W} />
      <FieldRows fields={UDP_FIELDS} x={X} y={22} w={W} />
      <path d={`M${X - 8},24 L${X - 14},24 L${X - 14},100 L${X - 8},100`} stroke={C.blue} fill="none" />
      <text x={X - 18} y={66} fontSize={11} fill={C.blue} textAnchor="end">
        8B
      </text>
    </svg>
  </VizCard>
);

const PSEUDO: Field[] = [
  { name: '源 IP 地址', bits: 32, sub: '32 位（取自 IP 头部）', color: 'violet' },
  { name: '目的 IP 地址', bits: 32, sub: '32 位（取自 IP 头部）', color: 'violet' },
  { name: '保留 = 0', bits: 8, sub: '8 位', color: 'slate' },
  { name: '协议', bits: 8, sub: '6=TCP 17=UDP', color: 'violet' },
  { name: 'TCP/UDP 长度', bits: 16, sub: '16 位', color: 'violet' },
];

export const PseudoHeader: React.FC = () => {
  const ph = rowsHeight(PSEUDO);
  const uh = rowsHeight(UDP_FIELDS);
  const y0 = 30;
  const y1 = y0 + ph + 18;
  const total = y1 + uh;
  return (
    <VizCard
      title="伪头部 + UDP 数据报：校验和覆盖的范围"
      hint="伪头部只在计算校验和时临时拼在前面，不随分组发送。接收方用收到的 IP 头部重新拼出伪头部再校验：如果分组被送错了主机（目的 IP 不符），校验就会失败。"
    >
      <svg viewBox={`0 0 ${W + 2 * X + 90} ${total + 20}`} width="100%" style={{ maxWidth: 760 }} className="mx-auto block">
        <text x={X} y={y0 - 10} fontSize={12} fontWeight={600} fill={C.violet}>
          伪头部 Pseudo-header（12 字节，不发送）
        </text>
        <FieldRows fields={PSEUDO} x={X} y={y0} w={W} dashed />
        <text x={X} y={y1 - 6} fontSize={12} fontWeight={600} fill={C.blue}>
          真实发送的 UDP 数据报
        </text>
        <FieldRows fields={UDP_FIELDS} x={X} y={y1} w={W} />
        <path
          d={`M${X + W + 8},${y0} L${X + W + 18},${y0} L${X + W + 18},${total} L${X + W + 8},${total}`}
          stroke={C.amber}
          strokeWidth={2}
          fill="none"
        />
        <text x={X + W + 24} y={(y0 + total) / 2 - 6} fontSize={12} fontWeight={600} fill={C.amber}>
          校验和
        </text>
        <text x={X + W + 24} y={(y0 + total) / 2 + 10} fontSize={12} fontWeight={600} fill={C.amber}>
          覆盖范围
        </text>
      </svg>
    </VizCard>
  );
};
