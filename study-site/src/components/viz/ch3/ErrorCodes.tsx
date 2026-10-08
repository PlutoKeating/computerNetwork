import React, { useState } from 'react';
import { Btn, C, StepControls, TextInput, VizCard, bitsOf, useStepper } from '../kit';
import type { VizProps } from '../kit';

const isPow2 = (i: number) => (i & (i - 1)) === 0;

/** 偶校验海明码编码，返回下标 1..n 的码字（下标 0 不用）。 */
const hammingEncode = (data: number[]) => {
  const m = data.length;
  let r = 0;
  while (m + r + 1 > 2 ** r) r++;
  const n = m + r;
  const code = new Array(n + 1).fill(0);
  let j = 0;
  for (let i = 1; i <= n; i++) if (!isPow2(i)) code[i] = data[j++];
  for (let p = 1; p <= n; p *= 2) {
    let s = 0;
    for (let i = 1; i <= n; i++) if (i & p && i !== p) s ^= code[i];
    code[p] = s;
  }
  return { code, r, n };
};

export const Hamming: React.FC<VizProps> = ({ args }) => {
  const [input, setInput] = useState(args.data ?? '1011');
  const [flipped, setFlipped] = useState<number | null>(null);
  const data = bitsOf(input).slice(0, 16);
  const { code, r, n } = hammingEncode(data.length ? data : [0]);
  const recv = code.slice();
  if (flipped && flipped <= n) recv[flipped] ^= 1;

  const checks: { p: number; covers: number[]; ok: boolean }[] = [];
  for (let p = 1; p <= n; p *= 2) {
    const covers = [];
    let s = 0;
    for (let i = 1; i <= n; i++)
      if (i & p) {
        covers.push(i);
        s ^= recv[i];
      }
    checks.push({ p, covers, ok: s === 0 });
  }
  const syndrome = checks.filter((c) => !c.ok).reduce((a, c) => a + c.p, 0);
  const W = 40;

  return (
    <VizCard
      title="海明码：编码 → 翻转一位 → 校验定位"
      controls={
        <>
          <TextInput label="数据位" value={input} onChange={(e) => { setInput(e.target.value); setFlipped(null); }} className="w-40" />
          <Btn onClick={() => { setInput('1011'); setFlipped(null); }}>1011</Btn>
          <Btn onClick={() => { setInput('10101111'); setFlipped(null); }}>10101111</Btn>
          <Btn onClick={() => setFlipped(null)}>清除差错</Btn>
        </>
      }
      hint={
        <>
          m = {data.length}，由 m + r + 1 ≤ 2<sup>r</sup> 得 r = {r}，码长 n = {n}。点击任一位模拟传输差错。
          {flipped ? (
            <b className="ml-1" style={{ color: syndrome === flipped ? C.green : C.red }}>
              出错校验位编号之和 = {syndrome}，定位第 {syndrome} 位，翻转即可纠正。
            </b>
          ) : (
            <span className="ml-1">当前无差错，所有校验通过（和 = 0）。</span>
          )}
        </>
      }
    >
      <svg viewBox={`0 0 ${n * W + 20} ${70 + checks.length * 26}`} width="100%" style={{ maxWidth: Math.max(360, n * W + 20) }}>
        {Array.from({ length: n }, (_, k) => k + 1).map((i) => {
          const parity = isPow2(i);
          const isErr = flipped === i;
          return (
            <g key={i} onClick={() => setFlipped(flipped === i ? null : i)} style={{ cursor: 'pointer' }}>
              <text x={10 + (i - 1) * W + W / 2} y={14} fontSize={10} textAnchor="middle" fill={C.slate}>
                {i}
              </text>
              <rect x={10 + (i - 1) * W + 2} y={20} width={W - 4} height={30} rx={4} fill={isErr ? C.redSoft : parity ? C.amberSoft : C.blueSoft} stroke={isErr ? C.red : C.line} strokeWidth={isErr ? 2 : 1} />
              <text x={10 + (i - 1) * W + W / 2} y={41} fontSize={14} textAnchor="middle" fontFamily="monospace" fill={isErr ? C.red : C.ink}>
                {recv[i]}
              </text>
              <text x={10 + (i - 1) * W + W / 2} y={62} fontSize={9} textAnchor="middle" fill={C.slate}>
                {parity ? `P${i}` : 'D'}
              </text>
            </g>
          );
        })}
        {checks.map((c, k) => (
          <g key={c.p}>
            <text x={4} y={88 + k * 26} fontSize={10} fill={c.ok ? C.green : C.red}>
              {`P${c.p}${c.ok ? '✓' : '✗'}`}
            </text>
            {c.covers.map((i) => (
              <circle key={i} cx={10 + (i - 1) * W + W / 2} cy={84 + k * 26} r={6} fill={c.ok ? C.greenSoft : C.redSoft} stroke={c.ok ? C.green : C.red} />
            ))}
          </g>
        ))}
      </svg>
      <div className="mt-2 font-mono text-xs text-slate-600">发送码字：{code.slice(1).join('')}</div>
    </VizCard>
  );
};

