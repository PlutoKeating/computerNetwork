import React from 'react';
import { ArrowDefs, C, VizCard } from '../kit';

const LAYERS = ['第 N+1 层', '第 N 层', '第 N−1 层'];

const ServiceProtocol: React.FC = () => (
  <VizCard
    title="服务是垂直的，协议是水平的"
    hint="蓝色竖箭头：第 N 层通过层间接口向第 N+1 层提供服务（做什么）。红色虚线：两台机器的第 N 层对等实体按协议交换 PDU（怎么做）。数据实际只沿灰色路径走：向下到物理介质，再向上。"
  >
    <svg viewBox="0 0 700 300" width="100%" style={{ maxWidth: 700 }} role="img" aria-label="服务与协议示意">
      <ArrowDefs />
      <text x={120} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        机器 1
      </text>
      <text x={580} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        机器 2
      </text>
      {LAYERS.map((name, i) => {
        const y = 40 + i * 80;
        const mid = i === 1;
        return (
          <g key={name}>
            {[40, 500].map((x) => (
              <g key={x}>
                <rect x={x} y={y} width={160} height={46} rx={8} fill={mid ? C.amberSoft : C.slateSoft} stroke={mid ? C.amber : C.line} strokeWidth={2} />
                <text x={x + 80} y={y + 28} textAnchor="middle" fontSize={14} fill={C.ink} fontWeight={mid ? 700 : 400}>
                  {name}
                </text>
              </g>
            ))}
            {mid && (
              <g>
                <line x1={205} y1={y + 23} x2={495} y2={y + 23} stroke={C.red} strokeWidth={2.5} strokeDasharray="8 6" markerEnd="url(#arrow-red)" markerStart="url(#arrow-red)">
                  <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite" />
                </line>
                <text x={350} y={y + 14} textAnchor="middle" fontSize={13} fill={C.red} fontWeight={700}>
                  第 N 层协议 Protocol（水平）
                </text>
                <text x={350} y={y + 42} textAnchor="middle" fontSize={11} fill={C.red}>
                  对等实体之间的规则：格式、顺序、动作
                </text>
              </g>
            )}
          </g>
        );
      })}
      {[120, 580].map((x) => (
        <g key={x}>
          <line x1={x} y1={120} x2={x} y2={90} stroke={C.blue} strokeWidth={3} markerEnd="url(#arrow-blue)" />
          <text x={x + (x < 300 ? -8 : 8)} y={110} textAnchor={x < 300 ? 'end' : 'start'} fontSize={11} fill={C.blue} fontWeight={700}>
            服务 Service
          </text>
          <line x1={x} y1={200} x2={x} y2={170} stroke={C.blue} strokeWidth={3} markerEnd="url(#arrow-blue)" />
          <text x={x + (x < 300 ? -8 : 8)} y={190} textAnchor={x < 300 ? 'end' : 'start'} fontSize={11} fill={C.blue} fontWeight={700}>
            服务 Service
          </text>
        </g>
      ))}
      <path d="M120,246 L120,272 L580,272 L580,252" fill="none" stroke={C.slate} strokeWidth={3} markerEnd="url(#arrow-slate)" />
      <text x={350} y={262} textAnchor="middle" fontSize={11} fill={C.slate}>
        物理介质：数据真正走的路径
      </text>
    </svg>
  </VizCard>
);

export default ServiceProtocol;
