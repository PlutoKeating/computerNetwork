import React, { useEffect, useRef } from 'react';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import mermaid from 'mermaid';
import { useLocation, Link } from 'react-router-dom';
import type { VizRegistry } from './viz/kit';
import Term from './Term';
import { Table } from '../reader';

interface MarkdownRendererProps {
  content: string;
  viz?: VizRegistry;
}

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    fontFamily: 'Geist, "Noto Sans SC", sans-serif',
    primaryColor: '#fdf9ea',
    primaryTextColor: '#2b2b2b',
    primaryBorderColor: '#625b45',
    lineColor: '#625b45',
    secondaryColor: '#d3e3f0',
    tertiaryColor: '#ffeb9c',
    background: '#fffdfa',
  },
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

  return <div ref={ref} className="mermaid-diagram" />;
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

const heading = (Tag: 'h1' | 'h2' | 'h3' | 'h4') =>
  function Heading({ children }: { children?: React.ReactNode }) {
    const [kids, id] = splitHeadingId(children);
    return (
      <Tag id={id} className="anchor-heading">
        {kids}
        {id && (
          <a href={`#${id}`} className="anchor" aria-label="本节链接">
            #
          </a>
        )}
      </Tag>
    );
  };

const H1 = heading('h1');
const H2 = heading('h2');
const H3 = heading('h3');
const H4 = heading('h4');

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
    <div className="lesson prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        urlTransform={(url) => (url.startsWith('term:') ? url : defaultUrlTransform(url))}
        components={{
          h1: H1,
          h2: H2,
          h3: H3,
          h4: H4,
          a: ({ href = '', children }) =>
            href.startsWith('term:') ? (
              <Term id={href.slice(5)}>{children}</Term>
            ) : href.startsWith('/') ? (
              <Link to={href}>
                {children}
              </Link>
            ) : (
              <a href={href} target={href.startsWith('#') ? undefined : '_blank'} rel="noreferrer">
                {children}
              </a>
            ),
          table: Table,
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
            return <code>{children}</code>;
          },
          pre: ({ children }) => {
            const child = React.Children.toArray(children)[0];
            if (React.isValidElement(child)) {
              const cls = (child.props as { className?: string }).className;
              if (cls === 'language-mermaid' || cls === 'language-viz') return <>{child}</>;
            }
            return <pre>{children}</pre>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
