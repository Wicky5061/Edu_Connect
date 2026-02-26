import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">Edu<span>Connect</span></Link>
      <div className="navbar-links">
        <Link to="/webinars">Browse</Link>
        {user && <Link to={user.role === 'admin' ? '/admin' : '/dashboard'}>Dashboard</Link>}
        {!user && <Link to="/webinars">Webinars</Link>}
      </div>
      <div className="navbar-actions">
        {user ? (
          <>
            <span style={{ color: 'var(--text2)', fontSize: 14, marginRight: 4 }}>
              {user.role === 'admin' ? '🛡️' : '👤'} {user.name}
            </span>
            <button className="btn btn-outline" style={{ padding: '8px 18px', fontSize: 14 }} onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login"><button className="btn btn-outline" style={{ padding: '8px 18px', fontSize: 14 }}>Login</button></Link>
            <Link to="/signup"><button className="btn btn-primary" style={{ padding: '8px 18px', fontSize: 14 }}>Sign Up</button></Link>
          </>
        )}
      </div>
    </nav>
  );
}
