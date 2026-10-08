import React from 'react';
import { C, StepControls, VizCard, useStepper } from '../kit';
import type { VizProps } from '../kit';

type Host = 'A' | 'B' | 'C' | 'D' | 'E';
const PORT: Record<Host, number> = { A: 1, E: 1, B: 2, C: 3, D: 4 };

type Frame = { src: Host; dst: Host | '广播' };
const FRAMES: Frame[] = [
  { src: 'A', dst: 'D' },
  { src: 'D', dst: 'A' },
  { src: 'B', dst: 'A' },
  { src: 'E', dst: 'A' },
  { src: 'C', dst: 'B' },
  { src: 'A', dst: '广播' },
];

type Result = { frame: Frame; table: [Host, number][]; action: 'flood' | 'forward' | 'discard'; outPorts: number[]; text: string };

const simulate = (): Result[] => {
  const table = new Map<Host, number>();
  return FRAMES.map((f) => {
    const inPort = PORT[f.src];
    const learnedNew = !table.has(f.src);
    table.set(f.src, inPort);
    const learn = learnedNew ? `记录 ${f.src} → 端口 ${inPort}。` : `${f.src} 已在表中。`;
    let action: Result['action'];
    let outPorts: number[];
    let why: string;
    if (f.dst === '广播' || !table.has(f.dst)) {
      action = 'flood';
      outPorts = [1, 2, 3, 4].filter((p) => p !== inPort);
      why = f.dst === '广播' ? '广播帧：泛洪到除入端口外的所有端口。' : `表中查不到 ${f.dst}：泛洪到除入端口 ${inPort} 外的所有端口。`;
    } else if (table.get(f.dst) === inPort) {
      action = 'discard';
      outPorts = [];
      why = `${f.dst} 也在端口 ${inPort}，目的端口 = 入端口，丢弃（${f.dst} 已经通过集线器收到了）。`;
    } else {
      action = 'forward';
      outPorts = [table.get(f.dst)!];
      why = `查到 ${f.dst} 在端口 ${table.get(f.dst)}，只从这个端口转发。`;
    }
    return { frame: f, table: [...table.entries()], action, outPorts, text: `${f.src} → ${f.dst}，从端口 ${inPort} 进入。${learn}${why}` };
  });
};

const RESULTS = simulate();

const PORT_POS: Record<number, [number, number]> = { 1: [200, 70], 2: [280, 70], 3: [200, 150], 4: [280, 150] };
const HOST_POS: Record<Host, [number, number]> = { A: [60, 20], E: [60, 90], B: [420, 30], C: [60, 200], D: [420, 200] };

export const BackwardLearning: React.FC<VizProps> = () => {
  const st = useStepper(RESULTS.length + 1, 2200);
  const r = st.step === 0 ? null : RESULTS[st.step - 1];
  const table = r ? r.table : [];
  const actColor = r ? (r.action === 'flood' ? C.amber : r.action === 'forward' ? C.green : C.red) : C.slate;

  return (
    <VizCard
      title="交换机的反向学习与泛洪"
      controls={<StepControls st={st} />}
      hint={r ? r.text : '交换机开机时转发表为空。A、E 经集线器接在端口 1，B、C、D 分别接端口 2、3、4。按步观察转发表如何填满。'}
    >
      <div className="flex flex-wrap gap-4 items-start">
        <svg viewBox="0 0 480 240" width="100%" style={{ maxWidth: 480, flex: '1 1 300px' }}>
          <rect x={180} y={50} width={120} height={120} rx={10} fill={C.slateSoft} stroke={C.slate} />
          <text x={240} y={115} fontSize={13} textAnchor="middle" fill={C.ink}>交换机</text>
          {/* 集线器 */}
          <rect x={120} y={50} width={36} height={40} rx={4} fill="#fff" stroke={C.slate} />
          <text x={138} y={74} fontSize={9} textAnchor="middle" fill={C.slate}>HUB</text>
          <line x1={156} y1={70} x2={PORT_POS[1][0]} y2={70} stroke={C.slate} strokeWidth={2} />
          <line x1={80} y1={30} x2={120} y2={62} stroke={C.slate} />
          <line x1={80} y1={92} x2={120} y2={78} stroke={C.slate} />
          {(['B', 'C', 'D'] as Host[]).map((h) => {
            const [px, py] = PORT_POS[PORT[h]];
            const [hx, hy] = HOST_POS[h];
            return <line key={h} x1={px} y1={py} x2={hx < 200 ? hx + 20 : hx - 20} y2={hy + 10} stroke={C.slate} />;
          })}
          {[1, 2, 3, 4].map((p) => {
            const [x, yy] = PORT_POS[p];
            const isIn = r && PORT[r.frame.src] === p;
            const isOut = r && r.outPorts.includes(p);
            return (
              <g key={p}>
                <circle cx={x} cy={yy} r={11} fill={isIn ? C.blue : isOut ? actColor : '#fff'} stroke={C.slate} />
                <text x={x} y={yy + 4} fontSize={11} textAnchor="middle" fill={isIn || isOut ? '#fff' : C.ink}>{p}</text>
              </g>
            );
          })}
          {(Object.keys(HOST_POS) as Host[]).map((h) => {
            const [x, yy] = HOST_POS[h];
            const isSrc = r?.frame.src === h;
            const isDst = r?.frame.dst === h;
            return (
              <g key={h}>
                <rect x={x - 20} y={yy} width={40} height={22} rx={4} fill={isSrc ? C.blueSoft : isDst ? C.greenSoft : '#fff'} stroke={isSrc ? C.blue : isDst ? C.green : C.line} strokeWidth={isSrc || isDst ? 2 : 1} />
                <text x={x} y={yy + 15} fontSize={12} textAnchor="middle" fill={C.ink}>{h}</text>
              </g>
            );
          })}
          {r && (
            <text x={240} y={232} fontSize={12} textAnchor="middle" fontWeight={700} fill={actColor}>
              {r.action === 'flood' ? '泛洪' : r.action === 'forward' ? '转发' : '丢弃'}
            </text>
          )}
        </svg>
        <table className="text-xs border-collapse" style={{ minWidth: 140 }}>
          <thead>
            <tr>
              <th className="border border-slate-300 px-3 py-1 bg-slate-100">MAC</th>
              <th className="border border-slate-300 px-3 py-1 bg-slate-100">端口</th>
            </tr>
          </thead>
          <tbody>
            {table.length === 0 ? (
              <tr>
                <td colSpan={2} className="border border-slate-300 px-3 py-1 text-slate-400">（空）</td>
              </tr>
            ) : (
              table.map(([h, p]) => (
                <tr key={h} style={{ background: r && r.frame.src === h ? C.amberSoft : undefined }}>
                  <td className="border border-slate-300 px-3 py-1">{h}</td>
                  <td className="border border-slate-300 px-3 py-1">{p}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </VizCard>
  );
};
