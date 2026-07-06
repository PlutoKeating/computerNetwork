import React from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import content from '../content/ch2.md?raw';

const Chapter2: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">第2章 物理层与数据通信基础</h1>
        <p className="text-slate-500">信号 · 奈奎斯特/香农定理 · 传输介质 · 调制</p>
      </header>
      <MarkdownRenderer content={content} />
    </article>
  );
};

export default Chapter2;
