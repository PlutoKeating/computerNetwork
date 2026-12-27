import React, { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { glossary, type GlossaryEntry } from '../data/glossary/index.ts';

const CARD_W = 332;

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
    <span className="words">
      {entry.words.map(([w, zh], i) => (
        <span key={i} className="word-pair">
          <span className="word-en">
            {hits.has(i) ? (
              <>
                <b>{w[0]}</b>
                {w.slice(1)}
              </>
            ) : (
              w
            )}
          </span>
          <span>{zh}</span>
        </span>
      ))}
    </span>
  );
};

interface OpenTerm {
  button: HTMLButtonElement;
  entry: GlossaryEntry;
  pinned: boolean;
}

interface TermActions {
  active?: HTMLButtonElement;
  tooltipId: string;
  show: (button: HTMLButtonElement, entry: GlossaryEntry, pinned?: boolean) => void;
  leave: () => void;
}

const Actions = createContext<TermActions | null>(null);

// One floating definition for the whole chapter, including terms inside scrollable tables.
export function TermLayer({ children }: { children: React.ReactNode }) {
  const [term, setTerm] = useState<OpenTerm | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const tooltipId = useId();
  const timer = useRef<number | undefined>(undefined);

  function cancel() {
    window.clearTimeout(timer.current);
  }

  function leave() {
    cancel();
    timer.current = window.setTimeout(() => setTerm(current => current?.pinned ? current : null), 180);
  }

  function show(button: HTMLButtonElement, entry: GlossaryEntry, pinned = false) {
    cancel();
    setTerm(current => {
      if (current?.pinned && !pinned) return current;
      if (current?.button === button && pinned && current.pinned) return null;
      return { button, entry, pinned };
    });
  }

  useEffect(() => cancel, []);
  useLayoutEffect(() => {
    if (!term) return;
    const box = card.current!;
    const { button } = term;
    const position = () => {
      const r = button.getBoundingClientRect();
      const x = r.left + (r.width - box.offsetWidth) / 2;
      const below = window.innerHeight - r.bottom;
      const y = below > box.offsetHeight + 16 || below > r.top
        ? r.bottom + 8 : r.top - box.offsetHeight - 8;
      box.style.left = Math.max(8, Math.min(x, window.innerWidth - box.offsetWidth - 8)) + 'px';
      box.style.top = Math.max(8, Math.min(y, window.innerHeight - box.offsetHeight - 8)) + 'px';
    };
    const close = () => {
      cancel();
      setTerm(null);
    };
    const outside = (event: Event) => {
      const target = event.target as Node;
      if (!button.contains(target) && !box.contains(target)) close();
    };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    position();
    window.addEventListener('resize', position);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('focusin', outside);
    document.addEventListener('scroll', outside, true);
    return () => {
      window.removeEventListener('resize', position);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('scroll', outside, true);
    };
  }, [term]);

  const entry = term?.entry;
  return (
    <Actions.Provider value={{ active: term?.button, tooltipId, show, leave }}>
      {children}
      {entry && createPortal(
        <div
          ref={card}
          id={tooltipId}
          role="tooltip"
          className="word-card popover"
          style={{ width: 'min(' + CARD_W + 'px, calc(100vw - 16px))' }}
          onPointerEnter={cancel}
          onPointerLeave={leave}
        >
          <div className="word-title" lang="en">
            {entry.abbr && <b>{entry.abbr} = </b>}{entry.en}
          </div>
          <div>{entry.zh}</div>
          <div className="usage">逐词翻译</div>
          <WordGloss entry={entry} />
          <div className="usage">大白话</div>
          <div>{entry.plain}</div>
        </div>,
        document.body,
      )}
    </Actions.Provider>
  );
}

export default function Term({ id, children }: { id: string; children: React.ReactNode }) {
  const { active, show, leave, tooltipId } = useContext(Actions)!;
  const ref = useRef<HTMLButtonElement>(null);
  const entry = glossary[id];
  if (!entry) return <span className="text-rose-600">{children}[未知术语 {id}]</span>;
  const label = entry.abbr ?? entry.en;
  const showLabel = !React.Children.toArray(children).join('').includes(label);
  return (
    <button
      type="button"
      ref={ref}
      onClick={event => show(event.currentTarget, entry, true)}
      onFocus={event => {
        if (event.currentTarget.matches(':focus-visible')) show(event.currentTarget, entry);
      }}
      onBlur={leave}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') show(event.currentTarget, entry);
      }}
      onPointerLeave={leave}
      aria-describedby={active === ref.current ? tooltipId : undefined}
      className="term"
    >
      {children}
      {showLabel && <span className="term-en">{label}</span>}
    </button>
  );
}
