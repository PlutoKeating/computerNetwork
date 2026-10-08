import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';

/** Props every viz component receives: key=value pairs parsed from the ```viz fence line. */
export interface VizProps {
  args: Record<string, string>;
}

export type VizRegistry = Record<string, React.FC<VizProps>>;

/** Shared palette so all diagrams look like one system. */
export const C = {
  blue: '#2563eb',
  blueSoft: '#dbeafe',
  green: '#16a34a',
  greenSoft: '#dcfce7',
  red: '#dc2626',
  redSoft: '#fee2e2',
  amber: '#d97706',
  amberSoft: '#fef3c7',
  violet: '#7c3aed',
  violetSoft: '#ede9fe',
  slate: '#475569',
  slateSoft: '#f1f5f9',
  line: '#cbd5e1',
  ink: '#0f172a',
};

export const VizCard: React.FC<{
  title: string;
  hint?: React.ReactNode;
  controls?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, hint, controls, children }) => (
  <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2">
      <span className="text-sm font-semibold text-slate-800">▶ {title}</span>
      {controls && <div className="flex flex-wrap items-center gap-2">{controls}</div>}
    </figcaption>
    <div className="p-4 overflow-x-auto">{children}</div>
    {hint && <div className="border-t border-slate-100 px-4 py-2 text-sm text-slate-600">{hint}</div>}
  </figure>
);

export const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }> = ({
  active,
  className = '',
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors disabled:opacity-40 ${
      active
        ? 'border-blue-600 bg-blue-600 text-white'
        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
    } ${className}`}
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
    <div className="inline-flex flex-wrap gap-1">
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
  <label className="inline-flex items-center gap-1 text-xs text-slate-600">
    {label}
    <input
      {...rest}
      className={`rounded-md border border-slate-300 px-2 py-1 font-mono text-xs text-slate-800 focus:border-blue-500 focus:outline-none ${className}`}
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
  <div className="inline-flex items-center gap-1">
    <Btn onClick={st.prev} disabled={st.step === 0} aria-label="上一步">
      <SkipBack size={12} />
    </Btn>
    <Btn onClick={st.toggle} active={st.playing} aria-label={st.playing ? '暂停' : '播放'}>
      {st.playing ? <Pause size={12} /> : <Play size={12} />}
      {st.playing ? '暂停' : '播放'}
    </Btn>
    <Btn onClick={st.next} disabled={st.step >= st.total - 1} aria-label="下一步">
      <SkipForward size={12} />
    </Btn>
    <Btn onClick={st.reset} aria-label="重置">
      <RotateCcw size={12} />
    </Btn>
    <span className="ml-1 text-xs tabular-nums text-slate-500">
      {st.step + 1}/{st.total}
    </span>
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
