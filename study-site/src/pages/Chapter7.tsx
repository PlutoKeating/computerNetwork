import React from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import content from '../content/ch7.md?raw';

const Chapter7: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">第7章 应用层：DNS</h1>
        <p className="text-slate-500">域名系统 · DNS 解析 · 应用层协议</p>
      </header>
      <MarkdownRenderer content={content} />
    </article>
  );
};

export default Chapter7;
