import React, { useState } from 'react';
import { ArrowDefs, C, Seg, StepControls, VizCard, useStepper } from '../kit';
import MovingDot from '../ch6/MovingDot';

/* ---------------- Domain name tree ---------------- */

interface TNode {
  id: string;
  label: string;
  x: number;
  y: number;
  parent?: string;
  level: number;
}

const LEVEL_NAMES = ['根域 Root', '顶级域 TLD', '二级域', '子域 / 主机', '子域 / 主机'];
const LEVEL_COLORS: (keyof typeof C)[] = ['red', 'amber', 'blue', 'green', 'violet'];

const TREE: TNode[] = [
  { id: 'root', label: '.', x: 330, y: 30, level: 0 },
  { id: 'com', label: 'com', x: 80, y: 100, parent: 'root', level: 1 },
  { id: 'org', label: 'org', x: 170, y: 100, parent: 'root', level: 1 },
  { id: 'net', label: 'net', x: 260, y: 100, parent: 'root', level: 1 },
  { id: 'edu', label: 'edu', x: 350, y: 100, parent: 'root', level: 1 },
  { id: 'cn', label: 'cn', x: 470, y: 100, parent: 'root', level: 1 },
  { id: 'uk', label: 'uk', x: 590, y: 100, parent: 'root', level: 1 },
  { id: 'google', label: 'google', x: 80, y: 170, parent: 'com', level: 2 },
  { id: 'educn', label: 'edu', x: 470, y: 170, parent: 'cn', level: 2 },
  { id: 'mail', label: 'mail', x: 50, y: 240, parent: 'google', level: 3 },
  { id: 'gwww', label: 'www', x: 120, y: 240, parent: 'google', level: 3 },
  { id: 'scut', label: 'scut', x: 470, y: 240, parent: 'educn', level: 3 },
  { id: 'www', label: 'www', x: 470, y: 310, parent: 'scut', level: 4 },
];

const byId = Object.fromEntries(TREE.map((n) => [n.id, n]));

const fqdn = (id: string) => {
  const parts: string[] = [];
  let n: TNode | undefined = byId[id];
  while (n && n.id !== 'root') {
    parts.push(n.label);
    n = n.parent ? byId[n.parent] : undefined;
  }
  return parts.length ? parts.join('.') + '.' : '.（根）';
};

const pathIds = (id: string) => {
  const s = new Set<string>();
  let n: TNode | undefined = byId[id];
  while (n) {
    s.add(n.id);
    n = n.parent ? byId[n.parent] : undefined;
  }
  return s;
};

