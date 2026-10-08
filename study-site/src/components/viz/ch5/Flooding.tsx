import React, { useMemo } from 'react';
import { ArrowDefs, C, StepControls, VizCard, useStepper, type VizProps } from '../kit';

const POS: Record<string, [number, number]> = {
  A: [50, 130],
  B: [180, 50],
  C: [180, 210],
  D: [320, 130],
  E: [320, 250],
  F: [450, 190],
};
const LINKS: [string, string][] = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'C'],
  ['B', 'D'],
  ['C', 'D'],
  ['C', 'E'],
  ['D', 'F'],
  ['E', 'F'],
];
const HOPS = 3;

/** Each wave: copies sent this round as [from, to]. A copy is forwarded on every link except the one it came in on. */
function waves() {
  const adj: Record<string, string[]> = {};
  for (const [u, v] of LINKS) {
    (adj[u] ??= []).push(v);
    (adj[v] ??= []).push(u);
  }
  let cur: [string, string][] = adj.A.map((v) => ['A', v]);
  const out: [string, string][][] = [];
  for (let h = 1; h <= HOPS; h++) {
    out.push(cur);
    const nxt: [string, string][] = [];
    for (const [from, at] of cur) for (const v of adj[at]) if (v !== from) nxt.push([at, v]);
    cur = nxt;
  }
  return out;
}

const Flooding: React.FC<VizProps> = () => {
  const ws = useMemo(waves, []);
  const st = useStepper(ws.length + 1, 1500);
  const wave = st.step === 0 ? [] : ws[st.step - 1];
  const reached = new Set(['A', ...ws.slice(0, st.step).flat().map(([, t]) => t)]);
  const total = ws.slice(0, st.step).reduce((n, w) => n + w.length, 0);
  const note =
    st.step === 0
      ? `源 A 要把分组发往 F。分组带跳数计数器 = ${HOPS}，每转发一次减 1，减到 0 丢弃。`
      : `第 ${st.step} 跳：本轮发出 ${wave.length} 个副本，累计 ${total} 个。每个结点从除入链路外的所有链路转发。${
          st.step === ws.length
            ? `跳数用完，泛洪停止。F 收到 ${ws.flat().filter(([, t]) => t === 'F').length} 个副本，最先到达的副本走的是跳数最少的路径，其余都是重复分组。`
            : ''
        }`;
  return (
    <VizCard title={`泛洪：每个副本从除入链路外的所有链路转发（跳数上限 ${HOPS}）`} controls={<StepControls st={st} />} hint={note}>
      <svg viewBox="0 0 500 290" width="100%" style={{ maxWidth: 500 }} className="mx-auto block">
        <ArrowDefs />
        {LINKS.map(([u, v]) => (
          <line key={u + v} x1={POS[u][0]} y1={POS[u][1]} x2={POS[v][0]} y2={POS[v][1]} stroke={C.line} strokeWidth={2} />
        ))}
        {wave.map(([f, t], i) => {
          const [x1, y1] = POS[f];
          const [x2, y2] = POS[t];
          const d = Math.hypot(x2 - x1, y2 - y1);
          const k = (d - 24) / d;
          const off = (i % 2 ? 1 : -1) * 4;
          return (
            <line
              key={i}
              x1={x1 + off}
              y1={y1 + off}
              x2={x1 + (x2 - x1) * k + off}
              y2={y1 + (y2 - y1) * k + off}
              stroke={C.red}
              strokeWidth={2.5}
              markerEnd="url(#arrow-red)"
            />
          );
        })}
        {Object.keys(POS).map((n) => (
          <g key={n}>
            <circle cx={POS[n][0]} cy={POS[n][1]} r={20} fill={reached.has(n) ? C.blue : '#fff'} stroke={C.slate} strokeWidth={2} />
            <text x={POS[n][0]} y={POS[n][1] + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={reached.has(n) ? '#fff' : C.ink}>
              {n}
            </text>
          </g>
        ))}
      </svg>
    </VizCard>
  );
};

export default Flooding;
