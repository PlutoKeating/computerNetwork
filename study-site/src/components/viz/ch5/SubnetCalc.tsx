import React, { useState } from 'react';
import { TextInput, VizCard, type VizProps } from '../kit';

const parseIp = (s: string): number | null => {
  const p = s.trim().split('.');
  if (p.length !== 4) return null;
  let v = 0;
  for (const x of p) {
    if (!/^\d{1,3}$/.test(x) || Number(x) > 255) return null;
    v = v * 256 + Number(x);
  }
  return v;
};
const ipStr = (v: number) => [24, 16, 8, 0].map((s) => Math.floor(v / 2 ** s) % 256).join('.');
const maskOf = (p: number) => (p === 0 ? 0 : (2 ** 32 - 2 ** (32 - p)));
const netOf = (ip: number, p: number) => ip - (ip % 2 ** (32 - p));

const classOf = (ip: number) => {
  const a = Math.floor(ip / 2 ** 24);
  if (a < 128) return { cls: 'A', lead: '0', def: 8 };
  if (a < 192) return { cls: 'B', lead: '10', def: 16 };
  if (a < 224) return { cls: 'C', lead: '110', def: 24 };
  if (a < 240) return { cls: 'D（组播）', lead: '1110', def: 0 };
  return { cls: 'E（保留）', lead: '1111', def: 0 };
};

const inRange = (ip: number, net: string, p: number) => netOf(ip, p) === parseIp(net);
const special = (ip: number) => {
  const f: string[] = [];
  if (inRange(ip, '10.0.0.0', 8) || inRange(ip, '172.16.0.0', 12) || inRange(ip, '192.168.0.0', 16)) f.push('私有地址（RFC 1918，Internet 上不可路由）');
  if (inRange(ip, '127.0.0.0', 8)) f.push('回环地址');
  if (inRange(ip, '169.254.0.0', 16)) f.push('链路本地（APIPA）');
  if (ip === 0) f.push('0.0.0.0：默认路由 / 未指定地址');
  if (ip === 2 ** 32 - 1) f.push('有限广播');
  const a = Math.floor(ip / 2 ** 24);
  if (a === 0 && ip !== 0) f.push('0.x.x.x 保留，不作主机地址');
  return f;
};

const Bits: React.FC<{ ip: number; prefix: number; borrow?: number; lead?: number }> = ({ ip, prefix, borrow = 0, lead = 0 }) => {
  const s = ip.toString(2).padStart(32, '0');
  return (
    <span className="font-mono text-xs break-all">
      {s.split('').map((b, i) => (
        <React.Fragment key={i}>
          <span
            className={
              i < lead
                ? 'bg-rose-200 text-rose-900'
                : i < prefix
                  ? 'bg-blue-100 text-blue-800'
                  : i < prefix + borrow
                    ? 'bg-amber-200 text-amber-900'
                    : 'bg-green-100 text-green-800'
            }
          >
            {b}
          </span>
          {i % 8 === 7 && i < 31 && <span className="text-slate-400">.</span>}
        </React.Fragment>
      ))}
    </span>
  );
};

