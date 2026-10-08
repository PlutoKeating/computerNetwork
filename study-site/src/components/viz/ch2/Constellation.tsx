import React, { useState } from 'react';
import { C, Seg, TextInput, VizCard } from '../kit';

type Mode = 'qpsk' | 'qam16' | 'qam64';

const gray = (i: number, len: number) => (i ^ (i >> 1)).toString(2).padStart(len, '0');

interface Pt {
  x: number;
  y: number;
  bits: string;
}

function points(mode: Mode): Pt[] {
  if (mode === 'qpsk') {
    // 0°, 90°, 180°, 270° as in the exam doc; Gray-coded so neighbours differ in one bit
    return [
      { x: 1, y: 0, bits: '00' },
      { x: 0, y: 1, bits: '01' },
      { x: -1, y: 0, bits: '11' },
      { x: 0, y: -1, bits: '10' },
    ];
  }
  const k = mode === 'qam16' ? 4 : 8;
  const half = Math.log2(k);
  const out: Pt[] = [];
  for (let i = 0; i < k; i++) {
    for (let j = 0; j < k; j++) {
      out.push({ x: 2 * i - (k - 1), y: 2 * j - (k - 1), bits: gray(i, half) + gray(j, half) });
    }
  }
  return out;
}

const META: Record<Mode, { m: number; label: string }> = {
  qpsk: { m: 4, label: 'QPSK：4 种相位，振幅相同' },
  qam16: { m: 16, label: 'QAM16：16 种 振幅+相位 组合' },
  qam64: { m: 64, label: 'QAM64：64 种 振幅+相位 组合' },
};

const Constellation: React.FC = () => {
  const [mode, setMode] = useState<Mode>('qam16');
  const [sel, setSel] = useState<Pt | null>(null);
  const [baud, setBaud] = useState('2400');
  const pts = points(mode);
  const max = Math.max(...pts.map((p) => Math.max(Math.abs(p.x), Math.abs(p.y))));
  const S = 130 / max;
  const cx = 160;
  const cy = 160;
  const bitsPer = Math.log2(META[mode].m);
  const r = Number(baud) * bitsPer;

  return (
    <VizCard
      title="星座图：每个点 = 一个符号 = 一种振幅与相位的组合"
      controls={
        <Seg
          options={[
            { value: 'qpsk', label: 'QPSK' },
            { value: 'qam16', label: 'QAM16' },
            { value: 'qam64', label: 'QAM64' },
          ]}
          value={mode}
          onChange={(m) => {
            setMode(m);
            setSel(null);
          }}
        />
      }
      hint={
        <span>
          点到原点的距离 = 振幅，与横轴的夹角 = 相位。相邻点只差 1 位（格雷码），噪声把点推到邻点时只错 1 位。点越密，抗噪声越差，需要更高的信噪比。
        </span>
      }
    >
      <div className="flex flex-wrap items-start gap-4">
        <svg viewBox="0 0 320 320" width="100%" style={{ maxWidth: 320 }} role="img" aria-label="星座图">
          <line x1={10} y1={cy} x2={310} y2={cy} stroke={C.line} />
          <line x1={cx} y1={10} x2={cx} y2={310} stroke={C.line} />
          {mode === 'qpsk' && <circle cx={cx} cy={cy} r={S} fill="none" stroke={C.line} strokeDasharray="4 3" />}
          {sel && <line x1={cx} y1={cy} x2={cx + sel.x * S} y2={cy - sel.y * S} stroke={C.red} strokeWidth={2} />}
          {pts.map((p) => {
            const on = sel?.bits === p.bits;
            return (
              <g key={p.bits} onClick={() => setSel(p)} style={{ cursor: 'pointer' }}>
                <circle cx={cx + p.x * S} cy={cy - p.y * S} r={mode === 'qam64' ? 5 : 8} fill={on ? C.red : C.blue} />
                {mode !== 'qam64' && (
                  <text x={cx + p.x * S} y={cy - p.y * S - 11} textAnchor="middle" fontSize={11} fill={C.ink} fontFamily="monospace">
                    {p.bits}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="min-w-[220px] flex-1 space-y-2 text-sm text-slate-700">
          <div className="font-semibold">{META[mode].label}</div>
          <div>
            每个符号比特数 = log₂{META[mode].m} = <b>{bitsPer}</b>
          </div>
          <div className="flex items-center gap-2">
            <TextInput label="波特率" value={baud} onChange={(e) => setBaud(e.target.value)} size={7} />
            <span>
              → 数据速率 = {baud} × {bitsPer} = <b>{isFinite(r) ? r : '—'} bps</b>
            </span>
          </div>
          <div className="rounded bg-slate-100 p-2">
            {sel ? (
              <>
                选中符号 <b className="font-mono">{sel.bits}</b>：振幅 {Math.hypot(sel.x, sel.y).toFixed(2)}，相位{' '}
                {(((Math.atan2(sel.y, sel.x) * 180) / Math.PI + 360) % 360).toFixed(1)}°
              </>
            ) : (
              '点击任意一个点，查看它代表的比特、振幅和相位。'
            )}
          </div>
        </div>
      </div>
    </VizCard>
  );
};

export default Constellation;
