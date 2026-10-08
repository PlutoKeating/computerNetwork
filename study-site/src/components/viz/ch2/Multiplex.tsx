import React, { useState } from 'react';
import { ArrowDefs, C, Seg, VizCard } from '../kit';

type Mode = 'fdm' | 'tdm' | 'stdm' | 'wdm';

const USERS = ['A', 'B', 'C', 'D'];
const COLORS = [C.blue, C.green, C.amber, C.violet];
const SOFT = [C.blueSoft, C.greenSoft, C.amberSoft, C.violetSoft];
/** Whether each user has data in each of 4 rounds. */
const ACTIVE = [
  [1, 1, 0, 1],
  [0, 0, 0, 1],
  [1, 0, 1, 1],
  [1, 1, 1, 0],
];

const X0 = 70;
const X1 = 660;
const Y0 = 30;
const Y1 = 230;

const Axes: React.FC<{ x: string; y: string }> = ({ x, y }) => (
  <g>
    <line x1={X0} y1={Y1} x2={X1 + 10} y2={Y1} stroke={C.ink} markerEnd="url(#arrow-ink)" />
    <line x1={X0} y1={Y1} x2={X0} y2={Y0 - 10} stroke={C.ink} markerEnd="url(#arrow-ink)" />
    <text x={X1} y={Y1 + 18} fontSize={12} fill={C.ink} textAnchor="end">
      {x}
    </text>
    <text x={X0 - 6} y={Y0} fontSize={12} fill={C.ink} textAnchor="end">
      {y}
    </text>
  </g>
);

const Cursor: React.FC = () => (
  <line x1={X0} y1={Y0} x2={X0} y2={Y1} stroke={C.red} strokeWidth={2}>
    <animate attributeName="x1" from={X0} to={X1} dur="6s" repeatCount="indefinite" />
    <animate attributeName="x2" from={X0} to={X1} dur="6s" repeatCount="indefinite" />
  </line>
);

const Fdm: React.FC = () => {
  const h = (Y1 - Y0) / 4;
  return (
    <g>
      <Axes x="时间 →" y="频率" />
      {USERS.map((u, i) => {
        const y = Y1 - (i + 1) * h;
        return (
          <g key={u}>
            <rect x={X0 + 2} y={y + 6} width={X1 - X0 - 4} height={h - 12} fill={SOFT[i]} stroke={COLORS[i]} />
            <text x={X0 + 14} y={y + h / 2 + 4} fontSize={13} fontWeight={700} fill={COLORS[i]}>
              用户 {u}：频带 {i + 1}
            </text>
            {i < 3 && (
              <rect x={X0 + 2} y={y - 6} width={X1 - X0 - 4} height={12} fill="url(#hatch)" />
            )}
          </g>
        );
      })}
      <text x={X1} y={Y0 - 8} fontSize={11} fill={C.slate} textAnchor="end">
        斜线 = 保护频带 guard band
      </text>
      <Cursor />
    </g>
  );
};

