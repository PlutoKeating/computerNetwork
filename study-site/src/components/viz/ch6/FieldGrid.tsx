import React from 'react';
import { C } from '../kit';

export interface Field {
  name: string;
  bits: number;
  /** Optional second line (e.g. width or value). */
  sub?: string;
  color?: keyof typeof C;
  /** Row height multiplier for variable-length fields. */
  tall?: number;
}

/** Lays out fields in 32-bit rows, like an RFC header diagram. Returns <g> sized W x height. */
export const layoutRows = (fields: Field[]) => {
  const rows: Field[][] = [];
  let row: Field[] = [];
  let used = 0;
  for (const f of fields) {
    row.push(f);
    used += f.bits;
    if (used >= 32) {
      rows.push(row);
      row = [];
      used = 0;
    }
  }
  if (row.length) rows.push(row);
  return rows;
};

export const FieldRows: React.FC<{
  fields: Field[];
  x: number;
  y: number;
  w: number;
  rowH?: number;
  dashed?: boolean;
  picked?: string;
  onPick?: (f: Field) => void;
}> = ({ fields, x, y, w, rowH = 40, dashed, picked, onPick }) => {
  const rows = layoutRows(fields);
  let cy = y;
  return (
    <g>
      {rows.map((r, ri) => {
        const hgt = rowH * (r[0].tall ?? 1);
        let cx = x;
        const g = (
          <g key={ri}>
            {r.map((f, fi) => {
              const fw = (f.bits / 32) * w;
              const col = f.color ?? 'blue';
              const soft = (C as Record<string, string>)[`${col}Soft`] ?? C.slateSoft;
              const el = (
                <g key={fi} onClick={onPick ? () => onPick(f) : undefined} style={onPick ? { cursor: 'pointer' } : undefined}>
                  <rect
                    x={cx}
                    y={cy}
                    width={fw}
                    height={hgt}
                    fill={picked === f.name ? C.amberSoft : soft}
                    stroke={picked === f.name ? C.amber : C[col]}
                    strokeWidth={picked === f.name ? 2.5 : 1}
                    strokeDasharray={dashed ? '5 3' : undefined}
                  />
                  <text x={cx + fw / 2} y={cy + hgt / 2 - (f.sub ? 3 : -4)} textAnchor="middle" fontSize={fw < 50 ? 10 : 12} fontWeight={600} fill={C.ink}>
                    {f.name}
                  </text>
                  {f.sub && (
                    <text x={cx + fw / 2} y={cy + hgt / 2 + 12} textAnchor="middle" fontSize={10} fill={C.slate}>
                      {f.sub}
                    </text>
                  )}
                </g>
              );
              cx += fw;
              return el;
            })}
          </g>
        );
        cy += hgt;
        return g;
      })}
    </g>
  );
};

export const rowsHeight = (fields: Field[], rowH = 40) =>
  layoutRows(fields).reduce((s, r) => s + rowH * (r[0].tall ?? 1), 0);

/** Bit ruler 0..31 above a header. */
export const BitRuler: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    {[0, 8, 16, 24, 31].map((b) => (
      <text key={b} x={x + ((b + 0.5) / 32) * w} y={y} textAnchor="middle" fontSize={10} fill={C.slate}>
        {b}
      </text>
    ))}
  </g>
);
