import React, { useState } from 'react';
import { ArrowDefs, C, Seg, StepControls, VizCard, useStepper } from '../kit';
import type { VizProps } from '../kit';

/* ---------- ALOHA 吞吐量曲线 + 脆弱期 ---------- */

export const Aloha: React.FC<VizProps> = () => {
  const [view, setView] = useState<'curve' | 'vuln'>('curve');
  const [G, setG] = useState(0.5);
  const X0 = 50;
  const Y0 = 210;
  const sx = (g: number) => X0 + (g / 3) * 400;
  const sy = (s: number) => Y0 - (s / 0.4) * 180;
  const path = (f: (g: number) => number) =>
    Array.from({ length: 151 }, (_, i) => (i / 150) * 3)
      .map((g, i) => `${i ? 'L' : 'M'}${sx(g).toFixed(1)},${sy(f(g)).toFixed(1)}`)
      .join(' ');
  const pure = (g: number) => g * Math.exp(-2 * g);
  const slot = (g: number) => g * Math.exp(-g);

  return (
    <VizCard
      title={view === 'curve' ? 'ALOHA 吞吐量 S 与提供负载 G' : '脆弱期：纯ALOHA 2T，时隙ALOHA T'}
      controls={<Seg options={[{ value: 'curve', label: '吞吐量曲线' }, { value: 'vuln', label: '脆弱期' }]} value={view} onChange={setView} />}
      hint={
        view === 'curve' ? (
          <>
            G = {G.toFixed(2)}：纯ALOHA S = G·e<sup>−2G</sup> = <b style={{ color: C.red }}>{pure(G).toFixed(3)}</b>，时隙ALOHA S = G·e<sup>−G</sup> = <b style={{ color: C.blue }}>{slot(G).toFixed(3)}</b>。负载过大时冲突增多，吞吐量反而下降。
          </>
        ) : (
          '阴影区间内只要有别的站开始发送，就会和灰色帧冲突。纯ALOHA 任意时刻可发，前后各一个帧时都危险；时隙ALOHA 只能在时隙起点发送，只有同一时隙内的帧会冲突。'
        )
      }
    >
      {view === 'curve' ? (
        <>
          <svg viewBox="0 0 480 240" width="100%" style={{ maxWidth: 520 }}>
            <line x1={X0} y1={Y0} x2={460} y2={Y0} stroke={C.slate} />
            <line x1={X0} y1={Y0} x2={X0} y2={20} stroke={C.slate} />
            {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((g) => (
              <text key={g} x={sx(g)} y={Y0 + 15} fontSize={10} textAnchor="middle" fill={C.slate}>{g}</text>
            ))}
            {[0.1, 0.2, 0.3, 0.4].map((s) => (
              <g key={s}>
                <line x1={X0} y1={sy(s)} x2={460} y2={sy(s)} stroke={C.slateSoft} />
                <text x={X0 - 6} y={sy(s) + 3} fontSize={10} textAnchor="end" fill={C.slate}>{s}</text>
              </g>
            ))}
            <text x={460} y={Y0 + 28} fontSize={10} textAnchor="end" fill={C.slate}>G（每帧时内尝试发送的帧数）</text>
            <text x={X0 - 30} y={14} fontSize={10} fill={C.slate}>S（吞吐量）</text>
            <path d={path(pure)} fill="none" stroke={C.red} strokeWidth={2.5} />
            <path d={path(slot)} fill="none" stroke={C.blue} strokeWidth={2.5} />
            <circle cx={sx(0.5)} cy={sy(pure(0.5))} r={4} fill={C.red} />
            <text x={sx(0.5) + 6} y={sy(pure(0.5)) - 6} fontSize={10} fill={C.red}>0.184 @ G=0.5</text>
            <circle cx={sx(1)} cy={sy(slot(1))} r={4} fill={C.blue} />
            <text x={sx(1) + 6} y={sy(slot(1)) - 6} fontSize={10} fill={C.blue}>0.368 @ G=1</text>
            <line x1={sx(G)} y1={Y0} x2={sx(G)} y2={20} stroke={C.amber} strokeDasharray="4 3" />
            <text x={330} y={50} fontSize={11} fill={C.blue}>— 时隙ALOHA</text>
            <text x={330} y={66} fontSize={11} fill={C.red}>— 纯ALOHA</text>
          </svg>
          <input type="range" min={0} max={3} step={0.05} value={G} onChange={(e) => setG(Number(e.target.value))} className="w-full max-w-md" aria-label="提供负载 G" />
        </>
      ) : (
        <svg viewBox="0 0 480 200" width="100%" style={{ maxWidth: 520 }}>
          {[
            { y: 30, label: '纯ALOHA', from: 100, w: 200, txt: '脆弱期 = 2T' },
            { y: 120, label: '时隙ALOHA', from: 200, w: 100, txt: '脆弱期 = T' },
          ].map((r) => (
            <g key={r.label}>
              <text x={8} y={r.y + 30} fontSize={12} fill={C.ink}>{r.label}</text>
              <rect x={r.from} y={r.y + 8} width={r.w} height={40} fill={C.redSoft} stroke={C.red} strokeDasharray="4 3" />
              <rect x={200} y={r.y + 18} width={100} height={20} fill={C.slate} />
              <text x={250} y={r.y + 32} fontSize={10} textAnchor="middle" fill="#fff">帧（长 T）</text>
              <line x1={90} y1={r.y + 55} x2={420} y2={r.y + 55} stroke={C.slate} />
              {r.label === '时隙ALOHA' &&
                [100, 200, 300, 400].map((x) => <line key={x} x1={x} y1={r.y + 4} x2={x} y2={r.y + 58} stroke={C.slate} strokeDasharray="2 2" />)}
              <text x={r.from + r.w / 2} y={r.y + 4} fontSize={11} textAnchor="middle" fill={C.red}>{r.txt}</text>
              <text x={200} y={r.y + 70} fontSize={10} textAnchor="middle" fill={C.slate}>t₀</text>
              <text x={300} y={r.y + 70} fontSize={10} textAnchor="middle" fill={C.slate}>t₀+T</text>
              {r.label === '纯ALOHA' && <text x={100} y={r.y + 70} fontSize={10} textAnchor="middle" fill={C.slate}>t₀−T</text>}
            </g>
          ))}
        </svg>
      )}
    </VizCard>
  );
};

