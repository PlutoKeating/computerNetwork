import React, { useState } from 'react';
import { ArrowDefs, C, Seg, StepControls, TextInput, VizCard, useStepper } from '../kit';
import type { VizProps } from '../kit';

/* ---------- 停等协议时间线 ---------- */

type Ev = { dir: 'SR' | 'RS'; t0: number; t1: number; label: string; lost?: boolean; note: string; timeout?: boolean };

const SCENARIOS: Record<string, Ev[]> = {
  normal: [
    { dir: 'SR', t0: 0, t1: 1, label: '帧 0', note: '发送方发出序列号 0 的帧，启动定时器，然后停下来等待。' },
    { dir: 'RS', t0: 1.2, t1: 2.2, label: 'ACK 0', note: '接收方收到帧 0，交给网络层，回送 ACK。' },
    { dir: 'SR', t0: 2.4, t1: 3.4, label: '帧 1', note: '收到 ACK 后才发下一帧，序列号在 0/1 之间交替。' },
    { dir: 'RS', t0: 3.6, t1: 4.6, label: 'ACK 1', note: '每一帧都要等一个往返时间，线路大部分时间空闲。' },
  ],
  frameLost: [
    { dir: 'SR', t0: 0, t1: 1, label: '帧 0', lost: true, note: '帧 0 在途中丢失，接收方什么也没收到，也就不会回 ACK。' },
    { dir: 'SR', t0: 2.6, t1: 3.6, label: '帧 0（重传）', timeout: true, note: '定时器超时，发送方重传帧 0。没有定时器，发送方会永远等下去。' },
    { dir: 'RS', t0: 3.8, t1: 4.8, label: 'ACK 0', note: '重传成功，接收方回 ACK 0。' },
  ],
  ackLost: [
    { dir: 'SR', t0: 0, t1: 1, label: '帧 0', note: '帧 0 正常到达，接收方交付并回 ACK。' },
    { dir: 'RS', t0: 1.2, t1: 2.2, label: 'ACK 0', lost: true, note: 'ACK 0 丢失。' },
    { dir: 'SR', t0: 2.6, t1: 3.6, label: '帧 0（重传）', timeout: true, note: '发送方超时重传帧 0。接收方看到序列号仍是 0，判定为重复帧：丢弃，不再交付，但重发 ACK。没有序列号，网络层会收到两份相同数据。' },
    { dir: 'RS', t0: 3.8, t1: 4.8, label: 'ACK 0', note: '发送方收到 ACK 0，继续发送帧 1。' },
  ],
};

