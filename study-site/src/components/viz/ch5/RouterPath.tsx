import React from 'react';
import { ArrowDefs, C, StepControls, VizCard, useStepper, type VizProps } from '../kit';

// Slide-2 figure: sending host → routers A..E → receiving host; C forwards to E, not D.
const N: Record<string, [number, number]> = {
  S: [60, 120],
  A: [210, 120],
  B: [280, 60],
  D: [420, 60],
  C: [340, 180],
  E: [480, 120],
  R: [630, 120],
};
const LINKS = [
  ['S', 'A'],
  ['A', 'B'],
  ['B', 'D'],
  ['A', 'C'],
  ['C', 'D'],
  ['C', 'E'],
  ['D', 'E'],
  ['E', 'R'],
];
const PATH = ['S', 'A', 'C', 'E', 'R'];

const NOTES = [
  '发送进程把数据交给本机网络层，封装成 IP 分组，目的地址 = 接收主机。',
  '路由器 A 收到分组，查路由表：目的网络 → 下一跳 C，从通往 C 的接口转发。',
  '路由器 C 查表：到目的网络经 E 更近，选择转发给 E，不转发给 D（路径确定）。',
  '路由器 E 与接收主机所在网络直连，把分组直接交付到该网络。',
  '接收主机网络层拆开分组，把数据交给接收进程。整条路径由每个路由器逐跳决定。',
];

const TABLES: Record<number, { router: string; rows: [string, string][]; pick: number }> = {
  1: { router: 'A', rows: [['目的网络 R 所在网络', '下一跳 C'], ['其他', '下一跳 B']], pick: 0 },
  2: { router: 'C', rows: [['目的网络 R 所在网络', '下一跳 E（代价 1）'], ['（备选）', '下一跳 D（代价 2）']], pick: 0 },
  3: { router: 'E', rows: [['目的网络 R 所在网络', '直连，直接交付']], pick: 0 },
};

const RouterPath: React.FC<VizProps> = () => {
  const st = useStepper(PATH.length, 1500);
  const [x, y] = N[PATH[st.step]];
  const tbl = TABLES[st.step];
  return (
    <VizCard title="分组穿过路由器子网：每个路由器逐跳选路" controls={<StepControls st={st} />} hint={NOTES[st.step]}>
      <svg viewBox="0 0 690 240" width="100%" style={{ maxWidth: 690 }} className="mx-auto block">
        <ArrowDefs />
        <ellipse cx={345} cy={120} rx={185} ry={105} fill={C.slateSoft} stroke={C.line} />
        <text x={345} y={30} textAnchor="middle" fontSize={12} fill={C.slate}>
          子网 Subnet
        </text>
        {LINKS.map(([a, b]) => {
          const onPath = PATH.indexOf(a) >= 0 && PATH.indexOf(b) === PATH.indexOf(a) + 1;
          const done = onPath && PATH.indexOf(b) <= st.step;
          return (
            <line
              key={a + b}
              x1={N[a][0]}
              y1={N[a][1]}
              x2={N[b][0]}
              y2={N[b][1]}
              stroke={done ? C.blue : C.line}
              strokeWidth={done ? 4 : 2}
              strokeDasharray={done ? '8 5' : undefined}
            />
          );
        })}
        {st.step === 2 && (
          <g>
            <line x1={358} y1={165} x2={408} y2={78} stroke={C.red} strokeWidth={2} strokeDasharray="4 4" />
            <text x={392} y={130} fontSize={12} fill={C.red}>
              ✗ 不走 D
            </text>
          </g>
        )}
        {(['S', 'R'] as const).map((h) => (
          <g key={h}>
            <rect x={N[h][0] - 50} y={N[h][1] - 38} width={100} height={76} rx={6} fill="#fff" stroke={C.slate} />
            <circle cx={N[h][0]} cy={N[h][1]} r={16} fill="#fff" stroke={C.slate} />
            <text x={N[h][0]} y={N[h][1] + 58} textAnchor="middle" fontSize={12} fill={C.ink}>
              {h === 'S' ? '发送主机' : '接收主机'}
            </text>
          </g>
        ))}
        {['A', 'B', 'C', 'D', 'E'].map((r) => (
          <g key={r}>
            <circle cx={N[r][0]} cy={N[r][1]} r={18} fill={tbl?.router === r ? C.amberSoft : '#fff'} stroke={tbl?.router === r ? C.amber : C.slate} strokeWidth={2} />
            <text x={N[r][0]} y={N[r][1] + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
              {r}
            </text>
          </g>
        ))}
        <rect x={x - 9} y={y - 9} width={18} height={18} rx={3} fill={C.blue} style={{ transition: 'all 0.6s ease' }} />
      </svg>
      {tbl && (
        <div className="mt-2 text-xs">
          <div className="mb-1 font-semibold text-slate-700">路由器 {tbl.router} 的路由表（简化）</div>
          <table className="border-collapse">
            <tbody>
              {tbl.rows.map((r, i) => (
                <tr key={i} className={i === tbl.pick ? 'bg-amber-50 font-semibold' : ''}>
                  <td className="border border-slate-300 px-2 py-1">{r[0]}</td>
                  <td className="border border-slate-300 px-2 py-1">{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </VizCard>
  );
};

export default RouterPath;
