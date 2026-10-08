import React, { useState } from 'react';
import { C, Seg, VizCard, type VizProps } from '../kit';

interface Field {
  name: string;
  bits: number;
  desc: string;
  rows?: number; // vertical span in 32-bit rows
  dashed?: boolean;
  tone?: string;
}

const V4: Field[][] = [
  [
    { name: '版本 Version', bits: 4, desc: '4 位。IPv4 填 4（0100）。' },
    { name: 'IHL', bits: 4, desc: '4 位，头部长度，单位是 32 位字（4 字节）。最小 5 → 20 字节，最大 15 → 60 字节。' },
    { name: '服务类型 ToS/DSCP', bits: 8, desc: '8 位，QoS 优先级。' },
    { name: '总长度 Total Length', bits: 16, desc: '16 位，头部 + 数据的总字节数，最大 65535。' },
  ],
  [
    { name: '标识 Identification', bits: 16, desc: '16 位。同一原始分组的所有分片标识相同，接收方据此重组。', tone: C.violetSoft },
    { name: '标志 Flags', bits: 3, desc: '3 位：DF = 不分片，MF = 后面还有分片。', tone: C.violetSoft },
    { name: '片偏移 Fragment Offset', bits: 13, desc: '13 位，本分片在原分组中的位置，单位 8 字节。', tone: C.violetSoft },
  ],
  [
    { name: 'TTL', bits: 8, desc: '8 位，生存时间。每经过一个路由器减 1，减到 0 丢弃并发 ICMP 超时报文，防止分组在环路中无限转发。', tone: C.amberSoft },
    { name: '协议 Protocol', bits: 8, desc: '8 位，上层协议：6 = TCP，17 = UDP，1 = ICMP。', tone: C.amberSoft },
    { name: '头部校验和', bits: 16, desc: '16 位，只校验头部。TTL 每跳变化，所以每个路由器都要重算。', tone: C.amberSoft },
  ],
  [{ name: '源 IP 地址 Source Address', bits: 32, desc: '32 位，发送方 IP 地址。', tone: C.blueSoft }],
  [{ name: '目的 IP 地址 Destination Address', bits: 32, desc: '32 位，接收方 IP 地址。路由器按它查路由表。', tone: C.blueSoft }],
  [{ name: '选项 Options（可变，很少用）', bits: 32, desc: '0–40 字节，所以头部长度在 20–60 字节之间变化。', dashed: true }],
];

const V6: Field[][] = [
  [
    { name: '版本', bits: 4, desc: '4 位，IPv6 填 6。' },
    { name: '流量类别 Traffic Class', bits: 8, desc: '8 位，对应 IPv4 的服务类型。' },
    { name: '流标签 Flow Label', bits: 20, desc: '20 位，标识同一个分组流，便于 QoS（IPv4 没有）。', tone: C.greenSoft },
  ],
  [
    { name: '有效载荷长度 Payload Length', bits: 16, desc: '16 位，头部之后的字节数（头部固定 40 字节，不计入）。' },
    { name: '下一个头部 Next Header', bits: 8, desc: '8 位，对应 IPv4 的协议字段，也用来串联扩展头部。' },
    { name: '跳数限制 Hop Limit', bits: 8, desc: '8 位，对应 IPv4 的 TTL。' },
  ],
  [{ name: '源地址 Source Address（128 位）', bits: 32, rows: 4, desc: '128 位源 IPv6 地址。', tone: C.blueSoft }],
  [{ name: '目的地址 Destination Address（128 位）', bits: 32, rows: 4, desc: '128 位目的 IPv6 地址。', tone: C.blueSoft }],
];

const BIT = 17;
const ROW = 34;
const X0 = 40;

const IpHeader: React.FC<VizProps> = ({ args }) => {
  const [ver, setVer] = useState<'v4' | 'v6'>(args.ver === 'v6' ? 'v6' : 'v4');
  const [sel, setSel] = useState<Field | null>(null);
  const rows = ver === 'v4' ? V4 : V6;
  let y = 24;
  const shapes: React.ReactNode[] = [];
  rows.forEach((row, ri) => {
    let x = X0;
    const span = row[0].rows ?? 1;
    row.forEach((f, fi) => {
      const w = f.bits * BIT;
      const h = ROW * (f.rows ?? 1);
      const on = sel?.name === f.name;
      shapes.push(
        <g key={`${ri}-${fi}`} onClick={() => setSel(f)} style={{ cursor: 'pointer' }}>
          <rect x={x} y={y} width={w} height={h} fill={on ? C.amber : f.tone ?? '#fff'} stroke={C.slate} strokeDasharray={f.dashed ? '5 4' : undefined} />
          <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={f.bits <= 4 ? 10 : 12} fill={on ? '#fff' : C.ink}>
            {f.bits <= 4 ? f.name.split(' ')[0] : f.name}
          </text>
        </g>,
      );
      x += w;
    });
    y += ROW * span;
  });
  const height = y + 12;
  return (
    <VizCard
      title={ver === 'v4' ? 'IPv4 分组头部（每行 32 位，点击字段看说明）' : 'IPv6 固定头部（40 字节，点击字段看说明）'}
      controls={
        <Seg
          value={ver}
          onChange={(v) => {
            setVer(v);
            setSel(null);
          }}
          options={[
            { value: 'v4', label: 'IPv4' },
            { value: 'v6', label: 'IPv6' },
          ]}
        />
      }
      hint={sel ? <><b>{sel.name}</b>：{sel.desc}</> : ver === 'v4' ? '固定部分 5 行 × 4 字节 = 20 字节；加上选项最多 60 字节。紫色 = 分片相关，橙色 = 每跳处理相关。' : '只有 8 个字段，长度固定 40 字节：去掉了头部校验和与分片字段，新增流标签。'}
    >
      <svg viewBox={`0 0 ${X0 + 32 * BIT + 10} ${height}`} width="100%" style={{ maxWidth: 600 }} className="mx-auto block">
        {[0, 8, 16, 24, 31].map((b) => (
          <text key={b} x={X0 + b * BIT + (b === 31 ? BIT / 2 : 0)} y={16} fontSize={10} fill={C.slate} textAnchor="middle">
            {b}
          </text>
        ))}
        {shapes}
      </svg>
    </VizCard>
  );
};

export default IpHeader;
