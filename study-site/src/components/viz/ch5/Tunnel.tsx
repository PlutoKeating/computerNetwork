import React from 'react';
import { C, StepControls, VizCard, useStepper, type VizProps } from '../kit';

const X = [60, 200, 370, 540, 680];
const STEPS = [
  { at: 0, wrapped: false, note: 'IPv6 主机 A 发出 IPv6 分组：源 A、目的 B（都是 IPv6 地址）。' },
  { at: 1, wrapped: true, note: '双栈路由器 R1 是隧道入口：把整个 IPv6 分组当数据，外面加一个 IPv4 头部（源 R1、目的 R2，协议号 41）。' },
  { at: 2, wrapped: true, note: '中间的 IPv4 路由器只看外层 IPv4 头部，按普通 IPv4 分组转发，看不到里面的 IPv6。' },
  { at: 3, wrapped: false, note: '隧道出口 R2 去掉 IPv4 头部，取出原来的 IPv6 分组。' },
  { at: 4, wrapped: false, note: 'IPv6 分组到达主机 B。两端 IPv6 网络借 IPv4 网络完成了通信。' },
];

const Tunnel: React.FC<VizProps> = () => {
  const st = useStepper(STEPS.length, 1600);
  const s = STEPS[st.step];
  const node = (x: number, label: string, sub: string, fill: string) => (
    <g>
      <rect x={x - 48} y={120} width={96} height={46} rx={6} fill={fill} stroke={C.slate} />
      <text x={x} y={140} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
        {label}
      </text>
      <text x={x} y={156} textAnchor="middle" fontSize={10} fill={C.slate}>
        {sub}
      </text>
    </g>
  );
  const px = Math.min(650, Math.max(70, X[s.at]));
  return (
    <VizCard title="隧道：IPv6 分组封装在 IPv4 分组里穿过 IPv4 网络" controls={<StepControls st={st} />} hint={s.note}>
      <svg viewBox="0 0 740 190" width="100%" style={{ maxWidth: 740 }} className="mx-auto block">
        <rect x={140} y={105} width={460} height={76} rx={10} fill={C.amberSoft} opacity={0.5} />
        <text x={370} y={178} textAnchor="middle" fontSize={11} fill={C.amber}>
          IPv4 网络（隧道）
        </text>
        <line x1={60} y1={143} x2={680} y2={143} stroke={C.line} strokeWidth={3} />
        {node(X[0], '主机 A', 'IPv6', C.greenSoft)}
        {node(X[1], 'R1 双栈', '隧道入口', '#fff')}
        {node(X[2], 'IPv4 路由器', '只懂 IPv4', '#fff')}
        {node(X[3], 'R2 双栈', '隧道出口', '#fff')}
        {node(X[4], '主机 B', 'IPv6', C.greenSoft)}
        <g style={{ transform: `translate(${px}px, 0px)`, transition: 'transform 0.7s ease' }}>
          {s.wrapped && (
            <>
              <rect x={-70} y={20} width={140} height={80} rx={6} fill={C.amber} />
              <text x={0} y={36} textAnchor="middle" fontSize={10} fill="#fff">
                IPv4 头部 R1→R2，协议 41
              </text>
            </>
          )}
          <rect x={-60} y={s.wrapped ? 44 : 50} width={120} height={48} rx={5} fill={C.green} />
          <text x={0} y={s.wrapped ? 64 : 70} textAnchor="middle" fontSize={10} fill="#fff">
            IPv6 头部 A→B
          </text>
          <text x={0} y={s.wrapped ? 80 : 86} textAnchor="middle" fontSize={10} fill="#fff">
            数据
          </text>
        </g>
      </svg>
    </VizCard>
  );
};

export default Tunnel;
