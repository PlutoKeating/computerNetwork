import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import MarkdownRenderer from './MarkdownRenderer';
import TermTable from './TermTable';
import { TermLayer } from './Term';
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
    <TermLayer>
      <h1>{title}</h1>
      <small className="guide">{subtitle}</small>
      <MarkdownRenderer content={main} viz={viz} />
      {ids.length > 0 && (
        <section>
          <h2 id="terms">本页英文术语速记</h2>
          <p>
            考试为全英文。下表列出本页出现的 {ids.length} 个术语；正文中带虚线的词也可以点击查看同样的解释。全站术语见
            <Link to="/glossary">术语表</Link>。
          </p>
          <TermTable ids={ids} />
        </section>
      )}
      {appendix && <MarkdownRenderer content={appendix} viz={viz} />}
    </TermLayer>
  );
};

export default ChapterPage;
