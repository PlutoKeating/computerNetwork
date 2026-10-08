import React, { useState } from 'react';
import { Btn, C, Seg, TextInput, VizCard, bitsOf } from '../kit';
import type { VizProps } from '../kit';

/* ---------- DIX 以太网 vs IEEE 802.3 帧格式 ---------- */

type Field = { name: string; bytes: string; w: number; diff?: boolean; fill?: string };

const DIX: Field[] = [
  { name: '前导码', bytes: '7', w: 70 },
  { name: 'SFD', bytes: '1', w: 36 },
  { name: '目的MAC', bytes: '6', w: 66 },
  { name: '源MAC', bytes: '6', w: 66 },
  { name: '类型', bytes: '2', w: 50, diff: true },
  { name: '数据', bytes: '46–1500', w: 176 },
  { name: 'FCS', bytes: '4', w: 44 },
];
const IEEE: Field[] = [
  { name: '前导码', bytes: '7', w: 70 },
  { name: 'SFD', bytes: '1', w: 36 },
  { name: '目的MAC', bytes: '6', w: 66 },
  { name: '源MAC', bytes: '6', w: 66 },
  { name: '长度', bytes: '2', w: 50, diff: true },
  { name: 'LLC头', bytes: '3', w: 56, diff: true },
  { name: '数据', bytes: '43–1497', w: 120 },
  { name: 'FCS', bytes: '4', w: 44 },
];

export const EthFrame: React.FC<VizProps> = () => {
  const row = (fields: Field[], y: number, title: string) => {
    let x = 110;
    return (
      <g>
        <text x={6} y={y + 26} fontSize={12} fontWeight={600} fill={C.ink}>{title}</text>
        {fields.map((f) => {
          const el = (
            <g key={f.name}>
              <rect x={x} y={y} width={f.w - 2} height={40} rx={3} fill={f.diff ? C.amberSoft : C.blueSoft} stroke={f.diff ? C.amber : C.line} strokeWidth={f.diff ? 2 : 1} />
              <text x={x + f.w / 2 - 1} y={y + 18} fontSize={11} textAnchor="middle" fill={C.ink}>{f.name}</text>
              <text x={x + f.w / 2 - 1} y={y + 33} fontSize={10} textAnchor="middle" fill={C.slate}>{f.bytes}</text>
            </g>
          );
          x += f.w;
          return el;
        })}
      </g>
    );
  };
  return (
    <VizCard title="帧格式差异：DIX 以太网 II 与 IEEE 802.3（单位：字节）" hint="黄色为不同之处。DIX 用 2 字节类型字段直接说明上层协议（0x0800 = IP，0x0806 = ARP）；802.3 把这 2 字节当长度字段，上层协议改由 LLC 头（DSAP、SSAP、控制）说明。取值 ≤ 1500 表示长度，≥ 0x0600（1536）表示类型，所以两种帧可在同一网络共存。">
      <svg viewBox="0 0 680 130" width="100%" style={{ maxWidth: 700 }}>
        {row(DIX, 10, 'DIX 以太网 II')}
        {row(IEEE, 75, 'IEEE 802.3')}
      </svg>
    </VizCard>
  );
};

/* ---------- 曼彻斯特 / 差分曼彻斯特编码 ---------- */

