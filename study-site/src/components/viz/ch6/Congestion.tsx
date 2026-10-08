import React, { useState } from 'react';
import { Btn, C, StepControls, VizCard, useStepper } from '../kit';

type Ev = 'ok' | 'timeout' | 'dup3';

interface Pt {
  round: number;
  cwnd: number;
  ssthresh: number;
  /** Event observed at the end of this round. */
  ev?: Ev;
}

/** Textbook (Reno, simplified) cwnd evolution: one point per transmission round. */
const simulate = (events: Ev[], ssthresh0 = 16): Pt[] => {
  let cwnd = 1;
  let ss = ssthresh0;
  const pts: Pt[] = [{ round: 1, cwnd, ssthresh: ss }];
  events.forEach((ev, i) => {
    pts[i].ev = ev;
    if (ev === 'ok') cwnd = cwnd < ss ? Math.min(cwnd * 2, ss) : cwnd + 1;
    else {
      ss = Math.max(Math.floor(cwnd / 2), 2);
      cwnd = ev === 'timeout' ? 1 : ss;
    }
    pts.push({ round: i + 2, cwnd, ssthresh: ss });
  });
  return pts;
};

const DEMO: Ev[] = [
  ...Array<Ev>(12).fill('ok'),
  'timeout',
  ...Array<Ev>(8).fill('ok'),
  'dup3',
  ...Array<Ev>(3).fill('ok'),
];

const phaseOf = (p: Pt) => (p.cwnd < p.ssthresh ? '慢启动' : '拥塞避免');

export const CongestionChart: React.FC = () => {
  const [custom, setCustom] = useState<Ev[] | null>(null);
  const st = useStepper(DEMO.length + 1, 700);
  const events = custom ?? DEMO.slice(0, st.step);
  const pts = simulate(events);
  const last = pts[pts.length - 1];
  const prevEv = pts.length > 1 ? pts[pts.length - 2].ev : undefined;

  const W = 640;
  const H = 300;
  const L = 40;
  const B = 260;
  const maxR = Math.max(26, pts.length);
  const maxY = Math.max(26, ...pts.map((p) => p.cwnd + 2));
  const sx = (r: number) => L + ((r - 1) / (maxR - 1)) * (W - L - 20);
  const sy = (v: number) => B - (v / maxY) * (B - 20);

  const add = (ev: Ev) => setCustom([...(custom ?? DEMO.slice(0, st.step)), ev]);

  let hint: React.ReactNode;
  if (prevEv === 'timeout') hint = <>上一轮发生<b>超时</b>：ssthresh = cwnd/2 = {last.ssthresh}，cwnd 回到 1，重新慢启动。</>;
  else if (prevEv === 'dup3')
    hint = (
      <>
        上一轮收到<b>3 个重复 ACK</b>：发送方立即<b>快速重传</b>丢失的段；再执行<b>快速恢复</b>：ssthresh = cwnd/2 = {last.ssthresh}，cwnd = ssthresh = {last.cwnd}，直接进入拥塞避免。
      </>
    );
  else
    hint = (
      <>
        第 {last.round} 轮：cwnd = {last.cwnd}，ssthresh = {last.ssthresh}，处于<b>{phaseOf(last)}</b>
        {phaseOf(last) === '慢启动' ? '（每轮翻倍，到 ssthresh 为止）' : '（每轮加 1）'}。
      </>
    );

  return (
    <VizCard
      title="拥塞窗口 cwnd 随传输轮次变化"
      controls={
        <>
          {custom ? (
            <Btn onClick={() => { setCustom(null); st.reset(); }}>回到示例</Btn>
          ) : (
            <StepControls st={st} />
          )}
          <Btn onClick={() => add('ok')}>+ 正常一轮</Btn>
          <Btn onClick={() => add('timeout')} className="!border-rose-400 !text-rose-700">超时</Btn>
          <Btn onClick={() => add('dup3')} className="!border-amber-400 !text-amber-700">3 个重复 ACK</Btn>
          {custom && <Btn onClick={() => setCustom([])}>清空</Btn>}
        </>
      }
      hint={hint}
    >
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 720 }} className="mx-auto block">
        <line x1={L} y1={B} x2={W - 10} y2={B} stroke={C.slate} />
        <line x1={L} y1={B} x2={L} y2={10} stroke={C.slate} />
        {[0, 5, 10, 15, 20, 25].filter((v) => v <= maxY).map((v) => (
          <g key={v}>
            <line x1={L - 4} x2={L} y1={sy(v)} y2={sy(v)} stroke={C.slate} />
            <text x={L - 8} y={sy(v) + 4} textAnchor="end" fontSize={10} fill={C.slate}>{v}</text>
          </g>
        ))}
        {pts.map((p) => (
          <text key={p.round} x={sx(p.round)} y={B + 14} textAnchor="middle" fontSize={9} fill={C.slate}>
            {p.round}
          </text>
        ))}
        <text x={W - 12} y={B + 30} textAnchor="end" fontSize={11} fill={C.slate}>传输轮次 →</text>
        <text x={L + 4} y={16} fontSize={11} fill={C.slate}>cwnd（报文段数）</text>
        {/* ssthresh as a step line */}
        <polyline
          points={pts.map((p) => `${sx(p.round) - 6},${sy(p.ssthresh)} ${sx(p.round) + 6},${sy(p.ssthresh)}`).join(' ')}
          fill="none"
          stroke={C.red}
          strokeDasharray="5 4"
        />
        <text x={sx(last.round)} y={sy(last.ssthresh) + 14} textAnchor="end" fontSize={10} fill={C.red}>ssthresh={last.ssthresh}</text>
        <polyline points={pts.map((p) => `${sx(p.round)},${sy(p.cwnd)}`).join(' ')} fill="none" stroke={C.blue} strokeWidth={2} />
        {pts.map((p) => (
          <g key={p.round}>
            <circle cx={sx(p.round)} cy={sy(p.cwnd)} r={3.5} fill={p.cwnd < p.ssthresh ? C.blue : C.green} />
            {p.ev && p.ev !== 'ok' && (
              <text x={sx(p.round)} y={sy(p.cwnd) - 8} textAnchor="middle" fontSize={10} fontWeight={700} fill={p.ev === 'timeout' ? C.red : C.amber}>
                {p.ev === 'timeout' ? '超时' : '3重复ACK'}
              </text>
            )}
          </g>
        ))}
        <g transform={`translate(${W - 190},30)`}>
          <circle cx={0} cy={0} r={4} fill={C.blue} />
          <text x={8} y={4} fontSize={10} fill={C.ink}>慢启动（指数增长）</text>
          <circle cx={0} cy={16} r={4} fill={C.green} />
          <text x={8} y={20} fontSize={10} fill={C.ink}>拥塞避免（线性增长）</text>
          <line x1={-6} x2={6} y1={32} y2={32} stroke={C.red} strokeDasharray="4 3" />
          <text x={8} y={36} fontSize={10} fill={C.ink}>慢启动门限 ssthresh</text>
        </g>
      </svg>
    </VizCard>
  );
};