const SubnetCalc: React.FC<VizProps> = ({ args }) => {
  const [ipIn, setIpIn] = useState(args.ip ?? '192.168.1.0');
  const [pIn, setPIn] = useState(args.prefix ?? '24');
  const [bIn, setBIn] = useState(args.borrow ?? '2');
  const ip = parseIp(ipIn);
  const prefix = Number(pIn);
  const okP = Number.isInteger(prefix) && prefix >= 0 && prefix <= 32;
  const borrow = Math.max(0, Math.min(Number(bIn) || 0, 32 - (okP ? prefix : 32), 6));

  let body: React.ReactNode = <p className="text-sm text-rose-600">请输入合法的 IPv4 地址和 0–32 的前缀长度。</p>;
  if (ip !== null && okP) {
    const net = netOf(ip, prefix);
    const size = 2 ** (32 - prefix);
    const bc = net + size - 1;
    const hosts = prefix >= 31 ? 0 : size - 2;
    const c = classOf(ip);
    const flags = special(ip);
    const subP = prefix + borrow;
    const subSize = 2 ** (32 - subP);
    const subs = Array.from({ length: 2 ** borrow }, (_, i) => net + i * subSize);
    body = (
      <div className="space-y-3 text-sm">
        <div>
          <div className="mb-1 text-xs text-slate-500">
            二进制：<span className="bg-blue-100 px-1">网络部分 {prefix} 位</span> <span className="bg-green-100 px-1">主机部分 {32 - prefix} 位</span>{' '}
            <span className="bg-rose-200 px-1">有类寻址的类别前导位</span>
          </div>
          <Bits ip={ip} prefix={prefix} lead={c.lead.length} />
        </div>
        <table className="text-xs border-collapse">
          <tbody>
            {[
              ['有类寻址类别', `${c.cls} 类（前导位 ${c.lead}${c.def ? `，默认掩码 /${c.def}` : ''}）`],
              ['子网掩码', `${ipStr(maskOf(prefix))}  (/${prefix})`],
              ['网络地址（主机位全 0）', ipStr(net)],
              ['广播地址（主机位全 1）', ipStr(bc)],
              ['可用主机范围', hosts > 0 ? `${ipStr(net + 1)} – ${ipStr(bc - 1)}` : '无（/31、/32 不按常规计算）'],
              ['可用主机数', hosts > 0 ? `2^${32 - prefix} − 2 = ${hosts}` : '0'],
              ['特殊用途', flags.length ? flags.join('；') : '无'],
            ].map(([k, v]) => (
              <tr key={k}>
                <td className="border border-slate-300 bg-slate-50 px-2 py-1 font-medium">{k}</td>
                <td className="border border-slate-300 px-2 py-1 font-mono">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <div className="mb-1 font-semibold text-slate-700">
            子网划分：从主机部分借 {borrow} 位 → {2 ** borrow} 个子网，每个 /{subP}，可用主机 {subP >= 31 ? 0 : subSize - 2} 台
          </div>
          <div className="mb-2 text-xs">
            <Bits ip={net} prefix={prefix} borrow={borrow} /> <span className="ml-1 bg-amber-200 px-1 text-xs">借用的子网位</span>
          </div>
          <table className="text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-300 px-2 py-1">子网</th>
                <th className="border border-slate-300 px-2 py-1">网络地址</th>
                <th className="border border-slate-300 px-2 py-1">可用主机</th>
                <th className="border border-slate-300 px-2 py-1">广播地址</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {subs.map((s, i) => (
                <tr key={s}>
                  <td className="border border-slate-300 px-2 py-0.5">{i.toString(2).padStart(borrow, '0') || '-'}</td>
                  <td className="border border-slate-300 px-2 py-0.5">
                    {ipStr(s)}/{subP}
                  </td>
                  <td className="border border-slate-300 px-2 py-0.5">{subP >= 31 ? '-' : `${ipStr(s + 1)} – ${ipStr(s + subSize - 2)}`}</td>
                  <td className="border border-slate-300 px-2 py-0.5">{ipStr(s + subSize - 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <VizCard
      title="子网计算器：输入地址/前缀，查看网络位与主机位"
      controls={
        <>
          <TextInput label="IP" value={ipIn} onChange={(e) => setIpIn(e.target.value)} className="w-32" />
          <TextInput label="/" value={pIn} onChange={(e) => setPIn(e.target.value)} className="w-12" />
          <TextInput label="借位" value={bIn} onChange={(e) => setBIn(e.target.value)} className="w-12" />
        </>
      }
      hint="借位最多演示 6 位（64 个子网）。网络地址 = IP 与子网掩码按位与。"
    >
      {body}
    </VizCard>
  );
};

export default SubnetCalc;
