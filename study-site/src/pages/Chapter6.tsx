import React from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import content from '../content/ch6.md?raw';

const Chapter6: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">第6章 传输层：UDP与TCP</h1>
        <p className="text-slate-500">UDP · TCP首部 · 三次握手 · 流量控制 · 可靠传输</p>
      </header>
      <MarkdownRenderer content={content} />
    </article>
  );
};

export default Chapter6;
