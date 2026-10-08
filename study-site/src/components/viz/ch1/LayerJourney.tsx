import React from 'react';
import { C, StepControls, VizCard, useStepper } from '../kit';

type Node = 'X' | 'A' | 'B' | 'C' | 'Y';
const NX: Record<Node, number> = { X: 80, A: 310, B: 490, C: 670, Y: 880 };
const LAYER_NAMES: Record<number, string> = {
  7: '7 应用层',
  6: '6 表示层',
  5: '5 会话层',
  4: '4 传输层',
  3: '3 网络层',
  2: '2 数据链路层',
  1: '1 物理层',
};
const ROW_H = 30;
const TOP = 96;
const rowY = (l: number) => TOP + (7 - l) * ROW_H;
// Route runs along the right edge of each stack so it does not cover layer names.
const pt = (n: Node, l: number): [number, number] => [NX[n] + 46, rowY(l) + ROW_H / 2 - 2];

type Seg = { t: string; c: string };
const DATA: Seg = { t: '数据', c: C.violetSoft };
const TCP: Seg = { t: 'TCP头', c: C.greenSoft };
const IP: Seg = { t: 'IP头 X→Y', c: C.amberSoft };
const fh = (a: Node, b: Node): Seg => ({ t: `帧头 ${a}→${b}`, c: C.blueSoft });
const FT: Seg = { t: '帧尾', c: C.blueSoft };

interface Step {
  at: [Node, number];
  pdu: string;
  segs: Seg[];
  text: string;
  hop?: number; // active data-link hop 0..3
}

const frame = (a: Node, b: Node) => [fh(a, b), IP, TCP, DATA, FT];

const STEPS: Step[] = [
  { at: ['X', 7], pdu: '报文 Message', segs: [DATA], text: '主机 X 的应用进程产生要发送的数据（报文）。' },
  { at: ['X', 4], pdu: '段 Segment', segs: [TCP, DATA], text: '传输层加上 TCP 头（端口、序列号），封装成段。' },
  { at: ['X', 3], pdu: '分组 Packet', segs: [IP, TCP, DATA], text: '网络层加上 IP 头：源 X、目的 Y。这对地址一路不变。' },
  { at: ['X', 2], pdu: '帧 Frame', segs: frame('X', 'A'), text: '数据链路层加帧头帧尾。帧头只写本段链路的两端：X → 路由器 A。' },
  { at: ['X', 1], pdu: '比特 Bit', segs: frame('X', 'A'), text: '物理层把帧变成比特信号送上线路。' },
  { at: ['A', 1], pdu: '比特 Bit', segs: frame('X', 'A'), text: '第 1 跳：X → A。数据链路层只负责这一段链路。', hop: 0 },
  { at: ['A', 3], pdu: '分组 Packet', segs: [IP, TCP, DATA], text: '路由器 A 去掉帧头帧尾，看 IP 头的目的地址 Y，查路由表选下一跳 B。路由器只有 1–3 层。', hop: 0 },
  { at: ['A', 1], pdu: '帧 Frame', segs: frame('A', 'B'), text: 'A 重新封装成新帧：帧头变为 A → B，IP 头不变。', hop: 1 },
  { at: ['B', 1], pdu: '比特 Bit', segs: frame('A', 'B'), text: '第 2 跳：A → B。', hop: 1 },
  { at: ['B', 3], pdu: '分组 Packet', segs: [IP, TCP, DATA], text: '路由器 B 拆帧、查表，选下一跳 C。', hop: 1 },
  { at: ['B', 1], pdu: '帧 Frame', segs: frame('B', 'C'), text: 'B 重新成帧：B → C。', hop: 2 },
  { at: ['C', 1], pdu: '比特 Bit', segs: frame('B', 'C'), text: '第 3 跳：B → C。', hop: 2 },
  { at: ['C', 3], pdu: '分组 Packet', segs: [IP, TCP, DATA], text: '路由器 C 查表，选择把分组转发给 Y 所在的网络。', hop: 2 },
  { at: ['C', 1], pdu: '帧 Frame', segs: frame('C', 'Y'), text: 'C 重新成帧：C → Y。', hop: 3 },
  { at: ['Y', 1], pdu: '比特 Bit', segs: frame('C', 'Y'), text: '第 4 跳：C → Y。', hop: 3 },
  { at: ['Y', 2], pdu: '帧 Frame', segs: frame('C', 'Y'), text: 'Y 的数据链路层校验帧（FCS），去掉帧头帧尾。', hop: 3 },
  { at: ['Y', 3], pdu: '分组 Packet', segs: [IP, TCP, DATA], text: 'Y 的网络层发现目的地址是自己：分组从 X 到达 Y，这是网络层的“主机到主机”。' },
  { at: ['Y', 4], pdu: '段 Segment', segs: [TCP, DATA], text: '传输层按端口号把段交给对应进程。' },
  { at: ['Y', 7], pdu: '报文 Message', segs: [DATA], text: '应用层拿到原始数据。只有主机 X、Y 运行 4–7 层。' },
];

/** Route points: each step contributes its own anchor; the path is the prefix up to the current step. */
const POINTS = STEPS.map((s) => pt(s.at[0], s.at[1]));

const HOPS: [Node, Node][] = [
  ['X', 'A'],
  ['A', 'B'],
  ['B', 'C'],
  ['C', 'Y'],
];

