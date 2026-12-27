import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

/** Props every viz component receives: key=value pairs parsed from the ```viz fence line. */
export interface VizProps {
  args: Record<string, string>;
}

export type VizRegistry = Record<string, React.FC<VizProps>>;

/** Shared palette so all diagrams look like one system. */
export const C = {
  blue: '#2f6f8f',
  blueSoft: '#d3e3f0',
  green: '#2f7a55',
  greenSoft: '#cfe8da',
  red: '#b3401c',
  redSoft: '#f8d3c1',
  amber: '#9e4a24',
  amberSoft: '#ffeb9c',
  violet: '#795a90',
  violetSoft: '#efe6f0',
  slate: '#625b45',
  slateSoft: '#fdf9ea',
  line: '#c8c3b2',
  ink: '#2b2b2b',
};

export const VizCard: React.FC<{
  title: string;
  hint?: React.ReactNode;
  controls?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, hint, controls, children }) => {
  const stage = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const [zoom, setZoom] = useState(false);
  const expanded = wide && zoom;

  // Large diagrams retain their own coordinate system and playback when enlarged.
  useEffect(() => {
    const area = stage.current!;
    const observer = new ResizeObserver(() => {
      const diagrams = Array.from(area.querySelectorAll<SVGSVGElement>('svg[viewBox]'));
      for (const svg of diagrams) svg.style.setProperty('--diagram-width', svg.viewBox.baseVal.width + 'px');
      setWide(diagrams.some(svg => svg.viewBox.baseVal.width > area.clientWidth + 1));
    });
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="anim">
      <figcaption>
        <span>{title}</span>
        {wide && (
          <button type="button" className="viz-button" aria-pressed={expanded} onClick={() => setZoom(!zoom)}>
            {expanded ? '适应宽度' : '放大图示'}
          </button>
        )}
      </figcaption>
      {controls}
      {expanded && <small>← 图示较宽，可左右滑动 →</small>}
      <div ref={stage} className={expanded ? 'stage expanded' : 'stage'} tabIndex={expanded ? 0 : undefined}>
        {children}
      </div>
      {hint && <div className="why" aria-live="polite">{hint}</div>}
    </figure>
  );
};

export const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }> = ({
  active,
  className = '',
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    className={`viz-button ${className}`}
    aria-pressed={active}
  />
);

/** Segmented selector for small option sets. */
export function Seg<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="modes">
      {options.map((o) => (
        <Btn key={o.value} active={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </Btn>
      ))}
    </div>
  );
}

export const TextInput: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({
  label,
  className = '',
  ...rest
}) => (
  <label className="viz-input">
    {label}
    <input
      {...rest}
      className={className}
    />
  </label>
);

/**
 * Step-through animation state. `total` is the number of steps (0..total-1).
 * Auto-play advances every `ms` and stops at the last step.
 */
export function useStepper(total: number, ms = 1200) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s >= total - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, ms);
    return () => window.clearInterval(timer.current);
  }, [playing, total, ms]);

  useEffect(() => {
    if (step > total - 1) setStep(Math.max(0, total - 1));
  }, [step, total]);

  const reset = useCallback(() => {
    setPlaying(false);
    setStep(0);
  }, []);

  const toggle = useCallback(() => {
    setStep((s) => (s >= total - 1 ? 0 : s));
    setPlaying((p) => !p);
  }, [total]);

  return {
    step,
    setStep,
    playing,
    reset,
    toggle,
    next: () => setStep((s) => Math.min(total - 1, s + 1)),
    prev: () => setStep((s) => Math.max(0, s - 1)),
    total,
  };
}

/** Standard play / step / reset controls bound to a useStepper instance. */
export const StepControls: React.FC<{ st: ReturnType<typeof useStepper> }> = ({ st }) => (
  <div className="controls">
    <Btn className="play" onClick={st.toggle}>
      {st.playing ? '暂停' : st.step === st.total - 1 ? '重播' : '播放'}
    </Btn>
    <Btn onClick={st.prev} disabled={st.step === 0}>上一步</Btn>
    <Btn onClick={st.next} disabled={st.step >= st.total - 1}>下一步</Btn>
    <Btn onClick={st.reset} className="reset" aria-label="重置" title="重置">
      <RotateCcw size={14} />
    </Btn>
    <input
      type="range"
      min={0}
      max={st.total - 1}
      value={st.step}
      aria-label="步骤"
      onChange={(event) => {
        if (st.playing) st.toggle();
        st.setStep(Number(event.target.value));
      }}
    />
    <small>{st.step + 1} / {st.total}</small>
  </div>
);

/** Arrowhead marker definitions; reference with markerEnd="url(#arrow-<color>)". */
export const ArrowDefs: React.FC<{ colors?: Record<string, string> }> = ({ colors = C }) => (
  <defs>
    {Object.entries(colors).map(([k, v]) => (
      <marker
        key={k}
        id={`arrow-${k}`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0,0 L10,5 L0,10 z" fill={v} />
      </marker>
    ))}
  </defs>
);

/** Parse a 0/1 string, dropping anything else. */
export const bitsOf = (s: string) => s.replace(/[^01]/g, '').split('').map(Number);
