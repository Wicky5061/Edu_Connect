import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import WebinarCard from '../components/WebinarCard';
import { webinars } from '../data';

export default function Landing() {
  const navigate = useNavigate();
  const featured = webinars.slice(0, 3);

  const features = [
    { icon: '🎥', title: 'Live & Interactive', desc: 'Engage with instructors in real-time sessions with Q&A, polls, and live chat.' },
    { icon: '🏆', title: 'Expert Instructors', desc: 'Learn from industry leaders with decades of combined experience across all fields.' },
    { icon: '📜', title: 'Certificates', desc: 'Earn verified certificates upon completion to showcase your skills and achievements.' },
    { icon: '🎬', title: 'Session Recordings', desc: 'Access recordings and materials after each session — learn at your own pace.' },
    { icon: '🌐', title: 'Global Community', desc: 'Connect with learners from around the world and build a powerful professional network.' },
    { icon: '💰', title: 'Affordable Pricing', desc: 'Access premium education at a fraction of traditional course costs. Many sessions are free.' },
  ];

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-tag">
            <span style={{ width: 8, height: 8, background: 'var(--accent3)', borderRadius: '50%', display: 'inline-block' }} />
            Live sessions happening now
          </div>
          <h1>Learn from<br /><span>Industry Experts</span><br />Anywhere, Anytime</h1>
          <p>Join interactive webinars and workshops hosted by top professionals. Gain new skills, network with peers, and accelerate your career growth.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" style={{ fontSize: 16, padding: '14px 32px' }} onClick={() => navigate('/webinars')}>
              🚀 Explore Webinars
            </button>
            <button className="btn btn-outline" style={{ fontSize: 16, padding: '14px 32px' }} onClick={() => navigate('/signup')}>
              Host a Webinar
            </button>
          </div>
          <div className="hero-stats">
            {[['5,000+', 'Active Learners'], ['120+', 'Expert Instructors'], ['300+', 'Sessions Completed'], ['98%', 'Satisfaction Rate']].map(([num, label]) => (
              <div key={label}>
                <div className="hero-stat-num">{num}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: 'var(--bg2)', padding: '80px 0' }}>
        <div className="section">
          <div className="section-header">
            <div className="section-tag">Why Choose Us</div>
            <div className="section-title">Everything You Need to Learn & Grow</div>
            <div className="section-sub">A complete platform designed for the modern learner — interactive, flexible, and results-driven.</div>
          </div>
          <div className="grid-3">
            {features.map(f => (
              <div key={f.title} className="card feature-card">
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Webinars */}
      <div className="section">
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div className="section-tag">Don't Miss Out</div>
            <div className="section-title">Upcoming Webinars</div>
          </div>
          <Link to="/webinars">
            <button className="btn btn-outline">View All →</button>
          </Link>
        </div>
        <div className="grid-3">
          {featured.map(w => <WebinarCard key={w.id} webinar={w} />)}
        </div>
      </div>

      {/* CTA */}
      <section style={{ background: 'var(--bg2)', padding: '80px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🎓</div>
          <h2 style={{ fontFamily: 'Syne', fontSize: 40, fontWeight: 800, marginBottom: 16 }}>Ready to Start Learning?</h2>
          <p style={{ color: 'var(--text2)', fontSize: 17, marginBottom: 36, lineHeight: 1.7 }}>
            Join thousands of learners and start your journey with expert-led webinars today. Your next breakthrough is one session away.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <button className="btn btn-primary" style={{ fontSize: 16, padding: '14px 32px' }} onClick={() => navigate('/signup')}>
              Get Started Free
            </button>
            <button className="btn btn-outline" style={{ fontSize: 16, padding: '14px 32px' }} onClick={() => navigate('/webinars')}>
              Browse Webinars
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '40px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Edu<span style={{ color: 'var(--accent)' }}>Connect</span></div>
        <p style={{ color: 'var(--text3)', fontSize: 14 }}>© 2025 EduConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}
