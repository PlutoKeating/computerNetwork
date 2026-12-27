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
    <>
      <h1>英文术语表</h1>
      <small className="guide">考试为全英文 · 每个术语给出缩写全称、逐词翻译和大白话解释 · 共 {Object.keys(glossary).length} 个</small>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="搜索英文、缩写或中文"
        placeholder="搜索英文、缩写或中文"
        className="search"
      />
      <div className="glossary">
        {rows.map(([id, e]) => (
          <section key={id} id={id} className="word-card">
            <div className="word-title">
              {e.abbr && <b>{e.abbr}</b>}
              <strong>{e.en}</strong>
              <span>{e.zh}</span>
            </div>
            <WordGloss entry={e} />
            <p>{e.plain}</p>
            {usage[id] && (
              <p className="usage">
                出现在：
                {usage[id].map((u, i) => (
                  <React.Fragment key={u.path}>
                    {i > 0 && '、'}
                    <Link to={u.path}>{u.nav}</Link>
                  </React.Fragment>
                ))}
              </p>
            )}
          </section>
        ))}
        {rows.length === 0 && <p role="status">没有匹配的术语。</p>}
      </div>
    </>
  );
};

export default Glossary;
