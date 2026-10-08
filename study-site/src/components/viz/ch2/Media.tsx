import React from 'react';
import { C, VizCard } from '../kit';

const Label: React.FC<{ x: number; y: number; tx: number; ty: number; text: string }> = ({ x, y, tx, ty, text }) => (
  <g>
    <line x1={x} y1={y} x2={tx} y2={ty} stroke={C.slate} strokeWidth={1} />
    <text x={tx + (tx >= x ? 3 : -3)} y={ty + 4} fontSize={11} fill={C.ink} textAnchor={tx >= x ? 'start' : 'end'}>
      {text}
    </text>
  </g>
);

const twist = (y: number, phase: number) => {
  let d = '';
  for (let x = 0; x <= 200; x += 4) {
    const yy = y + 7 * Math.sin((x / 200) * 6 * Math.PI + phase);
    d += `${x ? 'L' : 'M'}${20 + x},${yy}`;
  }
  return d;
};

const Media: React.FC = () => (
  <VizCard
    title="三种有线介质的结构"
    hint="双绞线靠两根线互相绞合抵消干扰；同轴电缆靠外导体屏蔽；光纤传光，光在纤芯和包层的分界面发生全反射，完全不受电磁干扰。"
  >
    <svg viewBox="0 0 900 230" width="100%" style={{ maxWidth: 900 }} role="img" aria-label="双绞线、同轴电缆、光纤结构">
      {/* UTP */}
      <g>
        <text x={130} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
          非屏蔽双绞线 UTP
        </text>
        <rect x={14} y={60} width={212} height={96} rx={20} fill="none" stroke={C.slate} strokeWidth={2} strokeDasharray="5 4" />
        <path d={twist(85, 0)} stroke={C.blue} strokeWidth={4} fill="none" />
        <path d={twist(85, Math.PI)} stroke={C.amber} strokeWidth={4} fill="none" />
        <path d={twist(130, 0)} stroke={C.green} strokeWidth={4} fill="none" />
        <path d={twist(130, Math.PI)} stroke={C.red} strokeWidth={4} fill="none" />
        <text x={120} y={180} textAnchor="middle" fontSize={11} fill={C.slate}>
          成对绞合的铜线，外面只有塑料护套
        </text>
        <text x={120} y={196} textAnchor="middle" fontSize={11} fill={C.slate}>
          无屏蔽层 · 便宜灵活 · 约 100 m
        </text>
      </g>
      {/* Coax */}
      <g>
        <text x={440} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
          同轴电缆 Coaxial cable
        </text>
        <circle cx={400} cy={110} r={58} fill="#334155" />
        <circle cx={400} cy={110} r={50} fill="#94a3b8" />
        <circle cx={400} cy={110} r={44} fill="#e2e8f0" />
        <circle cx={400} cy={110} r={10} fill={C.amber} />
        <Label x={400} y={110} tx={480} ty={60} text="内导体（铜芯）" />
        <Label x={425} y={95} tx={480} ty={88} text="绝缘层" />
        <Label x={447} y={110} tx={480} ty={116} text="外导体（屏蔽网）" />
        <Label x={445} y={145} tx={480} ty={146} text="护套" />
        <text x={430} y={196} textAnchor="middle" fontSize={11} fill={C.slate}>
          有屏蔽 · 带宽更高、距离更远 · 更贵更硬
        </text>
      </g>
      {/* Fiber */}
      <g>
        <text x={760} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
          光纤 Optical Fiber
        </text>
        <rect x={630} y={70} width={260} height={80} fill="#e0f2fe" stroke={C.slate} />
        <rect x={630} y={92} width={260} height={36} fill="#fef9c3" />
        <text x={884} y={84} textAnchor="end" fontSize={11} fill={C.slate}>
          包层 cladding
        </text>
        <text x={884} y={115} textAnchor="end" fontSize={11} fill={C.amber}>
          纤芯 core
        </text>
        <path
          d="M630,110 L660,92 L700,128 L740,92 L780,128 L820,92 L860,128 L890,110"
          fill="none"
          stroke={C.red}
          strokeWidth={2.5}
          strokeDasharray="10 8"
        >
          <animate attributeName="stroke-dashoffset" from="36" to="0" dur="0.8s" repeatCount="indefinite" />
        </path>
        <text x={760} y={180} textAnchor="middle" fontSize={11} fill={C.slate}>
          光信号在分界面全反射前进
        </text>
        <text x={760} y={196} textAnchor="middle" fontSize={11} fill={C.slate}>
          带宽可达 Tbps · 不受电磁干扰 · 距离几十到几百 km
        </text>
      </g>
    </svg>
  </VizCard>
);

export default Media;
