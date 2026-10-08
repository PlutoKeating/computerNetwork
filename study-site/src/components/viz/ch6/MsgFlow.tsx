import React from 'react';
import { ArrowDefs, C, StepControls, VizCard, useStepper } from '../kit';
import MovingDot from './MovingDot';

export interface Msg {
  /** Sender side. */
  from: 'L' | 'R';
  label: string;
  sub?: string;
  color?: keyof typeof C;
  /** Dashed arrow (e.g. lost or optional). */
  dashed?: boolean;
}

export interface FlowStep {
  /** Message sent in this step (omit for a pure state step). */
  msg?: Msg;
  left?: string;
  right?: string;
  note: string;
}

/**
 * Two-party sequence diagram that reveals one message per step,
 * animating a dot along the newest arrow and showing each side's state.
 */
const MsgFlow: React.FC<{
  title: string;
  leftName: string;
  rightName: string;
  steps: FlowStep[];
  ms?: number;
  extraControls?: React.ReactNode;
}> = ({ title, leftName, rightName, steps, ms = 1600, extraControls }) => {
  const st = useStepper(steps.length, ms);
  const cur = Math.min(st.step, steps.length - 1);
  const xL = 110;
  const xR = 470;
  const rowH = 46;
  const top = 70;
  const msgs = steps.slice(0, cur + 1).filter((s) => s.msg);
  const h = top + Math.max(steps.filter((s) => s.msg).length, 1) * rowH + 30;

  // Latest known state of each side up to the current step.
  let left = '';
  let right = '';
  for (const s of steps.slice(0, cur + 1)) {
    if (s.left !== undefined) left = s.left;
    if (s.right !== undefined) right = s.right;
  }
  const newest = steps[cur].msg;

  return (
    <VizCard
      title={title}
      controls={
        <>
          {extraControls}
          <StepControls st={st} />
        </>
      }
      hint={<span>{steps[cur].note}</span>}
    >
      <svg viewBox={`0 0 580 ${h}`} width="100%" style={{ maxWidth: 640 }} className="mx-auto block">
        <ArrowDefs />
        {[
          { x: xL, name: leftName, state: left },
          { x: xR, name: rightName, state: right },
        ].map((p) => (
          <g key={p.name}>
            <rect x={p.x - 70} y={8} width={140} height={28} rx={6} fill={C.blueSoft} stroke={C.blue} />
            <text x={p.x} y={27} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
              {p.name}
            </text>
            <line x1={p.x} y1={36} x2={p.x} y2={h - 6} stroke={C.line} strokeWidth={2} />
            {p.state && (
              <g>
                <rect x={p.x - 62} y={42} width={124} height={20} rx={10} fill={C.greenSoft} stroke={C.green} />
                <text x={p.x} y={56} textAnchor="middle" fontSize={11} fontFamily="monospace" fill={C.green}>
                  {p.state}
                </text>
              </g>
            )}
          </g>
        ))}
        {msgs.map((s, i) => {
          const m = s.msg!;
          const y1 = top + i * rowH + 8;
          const y2 = y1 + rowH - 14;
          const [x1, x2] = m.from === 'L' ? [xL, xR] : [xR, xL];
          const col = C[m.color ?? 'blue'];
          const isNew = m === newest;
          const path = `M${x1},${y1} L${x2},${y2}`;
          return (
            <g key={i} opacity={isNew ? 1 : 0.75}>
              <path
                d={path}
                stroke={col}
                strokeWidth={isNew ? 2.5 : 1.8}
                strokeDasharray={m.dashed ? '6 4' : undefined}
                fill="none"
                markerEnd={`url(#arrow-${m.color ?? 'blue'})`}
              />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} textAnchor="middle" fontSize={13} fontWeight={600} fill={col} stroke="white" strokeWidth={4} paintOrder="stroke">
                {m.label}
              </text>
              {m.sub && (
                <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 12} textAnchor="middle" fontSize={11} fontFamily="monospace" fill={C.slate} stroke="white" strokeWidth={4} paintOrder="stroke">
                  {m.sub}
                </text>
              )}
              {isNew && (
                <MovingDot key={`dot-${cur}`} x1={x1} y1={y1} x2={x2} y2={y2} color={col} />
              )}
            </g>
          );
        })}
      </svg>
    </VizCard>
  );
};

export default MsgFlow;
