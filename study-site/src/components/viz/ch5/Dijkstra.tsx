import React, { useMemo } from 'react';
import { C, StepControls, VizCard, useStepper, type VizProps } from '../kit';

type Graph = {
  pos: Record<string, [number, number]>;
  edges: [string, string, number][];
  /** Nodes whose (distance, predecessor) label sits below the circle to stay clear of edges. */
  labelBelow: Set<string>;
  height: number;
};

const GRAPHS: Record<string, Graph> = {
  demo: {
    pos: { A: [50, 130], B: [180, 50], C: [180, 210], D: [320, 130], E: [320, 250], F: [450, 190] },
    edges: [
      ['A', 'B', 2],
      ['A', 'C', 5],
      ['B', 'C', 1],
      ['B', 'D', 4],
      ['C', 'D', 1],
      ['C', 'E', 3],
      ['D', 'F', 2],
      ['E', 'F', 1],
    ],
    labelBelow: new Set(['C', 'E']),
    height: 300,
  },
  // Cha4-5 quiz figure.
  quiz: {
    pos: { A: [60, 230], B: [300, 260], C: [420, 50], D: [460, 210], E: [90, 50], F: [250, 130] },
    edges: [
      ['A', 'E', 2],
      ['A', 'F', 6],
      ['A', 'B', 4],
      ['E', 'F', 3],
      ['F', 'C', 1],
      ['F', 'B', 1],
      ['B', 'D', 3],
      ['C', 'D', 1],
    ],
    labelBelow: new Set(['A', 'B', 'D']),
    height: 310,
  },
};

interface Snap {
  dist: Record<string, number>;
  prev: Record<string, string | undefined>;
  perm: string[];
  cur?: string;
  note: string;
}

/** Run Dijkstra from A, recording a snapshot after each node becomes permanent. */
function run({ pos, edges }: Graph): Snap[] {
  const NODES = Object.keys(pos);
  const adj: Record<string, [string, number][]> = {};
  for (const [u, v, w] of edges) {
    (adj[u] ??= []).push([v, w]);
    (adj[v] ??= []).push([u, w]);
  }
  const dist: Record<string, number> = Object.fromEntries(NODES.map((n) => [n, Infinity]));
  const prev: Record<string, string | undefined> = {};
  dist.A = 0;
  const perm: string[] = [];
  const snaps: Snap[] = [{ dist: { ...dist }, prev: { ...prev }, perm: [], note: '初始化：源点 A 距离 0，其余 ∞；所有结点都是临时标记。' }];
  while (perm.length < NODES.length) {
    const u = NODES.filter((n) => !perm.includes(n)).sort((a, b) => dist[a] - dist[b] || a.localeCompare(b))[0];
    perm.push(u);
    const changed: string[] = [];
    for (const [v, w] of adj[u]) {
      if (!perm.includes(v) && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        prev[v] = u;
        changed.push(`${v}=${dist[v]}`);
      }
    }
    snaps.push({
      dist: { ...dist },
      prev: { ...prev },
      perm: [...perm],
      cur: u,
      note: `选未确定结点中距离最小的 ${u}（${dist[u]}），标为永久。${changed.length ? `经 ${u} 更新邻居：${changed.join('，')}。` : '没有邻居可以变得更近。'}`,
    });
  }
  return snaps;
}

const Dijkstra: React.FC<VizProps> = ({ args }) => {
  const g = GRAPHS[args.graph ?? 'demo'] ?? GRAPHS.demo;
  const { pos: POS, edges: EDGES, labelBelow: LABEL_BELOW } = g;
  const NODES = Object.keys(POS);
  const snaps = useMemo(() => run(g), [g]);
  const st = useStepper(snaps.length, 1600);
  const s = snaps[st.step];
  const last = st.step === snaps.length - 1;
  const fmt = (n: string) => (s.dist[n] === Infinity ? '∞' : `${s.dist[n]}${s.prev[n] ? ',' + s.prev[n] : ''}`);
  return (
    <VizCard
      title="Dijkstra 逐步求 A 到各结点的最短路径"
      controls={<StepControls st={st} />}
      hint={last ? `${s.note} 蓝色粗边构成以 A 为根的最短路径树。` : s.note}
    >
      <svg viewBox={`0 0 500 ${g.height}`} width="100%" style={{ maxWidth: 500 }} className="mx-auto block">
        {EDGES.map(([u, v, w]) => {
          const tree = s.prev[v] === u || s.prev[u] === v;
          const inTree = tree && s.perm.includes(s.prev[v] === u ? v : u);
          return (
            <g key={u + v}>
              <line x1={POS[u][0]} y1={POS[u][1]} x2={POS[v][0]} y2={POS[v][1]} stroke={inTree ? C.blue : C.line} strokeWidth={inTree ? 4 : 2} />
              <text
                x={(POS[u][0] + POS[v][0]) / 2 + 6}
                y={(POS[u][1] + POS[v][1]) / 2 - 6}
                fontSize={13}
                fill={C.slate}
              >
                {w}
              </text>
            </g>
          );
        })}
        {NODES.map((n) => {
          const p = s.perm.includes(n);
          const cur = s.cur === n;
          return (
            <g key={n}>
              <circle cx={POS[n][0]} cy={POS[n][1]} r={20} fill={cur ? C.amber : p ? C.blue : '#fff'} stroke={p || cur ? 'none' : C.slate} strokeWidth={2} />
              <text x={POS[n][0]} y={POS[n][1] + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={p || cur ? '#fff' : C.ink}>
                {n}
              </text>
              <text x={POS[n][0]} y={POS[n][1] + (LABEL_BELOW.has(n) ? 36 : -26)} textAnchor="middle" fontSize={12} fill={p ? C.blue : C.slate}>
                ({fmt(n)})
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 overflow-x-auto">
        <table className="text-xs border-collapse mx-auto">
          <thead>
            <tr>
              <th className="border border-slate-300 px-2 py-1 bg-slate-100">结点</th>
              {NODES.map((n) => (
                <th key={n} className="border border-slate-300 px-2 py-1 bg-slate-100">
                  {n}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-300 px-2 py-1">(距离, 前驱)</td>
              {NODES.map((n) => (
                <td key={n} className={`border border-slate-300 px-2 py-1 text-center ${s.perm.includes(n) ? 'bg-blue-50 font-semibold text-blue-700' : ''}`}>
                  {fmt(n)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
        <p className="mt-1 text-center text-xs text-slate-500">橙色 = 本步选中；蓝色 = 永久标记（距离已确定）；白色 = 临时标记</p>
      </div>
    </VizCard>
  );
};

export default Dijkstra;