export const StopWait: React.FC<VizProps> = () => {
  const [sc, setSc] = useState<keyof typeof SCENARIOS>('ackLost');
  const evs = SCENARIOS[sc];
  const st = useStepper(evs.length + 1, 1500);
  const shown = evs.slice(0, st.step);
  const y = (t: number) => 40 + t * 46;
  const SX = 90;
  const RX = 430;

  return (
    <VizCard
      title="停等协议时间线：为什么需要序列号和定时器"
      controls={
        <>
          <Seg
            options={[
              { value: 'normal', label: '正常' },
              { value: 'frameLost', label: '数据帧丢失' },
              { value: 'ackLost', label: 'ACK 丢失' },
            ]}
            value={sc}
            onChange={(v) => {
              setSc(v);
              st.reset();
            }}
          />
          <StepControls st={st} />
        </>
      }
      hint={st.step === 0 ? '点击播放或下一步。' : shown[shown.length - 1].note}
    >
      <svg viewBox="0 0 520 290" width="100%" style={{ maxWidth: 560 }}>
        <ArrowDefs />
        <text x={SX} y={20} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>发送方</text>
        <text x={RX} y={20} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>接收方</text>
        <line x1={SX} y1={30} x2={SX} y2={280} stroke={C.slate} strokeWidth={2} />
        <line x1={RX} y1={30} x2={RX} y2={280} stroke={C.slate} strokeWidth={2} />
        <text x={8} y={280} fontSize={10} fill={C.slate}>时间 ↓</text>
        {shown.map((e, i) => {
          const fromX = e.dir === 'SR' ? SX : RX;
          const toX = e.dir === 'SR' ? RX : SX;
          const endX = e.lost ? (fromX + toX) / 2 : toX;
          const endT = e.lost ? (e.t0 + e.t1) / 2 : e.t1;
          const col = e.dir === 'SR' ? C.blue : C.green;
          return (
            <g key={i}>
              {e.timeout && (
                <>
                  <line x1={SX - 18} y1={y(0)} x2={SX - 18} y2={y(e.t0)} stroke={C.amber} strokeDasharray="3 3" />
                  <text x={SX - 22} y={y(e.t0) - 4} fontSize={10} textAnchor="end" fill={C.amber}>超时</text>
                </>
              )}
              <line x1={fromX} y1={y(e.t0)} x2={endX} y2={y(endT)} stroke={col} strokeWidth={2} markerEnd={e.lost ? undefined : `url(#arrow-${e.dir === 'SR' ? 'blue' : 'green'})`} />
              {e.lost && (
                <text x={endX} y={y(endT) + 5} fontSize={18} textAnchor="middle" fill={C.red} fontWeight={700}>✕</text>
              )}
              <text x={(fromX + endX) / 2} y={(y(e.t0) + y(endT)) / 2 - 6} fontSize={11} textAnchor="middle" fill={col}>
                {e.label}
              </text>
            </g>
          );
        })}
      </svg>
    </VizCard>
  );
};

/* ---------- 回退N vs 选择性重传 ---------- */

type SS = 'idle' | 'sent' | 'lost' | 'acked' | 'resent';
type RS = 'none' | 'ok' | 'buf' | 'drop';
type WStep = { s: SS[]; sBase: number; r: RS[]; rBase: number; rWin: number; text: string };

const N = 10;
const fill = <T,>(v: T) => new Array(N).fill(v) as T[];
const set = <T,>(arr: T[], idx: number[], v: T) => arr.map((x, i) => (idx.includes(i) ? v : x));

const gbnSteps = (): WStep[] => {
  let s: SS[] = fill<SS>('idle');
  let r: RS[] = fill<RS>('none');
  const out: WStep[] = [];
  out.push({ s, sBase: 0, r, rBase: 0, rWin: 1, text: '序列号 3 位（0–7），发送窗口取 4。回退N 的接收窗口固定为 1。' });
  s = set(set(s, [0, 1, 3], 'sent'), [2], 'lost');
  r = set(set(r, [0, 1], 'ok'), [3], 'drop');
  out.push({ s, sBase: 0, r, rBase: 2, rWin: 1, text: '发出 0、1、2、3，帧 2 丢失。接收方收下 0、1；帧 3 不是期望的 2，直接丢弃。' });
  s = set(set(s, [0, 1], 'acked'), [4, 5], 'sent');
  r = set(r, [4, 5], 'drop');
  out.push({ s, sBase: 2, r, rBase: 2, rWin: 1, text: 'ACK 1 到达，窗口滑到 2–5，发出 4、5。接收方仍在等 2，4、5 也被丢弃。' });
  s = set(s, [2, 3, 4, 5], 'resent');
  out.push({ s, sBase: 2, r, rBase: 2, rWin: 1, text: '帧 2 的定时器超时：从帧 2 起，2、3、4、5 全部重传（共 4 帧）。' });
  s = set(s, [2, 3, 4, 5], 'acked');
  r = set(r, [2, 3, 4, 5], 'ok');
  out.push({ s, sBase: 6, r, rBase: 6, rWin: 1, text: '接收方按序收下 2–5，窗口滑到 6。重传了 4 帧，其中 3 帧之前已正确到达。' });
  return out;
};

