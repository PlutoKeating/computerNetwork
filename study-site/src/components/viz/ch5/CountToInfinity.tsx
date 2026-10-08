import React, { useMemo, useState } from 'react';
import { C, Seg, StepControls, VizCard, useStepper, type VizProps } from '../kit';

type Mode = 'plain' | 'split';
interface Row {
  b: number;
  bVia: string;
  c: number;
  cVia: string;
  note: string;
  failed: boolean;
}

const INF = 16; // RIP: 16 跳 = 不可达

function build(mode: Mode): Row[] {
  const rows: Row[] = [
    { b: 1, bVia: 'A', c: 2, cVia: 'B', failed: false, note: '链路正常：B 到 A 为 1 跳，C 经 B 到 A 为 2 跳。' },
  ];
  if (mode === 'split') {
    rows.push({ b: INF, bVia: '-', c: 2, cVia: 'B', failed: true, note: 'A–B 断开，B 把到 A 设为 16。C 的 A 路由学自 B，按水平分割不向 B 通告（毒性逆转则通告 16），B 不会被误导。' });
    rows.push({ b: INF, bVia: '-', c: INF, cVia: '-', failed: true, note: 'B 向 C 通告“A = 16”，C 也标记不可达。两次交换就收敛。' });
    return rows;
  }
  let b = 1;
  let c = 2;
  rows.push({ b: 3, bVia: 'C', c, cVia: 'B', failed: true, note: 'A–B 断开。B 收到 C 的旧通告“到 A 为 2”，误以为经 C 可达，设为 2+1 = 3。' });
  b = 3;
  let turn: 'c' | 'b' = 'c';
  while (b < INF || c < INF) {
    if (turn === 'c') {
      c = Math.min(INF, b + 1);
      rows.push({ b, bVia: b >= INF ? '-' : 'C', c, cVia: c >= INF ? '-' : 'B', failed: true, note: c >= INF ? 'C 的距离加到 16，RIP 判为不可达。' : `C 只能经 B 到 A，更新为 B 的 ${b} + 1 = ${c}。` });
      turn = 'b';
    } else {
      b = Math.min(INF, c + 1);
      rows.push({ b, bVia: b >= INF ? '-' : 'C', c, cVia: c >= INF ? '-' : 'B', failed: true, note: b >= INF ? 'B 的距离加到 16 = 不可达。坏消息花了十几轮才传完：计数到无穷大。' : `B 经 C 更新为 ${c} + 1 = ${b}。` });
      turn = 'c';
    }
  }
  return rows;
}

const CountToInfinity: React.FC<VizProps> = () => {
  const [mode, setMode] = useState<Mode>('plain');
  const rows = useMemo(() => build(mode), [mode]);
  const st = useStepper(rows.length, 900);
  const r = rows[Math.min(st.step, rows.length - 1)];
  const show = (d: number) => (d >= INF ? '16 (∞)' : String(d));
  const node = (x: number, label: string, d: string) => (
    <g>
      <circle cx={x} cy={60} r={22} fill="#fff" stroke={C.slate} strokeWidth={2} />
      <text x={x} y={66} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
        {label}
      </text>
      {d && (
        <text x={x} y={110} textAnchor="middle" fontSize={13} fill={C.blue}>
          {d}
        </text>
      )}
    </g>
  );
  return (
    <VizCard
      title="计数到无穷大：A–B 链路断开后的距离向量交换"
      controls={
        <>
          <Seg
            value={mode}
            onChange={(m) => {
              setMode(m);
              st.reset();
            }}
            options={[
              { value: 'plain', label: '普通 DV' },
              { value: 'split', label: '水平分割 / 毒性逆转' },
            ]}
          />
          <StepControls st={st} />
        </>
      }
      hint={r.note}
    >
      <svg viewBox="0 0 420 130" width="100%" style={{ maxWidth: 420 }} className="mx-auto block">
        <line x1={80} y1={60} x2={190} y2={60} stroke={r.failed ? C.red : C.slate} strokeWidth={3} strokeDasharray={r.failed ? '6 5' : undefined} />
        {r.failed && (
          <text x={135} y={50} textAnchor="middle" fontSize={18} fill={C.red}>
            ✕
          </text>
        )}
        <line x1={230} y1={60} x2={340} y2={60} stroke={C.slate} strokeWidth={3} />
        {node(60, 'A', '')}
        {node(210, 'B', `到A: ${show(r.b)} 经${r.bVia}`)}
        {node(360, 'C', `到A: ${show(r.c)} 经${r.cVia}`)}
      </svg>
      <div className="mt-2 max-h-40 overflow-y-auto">
        <table className="text-xs border-collapse mx-auto">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-2 py-1">交换轮次</th>
              <th className="border border-slate-300 px-2 py-1">B 到 A</th>
              <th className="border border-slate-300 px-2 py-1">C 到 A</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, st.step + 1).map((x, i) => (
              <tr key={i} className={i === st.step ? 'bg-amber-50 font-semibold' : ''}>
                <td className="border border-slate-300 px-2 py-0.5 text-center">{i === 0 ? '断开前' : i}</td>
                <td className="border border-slate-300 px-2 py-0.5 text-center">{show(x.b)}</td>
                <td className="border border-slate-300 px-2 py-0.5 text-center">{show(x.c)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VizCard>
  );
};

export default CountToInfinity;