export const DnsTree: React.FC = () => {
  const [sel, setSel] = useState('www');
  const on = pathIds(sel);
  return (
    <VizCard
      title="DNS 域名空间（点击节点，看完整域名怎么拼出来）"
      hint={
        <span>
          所选节点的完整域名：<code className="font-mono text-blue-700">{fqdn(sel)}</code>。从节点向上读到根，各级标号用点连接，最右边的点代表根域（平时省略）。
        </span>
      }
    >
      <svg viewBox="0 0 770 340" width="100%" style={{ maxWidth: 760 }} className="mx-auto block">
        {TREE.filter((n) => n.parent).map((n) => {
          const p = byId[n.parent!];
          const hot = on.has(n.id) && on.has(p.id);
          return <line key={n.id} x1={p.x} y1={p.y + 14} x2={n.x} y2={n.y - 14} stroke={hot ? C.blue : C.line} strokeWidth={hot ? 3 : 1.5} />;
        })}
        {TREE.map((n) => {
          const col = LEVEL_COLORS[n.level];
          const hot = on.has(n.id);
          return (
            <g key={n.id} onClick={() => setSel(n.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={n.x - 30}
                y={n.y - 14}
                width={60}
                height={28}
                rx={14}
                fill={hot ? (C as Record<string, string>)[`${col}Soft`] : 'white'}
                stroke={C[col]}
                strokeWidth={sel === n.id ? 3 : 1.5}
              />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={13} fontFamily="monospace" fontWeight={600} fill={C.ink}>
                {n.label}
              </text>
            </g>
          );
        })}
        {[30, 100, 170, 240, 310].map((y, i) => (
          <text key={y} x={766} y={y + 4} textAnchor="end" fontSize={11} fill={C[LEVEL_COLORS[i]]}>
            {LEVEL_NAMES[i]}
          </text>
        ))}
      </svg>
    </VizCard>
  );
};

/* ---------------- Resolution animation ---------------- */

type NodeId = 'client' | 'local' | 'root' | 'tld' | 'auth';

const NODES: Record<NodeId, { x: number; y: number; name: string; sub: string; color: keyof typeof C }> = {
  client: { x: 70, y: 190, name: '客户端', sub: '你的电脑', color: 'slate' },
  local: { x: 250, y: 190, name: '本地DNS解析器', sub: 'Local resolver', color: 'blue' },
  root: { x: 520, y: 45, name: '根服务器', sub: 'Root  .', color: 'red' },
  tld: { x: 520, y: 165, name: 'TLD服务器', sub: '.cn', color: 'amber' },
  auth: { x: 520, y: 285, name: '权威服务器', sub: 'scut.edu.cn', color: 'green' },
};

interface DMsg {
  from: NodeId;
  to: NodeId;
  text: string;
  reply?: boolean;
  note: string;
}

const Q = 'www.scut.edu.cn 的 A 记录?';
const IP = '202.38.x.x';

const MODES: Record<'iter' | 'rec' | 'cache', DMsg[]> = {
  iter: [
    { from: 'client', to: 'local', text: Q, note: '① 客户端向本地DNS解析器发出递归查询：请你给我最终答案。本地缓存里没有这条记录。' },
    { from: 'local', to: 'root', text: Q, note: '② 本地解析器问根服务器。' },
    { from: 'root', to: 'local', text: '去问 .cn 的TLD服务器', reply: true, note: '③ 根服务器不直接回答，只返回 .cn 顶级域服务器的地址（迭代查询）。' },
    { from: 'local', to: 'tld', text: Q, note: '④ 本地解析器问 TLD 服务器。' },
    { from: 'tld', to: 'local', text: '去问 scut.edu.cn 的权威服务器', reply: true, note: '⑤ TLD服务器返回负责 scut.edu.cn 的权威服务器地址。' },
    { from: 'local', to: 'auth', text: Q, note: '⑥ 本地解析器问权威服务器。' },
    { from: 'auth', to: 'local', text: `A ${IP}`, reply: true, note: '⑦ 权威服务器保存着该域的记录，返回 IP 地址。' },
    { from: 'local', to: 'client', text: `A ${IP}`, reply: true, note: '⑧ 本地解析器把结果写入缓存（保留 TTL 时长），再返回给客户端。' },
  ],
  rec: [
    { from: 'client', to: 'local', text: Q, note: '① 客户端向本地DNS解析器发出递归查询。' },
    { from: 'local', to: 'root', text: Q, note: '② 本地解析器也向根服务器发递归查询：要求根服务器给出最终答案。' },
    { from: 'root', to: 'tld', text: Q, note: '③ 根服务器替它去问 TLD 服务器。' },
    { from: 'tld', to: 'auth', text: Q, note: '④ TLD 服务器再去问权威服务器。' },
    { from: 'auth', to: 'tld', text: `A ${IP}`, reply: true, note: '⑤ 权威服务器返回答案。' },
    { from: 'tld', to: 'root', text: `A ${IP}`, reply: true, note: '⑥ 答案沿原路返回。' },
    { from: 'root', to: 'local', text: `A ${IP}`, reply: true, note: '⑦ 每个上级服务器都要替下级查询，根服务器负担重，所以实际中根和 TLD 只做迭代查询。' },
    { from: 'local', to: 'client', text: `A ${IP}`, reply: true, note: '⑧ 本地解析器缓存结果并返回给客户端。' },
  ],
  cache: [
    { from: 'client', to: 'local', text: Q, note: '① 稍后再次查询同一域名（可以是另一台主机）。' },
    { from: 'local', to: 'client', text: `A ${IP}（来自缓存）`, reply: true, note: '② 缓存命中：本地解析器直接回答，不再访问根、TLD 和权威服务器。缓存过了 TTL 才会删除。' },
  ],
};

const MODE_OPTS = [
  { value: 'iter' as const, label: '迭代查询（常见）' },
  { value: 'rec' as const, label: '全程递归查询' },
  { value: 'cache' as const, label: '缓存命中' },
];

export const DnsResolve: React.FC = () => {
  const [mode, setMode] = useState<'iter' | 'rec' | 'cache'>('iter');
  const msgs = MODES[mode];
  const st = useStepper(msgs.length, 1500);
  const cur = Math.min(st.step, msgs.length - 1);
  const cached = mode === 'cache' || cur === msgs.length - 1;

  const arrow = (m: DMsg, i: number) => {
    const a = NODES[m.from];
    const b = NODES[m.to];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    // Shift request and reply to opposite sides so both stay visible.
    const off = m.reply ? 9 : -9;
    const nx = -uy * off;
    const ny = ux * off;
    const pad = 62;
    const x1 = a.x + ux * pad + nx;
    const y1 = a.y + uy * (pad * 0.45) + ny;
    const x2 = b.x - ux * pad + nx;
    const y2 = b.y - uy * (pad * 0.45) + ny;
    const isNew = i === cur;
    const col = m.reply ? 'green' : 'blue';
    const d = `M${x1},${y1} L${x2},${y2}`;
    return (
      <g key={`${mode}-${i}`} opacity={isNew ? 1 : 0.35}>
        <path d={d} stroke={C[col]} strokeWidth={isNew ? 2.5 : 1.5} fill="none" markerEnd={`url(#arrow-${col})`} strokeDasharray={m.reply ? '6 3' : undefined} />
        <circle cx={(x1 + x2) / 2 + nx * 1.6} cy={(y1 + y2) / 2 + ny * 1.6} r={9} fill={C[col]} />
        <text x={(x1 + x2) / 2 + nx * 1.6} y={(y1 + y2) / 2 + ny * 1.6 + 4} textAnchor="middle" fontSize={10} fontWeight={700} fill="white">
          {i + 1}
        </text>
        {isNew && (
          <MovingDot key={`dot-${mode}-${cur}`} x1={x1} y1={y1} x2={x2} y2={y2} color={C.amber} />
        )}
      </g>
    );
  };

  return (
    <VizCard
      title="DNS 解析过程：www.scut.edu.cn → IP"
      controls={
        <>
          <Seg options={MODE_OPTS} value={mode} onChange={(v) => { setMode(v); st.reset(); }} />
          <StepControls st={st} />
        </>
      }
      hint={
        <div>
          <div>{msgs[cur].note}</div>
          <div className="mt-1 font-mono text-xs text-blue-700">当前报文：{msgs[cur].text}</div>
        </div>
      }
    >
      <svg viewBox="0 0 640 330" width="100%" style={{ maxWidth: 700 }} className="mx-auto block">
        <ArrowDefs />
        {msgs.slice(0, cur + 1).map(arrow)}
        {(Object.keys(NODES) as NodeId[]).map((k) => {
          const n = NODES[k];
          const active = msgs[cur].from === k || msgs[cur].to === k;
          return (
            <g key={k}>
              <rect
                x={n.x - 62}
                y={n.y - 24}
                width={124}
                height={48}
                rx={8}
                fill={active ? (C as Record<string, string>)[`${n.color}Soft`] : 'white'}
                stroke={C[n.color]}
                strokeWidth={active ? 2.5 : 1.5}
              />
              <text x={n.x} y={n.y - 4} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                {n.name}
              </text>
              <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize={11} fontFamily="monospace" fill={C.slate}>
                {n.sub}
              </text>
            </g>
          );
        })}
        <g transform="translate(188,232)">
          <rect width={124} height={44} rx={6} fill={cached ? C.greenSoft : C.slateSoft} stroke={cached ? C.green : C.line} strokeDasharray="4 3" />
          <text x={62} y={17} textAnchor="middle" fontSize={11} fill={C.slate}>
            解析器缓存
          </text>
          <text x={62} y={34} textAnchor="middle" fontSize={10} fontFamily="monospace" fill={cached ? C.green : C.slate}>
            {cached ? `www…→${IP}` : '（空）'}
          </text>
        </g>
      </svg>
    </VizCard>
  );
};
