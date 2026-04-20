import { useNavigate } from 'react-router-dom';
import { getUser, removeUser } from '../utils/auth';

export default function Header() {
  const navigate = useNavigate();
  const user = getUser(); // null when not logged in

  const handleLogout = () => {
    removeUser();           // clear localStorage
    navigate('/login');     // redirect to login page
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">Price<span>Hawk</span> <span className="logo-emoji">🦅</span></div>
        <nav className="header-nav">
          <a href="#" className="nav-link">Trending</a>
          <a href="#" className="nav-link">Alerts</a>
          <a href="#" className="nav-link">History</a>

          {/* Show user info + logout only when logged in */}
          {user && (
            <>
              <span className="nav-link" style={{ opacity: 0.6, cursor: 'default' }}>
                👤 {user.username}
              </span>
              <button
                onClick={handleLogout}
                className="nav-link"
                style={{
                  background: 'none',
                  border: '1px solid rgba(255,255,255,0.25)',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  padding: '4px 12px',
                  color: 'inherit',
                  fontSize: 'inherit',
                }}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}