const srSteps = (): WStep[] => {
  let s: SS[] = fill<SS>('idle');
  let r: RS[] = fill<RS>('none');
  const out: WStep[] = [];
  out.push({ s, sBase: 0, r, rBase: 0, rWin: 4, text: '序列号 3 位（0–7），发送窗口 = 接收窗口 = 4 = 2^(3−1)。' });
  s = set(set(s, [0, 1, 3], 'sent'), [2], 'lost');
  r = set(set(r, [0, 1], 'ok'), [3], 'buf');
  out.push({ s, sBase: 0, r, rBase: 2, rWin: 4, text: '发出 0–3，帧 2 丢失。接收方收下 0、1；帧 3 落在接收窗口 2–5 内，先缓存。' });
  s = set(set(s, [0, 1, 3], 'acked'), [4, 5], 'sent');
  r = set(r, [4, 5], 'buf');
  out.push({ s, sBase: 2, r, rBase: 2, rWin: 4, text: '0、1、3 被逐个确认，窗口滑到 2–5，发出 4、5，接收方继续缓存。' });
  s = set(set(s, [4, 5], 'acked'), [2], 'resent');
  out.push({ s, sBase: 2, r, rBase: 2, rWin: 4, text: '帧 2 超时（或收到 NAK 2）：只重传帧 2 这 1 帧。' });
  s = set(s, [2], 'acked');
  r = set(r, [2, 3, 4, 5], 'ok');
  out.push({ s, sBase: 6, r, rBase: 6, rWin: 4, text: '帧 2 到达，接收方把 2、3、4、5 按序交给网络层，两个窗口都滑到 6。' });
  return out;
};

const S_COL: Record<SS, [string, string]> = {
  idle: ['#fff', C.line],
  sent: [C.blueSoft, C.blue],
  lost: [C.redSoft, C.red],
  acked: [C.greenSoft, C.green],
  resent: [C.amberSoft, C.amber],
};
const R_COL: Record<RS, [string, string]> = {
  none: ['#fff', C.line],
  ok: [C.greenSoft, C.green],
  buf: [C.violetSoft, C.violet],
  drop: [C.redSoft, C.red],
};

export const SlidingWindow: React.FC<VizProps> = () => {
  const [mode, setMode] = useState<'gbn' | 'sr'>('gbn');
  const steps = mode === 'gbn' ? gbnSteps() : srSteps();
  const st = useStepper(steps.length, 1800);
  const cur = steps[Math.min(st.step, steps.length - 1)];
  const W = 44;
  const X0 = 70;
  const box = (row: number, i: number, fillc: string, stroke: string) => (
    <rect x={X0 + i * W + 2} y={row} width={W - 4} height={30} rx={4} fill={fillc} stroke={stroke} strokeWidth={1.5} />
  );

  return (
    <VizCard
      title="滑动窗口：帧 2 丢失时，回退N 与选择性重传的区别"
      controls={
        <>
          <Seg
            options={[
              { value: 'gbn', label: '回退N' },
              { value: 'sr', label: '选择性重传' },
            ]}
            value={mode}
            onChange={(v) => {
              setMode(v);
              st.reset();
            }}
          />
          <StepControls st={st} />
        </>
      }
      hint={cur.text}
    >
      <svg viewBox={`0 0 ${X0 + N * W + 10} 170`} width="100%" style={{ maxWidth: 560 }}>
        <text x={4} y={44} fontSize={12} fill={C.ink}>发送方</text>
        <text x={4} y={124} fontSize={12} fill={C.ink}>接收方</text>
        {Array.from({ length: N }, (_, i) => (
          <g key={i}>
            {box(25, i, ...S_COL[cur.s[i]])}
            <text x={X0 + i * W + W / 2} y={45} fontSize={13} textAnchor="middle" fill={C.ink}>{i % 8}</text>
            {box(105, i, ...R_COL[cur.r[i]])}
            <text x={X0 + i * W + W / 2} y={125} fontSize={13} textAnchor="middle" fill={C.ink}>{i % 8}</text>
          </g>
        ))}
        <rect x={X0 + cur.sBase * W} y={20} width={Math.min(4, N - cur.sBase) * W} height={40} rx={6} fill="none" stroke={C.blue} strokeWidth={2.5} strokeDasharray="6 3" style={{ transition: 'x 0.5s' }} />
        <text x={X0 + cur.sBase * W} y={14} fontSize={10} fill={C.blue}>发送窗口</text>
        <rect x={X0 + cur.rBase * W} y={100} width={Math.min(cur.rWin, N - cur.rBase) * W} height={40} rx={6} fill="none" stroke={C.green} strokeWidth={2.5} strokeDasharray="6 3" style={{ transition: 'x 0.5s' }} />
        <text x={X0 + cur.rBase * W} y={156} fontSize={10} fill={C.green}>接收窗口</text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-600">
        <span><b style={{ color: C.blue }}>■</b> 已发送未确认</span>
        <span><b style={{ color: C.red }}>■</b> 丢失 / 被丢弃</span>
        <span><b style={{ color: C.amber }}>■</b> 重传</span>
        <span><b style={{ color: C.green }}>■</b> 已确认 / 已交付</span>
        <span><b style={{ color: C.violet }}>■</b> 接收方缓存</span>
      </div>
    </VizCard>
  );
};

