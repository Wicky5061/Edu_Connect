import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { webinars as initialWebinars, registrations } from '../data';

const sideItems = [
  { id: 'overview', icon: '📊', label: 'Overview' },
  { id: 'webinars', icon: '🎥', label: 'Manage Webinars' },
  { id: 'schedule', icon: '➕', label: 'Schedule Webinar' },
  { id: 'registrations', icon: '👥', label: 'Registrations' },
  { id: 'resources', icon: '📁', label: 'Upload Resources' },
];

export default function AdminDashboard() {
  const [active, setActive] = useState('overview');
  const [webinars, setWebinars] = useState(initialWebinars);
  const [form, setForm] = useState({ title: '', instructor: '', category: 'Technology', level: 'Beginner', date: '', time: '', duration: '', price: '', seats: '', description: '' });
  const [formSuccess, setFormSuccess] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role !== 'admin') { navigate('/login'); return null; }

  const handleSchedule = (e) => {
    e.preventDefault();
    const newWebinar = {
      id: webinars.length + 1,
      ...form,
      price: parseFloat(form.price) || 0,
      seats: parseInt(form.seats) || 50,
      registered: 0,
      instructorAvatar: form.instructor.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop',
      tags: [form.category],
      status: 'upcoming',
      recording: null,
      resources: []
    };
    setWebinars(prev => [...prev, newWebinar]);
    setForm({ title: '', instructor: '', category: 'Technology', level: 'Beginner', date: '', time: '', duration: '', price: '', seats: '', description: '' });
    setFormSuccess(true);
    setTimeout(() => setFormSuccess(false), 3000);
  };

  const deleteWebinar = (id) => setWebinars(prev => prev.filter(w => w.id !== id));

  return (
    <div className="layout">
      <aside className="sidebar">
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid var(--border)', marginBottom: 12 }}>
          <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Edu<span style={{ color: 'var(--accent)' }}>Connect</span></div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>Admin Panel</div>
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

      <main className="main-content">
        {active === 'overview' && (
          <>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800 }}>Admin Dashboard</h1>
              <p style={{ color: 'var(--text2)', marginTop: 4 }}>Manage your platform</p>
            </div>
            <div className="stats-grid">
              {[
                [webinars.length, 'Total Webinars', '🎥'],
                [registrations.length, 'Total Registrations', '👥'],
                [webinars.filter(w => w.status === 'upcoming').length, 'Upcoming', '📅'],
                [webinars.filter(w => w.status === 'completed').length, 'Completed', '✅'],
              ].map(([val, label, icon]) => (
                <div key={label} className="card stat-card">
                  <div className="stat-icon">{icon}</div>
                  <div className="stat-value">{val}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
            <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>All Webinars</h2>
            <div className="card table-wrapper">
              <table>
                <thead><tr>
                  <th>Title</th><th>Instructor</th><th>Date</th><th>Registered</th><th>Status</th><th>Actions</th>
                </tr></thead>
                <tbody>
                  {webinars.map(w => (
                    <tr key={w.id}>
                      <td style={{ fontWeight: 600 }}>{w.title}</td>
                      <td style={{ color: 'var(--text2)' }}>{w.instructor}</td>
                      <td style={{ color: 'var(--text2)' }}>{w.date}</td>
                      <td><span style={{ fontWeight: 600 }}>{w.registered}</span><span style={{ color: 'var(--text3)' }}>/{w.seats}</span></td>
                      <td><span className={`badge ${w.status === 'completed' ? 'badge-green' : 'badge-blue'}`}>{w.status}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => navigate(`/webinars/${w.id}`)}>View</button>
                          <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => deleteWebinar(w.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {active === 'schedule' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>Schedule a Webinar</h1>
            {formSuccess && <div className="alert alert-success">🎉 Webinar scheduled successfully!</div>}
            <div className="card" style={{ padding: 32, maxWidth: 680 }}>
              <form onSubmit={handleSchedule}>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Webinar Title *</label>
                    <input placeholder="e.g., Intro to React" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Instructor Name *</label>
                    <input placeholder="e.g., Dr. John Smith" value={form.instructor} onChange={e => setForm({...form, instructor: e.target.value})} required />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Category</label>
                    <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                      {['Technology','Development','Marketing','Design','Data Science','Business'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Level</label>
                    <select value={form.level} onChange={e => setForm({...form, level: e.target.value})}>
                      {['Beginner','Intermediate','Advanced'].map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Date *</label>
                    <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Time *</label>
                    <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Duration (e.g., 2 hours)</label>
                    <input placeholder="2 hours" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Max Seats</label>
                    <input type="number" placeholder="100" value={form.seats} onChange={e => setForm({...form, seats: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Price (0 for free)</label>
                  <input type="number" step="0.01" placeholder="29.99" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea rows={4} placeholder="Describe what attendees will learn..." value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 32px', fontSize: 16 }}>
                  📅 Schedule Webinar
                </button>
              </form>
            </div>
          </>
        )}

        {active === 'registrations' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>Manage Registrations</h1>
            <div className="card table-wrapper">
              <table>
                <thead><tr>
                  <th>Name</th><th>Email</th><th>Webinar</th><th>Registered On</th><th>Status</th><th>Action</th>
                </tr></thead>
                <tbody>
                  {registrations.map(r => (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 600 }}>{r.user}</td>
                      <td style={{ color: 'var(--text2)' }}>{r.email}</td>
                      <td style={{ color: 'var(--text2)', fontSize: 13 }}>{r.webinar}</td>
                      <td style={{ color: 'var(--text2)' }}>{r.date}</td>
                      <td>
                        <span className={`badge ${r.status === 'confirmed' ? 'badge-green' : 'badge-orange'}`}>
                          {r.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 12 }}>
                          {r.status === 'confirmed' ? 'Revoke' : 'Approve'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {active === 'webinars' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>Manage Webinars</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {webinars.map(w => (
                <div key={w.id} className="card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                  <img src={w.image} alt={w.title} style={{ width: 100, height: 70, objectFit: 'cover', borderRadius: 8 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, marginBottom: 4 }}>{w.title}</div>
                    <div style={{ color: 'var(--text2)', fontSize: 13 }}>👤 {w.instructor} • 📅 {w.date} • 👥 {w.registered}/{w.seats}</div>
                    <div style={{ marginTop: 8 }}>
                      <span className={`badge ${w.status === 'completed' ? 'badge-green' : 'badge-blue'}`}>{w.status}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-outline" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => navigate(`/webinars/${w.id}`)}>View</button>
                    <button className="btn btn-primary" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => navigate(`/live/${w.id}`)}>🔴 Live</button>
                    <button className="btn btn-danger" style={{ padding: '8px 14px', fontSize: 13 }} onClick={() => deleteWebinar(w.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {active === 'resources' && (
          <>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 28 }}>Upload Post-Event Resources</h1>
            {uploadSuccess && <div className="alert alert-success">✅ {uploadSuccess}</div>}
            <div className="card" style={{ padding: 32, maxWidth: 600 }}>
              <div className="form-group">
                <label>Select Webinar</label>
                <select>
                  {webinars.filter(w => w.status === 'completed').map(w => (
                    <option key={w.id} value={w.id}>{w.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Resource Type</label>
                <select><option>Slides (PDF)</option><option>Recording (MP4)</option><option>Notes (PDF)</option><option>Code/Files (ZIP)</option></select>
              </div>
              <div className="form-group">
                <label>Upload File</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 12, padding: 40, textAlign: 'center', cursor: 'pointer', transition: 'border 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>📂</div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>Drop files here or click to browse</div>
                  <div style={{ color: 'var(--text3)', fontSize: 13 }}>PDF, MP4, ZIP up to 500MB</div>
                </div>
              </div>
              <div className="form-group">
                <label>Or paste a URL (YouTube, Drive, etc.)</label>
                <input placeholder="https://youtube.com/..." />
              </div>
              <button className="btn btn-primary" style={{ padding: '12px 32px', fontSize: 15 }} onClick={() => { setUploadSuccess('Resource uploaded successfully!'); setTimeout(() => setUploadSuccess(''), 3000); }}>
                📤 Upload Resource
              </button>
            </div>

            <div style={{ marginTop: 40 }}>
              <h2 style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Existing Resources</h2>
              <div className="card table-wrapper">
                <table>
                  <thead><tr><th>Webinar</th><th>Resource</th><th>Type</th><th>Action</th></tr></thead>
                  <tbody>
                    {webinars.filter(w => w.resources.length > 0).flatMap(w => w.resources.map(r => (
                      <tr key={`${w.id}-${r}`}>
                        <td style={{ fontWeight: 600 }}>{w.title}</td>
                        <td style={{ color: 'var(--text2)' }}>📄 {r}</td>
                        <td><span className="badge badge-purple">{r.split('.').pop().toUpperCase()}</span></td>
                        <td><button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: 12 }}>Delete</button></td>
                      </tr>
                    )))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
