import React from 'react';
import { C, StepControls, VizCard, useStepper } from '../kit';

const S = 34; // hex radius
const SQ3 = Math.sqrt(3);
const ROWS = 5;
const COLS = 9;
const OX = 50;
const OY = 46;

const GROUP_COLORS = ['#dbeafe', '#dcfce7', '#fef3c7', '#ede9fe', '#fee2e2', '#cffafe', '#fce7f3'];

interface Cell {
  q: number;
  r: number;
  x: number;
  y: number;
  g: number;
}

const CELLS: Cell[] = [];
for (let r = 0; r < ROWS; r++) {
  const off = Math.floor(r / 2);
  for (let q = -off; q < COLS - off; q++) {
    CELLS.push({
      q,
      r,
      x: OX + S * SQ3 * (q + r / 2),
      y: OY + S * 1.5 * r,
      g: (((q + 3 * r) % 7) + 7) % 7, // 7-cell frequency reuse pattern
    });
  }
}

const hexPath = (x: number, y: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = ((60 * i - 30) * Math.PI) / 180;
    return `${i ? 'L' : 'M'}${x + S * Math.cos(a)},${y + S * Math.sin(a)}`;
  }).join(' ') + ' Z';

const N_STEPS = 14;
const PATH_Y = OY + S * 1.5 * 2 + 10;
const PATH_X0 = OX + 40;
const PATH_X1 = OX + S * SQ3 * 6.6;

const nearest = (x: number, y: number) =>
  CELLS.reduce((best, c) => (Math.hypot(c.x - x, c.y - y) < Math.hypot(best.x - x, best.y - y) ? c : best), CELLS[0]);

const Cells: React.FC = () => {
  const st = useStepper(N_STEPS, 700);
  const px = PATH_X0 + ((PATH_X1 - PATH_X0) * st.step) / (N_STEPS - 1);
  const serving = nearest(px, PATH_Y);
  const prevX = PATH_X0 + ((PATH_X1 - PATH_X0) * Math.max(0, st.step - 1)) / (N_STEPS - 1);
  const handoff = st.step > 0 && nearest(prevX, PATH_Y) !== serving;

  return (
    <VizCard
      title="蜂窝结构：小区、频率复用、切换"
      controls={<StepControls st={st} />}
      hint={
        <span>
          每个六边形是一个小区，中心有基站。数字 1–7 是频率组：同一数字的小区用同一组频率，它们互不相邻，所以不会互相干扰（频率复用）。手机移动到新小区时，通话转交给新基站，这就是<b>切换 handoff</b>。
          {handoff && <b className="ml-1 text-rose-600">← 刚刚发生了一次切换！</b>}
        </span>
      }
    >
      <svg viewBox="0 0 620 300" width="100%" style={{ maxWidth: 620 }} role="img" aria-label="蜂窝小区频率复用与切换">
        {CELLS.map((c) => {
          const on = c === serving;
          return (
            <g key={`${c.q},${c.r}`}>
              <path d={hexPath(c.x, c.y)} fill={GROUP_COLORS[c.g]} stroke={on ? C.red : C.line} strokeWidth={on ? 3 : 1} />
              <text x={c.x} y={c.y + 4} textAnchor="middle" fontSize={12} fill={C.slate}>
                {c.g + 1}
              </text>
            </g>
          );
        })}
        <polygon
          points={`${serving.x},${serving.y - 16} ${serving.x - 7},${serving.y - 2} ${serving.x + 7},${serving.y - 2}`}
          fill={C.red}
        />
        <line x1={serving.x} y1={serving.y - 8} x2={px} y2={PATH_Y} stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
        <line x1={PATH_X0} y1={PATH_Y} x2={PATH_X1} y2={PATH_Y} stroke={C.ink} strokeDasharray="2 4" />
        <rect x={px - 6} y={PATH_Y - 10} width={12} height={20} rx={3} fill={C.ink} style={{ transition: 'x 0.4s' }} />
        <text x={px} y={PATH_Y + 26} textAnchor="middle" fontSize={11} fill={C.ink}>
          手机
        </text>
      </svg>
    </VizCard>
  );
};

export default Cells;
