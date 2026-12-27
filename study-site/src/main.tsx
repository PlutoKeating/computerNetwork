import { StrictMode, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'

const Overview = lazy(() => import('./pages/Overview'))
const Chapter1 = lazy(() => import('./pages/Chapter1'))
const Chapter2 = lazy(() => import('./pages/Chapter2'))
const Chapter3 = lazy(() => import('./pages/Chapter3'))
const Chapter4 = lazy(() => import('./pages/Chapter4'))
const Chapter5 = lazy(() => import('./pages/Chapter5'))
const Chapter6 = lazy(() => import('./pages/Chapter6'))
const Chapter7 = lazy(() => import('./pages/Chapter7'))
const Lab = lazy(() => import('./pages/Lab'))
const Glossary = lazy(() => import('./pages/Glossary'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        errorElement: (
          <aside role="alert">
            <p>本页加载失败，请检查网络后重试。</p>
            <button className="cta" onClick={() => window.location.reload()}>重新加载</button>
          </aside>
        ),
        children: [
          { index: true, element: <Navigate to="/chapter-1" replace /> },
          { path: 'overview', element: <Overview /> },
          { path: 'chapter-1', element: <Chapter1 /> },
          { path: 'chapter-2', element: <Chapter2 /> },
          { path: 'chapter-3', element: <Chapter3 /> },
          { path: 'chapter-4', element: <Chapter4 /> },
          { path: 'chapter-5', element: <Chapter5 /> },
          { path: 'chapter-6', element: <Chapter6 /> },
          { path: 'chapter-7', element: <Chapter7 /> },
          { path: 'lab', element: <Lab /> },
          { path: 'glossary', element: <Glossary /> },
          { path: '*', element: <Navigate to="/chapter-1" replace /> },
        ],
      },
    ],
  },
], {
  basename: '/',
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
