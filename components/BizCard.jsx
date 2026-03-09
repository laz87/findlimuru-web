'use client';
// components/BizCard.jsx
// needs 'use client' for the save heart button (useState)

import { useState } from 'react';
import Link from 'next/link';
import Stars from '@/components/Stars';

export default function BizCard({ L, type = 'apartments', idx = 0 }) {
  const [saved, setSaved] = useState(false);

  // Link to /apartments/[id]  or  /events/[id]  or  /businesses/[id] etc.
  const href = '/' + type + '/' + L.id;

  return (
    <div className="fu" style={{
      display: 'flex', gap: 12, padding: '13px 16px',
      borderBottom: '1px solid #f2f2f2', background: '#fff',
      animationDelay: (idx * 45) + 'ms',
    }}>

      {/* Thumbnail — clicking goes to detail page */}
      <Link href={href} style={{
        flexShrink: 0, width: 86, height: 86, borderRadius: 10,
        overflow: 'hidden', background: '#eee', position: 'relative', display: 'block',
      }}>
        <img
          src={L.photoRef || null}
          alt={L.name ?? ''}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {L.isNew && (
          <div style={{
            position: 'absolute', top: 5, left: 5, background: '#006845',
            borderRadius: 4, padding: '1px 6px', fontSize: 9, fontWeight: 700, color: '#fff',
          }}>NEW</div>
        )}
      </Link>

      {/* Info — clicking goes to detail page */}
      <Link href={href} style={{ flex: 1, minWidth: 0, display: 'block', textDecoration: 'none' }}>

        {/* Name + save button row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 4 }}>
          <span style={{
            fontFamily: "'Sora', sans-serif", fontSize: 15, fontWeight: 700,
            color: '#1a1a1a', lineHeight: 1.25,
          }}>
            {L.name ?? ''}
            {L.verified && <span style={{ fontSize: 11, color: '#006845', marginLeft: 4 }}>✓</span>}
          </span>

          {/* Save button — e.preventDefault() stops the Link from firing */}
          <button
            onClick={e => { e.preventDefault(); setSaved(s => !s); }}
            className="pr"
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, flexShrink: 0 }}
          >
            {saved ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Stars + rating + review count */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, margin: '3px 0' }}>
          <Stars r={L.rating} sz={12} />
          {L.rating > 0 && (
            <span style={{ fontSize: 13, fontWeight: 700, color: '#d32323' }}>
              {L.rating.toFixed(1)}
            </span>
          )}
          {/* L.totalRatings = Firestore field name. L.pt = price type e.g. "$" */}
          <span style={{ fontSize: 12, color: '#666' }}>
            ({L.totalRatings ?? 0}) · {L.pt ?? ''}
          </span>
        </div>

        {/* Category */}
        <div style={{ fontSize: 12, color: '#555', marginBottom: 3 }}>
          {L.cat ?? ''}
        </div>

        {/* Open / Closed status */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          
      {L.openNow !== undefined && (
        <span style={{ fontSize: 12, fontWeight: 600, color: L.openNow ? '#008a00' : '#c00' }}>
          {L.openNow ? 'Open' : 'Closed'}
        </span>
      )}
          <span style={{ fontSize: 12, color: '#999' }}>· {L.hours ?? ''}</span>
        </div>

        {/* Price */}
        <div style={{ fontSize: 12, color: '#444', marginTop: 2 }}>
          {L.price ?? ''}
        </div>

      </Link>
    </div>
  );
}