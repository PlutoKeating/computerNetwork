import React, { useState } from 'react';
import { Btn, TextInput, VizCard, type VizProps } from '../kit';

/** Expand any valid IPv6 text form to 8 groups of 4 hex digits, or null. */
const expand = (s: string): string[] | null => {
  const t = s.trim().toLowerCase();
  if (!/^[0-9a-f:]+$/.test(t) || (t.match(/::/g) ?? []).length > 1) return null;
  let groups: string[];
  if (t.includes('::')) {
    const [l, r] = t.split('::');
    const L = l ? l.split(':') : [];
    const R = r ? r.split(':') : [];
    if (L.length + R.length > 7) return null;
    groups = [...L, ...Array(8 - L.length - R.length).fill('0'), ...R];
  } else {
    groups = t.split(':');
  }
  if (groups.length !== 8 || groups.some((g) => !/^[0-9a-f]{1,4}$/.test(g))) return null;
  return groups.map((g) => g.padStart(4, '0'));
};

/** Longest run (≥2) of all-zero groups; the first one wins on ties. */
const zeroRun = (g: string[]) => {
  let best = { start: -1, len: 0 };
  for (let i = 0; i < 8; ) {
    if (g[i] === '0') {
      let j = i;
      while (j < 8 && g[j] === '0') j++;
      if (j - i > best.len) best = { start: i, len: j - i };
      i = j;
    } else i++;
  }
  return best.len >= 2 ? best : { start: -1, len: 0 };
};

const EXAMPLES = ['2001:0db8:85a3:0000:0000:8a2e:0370:7334', '2001:0db8:0000:0000:0001:0000:0000:0001', 'fe80:0000:0000:0000:0202:b3ff:fe1e:8329', '0000:0000:0000:0000:0000:0000:0000:0001'];

const Ipv6Compress: React.FC<VizProps> = () => {
  const [inp, setInp] = useState(EXAMPLES[0]);
  const full = expand(inp);
  let body: React.ReactNode = <p className="text-sm text-rose-600">不是合法的 IPv6 地址（8 组、每组 1–4 位十六进制，:: 最多出现一次）。</p>;
  if (full) {
    const noLead = full.map((g) => g.replace(/^0+(?=.)/, ''));
    const run = zeroRun(noLead);
    let out: string;
    if (run.start < 0) out = noLead.join(':');
    else {
      const l = noLead.slice(0, run.start).join(':');
      const r = noLead.slice(run.start + run.len).join(':');
      out = `${l}::${r}`;
    }
    const cell = (g: string, i: number, hl: boolean) => (
      <span key={i} className={`inline-block rounded px-1 font-mono ${hl ? 'bg-amber-200' : 'bg-slate-100'}`}>
        {g}
      </span>
    );
    body = (
      <ol className="list-decimal pl-5 space-y-2 text-sm">
        <li>
          完整形式：8 组 × 16 位 = 128 位
          <div className="mt-1 flex flex-wrap gap-1">{full.map((g, i) => cell(g, i, false))}</div>
        </li>
        <li>
          规则 1：每组去掉前导 0（全 0 组写成一个 0）
          <div className="mt-1 flex flex-wrap gap-1">{noLead.map((g, i) => cell(g, i, run.start >= 0 && i >= run.start && i < run.start + run.len))}</div>
        </li>
        <li>
          规则 2：最长的一段连续全 0 组（至少 2 组）换成 <code>::</code>，整个地址只能用一次
          {run.start < 0 && <span className="text-slate-500">（本地址没有连续 2 组以上的 0，跳过）</span>}
          <div className="mt-1 font-mono text-base font-semibold text-blue-700 break-all">{out}</div>
        </li>
      </ol>
    );
  }
  return (
    <VizCard
      title="IPv6 地址压缩步骤"
      controls={
        <>
          <TextInput value={inp} onChange={(e) => setInp(e.target.value)} className="w-72" />
          {EXAMPLES.map((e, i) => (
            <Btn key={e} onClick={() => setInp(e)}>
              例{i + 1}
            </Btn>
          ))}
        </>
      }
      hint=":: 只能出现一次，否则无法确定每处省略了几组 0。也可以输入压缩形式，查看展开结果。"
    >
      {body}
    </VizCard>
  );
};

export default Ipv6Compress;
