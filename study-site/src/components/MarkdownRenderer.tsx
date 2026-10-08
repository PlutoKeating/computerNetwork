import React, { useEffect, useRef } from 'react';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import mermaid from 'mermaid';
import { useLocation, Link } from 'react-router-dom';
import type { VizRegistry } from './viz/kit';
import Term from './Term';

interface MarkdownRendererProps {
  content: string;
  viz?: VizRegistry;
}

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
});

let mermaidSeq = 0;

const MermaidDiagram: React.FC<{ code: string }> = ({ code }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const id = `mermaid-${++mermaidSeq}`;
    mermaid
      .render(id, code)
      .then(({ svg }) => {
        if (ref.current) ref.current.innerHTML = svg;
      })
      .catch((err) => {
        if (ref.current) {
          ref.current.innerHTML = `<pre class="text-rose-600">Mermaid 渲染失败: ${err.message}</pre>`;
        }
      });
  }, [code]);

  return <div ref={ref} className="mermaid-diagram my-4 flex justify-center overflow-x-auto bg-white rounded-lg p-4 border border-slate-200" />;
};

/** First line of a ```viz fence: `name key=value key2=value2`. */
const parseVizLine = (src: string) => {
  const [line] = src.trim().split('\n');
  const [name, ...pairs] = line.trim().split(/\s+/);
  const args: Record<string, string> = {};
  for (const p of pairs) {
    const i = p.indexOf('=');
    if (i > 0) args[p.slice(0, i)] = p.slice(i + 1);
  }
  return { name, args };
};

const textOf = (node: React.ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (React.isValidElement(node)) return textOf((node.props as { children?: React.ReactNode }).children);
  return '';
};

/** Strip a trailing `{#id}` from heading children and return [children, id]. */
const splitHeadingId = (children: React.ReactNode): [React.ReactNode, string | undefined] => {
  const arr = React.Children.toArray(children);
  const last = arr[arr.length - 1];
  if (typeof last === 'string') {
    const m = last.match(/\s*\{#([\w-]+)\}\s*$/);
    if (m) {
      const rest = last.slice(0, m.index);
      return [[...arr.slice(0, -1), rest], m[1]];
    }
  }
  return [children, undefined];
};

const heading = (Tag: 'h1' | 'h2' | 'h3' | 'h4', cls: string) =>
  function Heading({ children }: { children?: React.ReactNode }) {
    const [kids, id] = splitHeadingId(children);
    return (
      <Tag id={id} className={`${cls} scroll-mt-28 group`}>
        {kids}
        {id && (
          <a href={`#${id}`} className="ml-2 text-slate-300 opacity-0 group-hover:opacity-100 no-underline" aria-label="本节链接">
            #
          </a>
        )}
      </Tag>
    );
  };

const H1 = heading('h1', 'text-3xl font-bold text-slate-900 mt-8 mb-4');
const H2 = heading('h2', 'text-2xl font-semibold text-slate-800 mt-10 mb-3 pb-2 border-b border-slate-200');
const H3 = heading('h3', 'text-xl font-semibold text-slate-700 mt-6 mb-2');
const H4 = heading('h4', 'text-base font-semibold text-slate-700 mt-4 mb-2');

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, viz = {} }) => {
  const location = useLocation();

  // Scroll to #anchor after content (and async diagrams) mount.
  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const go = () => document.getElementById(id)?.scrollIntoView({ block: 'start' });
    go();
    const t = window.setTimeout(go, 600);
    return () => window.clearTimeout(t);
  }, [location.hash, content]);

  return (
    <div className="prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        urlTransform={(url) => (url.startsWith('term:') ? url : defaultUrlTransform(url))}
        components={{
          h1: H1,
          h2: H2,
          h3: H3,
          h4: H4,
          p: ({ children }) => <p className="text-slate-700 leading-relaxed mb-4">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-6 mb-4 text-slate-700">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-6 mb-4 text-slate-700">{children}</ol>,
          li: ({ children }) => <li className="mb-1">{children}</li>,
          a: ({ href = '', children }) =>
            href.startsWith('term:') ? (
              <Term id={href.slice(5)}>{children}</Term>
            ) : href.startsWith('/') ? (
              <Link to={href} className="text-blue-600 hover:underline">
                {children}
              </Link>
            ) : (
              <a href={href} className="text-blue-600 hover:underline" target={href.startsWith('#') ? undefined : '_blank'} rel="noreferrer">
                {children}
              </a>
            ),
          table: ({ children }) => (
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-slate-100">{children}</thead>,
          tbody: ({ children }) => <tbody>{children}</tbody>,
          tr: ({ children }) => <tr className="border-b border-slate-200 hover:bg-slate-50">{children}</tr>,
          th: ({ children }) => <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-800">{children}</th>,
          td: ({ children }) => <td className="border border-slate-300 px-3 py-2 text-left text-slate-700 align-top">{children}</td>,
          blockquote: ({ children }) => {
            const t = textOf(children).trim();
            const tone = t.startsWith('📎')
              ? 'border-slate-400 bg-slate-50 text-slate-600'
              : t.startsWith('⚠️')
                ? 'border-amber-500 bg-amber-50 text-amber-900'
                : t.startsWith('🎯')
                  ? 'border-rose-500 bg-rose-50 text-rose-900'
                  : 'border-blue-500 bg-blue-50 text-slate-700';
            return <blockquote className={`border-l-4 rounded-r-lg px-4 py-2 mb-4 [&>p]:mb-1 ${tone}`}>{children}</blockquote>;
          },
          code: ({ children, className }) => {
            const src = String(children ?? '');
            if (className === 'language-mermaid') {
              return <MermaidDiagram code={src.replace(/\n$/, '')} />;
            }
            if (className === 'language-viz') {
              const { name, args } = parseVizLine(src);
              const Comp = viz[name];
              return Comp ? <Comp args={args} /> : <span className="text-rose-600">未知可视化组件：{name}</span>;
            }
            const isInline = !className && !src.includes('\n');
            return isInline ? (
              <code className="bg-slate-100 text-rose-600 px-1 py-0.5 rounded text-sm">{children}</code>
            ) : (
              <code className="block bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto mb-4 text-sm whitespace-pre">{children}</code>
            );
          },
          pre: ({ children }) => {
            const child = React.Children.toArray(children)[0];
            if (React.isValidElement(child)) {
              const cls = (child.props as { className?: string }).className;
              if (cls === 'language-mermaid' || cls === 'language-viz') return <>{child}</>;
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
