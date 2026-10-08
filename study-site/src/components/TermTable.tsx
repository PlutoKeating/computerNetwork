import React from 'react';
import { glossary } from '../data/glossary/index.ts';
import { WordGloss } from './Term';

/** Study table: Chinese term, abbreviation = full name, word-by-word gloss, plain explanation. */
const TermTable: React.FC<{ ids: string[] }> = ({ ids }) => (
  <div className="overflow-x-auto mb-6">
    <table className="min-w-full border-collapse text-sm">
      <thead className="bg-slate-100">
        <tr>
          <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-800">中文</th>
          <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-800">英文（缩写 = 全称）</th>
          <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-800">逐词翻译</th>
          <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-800">大白话</th>
        </tr>
      </thead>
      <tbody>
        {ids
          .filter((id) => glossary[id])
          .map((id) => {
            const e = glossary[id];
            return (
              <tr key={id} className="border-b border-slate-200 align-top hover:bg-slate-50">
                <td className="border border-slate-300 px-3 py-2 whitespace-nowrap text-slate-800">{e.zh}</td>
                <td className="border border-slate-300 px-3 py-2 text-slate-800">
                  {e.abbr && <span className="font-mono font-semibold text-blue-700">{e.abbr} = </span>}
                  {e.en}
                </td>
                <td className="border border-slate-300 px-3 py-2 min-w-[14rem]">
                  <WordGloss entry={e} />
                </td>
                <td className="border border-slate-300 px-3 py-2 min-w-[14rem] text-slate-700">{e.plain}</td>
              </tr>
            );
          })}
      </tbody>
    </table>
  </div>
);

export default TermTable;
