import React from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import content from '../content/ch4.md?raw';

const Chapter4: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">第4章 介质访问控制子层与局域网</h1>
        <p className="text-slate-500">ALOHA · CSMA/CD · 以太网 · 网桥与交换机</p>
      </header>
      <MarkdownRenderer content={content} />
    </article>
  );
};

export default Chapter4;
