import React from 'react';
import MarkdownRenderer from '../components/MarkdownRenderer';
import content from '../content/ch3.md?raw';

const Chapter3: React.FC = () => {
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">第3章 数据链路层</h1>
        <p className="text-slate-500">成帧 · 海明码 · CRC · 滑动窗口 · HDLC/PPP</p>
      </header>
      <MarkdownRenderer content={content} />
    </article>
  );
};

export default Chapter3;
