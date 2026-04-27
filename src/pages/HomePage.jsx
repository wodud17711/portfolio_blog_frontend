import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectApi } from '../api/projectApi';

export default function HomePage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectApi.getProjects().then((data) => {
      setProjects(data.content);
      setLoading(false);
    });
  }, []);

  if (loading) return <div style={styles.center}>로딩 중...</div>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>My Portfolio</h1>
        <p style={styles.subtitle}>프로젝트 모음</p>
      </header>

      <div style={styles.grid}>
        {projects.map((p) => (
          <Link key={p.id} to={`/projects/${p.id}`} style={styles.card}>
            {p.thumbnailUrl && (
              <img src={p.thumbnailUrl} alt={p.title} style={styles.thumbnail} />
            )}
            <div style={styles.cardBody}>
              <h2 style={styles.cardTitle}>{p.title}</h2>
              <p style={styles.cardSummary}>{p.summary}</p>
              <div style={styles.tags}>
                {p.tags.map((tag) => (
                  <span key={tag} style={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {projects.length === 0 && (
        <div style={styles.center}>등록된 프로젝트가 없습니다.</div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 1100, margin: '0 auto', padding: '40px 20px' },
  header: { marginBottom: 50, textAlign: 'center' },
  title: { fontSize: 42, fontWeight: 700, marginBottom: 10, color: '#1a1a1a' },
  subtitle: { fontSize: 18, color: '#666' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 },
  card: {
    border: '1px solid #e5e5e5', borderRadius: 12, overflow: 'hidden',
    textDecoration: 'none', color: 'inherit', background: '#fff',
  },
  thumbnail: { width: '100%', height: 200, objectFit: 'cover', display: 'block' },
  cardBody: { padding: 20 },
  cardTitle: { fontSize: 20, fontWeight: 600, marginBottom: 8 },
  cardSummary: { fontSize: 14, color: '#555', marginBottom: 12, lineHeight: 1.5 },
  tags: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  tag: {
    fontSize: 12, padding: '4px 10px', background: '#f0f0f0',
    borderRadius: 12, color: '#444',
  },
  center: { textAlign: 'center', padding: 60, color: '#999' },
};