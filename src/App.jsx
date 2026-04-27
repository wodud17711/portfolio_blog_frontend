import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import LoginPage from './pages/LoginPage';
import AdminListPage from './pages/AdminListPage';
import AdminEditorPage from './pages/AdminEditorPage';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 공개 */}
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* 어드민 (인증 필요) */}
        <Route path="/admin" element={<PrivateRoute><AdminListPage /></PrivateRoute>} />
        <Route path="/admin/new" element={<PrivateRoute><AdminEditorPage /></PrivateRoute>} />
        <Route path="/admin/edit/:id" element={<PrivateRoute><AdminEditorPage /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}