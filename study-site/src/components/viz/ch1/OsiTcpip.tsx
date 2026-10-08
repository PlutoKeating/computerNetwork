import React, { useState } from 'react';
import { C, VizCard } from '../kit';

const OSI = [
  { n: 7, zh: '应用层', en: 'Application', g: 0 },
  { n: 6, zh: '表示层', en: 'Presentation', g: 0 },
  { n: 5, zh: '会话层', en: 'Session', g: 0 },
  { n: 4, zh: '传输层', en: 'Transport', g: 1 },
  { n: 3, zh: '网络层', en: 'Network', g: 2 },
  { n: 2, zh: '数据链路层', en: 'Data Link', g: 3 },
  { n: 1, zh: '物理层', en: 'Physical', g: 3 },
];

const TCPIP = [
  { zh: '应用层', en: 'Application', protos: 'HTTP · FTP · SMTP · DNS', rows: [0, 2] },
  { zh: '传输层', en: 'Transport', protos: 'TCP · UDP', rows: [3, 3] },
  { zh: '网际层', en: 'Internet', protos: 'IP · ICMP · ARP', rows: [4, 4] },
  { zh: '网络接口层', en: 'Network Interface', protos: 'Ethernet · Wi-Fi · PPP', rows: [5, 6] },
];

const FILL = [C.violetSoft, C.greenSoft, C.amberSoft, C.blueSoft];
const STROKE = [C.violet, C.green, C.amber, C.blue];

const RH = 40;
const TOP = 40;

const OsiTcpip: React.FC = () => {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <VizCard title="OSI 七层 ↔ TCP/IP 四层 对应关系" hint="把鼠标移到任意一层上，查看两个模型中对应的层。">
      <svg viewBox="0 0 720 330" width="100%" style={{ maxWidth: 720 }} role="img" aria-label="OSI 与 TCP/IP 分层对应">
        <text x={130} y={24} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
          OSI 参考模型（7 层）
        </text>
        <text x={520} y={24} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
          TCP/IP 模型（4 层）
        </text>
        {OSI.map((l, i) => {
          const on = hover === l.g;
          return (
            <g key={l.n} onMouseEnter={() => setHover(l.g)} onMouseLeave={() => setHover(null)} style={{ cursor: 'pointer' }}>
              <rect x={20} y={TOP + i * RH} width={220} height={RH - 4} rx={6} fill={FILL[l.g]} stroke={STROKE[l.g]} strokeWidth={on ? 3 : 1} />
              <text x={34} y={TOP + i * RH + 23} fontSize={13} fill={C.ink}>
                {l.n} {l.zh} <tspan fill={C.slate} fontSize={11}>{l.en}</tspan>
              </text>
            </g>
          );
        })}
        {TCPIP.map((l, g) => {
          const y1 = TOP + l.rows[0] * RH;
          const y2 = TOP + (l.rows[1] + 1) * RH - 4;
          const on = hover === g;
          return (
            <g key={l.zh} onMouseEnter={() => setHover(g)} onMouseLeave={() => setHover(null)} style={{ cursor: 'pointer' }}>
              <path
                d={`M240,${y1 + 2} L400,${y1 + 2} L400,${y2 - 2} L240,${y2 - 2}`}
                fill={FILL[g]}
                opacity={on ? 0.9 : 0.35}
              />
              <rect x={400} y={y1} width={300} height={y2 - y1} rx={6} fill={FILL[g]} stroke={STROKE[g]} strokeWidth={on ? 3 : 1} />
              <text x={414} y={(y1 + y2) / 2 - 2} fontSize={14} fontWeight={700} fill={C.ink}>
                {l.zh} <tspan fontSize={11} fontWeight={400} fill={C.slate}>{l.en}</tspan>
              </text>
              <text x={414} y={(y1 + y2) / 2 + 15} fontSize={11} fill={C.slate}>
                {l.protos}
              </text>
            </g>
          );
        })}
      </svg>
    </VizCard>
  );
};

export default OsiTcpip;