export const Manchester: React.FC<VizProps> = ({ args }) => {
  const [input, setInput] = useState(args.bits ?? '10000101111');
  const bits = bitsOf(input).slice(0, 20);
  const W = 40;
  const X0 = 150;
  const rows = [
    { name: '二进制编码', y: 50 },
    { name: '曼彻斯特编码', y: 120 },
    { name: '差分曼彻斯特', y: 190 },
  ];
  const H = 22; // 半幅高度
  // 每位的前后半个周期电平（1 = 高，0 = 低）
  const binary = bits.map((b) => [b, b]);
  const manch = bits.map((b) => (b ? [1, 0] : [0, 1]));
  const diff: number[][] = [];
  let last = 1; // 让第一位的效果与课件图一致
  for (const b of bits) {
    const first = b ? last : 1 - last; // 0：起点跳变；1：起点不跳变
    diff.push([first, 1 - first]);
    last = 1 - first;
  }
  const wave = (levels: number[][], y: number) => {
    let d = '';
    levels.forEach(([a, c], i) => {
      const x = X0 + i * W;
      const ya = a ? y - H : y + H;
      const yc = c ? y - H : y + H;
      d += `${i ? 'L' : 'M'}${x},${ya} L${x + W / 2},${ya} L${x + W / 2},${yc} L${x + W},${yc} `;
    });
    return d;
  };
  const width = X0 + bits.length * W + 20;

  return (
    <VizCard
      title="二进制 / 曼彻斯特 / 差分曼彻斯特编码"
      controls={
        <>
          <TextInput label="比特流" value={input} onChange={(e) => setInput(e.target.value)} className="w-44" />
          <Btn onClick={() => setInput('10000101111')}>课件图</Btn>
        </>
      }
      hint="曼彻斯特：每位中间必跳变，本图 1 = 高→低，0 = 低→高。差分曼彻斯特：中间也必跳变，用位起点有无跳变表示数据，起点跳变 = 0，起点不跳变 = 1。以太网电平为 +0.85 V / −0.85 V。"
    >
      <svg viewBox={`0 0 ${width} 230`} width="100%" style={{ maxWidth: Math.max(420, width) }}>
        {bits.map((b, i) => (
          <g key={i}>
            <line x1={X0 + i * W} y1={14} x2={X0 + i * W} y2={225} stroke={C.line} />
            <text x={X0 + i * W + W / 2} y={12} fontSize={13} textAnchor="middle" fontWeight={600} fill={C.ink}>{b}</text>
          </g>
        ))}
        <line x1={X0 + bits.length * W} y1={14} x2={X0 + bits.length * W} y2={225} stroke={C.line} />
        {rows.map((r, k) => (
          <g key={r.name}>
            <text x={6} y={r.y + 4} fontSize={12} fill={C.ink}>{r.name}</text>
            {k === 0 && (
              <>
                <text x={X0 - 6} y={r.y - H + 4} fontSize={9} textAnchor="end" fill={C.slate}>+0.85V</text>
                <text x={X0 - 6} y={r.y + H + 4} fontSize={9} textAnchor="end" fill={C.slate}>−0.85V</text>
              </>
            )}
            <path d={wave(k === 0 ? binary : k === 1 ? manch : diff, r.y)} fill="none" stroke={k === 0 ? C.slate : k === 1 ? C.blue : C.violet} strokeWidth={2.2} />
          </g>
        ))}
      </svg>
    </VizCard>
  );
};

/* ---------- MAC 地址 ---------- */

