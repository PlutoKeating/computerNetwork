import React from 'react';
import { glossary } from '../data/glossary/index.ts';
import { WordGloss } from './Term';
import { Table } from '../reader';

const TermTable: React.FC<{ ids: string[] }> = ({ ids }) => (
  <Table>
    <thead>
      <tr>
        <th>中文</th>
        <th>英文（缩写 = 全称）</th>
        <th>逐词翻译</th>
        <th>大白话</th>
      </tr>
    </thead>
    <tbody>
      {ids.filter((id) => glossary[id]).map((id) => {
        const entry = glossary[id];
        return (
          <tr key={id}>
            <td>{entry.zh}</td>
            <td>{entry.abbr && <b>{entry.abbr} = </b>}{entry.en}</td>
            <td className="translation"><WordGloss entry={entry} /></td>
            <td className="translation">{entry.plain}</td>
          </tr>
        );
      })}
    </tbody>
  </Table>
);

export default TermTable;
