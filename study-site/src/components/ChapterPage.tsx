import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import MarkdownRenderer from './MarkdownRenderer';
import TermTable from './TermTable';
import { termIdsIn } from '../data/glossary/index.ts';
import type { VizRegistry } from './viz/kit';

const APPENDIX = /^## 附录/m;

const ChapterPage: React.FC<{
  title: string;
  subtitle: string;
  content: string;
  viz?: VizRegistry;
}> = ({ title, subtitle, content, viz }) => {
  // Terms table goes right before the appendix so the appendix stays last on the page.
  const [main, appendix] = useMemo(() => {
    const m = APPENDIX.exec(content);
    return m ? [content.slice(0, m.index), content.slice(m.index)] : [content, ''];
  }, [content]);
  const ids = useMemo(() => termIdsIn(content), [content]);

  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">{title}</h1>
        <p className="text-slate-500">{subtitle}</p>
      </header>
      <MarkdownRenderer content={main} viz={viz} />
      {ids.length > 0 && (
        <section className="mt-10">
          <h2 id="terms" className="text-2xl font-semibold text-slate-800 mt-10 mb-3 pb-2 border-b border-slate-200 scroll-mt-28">
            本页英文术语速记
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            考试为全英文。下表列出本页出现的 {ids.length} 个术语；正文中带蓝色虚线的词也可以点击查看同样的解释。全站术语见
            <Link to="/glossary" className="text-blue-600 hover:underline">术语表</Link>。
          </p>
          <TermTable ids={ids} />
        </section>
      )}
      {appendix && <MarkdownRenderer content={appendix} viz={viz} />}
    </article>
  );
};

export default ChapterPage;
