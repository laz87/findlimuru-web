// components/TopSearch.jsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

// If `onChange` prop is provided: filters client-side (used in SSG pages)
// If no `onChange` prop: pushes to URL (legacy server-side search)
export default function TopSearch({ value, onChange }) {
  const [internalSearch, setInternalSearch] = useState('');
  const router = useRouter();

  // Use controlled value from parent if provided, otherwise use internal state
  const isControlled = onChange !== undefined;
  const search = isControlled ? value : internalSearch;

  const handleChange = (val) => {
    if (isControlled) {
      onChange(val);
    } else {
      setInternalSearch(val);
    }
  };

  const handleSearch = () => {
    if (!isControlled) {
      // Legacy URL-based search (only used if no onChange prop)
      if (search.trim()) {
        router.push('/?q=' + encodeURIComponent(search.trim()));
      } else {
        router.push('/');
      }
    }
  };

  return (
    <div style={{ background: '#006845', padding: '12px 16px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, padding: '10px 14px', boxShadow: '0 2px 10px rgba(0,0,0,0.15)' }}>
        <svg width="16" height="16" fill="none" stroke="#999" strokeWidth="2.2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          value={search}
          onChange={e => handleChange(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="Search apartments, events…"
          style={{ flex: 1, border: 'none', outline: 'none', fontSize: 15, color: '#1a1a1a', background: 'transparent' }}
        />
        {search && (
          <button onClick={() => handleChange('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#bbb', fontSize: 18, lineHeight: 1 }}>×</button>
        )}
        <button onClick={handleSearch} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          <span style={{ fontSize: 11, color: '#006845', fontWeight: 700, borderLeft: '1px solid #e0e0e0', paddingLeft: 10, whiteSpace: 'nowrap' }}>📍 Limuru</span>
        </button>
      </div>
    </div>
  );
}