import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { glossary, type GlossaryEntry } from '../data/glossary/index.ts';

const CARD_W = 320;

/** Indexes of words whose first letter spells the abbreviation, matched in order (case-sensitive). */
const abbrHits = (entry: GlossaryEntry): Set<number> => {
  const hits = new Set<number>();
  if (!entry.abbr) return hits;
  const letters = entry.abbr.replace(/[^A-Za-z]/g, '');
  let k = 0;
  entry.words.forEach(([w], i) => {
    if (k < letters.length && w[0] === letters[k]) {
      hits.add(i);
      k++;
    }
  });
  return hits;
};

/** Word chips; first letters that make up the abbreviation are highlighted as a mnemonic. */
export const WordGloss: React.FC<{ entry: GlossaryEntry }> = ({ entry }) => {
  const hits = abbrHits(entry);
  return (
    <span className="inline-flex flex-wrap gap-1">
      {entry.words.map(([w, zh], i) => (
        <span key={i} className="inline-flex items-baseline gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-xs">
          <span className="font-mono text-slate-800">
            {hits.has(i) ? (
              <>
                <b className="text-blue-700">{w[0]}</b>
                {w.slice(1)}
              </>
            ) : (
              w
            )}
          </span>
          <span className="text-slate-500">{zh}</span>
        </span>
      ))}
    </span>
  );
};

/** The English label shown inline after the Chinese term. */
export const termLabel = (e: GlossaryEntry) => e.abbr ?? e.en;

const Term: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => {
  const entry = glossary[id];
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const btn = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLSpanElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    if (!open || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    const w = Math.min(CARD_W, window.innerWidth - 16);
    const left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
    const h = card.current?.offsetHeight ?? 200;
    const below = r.bottom + 6;
    const top = below + h > window.innerHeight - 8 && r.top - h - 6 > 8 ? r.top - h - 6 : below;
    setPos({ left, top });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = (ev: Event) => {
      if (ev.type === 'scroll' || !(btn.current?.contains(ev.target as Node) || card.current?.contains(ev.target as Node))) setOpen(false);
    };
    const esc = (ev: KeyboardEvent) => ev.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', close);
    window.addEventListener('scroll', close, true);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', close);
      window.removeEventListener('scroll', close, true);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  if (!entry) return <span className="text-rose-600">{children}[未知术语 {id}]</span>;

  const label = termLabel(entry);
  const text = React.Children.toArray(children).join('');
  const showLabel = !text.includes(label);

  const hover = (v: boolean) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(v), v ? 150 : 250);
  };

  return (
    <span className="relative" onMouseEnter={() => hover(true)} onMouseLeave={() => hover(false)}>
      <button
        ref={btn}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="cursor-help border-b border-dotted border-blue-400 text-left hover:bg-blue-50"
      >
        {children}
        {showLabel && <span className="ml-1 font-mono text-[0.8em] font-normal text-blue-700">{label}</span>}
      </button>
      {open && (
        <span
          ref={card}
          role="tooltip"
          style={{ left: pos.left, top: pos.top, width: Math.min(CARD_W, window.innerWidth - 16) }}
          className="fixed z-[60] block rounded-lg border border-slate-200 bg-white p-3 text-left text-sm font-normal leading-relaxed text-slate-700 shadow-lg"
          onMouseEnter={() => hover(true)}
          onMouseLeave={() => hover(false)}
        >
          <span className="block font-semibold text-slate-900">
            {entry.abbr ? (
              <>
                <span className="font-mono text-blue-700">{entry.abbr}</span> = {entry.en}
              </>
            ) : (
              entry.en
            )}
          </span>
          <span className="mb-2 block text-xs text-slate-500">{entry.zh}</span>
          <span className="mb-1 block text-xs font-medium text-slate-500">逐词翻译</span>
          <WordGloss entry={entry} />
          <span className="mt-2 mb-1 block text-xs font-medium text-slate-500">大白话</span>
          <span className="block">{entry.plain}</span>
        </span>
      )}
    </span>
  );
};

export default Term;
