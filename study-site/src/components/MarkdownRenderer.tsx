import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import mermaid from 'mermaid';

interface MarkdownRendererProps {
  content: string;
}

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
});

const MermaidDiagram: React.FC<{ code: string } > = ({ code }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
    mermaid
      .render(id, code)
      .then(({ svg }) => {
        if (ref.current) {
          ref.current.innerHTML = svg;
        }
      })
      .catch((err) => {
        if (ref.current) {
          ref.current.innerHTML = `<pre class="text-rose-600">Mermaid 渲染失败: ${err.message}</pre>`;
        }
      });
  }, [code]);

  return <div ref={ref} className="mermaid-diagram my-4 flex justify-center bg-white rounded-lg p-4 border border-slate-200" />;
};

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ children }) => <h1 className="text-3xl font-bold text-slate-900 mt-8 mb-4">{children}</h1>,
          h2: ({ children }) => <h2 className="text-2xl font-semibold text-slate-800 mt-6 mb-3">{children}</h2>,
          h3: ({ children }) => <h3 className="text-xl font-semibold text-slate-700 mt-5 mb-2">{children}</h3>,
          p: ({ children }) => <p className="text-slate-700 leading-relaxed mb-4">{children}</p>,
          ul: ({ children }) => <ul className="list-disc list-inside mb-4 text-slate-700">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal list-inside mb-4 text-slate-700">{children}</ol>,
          li: ({ children }) => <li className="mb-1">{children}</li>,
          table: ({ children }) => <div className="overflow-x-auto mb-6"><table className="min-w-full border-collapse">{children}</table></div>,
          thead: ({ children }) => <thead className="bg-slate-100">{children}</thead>,
          tbody: ({ children }) => <tbody>{children}</tbody>,
          tr: ({ children }) => <tr className="border-b border-slate-200 hover:bg-slate-50">{children}</tr>,
          th: ({ children }) => <th className="border border-slate-300 px-4 py-2 text-left font-semibold text-slate-800">{children}</th>,
          td: ({ children }) => <td className="border border-slate-300 px-4 py-2 text-left text-slate-700">{children}</td>,
          blockquote: ({ children }) => <blockquote className="border-l-4 border-blue-500 pl-4 italic text-slate-600 mb-4">{children}</blockquote>,
          code: ({ children, className }) => {
            const isInline = !className;
            if (!isInline && className === 'language-mermaid') {
              return <MermaidDiagram code={String(children).replace(/\n$/, '')} />;
            }
            return isInline ? (
              <code className="bg-slate-100 text-rose-600 px-1 py-0.5 rounded text-sm">{children}</code>
            ) : (
              <code className="block bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto mb-4">{children}</code>
            );
          },
          pre: ({ children }) => {
            // ReactMarkdown wraps block code with <pre>; try to detect mermaid child.
            const firstChild = Array.isArray(children) ? children[0] : children;
            if (React.isValidElement(firstChild)) {
              const type = (firstChild as any).type;
              if (type === MermaidDiagram || (typeof type === 'function' && type.name === 'MermaidDiagram')) {
                return <>{firstChild}</>;
              }
            }
            return <pre className="mb-4">{children}</pre>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
