import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { projectApi } from '../api/projectApi';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    projectApi.getProject(id).then(setProject);
  }, [id]);

  if (!project) return <div style={{ padding: 60, textAlign: 'center' }}>로딩 중...</div>;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.back}>← 목록으로</Link>

      <h1 style={styles.title}>{project.title}</h1>
      <p style={styles.summary}>{project.summary}</p>

      <div style={styles.tags}>
        {project.tags.map((t) => <span key={t} style={styles.tag}>{t}</span>)}
      </div>

      <div style={styles.links}>
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" style={styles.link}>GitHub</a>}
        {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" style={styles.link}>Demo</a>}
      </div>

      {project.thumbnailUrl && (
        <img src={project.thumbnailUrl} alt={project.title} style={styles.thumbnail} />
      )}

      <article style={styles.content}>
        <ReactMarkdown>{project.content}</ReactMarkdown>
      </article>
    </div>
  );
}

const styles = {
  container: { maxWidth: 800, margin: '0 auto', padding: '40px 20px' },
  back: { color: '#666', textDecoration: 'none', fontSize: 14 },
  title: { fontSize: 36, fontWeight: 700, marginTop: 20, marginBottom: 10 },
  summary: { fontSize: 18, color: '#555', marginBottom: 20 },
  tags: { display: 'flex', gap: 8, marginBottom: 20 },
  tag: { padding: '4px 12px', background: '#f0f0f0', borderRadius: 12, fontSize: 13 },
  links: { display: 'flex', gap: 12, marginBottom: 30 },
  link: { padding: '8px 16px', border: '1px solid #ddd', borderRadius: 8, textDecoration: 'none', color: '#333' },
  thumbnail: { width: '100%', borderRadius: 12, marginBottom: 30 },
  content: { lineHeight: 1.8, fontSize: 16, color: '#222' },
};