'use client';
// components/BizCard.jsx
// needs 'use client' for the save heart button (useState)
import { useState } from 'react';
import Link from 'next/link';
import Stars from '@/components/Stars';

export default function BizCard({ L, type = 'apartments', idx = 0 }) {
  const [saved, setSaved] = useState(false);
  const href = '/' + type + '/' + L.id;

  return (
    <div className="fu" style={{
      borderRadius: 12, overflow: 'hidden', background: '#fff',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      animationDelay: (idx * 45) + 'ms',
    }}>

      {/* Image on top — square */}
      <Link href={href} style={{ display: 'block', position: 'relative' }}>
        <div style={{ width: '100%', aspectRatio: '1 / 1', overflow: 'hidden', background: '#eee' }}>
          <img
            src={L.photoRef || null}
            alt={L.name ?? ''}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        {L.isNew && (
          <div style={{
            position: 'absolute', top: 6, left: 6, background: '#006845',
            borderRadius: 4, padding: '2px 6px', fontSize: 9, fontWeight: 700, color: '#fff',
          }}>NEW</div>
        )}
      </Link>

      {/* Text below image */}
      <div style={{ padding: '8px 10px 10px' }}>

        {/* Name row + save button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 4 }}>
          <Link href={href} style={{ textDecoration: 'none', flex: 1, minWidth: 0 }}>
            <span style={{
              fontFamily: "'Sora', sans-serif", fontSize: 13, fontWeight: 700,
              color: '#1a1a1a', lineHeight: 1.3, display: 'block',
            }}>
              {L.name ?? ''}
              {L.verified && <span style={{ fontSize: 10, color: '#006845', marginLeft: 3 }}>✓</span>}
            </span>
          </Link>
          <button
            onClick={e => { e.preventDefault(); setSaved(s => !s); }}
            className="pr"
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, flexShrink: 0, padding: 0 }}
          >
            {saved ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Stars */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, margin: '4px 0 2px' }}>
          <Stars r={L.rating} sz={11} />
          {L.rating > 0 && (
            <span style={{ fontSize: 12, fontWeight: 700, color: '#d32323' }}>
              {L.rating.toFixed(1)}
            </span>
          )}
          <span style={{ fontSize: 11, color: '#666' }}>({L.totalRatings ?? 0})</span>
        </div>

        {/* Open/Closed */}
        {L.openNow !== undefined && (
          <span style={{ fontSize: 11, fontWeight: 600, color: L.openNow ? '#008a00' : '#c00' }}>
            {L.openNow ? 'Open' : 'Closed'}
          </span>
        )}

        {/* Price */}
        {L.price && (
          <div style={{ fontSize: 11, color: '#444', marginTop: 2 }}>{L.price}</div>
        )}

      </div>
    </div>
  );
}