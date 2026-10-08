import React from 'react';
import MarkdownRenderer from './MarkdownRenderer';
import type { VizRegistry } from './viz/kit';

const ChapterPage: React.FC<{
  title: string;
  subtitle: string;
  content: string;
  viz?: VizRegistry;
}> = ({ title, subtitle, content, viz }) => (
  <article className="max-w-5xl mx-auto px-4 py-8">
    <header className="mb-8">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">{title}</h1>
      <p className="text-slate-500">{subtitle}</p>
    </header>
    <MarkdownRenderer content={content} viz={viz} />
  </article>
);

export default ChapterPage;