/* ---------- CRC 模 2 长除法 ---------- */

type DivStep = { pos: number; before: number[]; after: number[] };

const crcSteps = (data: number[], g: number[]) => {
  const r = g.length - 1;
  const a = [...data, ...new Array(r).fill(0)];
  const steps: DivStep[] = [];
  for (let i = 0; i < data.length; i++) {
    if (!a[i]) continue;
    const before = a.slice();
    for (let k = 0; k < g.length; k++) a[i + k] ^= g[k];
    steps.push({ pos: i, before, after: a.slice() });
  }
  return { steps, rem: a.slice(-r), padded: [...data, ...new Array(r).fill(0)] };
};

export const Crc: React.FC<VizProps> = ({ args }) => {
  const [dIn, setDIn] = useState(args.data ?? '1101011111');
  const [gIn, setGIn] = useState(args.gen ?? '10011');
  const data = bitsOf(dIn).slice(0, 24);
  let g = bitsOf(gIn).slice(0, 12);
  while (g.length && g[0] === 0) g = g.slice(1);
  const valid = data.length > 0 && g.length >= 2;
  const { steps, rem, padded } = valid ? crcSteps(data, g) : { steps: [] as DivStep[], rem: [] as number[], padded: [] as number[] };
  const st = useStepper(steps.length + 2, 1100);
  const r = g.length - 1;
  const cur = st.step === 0 || !steps.length ? padded : steps[steps.length - 1].after;
  const active = st.step >= 1 && st.step <= steps.length ? steps[st.step - 1] : null;
  const done = st.step === steps.length + 1;

  return (
    <VizCard
      title="CRC：模 2 除法逐步演示"
      controls={
        <>
          <TextInput label="数据" value={dIn} onChange={(e) => { setDIn(e.target.value); st.reset(); }} className="w-36" />
          <TextInput label="生成多项式" value={gIn} onChange={(e) => { setGIn(e.target.value); st.reset(); }} className="w-20" />
          <StepControls st={st} />
        </>
      }
      hint={
        !valid
          ? '请输入数据和至少 2 位的生成多项式。'
          : st.step === 0
            ? `生成多项式最高次 r = ${r}，先在数据后补 ${r} 个 0。`
            : done
              ? `余数 ${rem.join('')} 就是 CRC，替换补的 0 后发送：${data.join('')}${rem.join('')}。接收方用同一生成多项式去除，余数为 0 才认为无错。`
              : `第 ${st.step} 次：当前最高位是 1，在第 ${active!.pos + 1} 位处与生成多项式 ${g.join('')} 做异或（不进位、不借位）。`
      }
    >
      {valid && (
        <div className="font-mono text-sm leading-6">
          <div>
            {(active ? active.before : cur).map((b, i) => {
              const inWin = active && i >= active.pos && i < active.pos + g.length;
              const isPad = i >= data.length;
              return (
                <span
                  key={i}
                  className="inline-block w-5 text-center"
                  style={{
                    background: done && isPad ? C.greenSoft : inWin ? C.amberSoft : undefined,
                    color: done && isPad ? C.green : b ? C.ink : '#94a3b8',
                    fontWeight: done && isPad ? 700 : 400,
                  }}
                >
                  {b}
                </span>
              );
            })}
            <span className="ml-2 text-xs text-slate-500">{active ? '被除数' : done ? '最终结果' : '补 0 后'}</span>
          </div>
          {active && (
            <>
              <div>
                {active.before.map((_, i) => (
                  <span key={i} className="inline-block w-5 text-center" style={{ color: C.blue }}>
                    {i >= active.pos && i < active.pos + g.length ? g[i - active.pos] : '\u00a0'}
                  </span>
                ))}
                <span className="ml-2 text-xs text-slate-500">⊕ 生成多项式</span>
              </div>
              <div className="border-t border-slate-300 inline-block">
                {active.after.map((b, i) => (
                  <span key={i} className="inline-block w-5 text-center" style={{ color: b ? C.ink : '#94a3b8' }}>
                    {b}
                  </span>
                ))}
                <span className="ml-2 text-xs text-slate-500">异或结果</span>
              </div>
            </>
          )}
          <div className="mt-2 text-xs text-slate-500">
            黄色：本步参与异或的位；绿色：最终余数（CRC 校验位）。共 {steps.length} 次异或。
          </div>
        </div>
      )}
    </VizCard>
  );
};
