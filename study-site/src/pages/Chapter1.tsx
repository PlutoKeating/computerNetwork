import React from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import content from '../content/ch1.md?raw';

const Chapter1: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">第1章 计算机网络概述与体系结构</h1>
        <p className="text-slate-500">网络基础 · OSI与TCP/IP模型 · 协议与服务</p>
      </header>
      <MarkdownRenderer content={content} />
    </article>
  );
};

export default Chapter1;
