import React from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import content from '../content/ch5.md?raw';

const Chapter5: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">第5章 网络层：路由算法与IP地址</h1>
        <p className="text-slate-500">路由算法 · IP地址 · 子网划分 · CIDR · NAT</p>
      </header>
      <MarkdownRenderer content={content} />
    </article>
  );
};

export default Chapter5;
