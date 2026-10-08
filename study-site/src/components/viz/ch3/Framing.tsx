import React, { useMemo, useState } from 'react';
import { Btn, C, Seg, TextInput, VizCard, bitsOf } from '../kit';
import type { VizProps } from '../kit';

/* ---------- 字符计数法：计数字段出错导致失步 ---------- */

const CC_FRAMES = [
  [5, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [8, 0, 1, 2, 3, 4, 5, 6],
  [8, 7, 8, 9, 0, 1, 2, 3],
];
const FRAME_COLORS = [C.blueSoft, C.greenSoft, C.amberSoft, C.violetSoft];

export const CharCount: React.FC<VizProps> = () => {
  const [broken, setBroken] = useState(false);
  const stream = CC_FRAMES.flat();
  if (broken) stream[5] = 7; // 第2帧计数 5 被噪声改成 7

  // 接收方按计数切帧
  const groups: number[] = [];
  let i = 0;
  let g = 0;
  while (i < stream.length) {
    const len = Math.max(1, stream[i]);
    for (let k = 0; k < len && i + k < stream.length; k++) groups[i + k] = g;
    i += len;
    g++;
  }
  const truth: number[] = CC_FRAMES.flatMap((f, fi) => f.map(() => fi));
  const W = 30;

  return (
    <VizCard
      title="字符计数法：一个计数出错，后面全部失步"
      controls={
        <Seg
          options={[
            { value: 'ok', label: '无差错' },
            { value: 'bad', label: '第2帧计数 5→7' },
          ]}
          value={broken ? 'bad' : 'ok'}
          onChange={(v) => setBroken(v === 'bad')}
        />
      }
      hint={
        broken
          ? '接收方把 7 当作帧长，切出的第2帧多吞了两个字符，此后每个“计数”都读错位置，再也找不回帧边界。'
          : '每帧第一个字符是本帧字符总数（含计数自身）。接收方读计数、数字符、切帧。'
      }
    >
      <svg viewBox={`0 0 ${stream.length * W + 20} 110`} width="100%" style={{ maxWidth: 820 }}>
        <text x={10} y={14} fontSize={11} fill={C.slate}>发送方实际帧</text>
        {stream.map((v, k) => (
          <g key={`t${k}`}>
            <rect x={10 + k * W} y={20} width={W - 2} height={26} rx={3} fill={FRAME_COLORS[truth[k]]} stroke={C.line} />
            <text x={10 + k * W + W / 2 - 1} y={38} fontSize={12} textAnchor="middle" fontWeight={k === 5 && broken ? 700 : 400} fill={k === 5 && broken ? C.red : C.ink}>
              {v}
            </text>
          </g>
        ))}
        <text x={10} y={66} fontSize={11} fill={C.slate}>接收方切出的帧</text>
        {stream.map((v, k) => (
          <g key={`r${k}`}>
            <rect x={10 + k * W} y={72} width={W - 2} height={26} rx={3} fill={FRAME_COLORS[groups[k] % 4]} stroke={groups[k] !== truth[k] ? C.red : C.line} strokeWidth={groups[k] !== truth[k] ? 2 : 1} />
            <text x={10 + k * W + W / 2 - 1} y={90} fontSize={12} textAnchor="middle" fill={C.ink}>
              {v}
            </text>
          </g>
        ))}
      </svg>
    </VizCard>
  );
};

/* ---------- 字符填充 / 位填充 ---------- */

type Tok = { t: string; added?: boolean; kind?: 'flag' | 'esc' | 'data' };

const byteStuff = (tokens: string[]): Tok[] => {
  const out: Tok[] = [{ t: 'FLAG', kind: 'flag' }];
  for (const t of tokens) {
    if (t === 'FLAG' || t === 'ESC') out.push({ t: 'ESC', added: true, kind: 'esc' });
    out.push({ t, kind: t === 'FLAG' ? 'flag' : t === 'ESC' ? 'esc' : 'data' });
  }
  out.push({ t: 'FLAG', kind: 'flag' });
  return out;
};

const bitStuff = (bits: number[]) => {
  const out: { b: number; added?: boolean }[] = [];
  let ones = 0;
  for (const b of bits) {
    out.push({ b });
    ones = b ? ones + 1 : 0;
    if (ones === 5) {
      out.push({ b: 0, added: true });
      ones = 0;
    }
  }
  return out;
};

export const Stuffing: React.FC<VizProps> = ({ args }) => {
  const [mode, setMode] = useState<'byte' | 'bit'>((args.mode as 'byte' | 'bit') ?? 'bit');
  const [byteIn, setByteIn] = useState('A FLAG B ESC C');
  const [bitIn, setBitIn] = useState('011011111111111111110010');

  const bytesOut = useMemo(() => byteStuff(byteIn.toUpperCase().split(/\s+/).filter(Boolean)), [byteIn]);
  const bitsOut = useMemo(() => bitStuff(bitsOf(bitIn)), [bitIn]);
  const addedCount = mode === 'byte' ? bytesOut.filter((x) => x.added).length : bitsOut.filter((x) => x.added).length;

  return (
    <VizCard
      title={mode === 'byte' ? '带字符填充的首尾界符法（PPP）' : '带位填充的首尾标志法（HDLC）'}
      controls={
        <Seg
          options={[
            { value: 'byte', label: '字符填充' },
            { value: 'bit', label: '位填充' },
          ]}
          value={mode}
          onChange={setMode}
        />
      }
      hint={
        mode === 'byte'
          ? `数据中每个 FLAG(0x7E) 或 ESC(0x7D) 前插入一个 ESC（红色）。本例插入 ${addedCount} 个。接收方遇到 ESC 就删除它，把下一个字节当普通数据。`
          : `发送方每遇到连续 5 个 1 就插入一个 0（红色），本例插入 ${addedCount} 个。数据里因此不会出现 6 个连续 1，标志 01111110 只会出现在帧首尾。接收方删除“5 个 1 后面的 0”。`
      }
    >
      {mode === 'byte' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <TextInput label="数据字节（空格分隔，可用 FLAG / ESC）" value={byteIn} onChange={(e) => setByteIn(e.target.value)} className="w-64" />
            <Btn onClick={() => setByteIn('A FLAG B ESC C')}>示例</Btn>
            <Btn onClick={() => setByteIn('ESC FLAG ESC')}>连续特殊字节</Btn>
          </div>
          <div className="flex flex-wrap gap-1 font-mono text-xs">
            {bytesOut.map((x, i) => (
              <span
                key={i}
                className="rounded px-2 py-1 border"
                style={{
                  background: x.added ? C.redSoft : x.kind === 'flag' && (i === 0 || i === bytesOut.length - 1) ? C.blueSoft : x.kind === 'data' ? C.slateSoft : C.amberSoft,
                  borderColor: x.added ? C.red : C.line,
                  color: x.added ? C.red : C.ink,
                }}
              >
                {x.t}
              </span>
            ))}
          </div>
          <div className="text-xs text-slate-500">蓝色：帧首尾 FLAG；黄色：数据中原有的 FLAG/ESC；红色：填充的 ESC。</div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <TextInput label="数据比特" value={bitIn} onChange={(e) => setBitIn(e.target.value)} className="w-72" />
            <Btn onClick={() => setBitIn('011011111111111111110010')}>教材例子</Btn>
            <Btn onClick={() => setBitIn('0111111001111100')}>01111110 01111100</Btn>
          </div>
          <div className="font-mono text-sm break-all leading-7">
            <span className="text-slate-500 text-xs mr-2">原始：</span>
            {bitsOf(bitIn).join('')}
          </div>
          <div className="font-mono text-sm break-all leading-7">
            <span className="text-slate-500 text-xs mr-2">线路上：</span>
            <span className="rounded px-1" style={{ background: C.blueSoft }}>01111110</span>{' '}
            {bitsOut.map((x, i) => (
              <span key={i} style={x.added ? { color: C.red, fontWeight: 700, background: C.redSoft } : undefined}>
                {x.b}
              </span>
            ))}{' '}
            <span className="rounded px-1" style={{ background: C.blueSoft }}>01111110</span>
          </div>
        </div>
      )}
    </VizCard>
  );
};
