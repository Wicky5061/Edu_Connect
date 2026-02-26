import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { webinars } from '../data';

const sideItems = [
  { id: 'overview', icon: '🏠', label: 'Overview' },
  { id: 'webinars', icon: '🎥', label: 'My Webinars' },
  { id: 'recordings', icon: '🎬', label: 'Recordings' },
  { id: 'certificates', icon: '📜', label: 'Certificates' },
  { id: 'profile', icon: '👤', label: 'Profile' },
];

export default function UserDashboard() {
  const [active, setActive] = useState('overview');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) { navigate('/login'); return null; }

  const myWebinars = webinars.filter(w => [1, 2, 4].includes(w.id));
  const upcoming = myWebinars.filter(w => w.status === 'upcoming');
  const completed = myWebinars.filter(w => w.status === 'completed');

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid var(--border)', marginBottom: 12 }}>
          <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Edu<span style={{ color: 'var(--accent)' }}>Connect</span></div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>Student Portal</div>
        </div>
        {sideItems.map(item => (
          <button key={item.id} className={`sidebar-item ${active === item.id ? 'active' : ''}`} onClick={() => setActive(item.id)}>
            <span className="sidebar-icon">{item.icon}</span> {item.label}
          </button>
        ))}
        <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, padding: '0 12px' }}>
          <button className="sidebar-item" onClick={() => { logout(); navigate('/'); }} style={{ color: 'var(--accent2)' }}>
            <span className="sidebar-icon">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        {active === 'overview' && (
          <>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800 }}>Welcome back, {user.name}! 👋</h1>
              <p style={{ color: 'var(--text2)', marginTop: 4 }}>Here's your learning progress</p>
            </div>
            <div className="stats-grid">
              {[['3', 'Webinars Joined', '🎥'], ['2', 'Completed', '✅'], ['1', 'Upcoming', '📅'], ['2', 'Certificates', '📜']].map(([val, label, icon]) => (
                <div key={label} className="card stat-card">
                  <div className="stat-icon">{icon}</div>
                  <div className="stat-value">{val}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
            <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Upcoming Sessions</h2>
            {upcoming.length === 0 ? <p style={{ color: 'var(--text2)' }}>No upcoming sessions.</p> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {upcoming.map(w => (
                  <div key={w.id} className="card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                    <img src={w.image} alt={w.title} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 8 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, marginBottom: 4 }}>{w.title}</div>
                      <div style={{ color: 'var(--text2)', fontSize: 13 }}>📅 {w.date} • {w.time} • {w.duration}</div>
                    </div>
                    <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: 13 }} onClick={() => navigate(`/live/${w.id}`)}>
                      🔴 Join
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {active === 'webinars' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>My Webinars</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {myWebinars.map(w => (
                <div key={w.id} className="card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                  <img src={w.image} alt={w.title} style={{ width: 100, height: 70, objectFit: 'cover', borderRadius: 8 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, marginBottom: 4 }}>{w.title}</div>
                    <div style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 8 }}>👤 {w.instructor} • 📅 {w.date}</div>
                    <span className={`badge ${w.status === 'completed' ? 'badge-green' : 'badge-blue'}`}>
                      {w.status === 'completed' ? '✅ Completed' : '📅 Upcoming'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {w.status === 'completed' ? (
                      <button className="btn btn-outline" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => navigate(`/live/${w.id}`)}>🎬 Recording</button>
                    ) : (
                      <button className="btn btn-primary" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => navigate(`/live/${w.id}`)}>🔴 Join</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {active === 'recordings' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>Recordings & Materials</h1>
            {completed.length === 0 ? <p style={{ color: 'var(--text2)' }}>No recordings yet.</p> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {completed.map(w => (
                  <div key={w.id} className="card" style={{ padding: 24 }}>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
                      <img src={w.image} alt={w.title} style={{ width: 100, height: 70, objectFit: 'cover', borderRadius: 8 }} />
                      <div>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>{w.title}</div>
                        <div style={{ color: 'var(--text2)', fontSize: 13 }}>👤 {w.instructor}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: 13 }} onClick={() => navigate(`/live/${w.id}`)}>▶ Watch Recording</button>
                      {w.resources.map(r => (
                        <button key={r} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: 13 }}>📄 {r}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {active === 'certificates' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>My Certificates</h1>
            <div className="grid-2">
              {completed.map(w => (
                <div key={w.id} className="card" style={{ padding: 32, textAlign: 'center', background: 'linear-gradient(135deg, var(--card), var(--bg3))' }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>📜</div>
                  <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Certificate of Completion</div>
                  <div style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: 4 }}>{w.title}</div>
                  <div style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 20 }}>Completed on {w.date}</div>
                  <button className="btn btn-primary" style={{ fontSize: 13, padding: '8px 20px' }}>Download PDF</button>
                </div>
              ))}
            </div>
          </>
        )}

        {active === 'profile' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>My Profile</h1>
            <div className="card" style={{ padding: 32, maxWidth: 500 }}>
              <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 32 }}>
                <div style={{ width: 72, height: 72, borderRadius: 16, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800 }}>
                  {user.name?.[0] || 'U'}
                </div>
                <div>
                  <div style={{ fontFamily: 'Syne', fontSize: 22, fontWeight: 800 }}>{user.name}</div>
                  <div style={{ color: 'var(--text2)' }}>{user.email}</div>
                  <span className="badge badge-purple" style={{ marginTop: 6 }}>Student</span>
                </div>
              </div>
              <div className="form-group"><label>Full Name</label><input defaultValue={user.name} /></div>
              <div className="form-group"><label>Email</label><input defaultValue={user.email} type="email" /></div>
              <div className="form-group"><label>Bio</label><textarea rows={3} placeholder="Tell us about yourself..." /></div>
              <button className="btn btn-primary">Save Changes</button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