/* ---------- 窗口大小限制：歧义演示 ---------- */

export const WindowLimit: React.FC<VizProps> = () => {
  const [n, setN] = useState(3);
  const [proto, setProto] = useState<'gbn' | 'sr'>('gbn');
  const M = 2 ** n;
  const maxWs = proto === 'gbn' ? M - 1 : M / 2;
  const [wsRaw, setWs] = useState(8);
  const ws = Math.min(Math.max(1, wsRaw), M);
  const wr = proto === 'gbn' ? 1 : ws;
  const oldSend = Array.from({ length: ws }, (_, i) => i % M);
  const newRecv = Array.from({ length: wr }, (_, i) => (ws + i) % M);
  const overlap = oldSend.filter((x) => newRecv.includes(x));
  const ok = overlap.length === 0;
  const R = 80;
  const cx = 110;
  const cy = 105;

  return (
    <VizCard
      title="窗口大小限制：所有 ACK 丢失时会不会误收旧帧"
      controls={
        <>
          <Seg options={[{ value: 'gbn', label: '回退N' }, { value: 'sr', label: '选择性重传' }]} value={proto} onChange={setProto} />
          <Seg options={[2, 3, 4].map((v) => ({ value: String(v), label: `n=${v}` }))} value={String(n)} onChange={(v) => setN(Number(v))} />
          <TextInput label={`发送窗口 W_s（上限 ${maxWs}）`} type="number" min={1} max={M} value={ws} onChange={(e) => setWs(Number(e.target.value))} className="w-16" />
        </>
      }
      hint={
        <>
          发送方发出序列号 {oldSend.join('、')}，接收方全部正确收下，接收窗口移到 {newRecv.join('、')}。随后 ACK 全部丢失，发送方超时重传旧帧 {oldSend.join('、')}。
          {ok ? (
            <b style={{ color: C.green }}> 旧帧序列号都不在新接收窗口内，接收方能识别为重复帧并丢弃。</b>
          ) : (
            <b style={{ color: C.red }}> 序列号 {overlap.join('、')} 同时属于旧帧和新窗口，接收方把重复的旧帧当成新帧收下，出错。W_s 必须 ≤ {maxWs}。</b>
          )}
        </>
      }
    >
      <svg viewBox="0 0 400 210" width="100%" style={{ maxWidth: 420 }}>
        {Array.from({ length: M }, (_, i) => {
          const a = (i / M) * 2 * Math.PI - Math.PI / 2;
          const x = cx + R * Math.cos(a);
          const yy = cy + R * Math.sin(a);
          const inOld = oldSend.includes(i);
          const inNew = newRecv.includes(i);
          const bad = inOld && inNew;
          return (
            <g key={i}>
              <circle cx={x} cy={yy} r={15} fill={bad ? C.redSoft : inNew ? C.greenSoft : '#fff'} stroke={bad ? C.red : inOld ? C.blue : C.line} strokeWidth={inOld ? 2.5 : 1} />
              <text x={x} y={yy + 4} fontSize={12} textAnchor="middle" fill={C.ink}>{i}</text>
            </g>
          );
        })}
        <text x={cx} y={cy + 4} fontSize={11} textAnchor="middle" fill={C.slate}>{`${M} 个序列号`}</text>
        <g fontSize={11}>
          <circle cx={240} cy={60} r={8} fill="#fff" stroke={C.blue} strokeWidth={2.5} />
          <text x={254} y={64} fill={C.ink}>旧发送窗口（会被重传）</text>
          <circle cx={240} cy={90} r={8} fill={C.greenSoft} stroke={C.line} />
          <text x={254} y={94} fill={C.ink}>接收方新窗口</text>
          <circle cx={240} cy={120} r={8} fill={C.redSoft} stroke={C.red} />
          <text x={254} y={124} fill={C.ink}>重叠 → 歧义</text>
          <text x={232} y={160} fill={ok ? C.green : C.red} fontWeight={700}>{ok ? '✓ 无歧义' : '✗ 有歧义'}</text>
        </g>
      </svg>
    </VizCard>
  );
};