export const MacAddr: React.FC<VizProps> = () => {
  const [mac, setMac] = useState('00-60-2F-3A-07-BC');
  const bytes = (mac.match(/[0-9a-fA-F]{2}/g) ?? []).slice(0, 6).map((h) => parseInt(h, 16));
  const valid = bytes.length === 6;
  const ig = valid ? bytes[0] & 1 : 0;
  const isBroadcast = valid && bytes.every((b) => b === 0xff);
  const kind = !valid ? '—' : isBroadcast ? '广播' : ig ? '组播' : '单播';
  const hex = (b: number) => b.toString(16).toUpperCase().padStart(2, '0');

  return (
    <VizCard
      title="MAC 地址结构：OUI 24 位 + 厂商分配 24 位"
      controls={
        <>
          <TextInput label="MAC" value={mac} onChange={(e) => setMac(e.target.value)} className="w-40" />
          <Btn onClick={() => setMac('00-60-2F-3A-07-BC')}>单播</Btn>
          <Btn onClick={() => setMac('01-00-5E-00-00-01')}>组播</Btn>
          <Btn onClick={() => setMac('FF-FF-FF-FF-FF-FF')}>广播</Btn>
        </>
      }
      hint={
        valid ? (
          <>
            第 1 字节 {hex(bytes[0])} = {bytes[0].toString(2).padStart(8, '0')}，最低位（线路上最先发出的那一位）= <b>{ig}</b>，所以这是<b style={{ color: C.red }}>{kind}</b>地址。全 1（FF-FF-FF-FF-FF-FF）为广播地址。
          </>
        ) : (
          '请输入 6 个十六进制字节。'
        )
      }
    >
      {valid && (
        <svg viewBox="0 0 520 120" width="100%" style={{ maxWidth: 540 }}>
          {bytes.map((b, i) => (
            <g key={i}>
              <rect x={20 + i * 80} y={30} width={74} height={40} rx={4} fill={i < 3 ? C.amberSoft : C.blueSoft} stroke={i === 0 ? C.red : C.line} strokeWidth={i === 0 ? 2 : 1} />
              <text x={57 + i * 80} y={56} fontSize={18} fontFamily="monospace" textAnchor="middle" fill={C.ink}>{hex(b)}</text>
            </g>
          ))}
          <text x={137} y={20} fontSize={12} textAnchor="middle" fill={C.amber}>OUI 组织唯一标识符（24 位，标识厂商，例：00-60-2F = Cisco）</text>
          <text x={377} y={95} fontSize={12} textAnchor="middle" fill={C.blue}>厂商分配（24 位，标识具体网卡）</text>
          <text x={57} y={95} fontSize={11} textAnchor="middle" fill={C.red}>{`最低位=${ig}`}</text>
          <text x={57} y={110} fontSize={10} textAnchor="middle" fill={C.slate}>0 单播 / 1 组播</text>
        </svg>
      )}
    </VizCard>
  );
};

/* ---------- 最小帧长度 / 最大距离 计算器 ---------- */

export const MinFrame: React.FC<VizProps> = () => {
  const [mode, setMode] = useState<'len' | 'dist'>('len');
  const [R, setR] = useState(10); // Mbps
  const [d, setD] = useState(2500); // m
  const [v, setV] = useState(200); // m/µs
  const [Lb, setLb] = useState(64); // bytes
  const rtt = (2 * d) / v; // µs
  const Lmin = R * rtt; // bits
  const dmax = ((Lb * 8) / R) * v / 2; // m

  return (
    <VizCard
      title="最小帧长度 / 最大距离 计算器"
      controls={<Seg options={[{ value: 'len', label: '求最小帧长度' }, { value: 'dist', label: '求最大距离' }]} value={mode} onChange={setMode} />}
      hint={
        mode === 'len'
          ? `2τ = 2 × ${d} m ÷ ${v} m/µs = ${rtt.toFixed(2)} µs；L_min = R × 2τ = ${R} Mbps × ${rtt.toFixed(2)} µs = ${Lmin.toFixed(1)} bit = ${(Lmin / 8).toFixed(2)} 字节。`
          : `帧发送时间 = ${Lb * 8} bit ÷ ${R} Mbps = ${((Lb * 8) / R).toFixed(2)} µs，它必须 ≥ 2τ，所以 d_max = 发送时间 × v ÷ 2 = ${dmax.toFixed(1)} m。`
      }
    >
      <div className="flex flex-wrap gap-3">
        <TextInput label="速率 R (Mbps)" type="number" value={R} onChange={(e) => setR(Math.max(0.001, Number(e.target.value)))} className="w-20" />
        {mode === 'len' ? (
          <TextInput label="距离 d (m)" type="number" value={d} onChange={(e) => setD(Math.max(0, Number(e.target.value)))} className="w-20" />
        ) : (
          <TextInput label="最小帧长 (字节)" type="number" value={Lb} onChange={(e) => setLb(Math.max(1, Number(e.target.value)))} className="w-20" />
        )}
        <TextInput label="信号速度 v (m/µs)" type="number" value={v} onChange={(e) => setV(Math.max(1, Number(e.target.value)))} className="w-20" />
      </div>
    </VizCard>
  );
};
