import { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { isLoggedIn, saveUser } from '../utils/auth';
import { api } from '../services/api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  // Already logged in → skip to home
  if (isLoggedIn()) return <Navigate to="/home" replace />;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // Basic client-side validation
    if (!username.trim()) return setError('Username is required.');
    if (!password.trim()) return setError('Password is required.');

    setLoading(true);
    try {
      const data = await api.login(username.trim(), password.trim());
      // Save user in localStorage on success
      saveUser(data.user);
      navigate('/home');
    } catch (err) {
      // Show the error message returned by the backend
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Login</h2>

      <form
        onSubmit={handleLogin}
        style={{ display: 'inline-block', textAlign: 'left', marginTop: '1rem', minWidth: '280px' }}
      >
        {/* Error banner */}
        {error && (
          <div style={{
            background: '#fee2e2', border: '1px solid #f87171', borderRadius: '6px',
            padding: '0.6rem 1rem', marginBottom: '1rem', color: '#b91c1c', fontSize: '0.9rem',
          }}>
            ⚠️ {error}
          </div>
        )}

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            style={{ padding: '0.5rem', width: '100%', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <div style={{ marginBottom: '1.2rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={{ padding: '0.5rem', width: '100%', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ padding: '0.6rem 1rem', width: '100%', cursor: 'pointer', borderRadius: '4px', border: 'none', background: '#6c63ff', color: '#fff', fontWeight: 700, fontSize: '1rem' }}
        >
          {loading ? 'Logging in…' : 'Log In'}
        </button>
      </form>

      <p style={{ marginTop: '1.5rem' }}>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}
