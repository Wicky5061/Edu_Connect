import React, { useState } from 'react';
import WebinarCard from '../components/WebinarCard';
import { webinars } from '../data';

const categories = ['All', 'Technology', 'Development', 'Marketing', 'Design', 'Data Science'];
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function BrowseWebinars() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [status, setStatus] = useState('All');

  const filtered = webinars.filter(w => {
    const matchSearch = w.title.toLowerCase().includes(search.toLowerCase()) || w.instructor.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || w.category === category;
    const matchLevel = level === 'All' || w.level === level;
    const matchPrice = priceFilter === 'All' || (priceFilter === 'Free' ? w.price === 0 : w.price > 0);
    const matchStatus = status === 'All' || w.status === status.toLowerCase();
    return matchSearch && matchCat && matchLevel && matchPrice && matchStatus;
  });

  return (
    <div className="page-wrapper" style={{ padding: '100px 40px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontFamily: 'Syne', fontSize: 42, fontWeight: 800, marginBottom: 8 }}>Browse Webinars</h1>
          <p style={{ color: 'var(--text2)', fontSize: 17 }}>Discover expert-led sessions across all topics</p>
        </div>

        {/* Search & Filters */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <input type="text" placeholder="🔍  Search webinars or instructors..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: 'auto', minWidth: 160 }}>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={level} onChange={e => setLevel(e.target.value)} style={{ width: 'auto', minWidth: 140 }}>
            {levels.map(l => <option key={l}>{l}</option>)}
          </select>
          <select value={priceFilter} onChange={e => setPriceFilter(e.target.value)} style={{ width: 'auto', minWidth: 120 }}>
            {['All', 'Free', 'Paid'].map(p => <option key={p}>{p}</option>)}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)} style={{ width: 'auto', minWidth: 140 }}>
            {['All', 'Upcoming', 'Completed'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        {/* Category pills */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              style={{ padding: '8px 18px', borderRadius: 20, border: '1.5px solid', cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'DM Sans',
                borderColor: category === c ? 'var(--accent)' : 'var(--border)',
                background: category === c ? 'rgba(108,99,255,0.1)' : 'transparent',
                color: category === c ? 'var(--accent)' : 'var(--text2)' }}>
              {c}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p style={{ color: 'var(--text2)', marginBottom: 24, fontSize: 14 }}>
          Showing <strong style={{ color: 'var(--text)' }}>{filtered.length}</strong> webinars
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid-3">
            {filtered.map(w => <WebinarCard key={w.id} webinar={w} />)}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text2)' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontFamily: 'Syne', fontSize: 24, marginBottom: 8 }}>No webinars found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
