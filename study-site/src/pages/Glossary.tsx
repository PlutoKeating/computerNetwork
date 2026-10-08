import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { glossary, termIdsIn } from '../data/glossary/index.ts';
import { WordGloss } from '../components/Term';
import { chapters } from '../data/chapters';

const sources = import.meta.glob('../content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** term id → pages that use it, in nav order */
const usage: Record<string, { nav: string; path: string }[]> = {};
for (const ch of chapters) {
  const md = sources[`../content/${ch.id}.md`];
  if (!md) continue;
  for (const id of termIdsIn(md)) (usage[id] ??= []).push({ nav: ch.nav, path: `${ch.path}#terms` });
}

const Glossary: React.FC = () => {
  const [q, setQ] = useState('');
  const rows = useMemo(() => {
    const k = q.trim().toLowerCase();
    return Object.entries(glossary)
      .filter(([, e]) => !k || [e.abbr ?? '', e.en, e.zh, e.plain].join(' ').toLowerCase().includes(k))
      .sort(([, a], [, b]) => (a.abbr ?? a.en).localeCompare(b.abbr ?? b.en, 'en', { sensitivity: 'base' }));
  }, [q]);

  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">英文术语表</h1>
        <p className="text-slate-500">考试为全英文 · 每个术语给出缩写全称、逐词翻译和大白话解释 · 共 {Object.keys(glossary).length} 个</p>
      </header>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="搜索英文、缩写或中文，例如 CSMA、window、窗口"
        className="mb-6 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      <div className="grid gap-3">
        {rows.map(([id, e]) => (
          <section key={id} id={id} className="rounded-lg border border-slate-200 bg-white p-4 scroll-mt-28">
            <div className="flex flex-wrap items-baseline gap-x-2">
              {e.abbr && <span className="font-mono text-lg font-bold text-blue-700">{e.abbr}</span>}
              <span className="font-semibold text-slate-900">{e.en}</span>
              <span className="text-slate-500">{e.zh}</span>
            </div>
            <div className="mt-2">
              <WordGloss entry={e} />
            </div>
            <p className="mt-2 text-sm text-slate-700">{e.plain}</p>
            {usage[id] && (
              <p className="mt-2 text-xs text-slate-500">
                出现在：
                {usage[id].map((u, i) => (
                  <React.Fragment key={u.path}>
                    {i > 0 && '、'}
                    <Link to={u.path} className="text-blue-600 hover:underline">
                      {u.nav}
                    </Link>
                  </React.Fragment>
                ))}
              </p>
            )}
          </section>
        ))}
        {rows.length === 0 && <p className="text-slate-500">没有匹配的术语。</p>}
      </div>
    </article>
  );
};

export default Glossary;
