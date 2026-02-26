import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { webinars, chatMessages } from '../data';

export default function LiveSession() {
  const { id } = useParams();
  const navigate = useNavigate();
  const webinar = webinars.find(w => w.id === parseInt(id));
  const [messages, setMessages] = useState(chatMessages);
  const [newMsg, setNewMsg] = useState('');
  const [activeTab, setActiveTab] = useState('chat');
  const [qaInput, setQaInput] = useState('');
  const [questions, setQuestions] = useState([
    { id: 1, user: 'Mark T.', question: 'What tools do you recommend?', answered: false },
    { id: 2, user: 'Lisa K.', question: 'Is there homework after this session?', answered: true },
  ]);

  if (!webinar) return (
    <div style={{ textAlign: 'center', padding: 80 }}>
      <h2>Session not found</h2>
      <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/webinars')}>Browse</button>
    </div>
  );

  const isCompleted = webinar.status === 'completed';

  const sendMsg = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    setMessages(prev => [...prev, { id: prev.length + 1, user: 'You', avatar: 'YO', message: newMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setNewMsg('');
  };

  const submitQa = (e) => {
    e.preventDefault();
    if (!qaInput.trim()) return;
    setQuestions(prev => [...prev, { id: prev.length + 1, user: 'You', question: qaInput, answered: false }]);
    setQaInput('');
  };

  return (
    <div style={{ paddingTop: 68, minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Top bar */}
      <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <button className="btn btn-outline" style={{ padding: '6px 14px', fontSize: 13 }} onClick={() => navigate(-1)}>← Back</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16 }}>{webinar.title}</div>
          <div style={{ color: 'var(--text2)', fontSize: 13 }}>👤 {webinar.instructor}</div>
        </div>
        {!isCompleted && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,77,109,0.1)', border: '1px solid rgba(255,77,109,0.3)', padding: '6px 14px', borderRadius: 20 }}>
            <span className="live-dot" />
            <span style={{ color: '#ff4d6d', fontWeight: 700, fontSize: 13 }}>LIVE</span>
            <span style={{ color: 'var(--text2)', fontSize: 13 }}>• 247 watching</span>
          </div>
        )}
        {isCompleted && <span className="badge badge-purple">Recording</span>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', height: 'calc(100vh - 68px - 57px)' }}>
        {/* Video area */}
        <div style={{ background: '#000', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', background: 'linear-gradient(135deg, #0a0a0f, #1a1a2e)' }}>
            {isCompleted ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 72, marginBottom: 20 }}>🎬</div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Session Recording</h2>
                <p style={{ color: 'var(--text2)', marginBottom: 24 }}>This session has ended. Watch the recording below.</p>
                <button className="btn btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>▶ Play Recording</button>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 20px' }}>
                  {webinar.instructorAvatar}
                </div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{webinar.instructor}</h2>
                <p style={{ color: 'var(--text2)', marginBottom: 4 }}>is presenting live</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 16 }}>
                  <span className="live-dot" />
                  <span style={{ color: '#ff4d6d', fontSize: 14, fontWeight: 600 }}>Live Stream Active</span>
                </div>
                <p style={{ color: 'var(--text3)', fontSize: 13, marginTop: 20 }}>(Video stream would appear here in production)</p>
              </div>
            )}
          </div>

          {/* Controls */}
          {!isCompleted && (
            <div style={{ background: 'var(--bg2)', padding: '14px 24px', display: 'flex', gap: 12, alignItems: 'center', borderTop: '1px solid var(--border)' }}>
              {[['🎤', 'Mute'], ['📹', 'Camera'], ['🖥', 'Share'], ['✋', 'Raise Hand'], ['👍', 'React']].map(([icon, label]) => (
                <button key={label} className="btn btn-outline" style={{ padding: '8px 14px', fontSize: 13, gap: 6 }}>
                  {icon} {label}
                </button>
              ))}
              <div style={{ flex: 1 }} />
              <button className="btn btn-danger" style={{ padding: '8px 20px', fontSize: 13 }}>Leave</button>
            </div>
          )}

          {/* Resources (for completed) */}
          {isCompleted && webinar.resources.length > 0 && (
            <div style={{ background: 'var(--bg2)', padding: '16px 24px', borderTop: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 600, marginBottom: 10, fontSize: 14 }}>📁 Session Resources</div>
              <div style={{ display: 'flex', gap: 10 }}>
                {webinar.resources.map(r => (
                  <button key={r} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: 13 }}>📄 {r}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ background: 'var(--bg2)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
            {['chat', 'qa', 'participants'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ flex: 1, padding: '14px', border: 'none', background: 'none', color: activeTab === tab ? 'var(--accent)' : 'var(--text2)',
                  fontFamily: 'DM Sans', fontWeight: 600, fontSize: 14, cursor: 'pointer',
                  borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent' }}>
                {tab === 'chat' ? '💬 Chat' : tab === 'qa' ? '❓ Q&A' : '👥 People'}
              </button>
            ))}
          </div>

          {/* Chat */}
          {activeTab === 'chat' && (
            <>
              <div className="chat-box" style={{ flex: 1 }}>
                {messages.map(m => (
                  <div key={m.id} className="chat-msg">
                    <div className="chat-avatar" style={{ background: m.user === 'You' ? 'var(--accent2)' : 'var(--accent)' }}>{m.avatar}</div>
                    <div>
                      <div className="chat-name">{m.user} <span style={{ color: 'var(--text3)', fontWeight: 400 }}>{m.time}</span></div>
                      <div className="chat-bubble">{m.message}</div>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={sendMsg} style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
                <input placeholder="Send a message..." value={newMsg} onChange={e => setNewMsg(e.target.value)} style={{ fontSize: 14, padding: '10px 14px' }} />
                <button type="submit" className="btn btn-primary" style={{ padding: '10px 14px', fontSize: 14 }}>➤</button>
              </form>
            </>
          )}

          {/* Q&A */}
          {activeTab === 'qa' && (
            <>
              <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {questions.map(q => (
                  <div key={q.id} className="card" style={{ padding: 14 }}>
                    <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 6, fontWeight: 600 }}>🙋 {q.user}</div>
                    <div style={{ fontSize: 14, marginBottom: 8 }}>{q.question}</div>
                    {q.answered ? (
                      <span className="badge badge-green">✅ Answered</span>
                    ) : (
                      <span className="badge badge-orange">⏳ Pending</span>
                    )}
                  </div>
                ))}
              </div>
              <form onSubmit={submitQa} style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
                <input placeholder="Ask a question..." value={qaInput} onChange={e => setQaInput(e.target.value)} style={{ fontSize: 14, padding: '10px 14px' }} />
                <button type="submit" className="btn btn-primary" style={{ padding: '10px 14px', fontSize: 14 }}>Ask</button>
              </form>
            </>
          )}

          {/* Participants */}
          {activeTab === 'participants' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
              <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 16 }}>247 participants</p>
              {['Dr. Sarah Johnson (Host)', 'John D.', 'Aisha K.', 'Carlos M.', 'Yuki T.', 'Nina P.', 'Mark R.', 'Lisa B.', 'You'].map(name => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: name.includes('Host') ? 'var(--accent2)' : name === 'You' ? 'var(--accent3)' : 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: name.includes('Host') || name === 'You' ? '#000' : 'var(--text)' }}>
                    {name[0]}
                  </div>
                  <span style={{ fontSize: 14, flex: 1 }}>{name}</span>
                  {name.includes('Host') && <span className="badge badge-red">Host</span>}
                  {name === 'You' && <span className="badge badge-green">You</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
