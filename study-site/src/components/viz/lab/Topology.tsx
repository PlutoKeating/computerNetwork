import React, { useState } from 'react';
import { C, Seg, StepControls, VizCard, useStepper } from '../kit';
import MovingDot from '../ch6/MovingDot';

/** Labs-2026 Task 2/3 topology: PCs — SW1 — R1 ~serial~ R2 — SW2 — PCs. */

type Mode = 'static' | 'rip' | 'ospf';

const POS: Record<string, { x: number; y: number }> = {
  pc1: { x: 45, y: 55 },
  pc2: { x: 45, y: 145 },
  sw1: { x: 145, y: 100 },
  r1: { x: 255, y: 100 },
  r2: { x: 445, y: 100 },
  sw2: { x: 555, y: 100 },
  pc3: { x: 655, y: 55 },
  pc4: { x: 655, y: 145 },
};

const LINKS: [string, string][] = [
  ['pc1', 'sw1'],
  ['pc2', 'sw1'],
  ['sw1', 'r1'],
  ['r2', 'sw2'],
  ['sw2', 'pc3'],
  ['sw2', 'pc4'],
];

const HOSTS: Record<string, string> = {
  pc1: '.1.10',
  pc2: '.1.11',
  pc3: '.3.10',
  pc4: '.3.11',
};

/** Route learned from the far side, per mode: [code, prefix, [AD/metric], via, out-interface]. */
const LEARNED: Record<Mode, { r1: string; r2: string; cmd1: string; cmd2: string }> = {
  static: {
    r1: 'S  192.168.3.0/24 [1/0] via 192.168.2.2',
    r2: 'S  192.168.1.0/24 [1/0] via 192.168.2.1',
    cmd1: 'ip route 192.168.3.0 255.255.255.0 192.168.2.2',
    cmd2: 'ip route 192.168.1.0 255.255.255.0 192.168.2.1',
  },
  rip: {
    r1: 'R  192.168.3.0/24 [120/1] via 192.168.2.2',
    r2: 'R  192.168.1.0/24 [120/1] via 192.168.2.1',
    cmd1: 'router rip / network 192.168.1.0, 192.168.2.0',
    cmd2: 'router rip / network 192.168.2.0, 192.168.3.0',
  },
  ospf: {
    r1: 'O  192.168.3.0/24 [110/65] via 192.168.2.2',
    r2: 'O  192.168.1.0/24 [110/65] via 192.168.2.1',
    cmd1: 'router ospf 1 / network ... area 0',
    cmd2: 'router ospf 1 / network ... area 0',
  },
};

const STEPS = [
  {
    at: 'pc1',
    hot: '',
    note: 'PC1（192.168.1.10）要 ping PC4（192.168.3.11）。用自己的掩码 /24 判断：目的不在 192.168.1.0/24，于是把分组交给默认网关 R1 G0/0（192.168.1.1）。先用 ARP 查到网关的 MAC。',
  },
  { at: 'sw1', hot: '', note: '交换机 SW1 按目的 MAC（R1 G0/0 的 MAC）转发帧。交换机只看 MAC，不看 IP。' },
  {
    at: 'r1',
    hot: 'r1',
    note: 'R1 查路由表：192.168.3.11 匹配到对端网络 192.168.3.0/24 这一条（黄色行），下一跳 192.168.2.2，从串口 S0/0/0 发出。没有这条路由，R1 会丢弃分组并回 ICMP 目的不可达。',
  },
  {
    at: 'r2',
    hot: 'r2',
    note: 'R2 查路由表：192.168.3.0/24 是直连网络（C），从 G0/0 直接交付，用 ARP 查 PC4 的 MAC。',
  },
  { at: 'sw2', hot: '', note: 'SW2 按目的 MAC 把帧送到 PC4 所在端口。' },
  {
    at: 'pc4',
    hot: 'r2',
    note: 'PC4 收到 ICMP 回显请求，回复回显应答。回程时 R2 要用到对端路由 192.168.1.0/24 via 192.168.2.1，所以两台路由器都必须有到对端局域网的路由，ping 才能通。',
  },
];