/* ---------- 线路利用率计算器 ---------- */

export const Utilization: React.FC<VizProps> = () => {
  const [L, setL] = useState(1000);
  const [Rk, setRk] = useState(50);
  const [tp, setTp] = useState(250);
  const [W, setW] = useState(7);
  const Tf = L / (Rk * 1000); // s
  const prop = tp / 1000;
  const cycle = Tf + 2 * prop;
  const uSw = Tf / cycle;
  const uWin = Math.min(1, (W * Tf) / cycle);
  const need = Math.ceil(cycle / Tf);
  const pct = (u: number) => `${(u * 100).toFixed(2)}%`;
  const bar = (u: number, col: string) => (
    <div className="h-3 w-full rounded bg-slate-100">
      <div className="h-3 rounded" style={{ width: `${Math.max(0.5, u * 100)}%`, background: col, transition: 'width .4s' }} />
    </div>
  );

  return (
    <VizCard title="线路利用率计算器" hint={`T_frame = L/R = ${(Tf * 1000).toFixed(2)} ms，一个发送周期 T_frame + 2T_prop = ${(cycle * 1000).toFixed(2)} ms。窗口至少为 ${need} 才能让线路一直忙（U = 100%）。`}>
      <div className="flex flex-wrap gap-3 mb-3">
        <TextInput label="帧长 L (bit)" type="number" value={L} onChange={(e) => setL(Math.max(1, Number(e.target.value)))} className="w-20" />
        <TextInput label="速率 R (kbps)" type="number" value={Rk} onChange={(e) => setRk(Math.max(0.001, Number(e.target.value)))} className="w-20" />
        <TextInput label="单程传播时延 T_prop (ms)" type="number" value={tp} onChange={(e) => setTp(Math.max(0, Number(e.target.value)))} className="w-20" />
        <TextInput label="窗口 W" type="number" value={W} onChange={(e) => setW(Math.max(1, Number(e.target.value)))} className="w-16" />
      </div>
      <div className="space-y-2 text-sm">
        <div>
          停等协议 U = {pct(uSw)}
          {bar(uSw, C.red)}
        </div>
        <div>
          滑动窗口（W = {W}）U = {pct(uWin)}
          {bar(uWin, C.green)}
        </div>
      </div>
    </VizCard>
  );
};
