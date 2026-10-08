import React, { useState } from 'react';
import { C, TextInput, VizCard, bitsOf } from '../kit';

const BW = 56; // px per bit
const ROW = 70;
const LEFT = 130;
const SAMPLES = 40; // per bit
const CYCLES = 2; // carrier cycles per bit

type Kind = 'nrz' | 'am' | 'fm' | 'pm';

const ROWS: { kind: Kind; name: string; rule: string; color: string }[] = [
  { kind: 'nrz', name: '数字信号', rule: '1 高 / 0 低', color: C.ink },
  { kind: 'am', name: '幅度调制 AM', rule: '1 大振幅 / 0 小振幅', color: C.blue },
  { kind: 'fm', name: '频率调制 FM', rule: '1 高频 / 0 低频', color: C.green },
  { kind: 'pm', name: '相位调制 PM', rule: '1 相移180° / 0 不移', color: C.violet },
];

function wave(bits: number[], kind: Kind, y0: number) {
  if (kind === 'nrz') {
    return bits
      .map((b, i) => {
        const y = y0 + (b ? -22 : 22);
        return `${i ? 'L' : 'M'}${LEFT + i * BW},${y} L${LEFT + (i + 1) * BW},${y}`;
      })
      .join(' ');
  }
  let d = '';
  let phase = 0; // continuous phase for FM
  bits.forEach((b, i) => {
    for (let s = 0; s <= SAMPLES; s++) {
      const t = s / SAMPLES; // 0..1 within bit
      let y: number;
      if (kind === 'am') {
        y = (b ? 1 : 0.3) * Math.sin(2 * Math.PI * CYCLES * t);
      } else if (kind === 'fm') {
        const f = b ? 3 : 1.5;
        y = Math.sin(phase + 2 * Math.PI * f * t);
      } else {
        y = Math.sin(2 * Math.PI * CYCLES * t + (b ? Math.PI : 0));
      }
      d += `${i === 0 && s === 0 ? 'M' : 'L'}${LEFT + (i + t) * BW},${y0 - y * 24}`;
    }
    if (kind === 'fm') phase += 2 * Math.PI * (b ? 3 : 1.5);
  });
  return d;
}

const Modulation: React.FC = () => {
  const [input, setInput] = useState('0101100100');
  const bits = bitsOf(input).slice(0, 14);
  const W = LEFT + Math.max(bits.length, 1) * BW + 10;
  return (
    <VizCard
      title="用比特改变载波：AM / FM / PM"
      controls={<TextInput label="输入比特" value={input} onChange={(e) => setInput(e.target.value)} size={16} />}
      hint="三种方法都在改载波（一条正弦波）的某一个参数：幅度、频率或相位。最多显示 14 位。"
    >
      <svg viewBox={`0 0 ${W} ${ROWS.length * ROW + 30}`} width="100%" style={{ maxWidth: W }} role="img" aria-label="AM FM PM 波形">
        {bits.map((b, i) => (
          <g key={i}>
            <line x1={LEFT + i * BW} y1={22} x2={LEFT + i * BW} y2={ROWS.length * ROW + 24} stroke={C.line} strokeDasharray="2 3" />
            <text x={LEFT + (i + 0.5) * BW} y={16} textAnchor="middle" fontSize={13} fontWeight={700} fill={b ? C.red : C.slate}>
              {b}
            </text>
          </g>
        ))}
        {ROWS.map((r, k) => {
          const y0 = 30 + k * ROW + ROW / 2;
          return (
            <g key={r.kind}>
              <text x={6} y={y0 - 4} fontSize={12} fontWeight={700} fill={r.color}>
                {r.name}
              </text>
              <text x={6} y={y0 + 12} fontSize={10} fill={C.slate}>
                {r.rule}
              </text>
              <line x1={LEFT} y1={y0} x2={W - 10} y2={y0} stroke={C.slateSoft} />
              <path d={wave(bits, r.kind, y0)} fill="none" stroke={r.color} strokeWidth={2} />
            </g>
          );
        })}
      </svg>
    </VizCard>
  );
};

export default Modulation;
