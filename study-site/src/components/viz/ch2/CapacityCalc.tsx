import React, { useState } from 'react';
import { TextInput, VizCard } from '../kit';

const fmt = (bps: number) => {
  if (!isFinite(bps)) return '—';
  if (bps >= 1e9) return `${(bps / 1e9).toFixed(3)} Gbps`;
  if (bps >= 1e6) return `${(bps / 1e6).toFixed(3)} Mbps`;
  if (bps >= 1e3) return `${(bps / 1e3).toFixed(3)} kbps`;
  return `${bps.toFixed(1)} bps`;
};

const CapacityCalc: React.FC = () => {
  const [h, setH] = useState('3000');
  const [v, setV] = useState('2');
  const [db, setDb] = useState('30');
  const H = Number(h);
  const V = Number(v);
  const dB = Number(db);
  const nyq = 2 * H * Math.log2(V);
  const sn = Math.pow(10, dB / 10);
  const sha = H * Math.log2(1 + sn);
  const vMax = Math.pow(2, sha / (2 * H));
  const limit = Math.min(nyq, sha);

  return (
    <VizCard
      title="奈奎斯特 + 香农 计算器"
      controls={
        <>
          <TextInput label="带宽 H (Hz)" value={h} onChange={(e) => setH(e.target.value)} size={9} />
          <TextInput label="电平数 V" value={v} onChange={(e) => setV(e.target.value)} size={4} />
          <TextInput label="SNR (dB)" value={db} onChange={(e) => setDb(e.target.value)} size={4} />
        </>
      }
      hint="实际最大数据速率取两者中较小的值：奈奎斯特受电平数限制，香农受噪声限制。"
    >
      <div className="grid gap-3 sm:grid-cols-2 text-sm">
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
          <div className="font-semibold text-blue-800">奈奎斯特（无噪声）</div>
          <div className="font-mono text-slate-700 mt-1">
            2 × {H} × log₂{V} = {fmt(nyq)}
          </div>
          <div className="text-xs text-slate-500 mt-1">最大符号速率 2H = {2 * H} 波特</div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
          <div className="font-semibold text-amber-800">香农（有噪声）</div>
          <div className="font-mono text-slate-700 mt-1">
            S/N = 10^({dB}/10) = {sn.toFixed(2)}
          </div>
          <div className="font-mono text-slate-700">
            {H} × log₂(1 + {sn.toFixed(2)}) = {fmt(sha)}
          </div>
          <div className="text-xs text-slate-500 mt-1">要达到香农上限，至少需要 V = 2^(C/2H) ≈ {vMax.toFixed(2)} 个电平</div>
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-slate-100 p-3 text-sm">
        该信道最大数据速率 = min({fmt(nyq)}, {fmt(sha)}) = <b>{fmt(limit)}</b>
      </div>
    </VizCard>
  );
};

export default CapacityCalc;
