import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { webinars, userWebinars } from '../data';
import { useAuth } from '../AuthContext';

export default function WebinarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const webinar = webinars.find(w => w.id === parseInt(id));
  const [registered, setRegistered] = useState(userWebinars.includes(parseInt(id)));
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!webinar) return (
    <div className="page-wrapper" style={{ textAlign: 'center', padding: '120px 40px' }}>
      <h2>Webinar not found</h2>
      <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/webinars')}>Browse Webinars</button>
    </div>
  );

  const pct = Math.round((webinar.registered / webinar.seats) * 100);

  const handleRegister = () => {
    if (!user) { navigate('/login'); return; }
    if (webinar.status === 'completed') { navigate(`/live/${webinar.id}`); return; }
    setShowModal(true);
  };

  const confirmRegister = () => {
    setRegistered(true);
    setShowModal(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="page-wrapper" style={{ padding: '100px 40px 60px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <button onClick={() => navigate('/webinars')} className="btn btn-outline" style={{ marginBottom: 28, padding: '8px 16px', fontSize: 14 }}>
          ← Back to Browse
        </button>

        {success && <div className="alert alert-success">🎉 Successfully registered! See you at the session.</div>}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32 }}>
          {/* Left */}
          <div>
            <img src={webinar.image} alt={webinar.title} style={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 16, marginBottom: 28, border: '1px solid var(--border)' }} />
            <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
              <span className="badge badge-purple">{webinar.category}</span>
              <span className={`badge ${webinar.level === 'Beginner' ? 'badge-green' : webinar.level === 'Advanced' ? 'badge-red' : 'badge-blue'}`}>{webinar.level}</span>
              {webinar.status === 'completed' && <span className="badge badge-orange">Completed</span>}
            </div>
            <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 16 }}>{webinar.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>
                {webinar.instructorAvatar}
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{webinar.instructor}</div>
                <div style={{ color: 'var(--text2)', fontSize: 13 }}>Expert Instructor</div>
              </div>
            </div>
            <p style={{ color: 'var(--text2)', lineHeight: 1.8, fontSize: 16, marginBottom: 28 }}>{webinar.description}</p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
              {webinar.tags.map(tag => (
                <span key={tag} style={{ padding: '6px 14px', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 20, fontSize: 13, color: 'var(--text2)' }}>#{tag}</span>
              ))}
            </div>

            {webinar.status === 'completed' && webinar.resources.length > 0 && (
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>📁 Post-Event Resources</h3>
                {webinar.resources.map(r => (
                  <div key={r} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--text2)', fontSize: 14 }}>📄 {r}</span>
                    <button className="btn btn-outline" style={{ padding: '6px 14px', fontSize: 13 }}>Download</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right - booking card */}
          <div>
            <div className="card" style={{ padding: 28, position: 'sticky', top: 88 }}>
              <div style={{ fontSize: 36, fontFamily: 'Syne', fontWeight: 800, color: 'var(--accent)', marginBottom: 4 }}>
                {webinar.price === 0 ? 'Free' : `$${webinar.price}`}
              </div>
              {webinar.price > 0 && <div style={{ color: 'var(--text3)', fontSize: 13, marginBottom: 20 }}>One-time payment</div>}

              <div style={{ margin: '20px 0' }}>
                {[['📅', 'Date', webinar.date], ['🕐', 'Time', webinar.time], ['⏱', 'Duration', webinar.duration], ['👥', 'Seats', `${webinar.registered}/${webinar.seats} registered`]].map(([icon, label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                    <span style={{ color: 'var(--text2)' }}>{icon} {label}</span>
                    <span style={{ fontWeight: 600 }}>{val}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, color: 'var(--text2)' }}>
                  <span>Seats filled</span><span>{pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 90 ? 'var(--accent2)' : 'var(--accent)' }} />
                </div>
                {pct >= 90 && <p style={{ color: 'var(--accent2)', fontSize: 12, marginTop: 6 }}>⚠️ Filling up fast!</p>}
              </div>

              {webinar.status === 'completed' ? (
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }} onClick={() => navigate(`/live/${webinar.id}`)}>
                  🎬 Watch Recording
                </button>
              ) : registered ? (
                <div>
                  <div className="alert alert-success" style={{ textAlign: 'center' }}>✅ You're registered!</div>
                  <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }} onClick={() => navigate(`/live/${webinar.id}`)}>
                    🔴 Join Live Session
                  </button>
                </div>
              ) : (
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 16 }} onClick={handleRegister}>
                  Register Now →
                </button>
              )}

              <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text3)', marginTop: 12 }}>
                {webinar.price === 0 ? '✅ No payment required' : '🔒 Secure payment • 30-day refund'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Register Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            <div className="modal-title">Confirm Registration</div>
            <p className="modal-sub">You're registering for:</p>
            <div className="card" style={{ padding: 16, marginBottom: 24 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>{webinar.title}</div>
              <div style={{ color: 'var(--text2)', fontSize: 14 }}>📅 {webinar.date} • {webinar.time}</div>
              <div style={{ color: 'var(--accent)', fontWeight: 800, fontFamily: 'Syne', marginTop: 8 }}>
                {webinar.price === 0 ? 'Free' : `$${webinar.price}`}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={confirmRegister}>Confirm →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
