import React from 'react';
import { C, VizCard } from '../kit';

type P = [number, number];

const Node: React.FC<{ p: P; hub?: boolean; label?: string }> = ({ p, hub, label }) => (
  <g>
    <circle cx={p[0]} cy={p[1]} r={hub ? 13 : 9} fill={hub ? C.blue : C.blueSoft} stroke={C.blue} strokeWidth={2} />
    {label && (
      <text x={p[0]} y={p[1] + 4} textAnchor="middle" fontSize={10} fill="#fff" fontWeight={700}>
        {label}
      </text>
    )}
  </g>
);

const Edge: React.FC<{ a: P; b: P; color?: string }> = ({ a, b, color = C.slate }) => (
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={2} />
);

const ring = (cx: number, cy: number, r: number, n: number, start = -90): P[] =>
  Array.from({ length: n }, (_, i) => {
    const a = ((start + (360 / n) * i) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

const W = 200;

const Panel: React.FC<{ i: number; title: string; note: string; children: React.ReactNode }> = ({ i, title, note, children }) => (
  <g transform={`translate(${i * W},0)`}>
    <rect x={6} y={6} width={W - 12} height={208} rx={10} fill={C.slateSoft} />
    <text x={W / 2} y={28} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
      {title}
    </text>
    {children}
    <text x={W / 2} y={200} textAnchor="middle" fontSize={11} fill={C.slate}>
      {note}
    </text>
  </g>
);

const Topologies: React.FC = () => {
  // Bus
  const busNodes: P[] = [40, 80, 120, 160].map((x, i) => [x, i % 2 ? 140 : 80]);
  // Star
  const starHub: P = [100, 110];
  const starNodes = ring(100, 110, 55, 5);
  // Ring
  const ringNodes = ring(100, 110, 55, 6);
  const ringPath = ringNodes.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ') + ' Z';
  // Mesh
  const meshNodes = ring(100, 112, 55, 5);
  // Tree
  const root: P = [100, 60];
  const mid: P[] = [
    [55, 110],
    [145, 110],
  ];
  const leaves: P[] = [
    [30, 160],
    [80, 160],
    [120, 160],
    [170, 160],
  ];

  return (
    <VizCard
      title="五种拓扑结构 Topology"
      hint="环型中的红点沿固定方向绕环传输；网状型每两台设备之间都有链路，n 台设备需要 n(n−1)/2 条链路（5 台 → 10 条）。"
    >
      <svg viewBox="0 0 1000 220" width="100%" style={{ maxWidth: 1000 }} role="img" aria-label="总线型、星型、环型、网状型、树型拓扑">
        <Panel i={0} title="总线型 Bus" note="共享一条线路">
          <line x1={20} y1={110} x2={180} y2={110} stroke={C.ink} strokeWidth={4} />
          {busNodes.map((p, k) => (
            <g key={k}>
              <Edge a={p} b={[p[0], 110]} />
              <Node p={p} />
            </g>
          ))}
        </Panel>
        <Panel i={1} title="星型 Star" note="都连到中心交换机">
          {starNodes.map((p, k) => (
            <Edge key={k} a={starHub} b={p} />
          ))}
          {starNodes.map((p, k) => (
            <Node key={k} p={p} />
          ))}
          <Node p={starHub} hub label="SW" />
        </Panel>
        <Panel i={2} title="环型 Ring" note="闭合环路，单向传输">
          <path d={ringPath} fill="none" stroke={C.slate} strokeWidth={2} />
          {ringNodes.map((p, k) => (
            <Node key={k} p={p} />
          ))}
          <circle r={5} fill={C.red}>
            <animateMotion dur="4s" repeatCount="indefinite" path={ringPath} />
          </circle>
        </Panel>
        <Panel i={3} title="网状型 Mesh" note="两两相连，可靠性高">
          {meshNodes.flatMap((a, x) => meshNodes.slice(x + 1).map((b, y) => <Edge key={`${x}-${y}`} a={a} b={b} />))}
          {meshNodes.map((p, k) => (
            <Node key={k} p={p} />
          ))}
        </Panel>
        <Panel i={4} title="树型 Tree" note="层次结构：总线 + 星型">
          {mid.map((m, k) => (
            <Edge key={k} a={root} b={m} />
          ))}
          {leaves.map((l, k) => (
            <Edge key={k} a={mid[k < 2 ? 0 : 1]} b={l} />
          ))}
          <Node p={root} hub />
          {mid.map((m, k) => (
            <Node key={k} p={m} hub />
          ))}
          {leaves.map((l, k) => (
            <Node key={k} p={l} />
          ))}
        </Panel>
      </svg>
    </VizCard>
  );
};

export default Topologies;
