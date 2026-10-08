import React, { useMemo, useState } from 'react';
import { TextInput, VizCard } from '../kit';

const hex4 = (n: number) => '0x' + n.toString(16).toUpperCase().padStart(4, '0');

const ipWords = (ip: string): number[] | null => {
  const p = ip.trim().split('.').map(Number);
  if (p.length !== 4 || p.some((v) => !Number.isInteger(v) || v < 0 || v > 255)) return null;
  return [(p[0] << 8) | p[1], (p[2] << 8) | p[3]];
};

/** Interactive UDP checksum: pseudo-header + UDP header (checksum=0) + data, 16-bit one's complement. */
export const UdpChecksum: React.FC = () => {
  const [src, setSrc] = useState('192.168.1.2');
  const [dst, setDst] = useState('192.168.1.1');
  const [sp, setSp] = useState('5000');
  const [dp, setDp] = useState('53');
  const [data, setData] = useState('Hi');

  const r = useMemo(() => {
    const s = ipWords(src);
    const d = ipWords(dst);
    const sport = Number(sp);
    const dport = Number(dp);
    if (!s || !d || !(sport >= 0 && sport < 65536) || !(dport >= 0 && dport < 65536)) return null;
    const bytes = Array.from(new TextEncoder().encode(data));
    const len = 8 + bytes.length;
    const padded = bytes.length % 2 ? [...bytes, 0] : bytes;
    const dataWords: number[] = [];
    for (let i = 0; i < padded.length; i += 2) dataWords.push((padded[i] << 8) | padded[i + 1]);
    const rows: { label: string; w: number; part: string }[] = [
      { label: '源 IP 前半', w: s[0], part: '伪头部' },
      { label: '源 IP 后半', w: s[1], part: '伪头部' },
      { label: '目的 IP 前半', w: d[0], part: '伪头部' },
      { label: '目的 IP 后半', w: d[1], part: '伪头部' },
      { label: '保留 0 + 协议 17', w: 17, part: '伪头部' },
      { label: 'UDP 长度', w: len, part: '伪头部' },
      { label: '源端口', w: sport, part: 'UDP 头部' },
      { label: '目的端口', w: dport, part: 'UDP 头部' },
      { label: '长度', w: len, part: 'UDP 头部' },
      { label: '校验和（先填 0）', w: 0, part: 'UDP 头部' },
      ...dataWords.map((w, i) => ({ label: `数据第 ${i + 1} 字`, w, part: '数据' })),
    ];
    const raw = rows.reduce((a, b) => a + b.w, 0);
    let folded = raw;
    while (folded > 0xffff) folded = (folded & 0xffff) + (folded >>> 16);
    const cks = ~folded & 0xffff;
    return { rows, raw, folded, cks, odd: bytes.length % 2 === 1 };
  }, [src, dst, sp, dp, data]);

  return (
    <VizCard
      title="UDP 校验和计算器（16 位反码求和）"
      controls={
        <>
          <TextInput label="源IP" value={src} onChange={(e) => setSrc(e.target.value)} className="w-28" />
          <TextInput label="目的IP" value={dst} onChange={(e) => setDst(e.target.value)} className="w-28" />
          <TextInput label="源端口" value={sp} onChange={(e) => setSp(e.target.value)} className="w-16" />
          <TextInput label="目的端口" value={dp} onChange={(e) => setDp(e.target.value)} className="w-14" />
          <TextInput label="数据" value={data} onChange={(e) => setData(e.target.value)} className="w-20" />
        </>
      }
      hint="步骤：① 拼上伪头部，校验和字段填 0，数据为奇数字节时末尾补一个 0 字节；② 按 16 位相加；③ 把超出 16 位的进位加回低位（回卷）；④ 取反得到校验和。接收方把包括校验和在内的所有 16 位字相加，结果为 0xFFFF 表示没有检测到差错。"
    >
      {!r ? (
        <p className="text-sm text-rose-600">请输入合法的 IP 地址和 0–65535 的端口号。</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs font-mono">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="px-2 py-1">部分</th>
                <th className="px-2 py-1">字段</th>
                <th className="px-2 py-1">16 位字</th>
              </tr>
            </thead>
            <tbody>
              {r.rows.map((row, i) => (
                <tr
                  key={i}
                  className={row.part === '伪头部' ? 'bg-violet-50' : row.part === '数据' ? 'bg-slate-50' : 'bg-blue-50'}
                >
                  <td className="px-2 py-0.5">{row.part}</td>
                  <td className="px-2 py-0.5">{row.label}</td>
                  <td className="px-2 py-0.5">{hex4(row.w)}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-slate-400">
                <td className="px-2 py-1" colSpan={2}>
                  ② 直接相加
                </td>
                <td className="px-2 py-1">0x{r.raw.toString(16).toUpperCase()}</td>
              </tr>
              <tr>
                <td className="px-2 py-1" colSpan={2}>
                  ③ 进位回卷
                </td>
                <td className="px-2 py-1">{hex4(r.folded)}</td>
              </tr>
              <tr className="font-bold text-amber-700">
                <td className="px-2 py-1" colSpan={2}>
                  ④ 取反 = 校验和
                </td>
                <td className="px-2 py-1">{hex4(r.cks)}</td>
              </tr>
            </tbody>
          </table>
          {r.odd && <p className="mt-2 text-xs text-slate-500">数据为奇数字节，计算时末尾补了 1 个 0 字节（只参与计算，不发送）。</p>}
        </div>
      )}
    </VizCard>
  );
};
