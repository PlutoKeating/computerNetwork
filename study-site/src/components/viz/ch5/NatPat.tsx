import React from 'react';
import { ArrowDefs, C, StepControls, VizCard, useStepper, type VizProps } from '../kit';

const PUB = '202.38.64.1';
const SRV = '93.184.216.34:80';
const H1 = '192.168.1.10:5000';
const H2 = '192.168.1.11:5000';

interface S {
  at: [number, number];
  src: string;
  dst: string;
  rows: number; // NAT table rows visible
  hl?: number; // highlighted row
  note: string;
  color: string;
}

const P = { h1: [70, 60] as [number, number], h2: [70, 170] as [number, number], nat: [300, 115] as [number, number], srv: [560, 115] as [number, number] };

const STEPS: S[] = [
  { at: P.h1, src: H1, dst: SRV, rows: 0, note: '内网主机 H1 用私有地址发出分组：源 192.168.1.10:5000。', color: C.blue },
  { at: P.nat, src: `${PUB}:40001`, dst: SRV, rows: 1, hl: 0, note: 'NAT 路由器把源地址:端口改成公网 IP:新端口 40001，并记一条映射。', color: C.blue },
  { at: P.srv, src: `${PUB}:40001`, dst: SRV, rows: 1, note: '服务器只看到公网地址 202.38.64.1，内网结构被隐藏。', color: C.blue },
  { at: P.h2, src: H2, dst: SRV, rows: 1, note: 'H2 也用端口 5000 发出分组，只有 IP 不同。', color: C.violet },
  { at: P.nat, src: `${PUB}:40002`, dst: SRV, rows: 2, hl: 1, note: '同一个公网 IP，分配不同端口 40002 区分 H2：这就是 PAT（NAPT），多对一映射。', color: C.violet },
  { at: P.srv, src: SRV, dst: `${PUB}:40002`, rows: 2, note: '服务器回复，目的地址是 202.38.64.1:40002。', color: C.green },
  { at: P.nat, src: SRV, dst: H2, rows: 2, hl: 1, note: 'NAT 按端口 40002 查表，把目的地址改回 192.168.1.11:5000。', color: C.green },
  { at: P.h2, src: SRV, dst: H2, rows: 2, note: '回复到达 H2。整个过程两台主机只占用 1 个公网 IP。', color: C.green },
];

const TABLE = [
  [H1, `${PUB}:40001`],
  [H2, `${PUB}:40002`],
];

const NatPat: React.FC<VizProps> = () => {
  const st = useStepper(STEPS.length, 1700);
  const s = STEPS[st.step];
  const box = (x: number, y: number, w: number, label: string, sub: string, fill: string) => (
    <g>
      <rect x={x - w / 2} y={y - 24} width={w} height={48} rx={6} fill={fill} stroke={C.slate} />
      <text x={x} y={y - 4} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        {label}
      </text>
      <text x={x} y={y + 13} textAnchor="middle" fontSize={10} fill={C.slate}>
        {sub}
      </text>
    </g>
  );
  return (
    <VizCard title="PAT（NAPT）：两台内网主机共享一个公网 IP" controls={<StepControls st={st} />} hint={s.note}>
      <svg viewBox="0 0 640 230" width="100%" style={{ maxWidth: 640 }} className="mx-auto block">
        <ArrowDefs />
        <rect x={10} y={10} width={200} height={210} rx={10} fill={C.slateSoft} stroke={C.line} strokeDasharray="5 4" />
        <text x={20} y={28} fontSize={11} fill={C.slate}>
          内网 192.168.1.0/24
        </text>
        <line x1={120} y1={60} x2={250} y2={110} stroke={C.line} strokeWidth={2} />
        <line x1={120} y1={170} x2={250} y2={120} stroke={C.line} strokeWidth={2} />
        <line x1={350} y1={115} x2={500} y2={115} stroke={C.line} strokeWidth={2} />
        {box(70, 60, 100, 'H1', '192.168.1.10', '#fff')}
        {box(70, 170, 100, 'H2', '192.168.1.11', '#fff')}
        {box(300, 115, 100, 'NAT 路由器', `公网 ${PUB}`, C.amberSoft)}
        {box(560, 115, 120, '服务器', SRV, '#fff')}
        <g style={{ transform: `translate(${Math.min(555, Math.max(85, s.at[0]))}px, ${s.at[1] - 48}px)`, transition: 'transform 0.7s ease' }}>
          <rect x={-78} y={-20} width={156} height={34} rx={4} fill={s.color} opacity={0.95} />
          <text x={0} y={-6} textAnchor="middle" fontSize={9.5} fill="#fff">
            源 {s.src}
          </text>
          <text x={0} y={8} textAnchor="middle" fontSize={9.5} fill="#fff">
            目的 {s.dst}
          </text>
        </g>
      </svg>
      <table className="mt-2 text-xs border-collapse mx-auto">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 px-2 py-1">内部地址:端口</th>
            <th className="border border-slate-300 px-2 py-1">转换后 公网地址:端口</th>
          </tr>
        </thead>
        <tbody className="font-mono">
          {TABLE.slice(0, s.rows).map((r, i) => (
            <tr key={i} className={i === s.hl ? 'bg-amber-100 font-semibold' : ''}>
              <td className="border border-slate-300 px-2 py-0.5">{r[0]}</td>
              <td className="border border-slate-300 px-2 py-0.5">{r[1]}</td>
            </tr>
          ))}
          {s.rows === 0 && (
            <tr>
              <td colSpan={2} className="border border-slate-300 px-2 py-0.5 text-center text-slate-400">
                NAT 转换表（空）
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </VizCard>
  );
};

export default NatPat;
