'use client';
// components/ApartmentsClient.jsx
// Handles search filtering in the browser (required for SSG)

import { useState } from 'react';
import TopSearch from '@/components/TopSearch';
import BizCard from '@/components/BizCard';

export default function ApartmentsClient({ apartments }) {
  const [q, setQ] = useState('');

  const results = apartments.filter(L => {
    if (!q) return true;
    const query = q.toLowerCase();
    return (
      (L.name ?? '').toLowerCase().includes(query) ||
      (L.cat ?? '').toLowerCase().includes(query) ||
      (L.tags ?? []).some(t => t.toLowerCase().includes(query))
    );
  });

  return (
    <div>
      <TopSearch value={q} onChange={setQ} />
      <div style={{ background: '#fff' }}>
        <div style={{ padding: '8px 16px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
          <span style={{ fontSize: 12, color: '#888' }}>
            {results.length} result{results.length !== 1 ? 's' : ''} · Limuru, Kenya
          </span>
        </div>
        {results.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏘️</div>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
              No results found
            </p>
            <p style={{ fontSize: 14, color: '#888' }}>Try a different search term</p>
          </div>
       ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '12px' }}>
            {results.map((L, i) => (
              <BizCard key={L.id} L={L} type="apartments" idx={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
