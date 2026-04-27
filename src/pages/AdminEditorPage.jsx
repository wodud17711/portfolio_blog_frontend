import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { projectApi } from '../api/projectApi';

export default function AdminEditorPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    summary: '',
    content: '',
    thumbnailUrl: '',
    githubUrl: '',
    demoUrl: '',
    status: 'DRAFT',
    tagNames: [],
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (isEdit) {
      projectApi.getProjectForAdmin(id).then((data) => {
        setForm({
          title: data.title || '',
          summary: data.summary || '',
          content: data.content || '',
          thumbnailUrl: data.thumbnailUrl || '',
          githubUrl: data.githubUrl || '',
          demoUrl: data.demoUrl || '',
          status: data.status || 'DRAFT',
          tagNames: data.tags || [],
        });
      });
    }
  }, [id, isEdit]);

  const update = (key, value) => setForm({ ...form, [key]: value });

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (!trimmed) return;
    if (form.tagNames.includes(trimmed)) {
      setTagInput('');
      return;
    }
    setForm({ ...form, tagNames: [...form.tagNames, trimmed] });
    setTagInput('');
  };

  const removeTag = (tag) => {
    setForm({ ...form, tagNames: form.tagNames.filter((t) => t !== tag) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await projectApi.updateProject(id, form);
      } else {
        await projectApi.createProject(form);
      }
      navigate('/admin');
    } catch (err) {
      alert('저장 실패: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={styles.container}>
      <Link to="/admin" style={styles.back}>← 목록으로</Link>
      <h1 style={styles.title}>{isEdit ? '프로젝트 수정' : '새 프로젝트'}</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <Field label="제목 *">
          <input value={form.title} onChange={(e) => update('title', e.target.value)} style={styles.input} required />
        </Field>

        <Field label="요약">
          <input value={form.summary} onChange={(e) => update('summary', e.target.value)} style={styles.input} />
        </Field>

        <Field label="본문 (마크다운)">
          <textarea
            value={form.content}
            onChange={(e) => update('content', e.target.value)}
            style={{ ...styles.input, minHeight: 300, fontFamily: 'monospace' }}
            placeholder="# 제목&#10;&#10;**굵게** _기울임_&#10;&#10;- 항목1&#10;- 항목2"
          />
        </Field>

        <Field label="썸네일 URL">
          <input value={form.thumbnailUrl} onChange={(e) => update('thumbnailUrl', e.target.value)} style={styles.input} placeholder="https://..." />
        </Field>

        <Field label="GitHub URL">
          <input value={form.githubUrl} onChange={(e) => update('githubUrl', e.target.value)} style={styles.input} />
        </Field>

        <Field label="Demo URL">
          <input value={form.demoUrl} onChange={(e) => update('demoUrl', e.target.value)} style={styles.input} />
        </Field>

        <Field label="태그">
          <div>
            <div style={styles.tagList}>
              {form.tagNames.map((t) => (
                <span key={t} style={styles.tag}>
                  {t}
                  <button type="button" onClick={() => removeTag(t)} style={styles.tagRemove}>×</button>
                </span>
              ))}
            </div>
            <div style={styles.tagInputWrap}>
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
                style={styles.input}
                placeholder="태그 입력 후 Enter"
              />
              <button type="button" onClick={addTag} style={styles.addButton}>추가</button>
            </div>
          </div>
        </Field>

        <Field label="상태">
          <select value={form.status} onChange={(e) => update('status', e.target.value)} style={styles.input}>
            <option value="DRAFT">초안</option>
            <option value="PUBLISHED">공개</option>
            <option value="ARCHIVED">보관</option>
          </select>
        </Field>

        <button type="submit" style={styles.submit}>
          {isEdit ? '수정 저장' : '생성'}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: '#444' }}>{label}</label>
      {children}
    </div>
  );
}

const styles = {
  container: { maxWidth: 800, margin: '0 auto', padding: '40px 20px' },
  back: { color: '#666', textDecoration: 'none', fontSize: 14 },
  title: { fontSize: 28, fontWeight: 700, marginTop: 16, marginBottom: 30 },
  form: { display: 'flex', flexDirection: 'column', gap: 20 },
  input: { padding: '10px 12px', fontSize: 14, border: '1px solid #ddd', borderRadius: 6, outline: 'none', width: '100%' },
  tagList: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  tag: { display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', background: '#eef', borderRadius: 12, fontSize: 13 },
  tagRemove: { background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#666', padding: 0, lineHeight: 1 },
  tagInputWrap: { display: 'flex', gap: 8 },
  addButton: { padding: '0 16px', background: '#fff', border: '1px solid #ddd', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
  submit: { padding: '12px', background: '#1a1a1a', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 15, fontWeight: 600, marginTop: 10 },
};