/* ---------- CSMA/CD 时空图：为什么帧发送时间 ≥ 2τ ---------- */

const T_B = 0.9; // B 在 A 的信号到达前 0.1τ 开始发送

export const CsmaCd: React.FC<VizProps> = () => {
  const [tf, setTf] = useState(2.4); // A 的帧发送时间（单位 τ）
  const st = useStepper(23, 450);
  const t = st.step * 0.1;
  const XA = 70;
  const XB = 360;
  const D = XB - XA;
  const y = (tt: number) => 40 + tt * 88;
  const aFrontX = XA + Math.min(t, 1) * D;
  const bFrontX = t > T_B ? XB - Math.min(t - T_B, 1) * D : XB;
  const meet = (1 + T_B) / 2; // 两信号前沿相遇时刻 0.95τ
  const aDetect = 1 + T_B; // B 的信号回到 A
  const aDoneBeforeDetect = tf < aDetect;

  let msg = 'A 侦听到信道空闲，开始发送。';
  if (t >= T_B) msg = 'B 在 A 的信号到达前侦听，信道看起来空闲，B 也开始发送。';
  if (t >= meet) msg = '两路信号在靠近 B 处相遇，发生冲突。';
  if (t >= 1) msg = 'τ 时刻 A 的信号到达 B：B 检测到冲突，立即停止并发送干扰信号。';
  if (t >= Math.min(tf, aDetect) && aDoneBeforeDetect) msg = `A 在 ${tf.toFixed(1)}τ 已发完帧，以为发送成功，冲突消息却还在路上。帧太短，冲突检测失效。`;
  if (t >= aDetect) msg = aDoneBeforeDetect ? `约 2τ 时冲突信号才到达 A，A 早已发完，无法得知这帧已损坏。` : `约 2τ 时冲突信号到达 A，A 仍在发送，于是停止、发干扰信号、进入二进制指数退避。`;

  return (
    <VizCard
      title="CSMA/CD 时空图：最坏情况需要 2τ 才能发现冲突"
      controls={
        <>
          <Seg options={[{ value: '2.4', label: '帧时 2.4τ（够长）' }, { value: '1.2', label: '帧时 1.2τ（太短）' }]} value={String(tf)} onChange={(v) => { setTf(Number(v)); st.reset(); }} />
          <StepControls st={st} />
        </>
      }
      hint={`t = ${t.toFixed(1)}τ：${msg}`}
    >
      <svg viewBox="0 0 470 270" width="100%" style={{ maxWidth: 520 }}>
        <ArrowDefs />
        <text x={XA} y={20} textAnchor="middle" fontSize={13} fontWeight={600}>站 A</text>
        <text x={XB} y={20} textAnchor="middle" fontSize={13} fontWeight={600}>站 B</text>
        <line x1={XA} y1={30} x2={XA} y2={265} stroke={C.slate} strokeWidth={2} />
        <line x1={XB} y1={30} x2={XB} y2={265} stroke={C.slate} strokeWidth={2} />
        <text x={(XA + XB) / 2} y={20} textAnchor="middle" fontSize={10} fill={C.slate}>← 距离（单程传播时延 τ）→</text>
        {[1, 2].map((k) => (
          <g key={k}>
            <line x1={XA - 30} y1={y(k)} x2={XA} y2={y(k)} stroke={C.line} strokeDasharray="2 2" />
            <text x={XA - 34} y={y(k) + 3} fontSize={10} textAnchor="end" fill={C.slate}>{k === 1 ? 'τ' : '2τ'}</text>
          </g>
        ))}
        {/* A 的发送区间 */}
        <rect x={XA - 6} y={y(0)} width={12} height={y(Math.min(t, tf, aDetect)) - y(0)} fill={C.blue} opacity={0.7} />
        {/* B 的发送区间 */}
        {t > T_B && <rect x={XB - 6} y={y(T_B)} width={12} height={y(Math.min(t, 1)) - y(T_B)} fill={C.green} opacity={0.7} />}
        {/* A 信号前沿 */}
        <line x1={XA} y1={y(0)} x2={aFrontX} y2={y(Math.min(t, 1))} stroke={C.blue} strokeWidth={2} />
        {/* B 信号前沿 */}
        {t > T_B && <line x1={XB} y1={y(T_B)} x2={bFrontX} y2={y(Math.min(t, T_B + 1))} stroke={C.green} strokeWidth={2} markerEnd={t >= aDetect ? 'url(#arrow-green)' : undefined} />}
        {t >= meet && <text x={XA + meet * D} y={y(meet) + 5} fontSize={18} textAnchor="middle">💥</text>}
        {t >= 1 && <text x={XB + 10} y={y(1) + 4} fontSize={10} fill={C.red}>B 检测到冲突</text>}
        {t >= aDetect && <text x={XA + 10} y={y(aDetect) + 14} fontSize={10} fill={C.red}>{aDoneBeforeDetect ? 'A 已发完，检测不到' : 'A 检测到冲突'}</text>}
        <line x1={XA - 12} y1={y(tf)} x2={XA + 12} y2={y(tf)} stroke={C.amber} strokeWidth={2} />
        <text x={XA + 16} y={y(tf) + 3} fontSize={10} fill={C.amber}>A 帧结束</text>
      </svg>
    </VizCard>
  );
};
