import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function WebinarCard({ webinar }) {
  const navigate = useNavigate();
  const pct = Math.round((webinar.registered / webinar.seats) * 100);
  const levelColor = { Beginner: 'badge-green', Intermediate: 'badge-blue', Advanced: 'badge-red' };

  return (
    <div className="card webinar-card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/webinars/${webinar.id}`)}>
      <div style={{ position: 'relative' }}>
        <img src={webinar.image} alt={webinar.title} />
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span className={`badge ${levelColor[webinar.level] || 'badge-purple'}`}>{webinar.level}</span>
        </div>
        {webinar.status === 'completed' && (
          <div style={{ position: 'absolute', top: 12, right: 12 }}>
            <span className="badge badge-purple">Completed</span>
          </div>
        )}
        {webinar.price === 0 && (
          <div style={{ position: 'absolute', top: webinar.status === 'completed' ? 44 : 12, right: 12 }}>
            <span className="badge badge-green">FREE</span>
          </div>
        )}
      </div>
      <div className="webinar-card-body">
        <span style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{webinar.category}</span>
        <div className="webinar-card-title">{webinar.title}</div>
        <div className="webinar-card-meta">
          <span>👤 {webinar.instructor}</span>
          <span>📅 {webinar.date}</span>
          <span>⏱ {webinar.duration}</span>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13, color: 'var(--text2)' }}>
            <span>{webinar.registered}/{webinar.seats} registered</span>
            <span>{pct}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 90 ? 'var(--accent2)' : 'var(--accent)' }} />
          </div>
        </div>
        <div className="webinar-card-footer">
          <span className="price">{webinar.price === 0 ? 'Free' : `$${webinar.price}`}</span>
          <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: 13 }}
            onClick={e => { e.stopPropagation(); navigate(`/webinars/${webinar.id}`); }}>
            {webinar.status === 'completed' ? 'View Recording' : 'Register'}
          </button>
        </div>
      </div>
    </div>
  );
}
