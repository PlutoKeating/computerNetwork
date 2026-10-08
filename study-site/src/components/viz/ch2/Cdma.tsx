import React, { useState } from 'react';
import { C, Seg, VizCard } from '../kit';

/** Tanenbaum's 8-chip sequences (binary form) for stations A–D. */
const STATIONS = [
  { id: 'A', chips: '00011011' },
  { id: 'B', chips: '00101110' },
  { id: 'C', chips: '01011100' },
  { id: 'D', chips: '01000010' },
];
const COLORS = [C.blue, C.green, C.amber, C.violet];

type State = '1' | '0' | '-';
const bipolar = (s: string) => s.split('').map((c) => (c === '1' ? 1 : -1));
const sendVec = (s: string, st: State) => {
  const v = bipolar(s);
  return st === '1' ? v : st === '0' ? v.map((x) => -x) : v.map(() => 0);
};
const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);

const Cdma: React.FC = () => {
  const [states, setStates] = useState<State[]>(['1', '0', '1', '-']);
  const [target, setTarget] = useState('D');

  const vecs = STATIONS.map((s, i) => sendVec(s.chips, states[i]));
  const sum = Array.from({ length: 8 }, (_, k) => vecs.reduce((a, v) => a + v[k], 0));
  const ti = STATIONS.findIndex((s) => s.id === target);
  const tv = bipolar(STATIONS[ti].chips);
  const prods = sum.map((x, k) => x * tv[k]);
  const dot = prods.reduce((a, b) => a + b, 0) / 8;
  const verdict = dot === 1 ? '发送了 1' : dot === -1 ? '发送了 0' : dot === 0 ? '没有发送' : '结果异常';

  return (
    <VizCard
      title="CDMA 计算器：叠加发送，内积解码"
      hint="每个站的码片序列两两正交（内积为 0），所以和别的站的信号做内积全部抵消，只剩目标站自己的 +1 或 −1。"
    >
      <div className="space-y-3 text-sm">
        <table className="w-full border-collapse font-mono text-xs">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-2 py-1 text-left">站</th>
              <th className="border border-slate-300 px-2 py-1 text-left">码片序列（二进制）</th>
              <th className="border border-slate-300 px-2 py-1 text-left">发送什么</th>
              <th className="border border-slate-300 px-2 py-1 text-left">实际发出的向量</th>
            </tr>
          </thead>
          <tbody>
            {STATIONS.map((s, i) => (
              <tr key={s.id}>
                <td className="border border-slate-300 px-2 py-1 font-bold" style={{ color: COLORS[i] }}>
                  {s.id}
                </td>
                <td className="border border-slate-300 px-2 py-1">{s.chips}</td>
                <td className="border border-slate-300 px-2 py-1">
                  <Seg
                    options={[
                      { value: '1', label: '发 1' },
                      { value: '0', label: '发 0' },
                      { value: '-', label: '不发' },
                    ]}
                    value={states[i]}
                    onChange={(v) => setStates((old) => old.map((o, k) => (k === i ? v : o)))}
                  />
                </td>
                <td className="border border-slate-300 px-2 py-1 whitespace-nowrap">({vecs[i].map(sign).join(', ')})</td>
              </tr>
            ))}
            <tr className="bg-amber-50">
              <td className="border border-slate-300 px-2 py-1 font-bold" colSpan={3}>
                信道上的叠加信号 S（逐位相加）
              </td>
              <td className="border border-slate-300 px-2 py-1 font-bold whitespace-nowrap">({sum.map(sign).join(', ')})</td>
            </tr>
          </tbody>
        </table>

        <div className="flex flex-wrap items-center gap-2">
          <span>接收方想知道哪个站发了什么：</span>
          <Seg options={STATIONS.map((s) => ({ value: s.id, label: `解码 ${s.id}` }))} value={target} onChange={setTarget} />
        </div>
        <div className="rounded-lg bg-slate-100 p-3 font-mono text-xs leading-6 overflow-x-auto">
          <div>
            {target} 的双极性码片 = ({tv.map(sign).join(', ')})
          </div>
          <div>
            S · {target} / 8 = ({prods.map(sign).join(' ')}) / 8 = {prods.reduce((a, b) => a + b, 0)} / 8 ={' '}
            <b style={{ color: C.red }}>{dot}</b>
          </div>
          <div className="font-sans text-sm mt-1">
            规则：+1 → 发送了 1；−1 → 发送了 0；0 → 没有发送。结论：站 {target} <b>{verdict}</b>。
          </div>
        </div>
      </div>
    </VizCard>
  );
};

export default Cdma;
