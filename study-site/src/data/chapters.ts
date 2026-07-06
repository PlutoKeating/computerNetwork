export interface Chapter {
  id: string;
  num: number;
  title: string;
  path: string;
}

export const chapters: Chapter[] = [
  { id: 'ch1', num: 1, title: '第1章 概述与体系结构', path: '/chapter-1' },
  { id: 'ch2', num: 2, title: '第2章 物理层', path: '/chapter-2' },
  { id: 'ch3', num: 3, title: '第3章 数据链路层', path: '/chapter-3' },
  { id: 'ch4', num: 4, title: '第4章 MAC子层与局域网', path: '/chapter-4' },
  { id: 'ch5', num: 5, title: '第5章 网络层', path: '/chapter-5' },
  { id: 'ch6', num: 6, title: '第6章 传输层', path: '/chapter-6' },
  { id: 'ch7', num: 7, title: '第7章 应用层', path: '/chapter-7' },
];
