export interface Chapter {
  id: string;
  /** Short label shown in the nav bar. */
  nav: string;
  title: string;
  subtitle: string;
  path: string;
}

export const chapters: Chapter[] = [
  { id: 'overview', nav: '考点总览', title: '考点总览', subtitle: 'Review 2026 IFT 全部考点 · 逐条链接到讲解位置', path: '/overview' },
  { id: 'ch1', nav: '第1章 概论', title: '第1章 计算机网络概论', subtitle: '网络定义与分类 · 参考模型 · PDU · 服务与协议', path: '/chapter-1' },
  { id: 'ch2', nav: '第2章 物理层', title: '第2章 物理层', subtitle: '带宽与傅里叶 · 奈奎斯特/香农 · 介质 · 调制 · 复用与交换 · CDMA', path: '/chapter-2' },
  { id: 'ch3', nav: '第3章 数据链路层', title: '第3章 数据链路层', subtitle: '帧定界 · 汉明距离/海明码/CRC · 6个基本协议 · 滑动窗口', path: '/chapter-3' },
  { id: 'ch4', nav: '第4章 MAC子层', title: '第4章 MAC子层', subtitle: 'ALOHA · CSMA · CSMA/CD · 以太网 · MAC地址 · 反向学习', path: '/chapter-4' },
  { id: 'ch5', nav: '第5章 网络层', title: '第5章 网络层', subtitle: '路由算法与协议 · IPv4 · 子网划分 · CIDR/NAT · IPv6', path: '/chapter-5' },
  { id: 'ch6', nav: '第6章 传输层', title: '第6章 传输层', subtitle: 'TCP · UDP · 伪头部', path: '/chapter-6' },
  { id: 'ch7', nav: '第7章 应用层', title: '第7章 应用层', subtitle: 'DNS', path: '/chapter-7' },
  { id: 'lab', nav: '实验', title: '实验课考点', subtitle: '三次握手 · 序列号 · ARP/ICMP · 路由器配置 · 静态/动态路由 · Socket', path: '/lab' },
  { id: 'glossary', nav: '术语表', title: '英文术语表', subtitle: '缩写全称 · 逐词翻译 · 大白话解释', path: '/glossary' },
];
