import { Outlet } from 'react-router-dom';
import { chapters } from './data/chapters';
import { Reader } from './reader';

const groups = [
  {
    title: '章节复习',
    lessons: chapters
      .filter(ch => ch.id !== 'overview' && ch.id !== 'glossary')
      .map(ch => ({ path: ch.path, title: ch.title.replace(/^第\d+章 /, '') })),
  },
];

export default function App() {
  return (
    <Reader
      brand="计算机网络"
      groups={groups}
      shortcuts={() => [
        { path: '/overview', title: '考点总览', top: true },
        { path: '/overview#formulas', title: '计算公式速查' },
        { path: '/overview#quiz-items', title: '课堂小测真题' },
        { path: '/glossary', title: '英文术语表', top: true },
        { path: '/references/quiz_bank.json', title: '题库 JSON', external: true },
      ]}
      note={
        <div className="source-note">
          <p>按 Review 2026 IFT 考点整理 · 图解 · 动画 · 例题</p>
          <p>计算机网络期末复习网站 · 基于课件与习题整理</p>
          <p>考点来源：复习 PPT、复习问答文档、课堂小测、实验指导书 · 请以老师讲义为准</p>
        </div>
      }
    >
      <Outlet />
    </Reader>
  );
}
