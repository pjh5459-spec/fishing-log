import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LogListPage from './pages/LogListPage';
import LogCreatePage from './pages/LogCreatePage';
import LogDetailPage from './pages/LogDetailPage';
import LogEditPage from './pages/LogEditPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      {/* 모든 화면 위에 공통으로 보이는 메뉴(헤더) */}
      <header style={{ padding: '16px', borderBottom: '1px solid #ddd' }}>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <Link to="/">홈</Link>
          <Link to="/logs">조행기 목록</Link>
          <Link to="/logs/new">조행기 작성</Link>
        </nav>
      </header>

      {/* 주소에 따라 알맹이 화면만 바뀌는 구역 */}
      <main style={{ padding: '24px' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/logs" element={<LogListPage />} />
          <Route path="/logs/new" element={<LogCreatePage />} />
          <Route path="/logs/:id" element={<LogDetailPage />} />
          <Route path="/logs/:id/edit" element={<LogEditPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}