import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { projectApi } from '../api/projectApi';

export default function AdminListPage() {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  const load = () => {
    projectApi.getAllProjectsForAdmin().then((data) => setProjects(data.content));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    try {
      await projectApi.deleteProject(id);
      load();
    } catch (err) {
      alert('삭제 실패: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>관리자 페이지</h1>
        <div style={styles.actions}>
          <Link to="/" style={styles.link}>사이트 보기</Link>
          <Link to="/admin/new" style={styles.primaryButton}>+ 새 프로젝트</Link>
          <button onClick={handleLogout} style={styles.logoutButton}>로그아웃</button>
        </div>
      </header>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>제목</th>
            <th style={styles.th}>상태</th>
            <th style={styles.th}>조회</th>
            <th style={styles.th}>액션</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td style={styles.td}>{p.id}</td>
              <td style={styles.td}>{p.title}</td>
              <td style={styles.td}>
                <span style={{ ...styles.badge, background: p.status === 'PUBLISHED' ? '#4caf50' : '#999' }}>
                  {p.status || 'DRAFT'}
                </span>
              </td>
              <td style={styles.td}>{p.viewCount}</td>
              <td style={styles.td}>
                <Link to={`/admin/edit/${p.id}`} style={styles.editButton}>수정</Link>
                <button onClick={() => handleDelete(p.id)} style={styles.deleteButton}>삭제</button>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr><td colSpan="5" style={{ ...styles.td, textAlign: 'center', padding: 40 }}>등록된 프로젝트가 없습니다.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { maxWidth: 1100, margin: '0 auto', padding: '40px 20px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 700 },
  actions: { display: 'flex', gap: 12, alignItems: 'center' },
  link: { color: '#666', textDecoration: 'none', fontSize: 14 },
  primaryButton: { padding: '8px 16px', background: '#1a1a1a', color: '#fff', textDecoration: 'none', borderRadius: 8, fontSize: 14 },
  logoutButton: { padding: '8px 16px', background: 'transparent', color: '#666', border: '1px solid #ddd', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  table: { width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid #e5e5e5', borderRadius: 8, overflow: 'hidden' },
  th: { padding: 14, textAlign: 'left', background: '#f5f5f5', fontSize: 13, fontWeight: 600 },
  td: { padding: 14, borderTop: '1px solid #eee', fontSize: 14 },
  badge: { padding: '2px 8px', borderRadius: 4, color: '#fff', fontSize: 12 },
  editButton: { padding: '6px 12px', marginRight: 6, background: '#fff', border: '1px solid #ddd', borderRadius: 6, textDecoration: 'none', color: '#333', fontSize: 13 },
  deleteButton: { padding: '6px 12px', background: '#fff', border: '1px solid #d32f2f', color: '#d32f2f', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
};