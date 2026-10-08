import React, { useEffect } from 'react';
import { C, StepControls, VizCard, useStepper } from '../kit';

/** Time units: p = propagation per hop, q = processing at a switch, M = whole message transmit time. */
const p = 10;
const q = 8;
const M = 60;
const PK = 3; // packets
const PL = M / PK + 4; // packet transmit time incl. header overhead

const PW = 300; // panel width
const NODE_X = [30, 110, 190, 270];
const T0 = 60; // y of t = 0
const SCALE = 1.4;
const ty = (t: number) => T0 + t * SCALE;

interface Shape {
  kind: 'band' | 'line';
  from: number; // node index
  start: number; // time
  len: number; // transmit time (0 for a control signal line)
  color: string;
  label?: string;
  back?: boolean;
}

function circuit(): { shapes: Shape[]; end: number } {
  const shapes: Shape[] = [];
  let t = 0;
  for (let i = 0; i < 3; i++) {
    shapes.push({ kind: 'line', from: i, start: t, len: 0, color: C.red, label: i === 0 ? '呼叫请求' : undefined });
    t += p + (i < 2 ? q : 0);
  }
  for (let i = 3; i > 0; i--) {
    shapes.push({ kind: 'line', from: i, start: t, len: 0, color: C.green, back: true, label: i === 3 ? '接受' : undefined });
    t += p + (i > 1 ? q : 0);
  }
  for (let i = 0; i < 3; i++) shapes.push({ kind: 'band', from: i, start: t + i * p, len: M, color: C.blue, label: i === 0 ? '整条报文' : undefined });
  return { shapes, end: t + 3 * p + M };
}

function message(): { shapes: Shape[]; end: number } {
  const shapes: Shape[] = [];
  let t = 0;
  for (let i = 0; i < 3; i++) {
    shapes.push({ kind: 'band', from: i, start: t, len: M, color: C.amber, label: i === 0 ? '整条报文' : undefined });
    t += M + p + (i < 2 ? q : 0);
  }
  return { shapes, end: t };
}

function packet(): { shapes: Shape[]; end: number } {
  const shapes: Shape[] = [];
  let end = 0;
  for (let j = 0; j < PK; j++) {
    let t = j * PL;
    for (let i = 0; i < 3; i++) {
      shapes.push({ kind: 'band', from: i, start: t, len: PL, color: [C.violet, C.green, C.red][j], label: i === 0 ? `分组${j + 1}` : undefined });
      t += PL + p + (i < 2 ? q : 0);
    }
    end = t;
  }
  return { shapes, end };
}

const PANELS = [
  { name: '电路交换', ...circuit() },
  { name: '报文交换', ...message() },
  { name: '分组交换', ...packet() },
];
const T_MAX = Math.max(...PANELS.map((x) => x.end));

const ShapeView: React.FC<{ s: Shape }> = ({ s }) => {
  const dir = s.back ? -1 : 1;
  const x1 = NODE_X[s.from];
  const x2 = NODE_X[s.from + dir];
  if (s.kind === 'line') {
    return (
      <g>
        <line x1={x1} y1={ty(s.start)} x2={x2} y2={ty(s.start + p)} stroke={s.color} strokeWidth={2} />
        {s.label && (
          <text x={(x1 + x2) / 2} y={ty(s.start) - 3} textAnchor="middle" fontSize={10} fill={s.color}>
            {s.label}
          </text>
        )}
      </g>
    );
  }
  const pts = [
    [x1, ty(s.start)],
    [x2, ty(s.start + p)],
    [x2, ty(s.start + p + s.len)],
    [x1, ty(s.start + s.len)],
  ]
    .map((v) => v.join(','))
    .join(' ');
  return (
    <g>
      <polygon points={pts} fill={s.color} opacity={0.35} stroke={s.color} />
      {s.label && (
        <text x={x1 + 4} y={ty(s.start + s.len / 2) + 4} fontSize={10} fill={C.ink}>
          {s.label}
        </text>
      )}
    </g>
  );
};

const STEPS = 30;

const Switching: React.FC = () => {
  const st = useStepper(STEPS + 1, 220);
  const { setStep } = st;
  // Show the finished diagram first; 播放 replays it from t = 0.
  useEffect(() => setStep(STEPS), [setStep]);
  const now = (st.step / STEPS) * T_MAX;
  return (
    <VizCard
      title="三种交换方式的时空图（时间向下）"
      controls={<StepControls st={st} />}
      hint="竖线是 4 个节点：源主机、交换节点 1、交换节点 2、目的主机。斜线/斜带的倾斜部分是传播时延。电路交换先要建立连接；报文交换每个节点收完整条报文才转发；分组交换把报文切成小分组，各段链路同时工作（流水线）。"
    >
      <svg viewBox={`0 0 ${PW * 3} ${ty(T_MAX) + 30}`} width="100%" style={{ maxWidth: 900 }} role="img" aria-label="电路交换 报文交换 分组交换 时空图">
        <defs>
          <clipPath id="sw-clip">
            <rect x={0} y={0} width={PW * 3} height={ty(now)} />
          </clipPath>
        </defs>
        {PANELS.map((pn, k) => (
          <g key={pn.name} transform={`translate(${k * PW},0)`}>
            <text x={PW / 2} y={20} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
              {pn.name}
            </text>
            {NODE_X.map((x, i) => (
              <g key={i}>
                <line x1={x} y1={T0} x2={x} y2={ty(T_MAX) + 10} stroke={C.line} strokeWidth={2} />
                <text x={x} y={T0 - 8} textAnchor="middle" fontSize={10} fill={C.slate}>
                  {['源', '节点1', '节点2', '目的'][i]}
                </text>
              </g>
            ))}
            <g clipPath="url(#sw-clip)">
              {pn.shapes.map((s, i) => (
                <ShapeView key={i} s={s} />
              ))}
            </g>
            {now >= pn.end && (
              <g>
                <line x1={NODE_X[3] - 20} y1={ty(pn.end)} x2={NODE_X[3] + 20} y2={ty(pn.end)} stroke={C.red} strokeWidth={2} />
                <text x={NODE_X[3] - 22} y={ty(pn.end) + 14} textAnchor="end" fontSize={11} fontWeight={700} fill={C.red}>
                  完成 t = {pn.end}
                </text>
              </g>
            )}
          </g>
        ))}
        <line x1={0} y1={ty(now)} x2={PW * 3} y2={ty(now)} stroke={C.red} strokeDasharray="4 4" opacity={0.6} />
      </svg>
    </VizCard>
  );
};

export default Switching;
