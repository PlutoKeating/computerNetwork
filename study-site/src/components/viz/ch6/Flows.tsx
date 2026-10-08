import React from 'react';
import { C, StepControls, VizCard, useStepper } from '../kit';
import MsgFlow, { type FlowStep } from './MsgFlow';

export const Handshake: React.FC = () => {
  const steps: FlowStep[] = [
    { left: 'CLOSED', right: 'LISTEN', note: '开始：服务器已被动打开，处于 LISTEN；客户端准备主动建立连接。' },
    {
      msg: { from: 'L', label: '① SYN=1', sub: 'seq=x（客户端 ISN）', color: 'blue' },
      left: 'SYN-SENT',
      note: '第一次握手：客户端发 SYN 段，序列号取随机的初始序列号 ISN = x。SYN 段不带数据，但消耗 1 个序列号。',
    },
    {
      msg: { from: 'R', label: '② SYN=1, ACK=1', sub: 'seq=y, ack=x+1', color: 'violet' },
      right: 'SYN-RCVD',
      note: '第二次握手：服务器确认客户端的 SYN（ack = x+1），同时发出自己的 SYN，ISN = y。',
    },
    {
      msg: { from: 'L', label: '③ ACK=1', sub: 'seq=x+1, ack=y+1', color: 'green' },
      left: 'ESTABLISHED',
      note: '第三次握手：客户端确认服务器的 SYN（ack = y+1）。这一段可以携带数据。',
    },
    { right: 'ESTABLISHED', note: '服务器收到 ACK 后也进入 ESTABLISHED，双方可以全双工传数据。' },
  ];
  return <MsgFlow title="TCP 三次握手（建立连接）" leftName="客户端 Client" rightName="服务器 Server" steps={steps} />;
};

export const Teardown: React.FC = () => {
  const steps: FlowStep[] = [
    { left: 'ESTABLISHED', right: 'ESTABLISHED', note: '数据传完，客户端主动关闭。' },
    {
      msg: { from: 'L', label: '① FIN=1', sub: 'seq=u', color: 'red' },
      left: 'FIN-WAIT-1',
      note: '第一次挥手：客户端发 FIN，表示“我没有数据要发了”。FIN 消耗 1 个序列号。',
    },
    {
      msg: { from: 'R', label: '② ACK=1', sub: 'ack=u+1', color: 'green' },
      left: 'FIN-WAIT-2',
      right: 'CLOSE-WAIT',
      note: '第二次挥手：服务器确认。此时连接处于半关闭：客户端→服务器方向已关闭，服务器仍可继续发数据。',
    },
    {
      msg: { from: 'R', label: '③ FIN=1, ACK=1', sub: 'seq=w, ack=u+1', color: 'red' },
      right: 'LAST-ACK',
      note: '第三次挥手：服务器的数据也发完了，发出自己的 FIN。',
    },
    {
      msg: { from: 'L', label: '④ ACK=1', sub: 'ack=w+1', color: 'green' },
      left: 'TIME-WAIT',
      right: 'CLOSED',
      note: '第四次挥手：客户端确认服务器的 FIN，服务器收到后关闭。客户端在 TIME-WAIT 等待 2MSL，防止最后的 ACK 丢失后无法重传。',
    },
    { left: 'CLOSED', note: '2MSL 后客户端关闭。两个方向各需要一个 FIN 和一个 ACK，所以是四次。' },
  ];
  return <MsgFlow title="TCP 四次挥手（释放连接）" leftName="客户端 Client" rightName="服务器 Server" steps={steps} />;
};

/** Sliding-window flow control: sender byte stream with acked / in-flight / usable / blocked regions. */
const FLOW = [
  { acked: 0, sent: 0, rwnd: 300, note: '连接建立后，接收方在窗口大小字段通告 rwnd = 300：发送方最多可发 300 字节未确认数据。每段 100 字节，序列号从 1 开始。' },
  { acked: 0, sent: 300, rwnd: 300, note: '发送方连发 1–100、101–200、201–300 三段，窗口用完，只能等确认。' },
  { acked: 200, sent: 300, rwnd: 300, note: '收到 ACK=201、rwnd=300：前 200 字节已确认，窗口右移到 201–500。' },
  { acked: 200, sent: 500, rwnd: 300, note: '发送方接着发 301–400、401–500，窗口再次用完。' },
  { acked: 500, sent: 500, rwnd: 0, note: '收到 ACK=501、rwnd=0：接收方缓存已满（应用层没读走数据）。发送方停止发送，启动持续计时器定期询问。' },
  { acked: 500, sent: 500, rwnd: 200, note: '接收方应用读走数据后通告 rwnd=200，窗口变为 501–700。' },
  { acked: 500, sent: 700, rwnd: 200, note: '发送方发出 501–600、601–700。流量控制就是让发送速率不超过接收方的处理能力。' },
];

export const FlowWindow: React.FC = () => {
  const st = useStepper(FLOW.length, 1800);
  const f = FLOW[st.step];
  const seg = 100;
  const n = 8;
  const W = 600;
  const x0 = 20;
  const cw = (W - 2 * x0) / n;
  const winL = f.acked;
  const winR = f.acked + f.rwnd;
  return (
    <VizCard title="TCP 滑动窗口流量控制（每格 100 字节）" controls={<StepControls st={st} />} hint={f.note}>
      <svg viewBox={`0 0 ${W} 130`} width="100%" style={{ maxWidth: 680 }} className="mx-auto block">
        {Array.from({ length: n }, (_, i) => {
          const lo = i * seg;
          const fill = lo < f.acked ? C.greenSoft : lo < f.sent ? C.blueSoft : lo < winR ? C.amberSoft : C.slateSoft;
          const stroke = lo < f.acked ? C.green : lo < f.sent ? C.blue : lo < winR ? C.amber : C.line;
          return (
            <g key={i}>
              <rect x={x0 + i * cw} y={40} width={cw - 2} height={40} rx={4} fill={fill} stroke={stroke} />
              <text x={x0 + i * cw + cw / 2} y={64} textAnchor="middle" fontSize={11} fontFamily="monospace" fill={C.ink}>
                {lo + 1}–{lo + seg}
              </text>
            </g>
          );
        })}
        {f.rwnd > 0 ? (
          <rect
            x={x0 + (winL / seg) * cw - 3}
            y={34}
            width={(f.rwnd / seg) * cw + 2}
            height={52}
            rx={6}
            fill="none"
            stroke={C.red}
            strokeWidth={2.5}
            style={{ transition: 'all 0.6s' }}
          />
        ) : (
          <line x1={x0 + (winL / seg) * cw - 2} x2={x0 + (winL / seg) * cw - 2} y1={30} y2={90} stroke={C.red} strokeWidth={3} />
        )}
        <text x={x0 + (winL / seg) * cw} y={24} fontSize={11} fill={C.red}>
          发送窗口 = rwnd = {f.rwnd}
        </text>
        {[
          { c: C.green, t: '已发送已确认' },
          { c: C.blue, t: '已发送未确认' },
          { c: C.amber, t: '允许发送' },
          { c: C.line, t: '不允许发送' },
        ].map((l, i) => (
          <g key={l.t} transform={`translate(${x0 + i * 140},110)`}>
            <rect width={12} height={12} rx={2} fill="white" stroke={l.c} strokeWidth={2} />
            <text x={18} y={10} fontSize={11} fill={C.ink}>{l.t}</text>
          </g>
        ))}
      </svg>
    </VizCard>
  );
};