const Stack: React.FC<{ n: Node; layers: number[]; activeLayer?: number }> = ({ n, layers, activeLayer }) => {
  const host = layers.length === 7;
  const w = host ? 128 : 112;
  return (
    <g>
      {layers.map((l) => {
        const on = activeLayer === l;
        return (
          <g key={l}>
            <rect
              x={NX[n] - w / 2}
              y={rowY(l)}
              width={w}
              height={ROW_H - 4}
              rx={4}
              fill={on ? C.amberSoft : l >= 4 ? '#faf5ff' : l === 3 ? '#fffbeb' : '#eff6ff'}
              stroke={on ? C.amber : C.line}
              strokeWidth={on ? 2 : 1}
            />
            <text x={NX[n]} y={rowY(l) + 17} textAnchor="middle" fontSize={11} fill={C.ink}>
              {LAYER_NAMES[l]}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const LayerJourney: React.FC = () => {
  const st = useStepper(STEPS.length, 1600);
  const s = STEPS[st.step];
  const [cx, cy] = POINTS[st.step];
  const path = POINTS.slice(0, st.step + 1)
    .map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`)
    .join(' ');
  const nlActive = st.step >= 2 && st.step <= 16;

  let x = 0;
  const segW = (t: string) => Math.max(46, t.length * 13 + 14);

  return (
    <VizCard title="DLL & NL：一个分组从 X 到 Y 的完整旅程" controls={<StepControls st={st} />} hint={<span className="font-medium text-slate-800">{s.text}</span>}>
      <svg viewBox="0 0 960 470" width="100%" style={{ maxWidth: 960 }} role="img" aria-label="分层封装与逐跳转发动画">
        {/* network row */}
        {HOPS.map(([a, b], i) => (
          <line key={i} x1={NX[a]} y1={46} x2={NX[b]} y2={46} stroke={s.hop === i ? C.blue : C.line} strokeWidth={s.hop === i ? 5 : 3} />
        ))}
        {(Object.keys(NX) as Node[]).map((n) => {
          const host = n === 'X' || n === 'Y';
          return (
            <g key={n}>
              {host ? (
                <rect x={NX[n] - 30} y={30} width={60} height={32} rx={5} fill={C.violetSoft} stroke={C.violet} strokeWidth={2} />
              ) : (
                <circle cx={NX[n]} cy={46} r={18} fill={C.amberSoft} stroke={C.amber} strokeWidth={2} />
              )}
              <text x={NX[n]} y={51} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                {host ? `主机 ${n}` : n}
              </text>
            </g>
          );
        })}
        <text x={400} y={18} textAnchor="middle" fontSize={11} fill={C.slate}>
          A、B、C 为路由器（圆形），X、Y 为主机
        </text>

        {/* stacks */}
        <Stack n="X" layers={[7, 6, 5, 4, 3, 2, 1]} activeLayer={s.at[0] === 'X' ? s.at[1] : undefined} />
        <Stack n="Y" layers={[7, 6, 5, 4, 3, 2, 1]} activeLayer={s.at[0] === 'Y' ? s.at[1] : undefined} />
        {(['A', 'B', 'C'] as Node[]).map((n) => (
          <Stack key={n} n={n} layers={[3, 2, 1]} activeLayer={s.at[0] === n ? s.at[1] : undefined} />
        ))}

        {/* route */}
        <path d={path} fill="none" stroke={C.red} strokeWidth={3} strokeLinejoin="round" opacity={0.85} />
        <circle r={8} fill={C.red} stroke="#fff" strokeWidth={2} style={{ transform: `translate(${cx}px, ${cy}px)`, transition: 'transform 0.6s ease' }} />

        {/* scope brackets */}
        {HOPS.map(([a, b], i) => {
          const on = s.hop === i;
          return (
            <g key={i}>
              <path d={`M${NX[a]},314 L${NX[a]},322 L${NX[b]},322 L${NX[b]},314`} fill="none" stroke={on ? C.blue : C.line} strokeWidth={on ? 3 : 2} />
              <text x={(NX[a] + NX[b]) / 2} y={338} textAnchor="middle" fontSize={11} fill={on ? C.blue : C.slate} fontWeight={on ? 700 : 400}>
                DLL 第 {i + 1} 跳
              </text>
            </g>
          );
        })}
        <path d={`M${NX.X},346 L${NX.X},354 L${NX.Y},354 L${NX.Y},346`} fill="none" stroke={nlActive ? C.amber : C.line} strokeWidth={nlActive ? 3 : 2} />
        <text x={(NX.X + NX.Y) / 2} y={370} textAnchor="middle" fontSize={12} fill={nlActive ? C.amber : C.slate} fontWeight={700}>
          NL 网络层：主机 X → 主机 Y（端到端，跨越多个路由器）
        </text>

        {/* PDU strip */}
        <text x={20} y={402} fontSize={12} fill={C.slate}>
          当前 PDU：
        </text>
        <text x={90} y={402} fontSize={13} fontWeight={700} fill={C.ink}>
          {s.pdu}
        </text>
        <g transform="translate(20,414)">
          {s.segs.map((g, i) => {
            const w = segW(g.t);
            const el = (
              <g key={i}>
                <rect x={x} y={0} width={w} height={34} fill={g.c} stroke={C.slate} />
                <text x={x + w / 2} y={22} textAnchor="middle" fontSize={12} fill={C.ink}>
                  {g.t}
                </text>
              </g>
            );
            x += w;
            return el;
          })}
        </g>
      </svg>
    </VizCard>
  );
};

export default LayerJourney;
