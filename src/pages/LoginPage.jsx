import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/authApi';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await authApi.login(username, password);
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('username', data.username);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || '로그인 실패');
    }
  };

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>관리자 로그인</h2>
        <input
          type="text"
          placeholder="아이디"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        {error && <div style={styles.error}>{error}</div>}
        <button type="submit" style={styles.button}>로그인</button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: 20 },
  form: { display: 'flex', flexDirection: 'column', gap: 16, width: '100%', maxWidth: 360, padding: 32, background: '#fff', borderRadius: 12, border: '1px solid #e5e5e5' },
  title: { margin: 0, marginBottom: 8, fontSize: 24, textAlign: 'center' },
  input: { padding: '12px 14px', fontSize: 14, border: '1px solid #ddd', borderRadius: 8, outline: 'none' },
  button: { padding: '12px', fontSize: 15, fontWeight: 600, background: '#1a1a1a', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' },
  error: { color: '#d32f2f', fontSize: 13, textAlign: 'center' },
};