const Topology: React.FC = () => {
  const [mode, setMode] = useState<Mode>('static');
  const st = useStepper(STEPS.length, 2200);
  const cur = STEPS[st.step];
  const prev = STEPS[Math.max(0, st.step - 1)];
  const p0 = POS[prev.at];
  const p1 = POS[cur.at];
  const L = LEARNED[mode];

  const tables = [
    {
      id: 'r1',
      x: 10,
      title: 'R1# show ip route',
      rows: ['C  192.168.1.0/24 is directly connected, G0/0', 'C  192.168.2.0/24 is directly connected, S0/0/0', L.r1],
      cmd: L.cmd1,
    },
    {
      id: 'r2',
      x: 355,
      title: 'R2# show ip route',
      rows: ['C  192.168.2.0/24 is directly connected, S0/0/0', 'C  192.168.3.0/24 is directly connected, G0/0', L.r2],
      cmd: L.cmd2,
    },
  ];

  return (
    <VizCard
      title="实验拓扑：PC1 → PC4 的逐跳查表"
      controls={
        <>
          <Seg
            value={mode}
            onChange={setMode}
            options={[
              { value: 'static', label: '静态路由 t2' },
              { value: 'rip', label: 'RIP t3' },
              { value: 'ospf', label: 'OSPF t3' },
            ]}
          />
          <StepControls st={st} />
        </>
      }
      hint={cur.note}
    >
      <svg viewBox="0 0 700 370" width="100%" style={{ maxWidth: 760 }} className="mx-auto block">
        {/* network labels */}
        <rect x={10} y={8} width={270} height={20} rx={4} fill={C.blueSoft} />
        <text x={145} y={22} textAnchor="middle" fontSize={11} fill={C.blue}>192.168.1.0/24（R1 局域网）</text>
        <rect x={265} y={136} width={170} height={20} rx={4} fill={C.violetSoft} />
        <text x={350} y={150} textAnchor="middle" fontSize={11} fill={C.violet}>192.168.2.0/24（串行链路）</text>
        <rect x={420} y={8} width={270} height={20} rx={4} fill={C.greenSoft} />
        <text x={555} y={22} textAnchor="middle" fontSize={11} fill={C.green}>192.168.3.0/24（R2 局域网）</text>

        {LINKS.map(([a, b]) => (
          <line key={a + b} x1={POS[a].x} y1={POS[a].y} x2={POS[b].x} y2={POS[b].y} stroke={C.line} strokeWidth={2.5} />
        ))}
        {/* serial link drawn as a zigzag */}
        <polyline points="279,100 340,100 352,86 348,114 360,100 421,100" fill="none" stroke={C.ink} strokeWidth={2.5} />

        {/* interface labels */}
        <text x={232} y={128} textAnchor="middle" fontSize={9} fontFamily="monospace" fill={C.slate}>G0/0 .1.1</text>
        <text x={283} y={88} fontSize={9} fontFamily="monospace" fill={C.slate}>S0/0/0 .2.1</text>
        <text x={283} y={123} fontSize={9} fill={C.red}>DCE: clock rate</text>
        <text x={419} y={123} textAnchor="end" fontSize={9} fontFamily="monospace" fill={C.slate}>.2.2 S0/0/0</text>
        <text x={468} y={128} textAnchor="middle" fontSize={9} fontFamily="monospace" fill={C.slate}>G0/0 .3.1</text>

        {Object.entries(POS).map(([k, p]) => {
          const active = cur.at === k;
          if (k.startsWith('r')) {
            const hot = cur.hot === k;
            return (
              <g key={k}>
                <circle cx={p.x} cy={p.y} r={24} fill={hot || active ? C.amberSoft : C.blueSoft} stroke={C.blue} strokeWidth={2} />
                <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>{k.toUpperCase()}</text>
              </g>
            );
          }
          if (k.startsWith('sw')) {
            return (
              <g key={k}>
                <rect x={p.x - 22} y={p.y - 12} width={44} height={24} rx={3} fill={active ? C.amberSoft : C.slateSoft} stroke={C.slate} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.ink}>{k.toUpperCase()}</text>
              </g>
            );
          }
          return (
            <g key={k}>
              <rect x={p.x - 28} y={p.y - 16} width={56} height={32} rx={4} fill={active ? C.amberSoft : 'white'} stroke={C.slate} />
              <text x={p.x} y={p.y - 1} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>{k.toUpperCase()}</text>
              <text x={p.x} y={p.y + 11} textAnchor="middle" fontSize={9} fontFamily="monospace" fill={C.slate}>{HOSTS[k]}</text>
            </g>
          );
        })}

        <MovingDot key={`${mode}-${st.step}`} x1={p0.x} y1={p0.y - 26} x2={p1.x} y2={p1.y - 26} color={C.amber} r={7} dur={800} />

        {tables.map((t) => {
          const hot = cur.hot === t.id;
          return (
            <g key={t.id} transform={`translate(${t.x},175)`}>
              <rect width={335} height={180} rx={6} fill={hot ? C.amberSoft : C.slateSoft} stroke={hot ? C.amber : C.line} strokeWidth={hot ? 2 : 1} />
              <text x={10} y={20} fontSize={12} fontWeight={700} fontFamily="monospace" fill={C.ink}>{t.title}</text>
              {t.rows.map((r, i) => {
                const learned = i === 2;
                const used = hot && ((t.id === 'r1' && learned) || (t.id === 'r2' && (st.step === 3 ? i === 1 : learned)));
                return (
                  <g key={r}>
                    {used && <rect x={6} y={30 + i * 24} width={323} height={20} rx={3} fill={C.amber} opacity={0.35} />}
                    <text x={10} y={44 + i * 24} fontSize={9.5} fontFamily="monospace" fill={learned ? C.red : C.slate}>
                      {r}
                    </text>
                  </g>
                );
              })}
              <text x={10} y={130} fontSize={10} fill={C.slate}>
                {mode === 'static' ? '需要手工配置的静态路由：' : '路由协议配置（自动学到红色那一行）：'}
              </text>
              <text x={10} y={150} fontSize={9.5} fontFamily="monospace" fill={C.blue}>{t.cmd}</text>
              <text x={10} y={170} fontSize={9} fill={C.slate}>
                {mode === 'static' ? '[1/0] = [管理距离 1 / 度量 0]' : mode === 'rip' ? '[120/1] = [管理距离 120 / 跳数 1]' : '[110/65] = [管理距离 110 / 代价 64+1]'}
              </text>
            </g>
          );
        })}
      </svg>
    </VizCard>
  );
};

export default Topology;
