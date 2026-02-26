import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    login(email, password, role);
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" />
      <div className="auth-card">
        <div className="auth-logo">Edu<span>Connect</span></div>
        <p className="auth-sub">Welcome back! Sign in to continue learning.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div style={{ marginBottom: 24 }}>
          <label>Sign in as</label>
          <div className="role-selector">
            <button className={`role-btn ${role === 'user' ? 'active' : ''}`} onClick={() => setRole('user')}>
              <span className="role-icon">👤</span> Student
            </button>
            <button className={`role-btn ${role === 'admin' ? 'active' : ''}`} onClick={() => setRole('admin')}>
              <span className="role-icon">🛡️</span> Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 16, marginTop: 8 }}>
            Sign In →
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text2)', fontSize: 14 }}>
          Don't have an account? <Link to="/signup" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign up</Link>
        </p>

        <div style={{ marginTop: 20, padding: 16, background: 'var(--bg3)', borderRadius: 10, fontSize: 13, color: 'var(--text2)' }}>
          <strong style={{ color: 'var(--text)' }}>Demo:</strong> Use any email & password. Select Admin for admin dashboard.
        </div>
      </div>
    </div>
  );
}

export function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) { setError('Please fill in all fields.'); return; }
    signup(name, email, password, role);
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" />
      <div className="auth-card">
        <div className="auth-logo">Edu<span>Connect</span></div>
        <p className="auth-sub">Create your account and start learning today.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div style={{ marginBottom: 24 }}>
          <label>Join as</label>
          <div className="role-selector">
            <button className={`role-btn ${role === 'user' ? 'active' : ''}`} onClick={() => setRole('user')}>
              <span className="role-icon">👤</span> Student
            </button>
            <button className={`role-btn ${role === 'admin' ? 'active' : ''}`} onClick={() => setRole('admin')}>
              <span className="role-icon">🛡️</span> Admin / Host
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Create a strong password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 16, marginTop: 8 }}>
            Create Account →
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text2)', fontSize: 14 }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
