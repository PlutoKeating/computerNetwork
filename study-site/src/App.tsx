import React from 'react';
import { NavLink, Outlet, useLocation, Navigate } from 'react-router-dom';
import { BookOpen, GraduationCap } from 'lucide-react';
import { chapters } from './data/chapters';

const App: React.FC = () => {
  const location = useLocation();
  const isRoot = location.pathname === '/';

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <GraduationCap size={24} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900">计算机网络 · 期末冲刺</h1>
                <p className="text-xs text-slate-500">知识点 · 例题 · 解析 一站式复习</p>
              </div>
            </div>
            <a
              href="../references/quiz_bank.json"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              <BookOpen size={18} />
              题库 JSON
            </a>
          </div>

          <nav className="flex gap-1 overflow-x-auto pb-2 no-scrollbar">
            {chapters.map((ch) => (
              <NavLink
                key={ch.id}
                to={ch.path}
                className={({ isActive }) =>
                  `whitespace-nowrap px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                第{ch.num}章
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {isRoot && <Navigate to="/chapter-1" replace />}
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-slate-500">
          <p>计算机网络期末复习网站 · 基于课件与习题整理</p>
          <p className="mt-1">🟢 来自资料 · 🟡 AI补充 · 请以老师讲义为准</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