const Tdm: React.FC<{ stat: boolean }> = ({ stat }) => {
  const slots: { u: number; empty: boolean }[] = [];
  for (let r = 0; r < 4; r++) {
    for (let u = 0; u < 4; u++) {
      const on = !!ACTIVE[u][r];
      if (stat && !on) continue;
      slots.push({ u, empty: !on });
    }
  }
  const sw = (X1 - X0) / 16;
  const used = slots.length;
  return (
    <g>
      <Axes x="时间 →" y="频率" />
      {slots.map((s, k) => (
        <g key={k}>
          <rect
            x={X0 + k * sw + 1}
            y={Y0 + 20}
            width={sw - 2}
            height={Y1 - Y0 - 40}
            fill={s.empty ? '#fff' : SOFT[s.u]}
            stroke={s.empty ? C.line : COLORS[s.u]}
            strokeDasharray={s.empty ? '4 3' : undefined}
          />
          <text x={X0 + (k + 0.5) * sw} y={(Y0 + Y1) / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={s.empty ? C.line : COLORS[s.u]}>
            {USERS[s.u]}
          </text>
          {s.empty && (
            <text x={X0 + (k + 0.5) * sw} y={(Y0 + Y1) / 2 + 22} textAnchor="middle" fontSize={9} fill={C.red}>
              空
            </text>
          )}
          {stat && (
            <text x={X0 + (k + 0.5) * sw} y={Y0 + 34} textAnchor="middle" fontSize={9} fill={C.slate}>
              地址
            </text>
          )}
        </g>
      ))}
      {!stat &&
        [0, 1, 2, 3].map((r) => (
          <text key={r} x={X0 + (r * 4 + 2) * sw} y={Y0 + 12} textAnchor="middle" fontSize={11} fill={C.slate}>
            第 {r + 1} 帧
          </text>
        ))}
      <text x={X1} y={Y1 - 4} textAnchor="end" fontSize={11} fill={C.slate}>
        {stat ? `只发有数据的用户：${used} 个时隙，每个时隙要带地址` : '每帧固定 A B C D 各一个时隙，空闲时隙被浪费'}
      </text>
      <Cursor />
    </g>
  );
};

const Wdm: React.FC = () => {
  const ys = [50, 100, 150, 200];
  return (
    <g>
      {ys.map((y, i) => (
        <g key={i}>
          <text x={20} y={y + 4} fontSize={12} fontWeight={700} fill={COLORS[i]}>
            λ{i + 1}
          </text>
          <path d={`M50,${y} L250,125`} stroke={COLORS[i]} strokeWidth={3} fill="none" strokeDasharray="10 6">
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="0.8s" repeatCount="indefinite" />
          </path>
          <path d={`M450,125 L650,${y}`} stroke={COLORS[i]} strokeWidth={3} fill="none" strokeDasharray="10 6">
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="0.8s" repeatCount="indefinite" />
          </path>
        </g>
      ))}
      <polygon points="240,95 270,125 240,155" fill={C.slateSoft} stroke={C.slate} />
      <polygon points="460,95 430,125 460,155" fill={C.slateSoft} stroke={C.slate} />
      <rect x={270} y={117} width={160} height={16} rx={8} fill="#fef9c3" stroke={C.amber} />
      <text x={350} y={110} textAnchor="middle" fontSize={12} fill={C.ink}>
        一根光纤，同时传多个波长
      </text>
      <text x={255} y={175} textAnchor="middle" fontSize={11} fill={C.slate}>
        合波（棱镜/光栅）
      </text>
      <text x={445} y={175} textAnchor="middle" fontSize={11} fill={C.slate}>
        分波
      </text>
    </g>
  );
};

const HINT: Record<Mode, string> = {
  fdm: '频分复用：每个用户一直占用一个频带，频带之间留保护频带防止干扰。属于模拟复用，例：广播电台、有线电视。',
  tdm: '同步 TDM：所有用户用同一频率，轮流在固定时隙中用整条信道。用户没数据时时隙空着，造成浪费。例：T1/E1 数字电话线路。',
  stdm: '统计 TDM：按需分配时隙，只给有数据的用户。时隙不固定，所以每个时隙要带地址，接收方才能分辨数据属于谁。',
  wdm: '波分复用：光纤里的频分复用，不同波长（颜色）的光同时在一根光纤中传输。',
};

const Multiplex: React.FC = () => {
  const [mode, setMode] = useState<Mode>('fdm');
  return (
    <VizCard
      title="主干复用技术：FDM / TDM / 统计 TDM / WDM"
      controls={
        <Seg
          options={[
            { value: 'fdm', label: '频分复用 FDM' },
            { value: 'tdm', label: '同步 TDM' },
            { value: 'stdm', label: '统计 TDM' },
            { value: 'wdm', label: '波分复用 WDM' },
          ]}
          value={mode}
          onChange={setMode}
        />
      }
      hint={HINT[mode]}
    >
      <svg viewBox="0 0 690 250" width="100%" style={{ maxWidth: 690 }} role="img" aria-label="复用技术示意">
        <ArrowDefs />
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke={C.slate} strokeWidth="1.5" />
          </pattern>
        </defs>
        {mode === 'fdm' && <Fdm />}
        {mode === 'tdm' && <Tdm stat={false} />}
        {mode === 'stdm' && <Tdm stat />}
        {mode === 'wdm' && <Wdm />}
      </svg>
    </VizCard>
  );
};

export default Multiplex;
