import { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { isLoggedIn } from '../utils/auth';
import { api } from '../services/api';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  // Already logged in → skip to home
  if (isLoggedIn()) return <Navigate to="/home" replace />;

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic client-side validation
    if (!username.trim()) return setError('Username is required.');
    if (!password.trim()) return setError('Password is required.');

    setLoading(true);
    try {
      await api.register(username.trim(), password.trim());
      setSuccess('Account created! Redirecting to login…');
      // Wait a moment so the user can read the success message, then redirect
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      // Show the error message returned by the backend (e.g. duplicate username)
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Create Account</h2>

      <form
        onSubmit={handleRegister}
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

        {/* Success banner */}
        {success && (
          <div style={{
            background: '#dcfce7', border: '1px solid #4ade80', borderRadius: '6px',
            padding: '0.6rem 1rem', marginBottom: '1rem', color: '#166534', fontSize: '0.9rem',
          }}>
            ✅ {success}
          </div>
        )}

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Choose a username"
            style={{ padding: '0.5rem', width: '100%', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <div style={{ marginBottom: '1.2rem' }}>
          <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Choose a password"
            style={{ padding: '0.5rem', width: '100%', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ padding: '0.6rem 1rem', width: '100%', cursor: 'pointer', borderRadius: '4px', border: 'none', background: '#6c63ff', color: '#fff', fontWeight: 700, fontSize: '1rem' }}
        >
          {loading ? 'Creating account…' : 'Register'}
        </button>
      </form>

      <p style={{ marginTop: '1.5rem' }}>
        Already have an account? <Link to="/login">Log in here</Link>
      </p>
    </div>
  );
}
