import React, { useMemo, useState } from 'react';
import { C, Seg, TextInput, VizCard, bitsOf } from '../kit';

const MAX_N = 40;

/** Fourier coefficients of one period (T = 1) of a bit pattern, as in Tanenbaum Fig. 2-1. */
function coeffs(bits: number[]) {
  const k = bits.length;
  const a: number[] = [0];
  const b: number[] = [0];
  for (let n = 1; n <= MAX_N; n++) {
    let an = 0;
    let bn = 0;
    bits.forEach((bit, i) => {
      if (!bit) return;
      const t1 = i / k;
      const t2 = (i + 1) / k;
      an += Math.cos(2 * Math.PI * n * t1) - Math.cos(2 * Math.PI * n * t2);
      bn += Math.sin(2 * Math.PI * n * t2) - Math.sin(2 * Math.PI * n * t1);
    });
    a.push(an / (Math.PI * n));
    b.push(bn / (Math.PI * n));
  }
  const c = (2 * bits.filter(Boolean).length) / k;
  return { a, b, c };
}

const RATES = ['300', '1200', '2400', '4800', '9600', '19200'] as const;

const Fourier: React.FC = () => {
  const [pattern, setPattern] = useState('01100010');
  const [n, setN] = useState(8);
  const [rate, setRate] = useState<string>('');
  const bits = bitsOf(pattern).slice(0, 16);
  const safeBits = bits.length ? bits : [0, 1, 1, 0, 0, 0, 1, 0];
  const key = safeBits.join('');
  const { a, b, c } = useMemo(() => coeffs(bitsOf(key)), [key]);

  const W = 640;
  const H = 150;
  const x0 = 40;
  const yMid = 110;
  const amp = 60;
  const pts: string[] = [];
  for (let s = 0; s <= 400; s++) {
    const t = s / 400;
    let g = c / 2;
    for (let k = 1; k <= n; k++) g += a[k] * Math.sin(2 * Math.PI * k * t) + b[k] * Math.cos(2 * Math.PI * k * t);
    pts.push(`${x0 + t * (W - x0 - 10)},${yMid - (g - 0.5) * amp * 1.6}`);
  }
  const bw = (W - x0 - 10) / safeBits.length;
  const ideal = safeBits
    .map((bit, i) => {
      const y = yMid - (bit - 0.5) * amp * 1.6;
      return `${i ? 'L' : 'M'}${x0 + i * bw},${y} L${x0 + (i + 1) * bw},${y}`;
    })
    .join(' ');

  const rms = a.map((ai, k) => (k ? Math.sqrt(ai * ai + b[k] * b[k]) : 0));
  const maxR = Math.max(...rms.slice(1), 0.01);
  const barW = (W - x0 - 10) / MAX_N;

  const pickRate = (r: string) => {
    setRate(r);
    // 3000 Hz voice line, 8-bit pattern: fundamental = b/8 Hz → harmonics passed = 3000 / (b/8)
    setN(Math.max(0, Math.min(MAX_N, Math.floor(24000 / Number(r)))));
  };

  return (
    <VizCard
      title="傅里叶级数：信道带宽决定能通过多少谐波"
      controls={
        <>
          <TextInput label="比特模式" value={pattern} onChange={(e) => setPattern(e.target.value)} size={10} />
          <label className="inline-flex items-center gap-1 text-xs text-slate-600">
            谐波数 N = {n}
            <input type="range" min={0} max={MAX_N} value={n} onChange={(e) => { setN(Number(e.target.value)); setRate(''); }} />
          </label>
        </>
      }
      hint={
        <div className="space-y-1">
          <div>
            电话线截止频率 3000 Hz，按比特率选择 → 能通过的谐波数 N = 3000 ÷ (b/8)：{' '}
            <Seg options={RATES.map((r) => ({ value: r, label: `${r} bps` }))} value={rate as (typeof RATES)[number]} onChange={pickRate} />
          </div>
          <div>灰色：原始数字信号；蓝色：只保留前 N 个谐波后接收端看到的波形；下图红线右侧的谐波被信道滤掉。</div>
        </div>
      }
    >
      <svg viewBox={`0 0 ${W} ${H + 175}`} width="100%" style={{ maxWidth: W }} role="img" aria-label="傅里叶谐波近似">
        <line x1={x0} y1={yMid + amp * 0.8} x2={W - 10} y2={yMid + amp * 0.8} stroke={C.line} />
        <text x={8} y={yMid - amp * 0.8 + 4} fontSize={11} fill={C.slate}>1</text>
        <text x={8} y={yMid + amp * 0.8 + 4} fontSize={11} fill={C.slate}>0</text>
        {safeBits.map((bit, i) => (
          <text key={i} x={x0 + (i + 0.5) * bw} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
            {bit}
          </text>
        ))}
        <path d={ideal} fill="none" stroke={C.line} strokeWidth={3} />
        <polyline points={pts.join(' ')} fill="none" stroke={C.blue} strokeWidth={2.5} />

        {/* spectrum */}
        <g transform={`translate(0,${H + 45})`}>
          <text x={x0} y={0} fontSize={11} fill={C.slate}>
            各次谐波幅度（均方根）→ 频率 n·f
          </text>
          {rms.slice(1).map((r, k) => (
            <rect
              key={k}
              x={x0 + k * barW + 1}
              y={110 - (r / maxR) * 90}
              width={barW - 2}
              height={(r / maxR) * 90}
              fill={k + 1 <= n ? C.blue : C.line}
            />
          ))}
          <line x1={x0 + n * barW} y1={10} x2={x0 + n * barW} y2={115} stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
          <text x={x0 + n * barW + 4} y={22} fontSize={11} fill={C.red}>
            截止频率
          </text>
          <line x1={x0} y1={110} x2={W - 10} y2={110} stroke={C.slate} />
        </g>
      </svg>
    </VizCard>
  );
};

export default Fourier;
