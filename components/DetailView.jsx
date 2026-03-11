// components/DetailView.jsx
// Used by both /apartments/[id] and /events/[id]
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Stars from '@/components/Stars';
import BizCard from '@/components/BizCard';

export default function DetailView({ item, backHref, similar = [], type = 'apartments' }) {
  const [saved, setSaved] = useState(false);
  const L = item;

  return (
    <div style={{ background: '#fff', paddingBottom: 20 }}>

      {/* Hero image */}
      <div style={{ position: 'relative', height: 225, overflow: 'hidden', background: '#ddd' }}>
        <img src={L.photoRef || null} alt={L.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)' }} />
        <Link href={backHref} style={{
          position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.4)',
          borderRadius: 20, padding: '7px 14px', color: '#fff', fontSize: 13,
          fontWeight: 600, backdropFilter: 'blur(4px)',
        }}>
          ← Back
        </Link>
        <button onClick={() => setSaved(s => !s)} className="pr" style={{
          position: 'absolute', bottom: 12, right: 12, background: 'rgba(255,255,255,0.9)',
          border: 'none', borderRadius: '50%', width: 36, height: 36, fontSize: 17,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {saved ? '❤️' : '🤍'}
        </button>
      </div>

        {/* Photo Gallery — horizontal scroll */}
        {(L.photos ?? []).length > 0 && (
          <div style={{ 
            display: 'flex', gap: 8, padding: '12px 16px', 
            overflowX: 'auto', scrollbarWidth: 'none' 
          }}>
            {(L.photos ?? []).map((url, i) => (
              <img
                key={i}
                src={url || null}
                alt={(L.name ?? '') + ' photo ' + (i + 1)}
                style={{ 
                  flexShrink: 0, width: 140, height: 100, 
                  objectFit: 'cover', borderRadius: 8 
                }}
              />
            ))}
          </div>
        )}


      {/* Name + rating + price */}
      <div style={{ padding: '14px 16px 0' }}>
        <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: 21, fontWeight: 800, lineHeight: 1.2, marginBottom: 5 }}>
          {L.name}
          {L.verified && <span style={{ fontSize: 12, color: '#006845', marginLeft: 5 }}>✓</span>}
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <Stars r={L.rating} sz={14} />
          {L.rating && <span style={{ fontSize: 13, fontWeight: 700, color: '#d32323' }}>{L.rating.toFixed(1)}</span>}
          <span style={{ fontSize: 12, color: '#666' }}>({L.rc}) · {L.pt}</span>
        </div>
        <div style={{ fontSize: 13, color: '#555', marginBottom: 3 }}>{L.cat}</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: L.isOpen ? '#008a00' : '#c00', marginBottom: 3 }}>
          {L.isOpen ? 'Open' : 'Closed'} · {L.hours}
        </div>
        <div style={{ fontSize: 13, color: '#006845', fontWeight: 600 }}>{L.price}</div>
      </div>

      {/* Action buttons: Call, Directions, WhatsApp, Website */}
      <div style={{ display: 'flex', gap: 8, padding: '14px 16px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {[
          { icon: '📞', label: 'Call',       href: L.phone ? 'tel:' + L.phone : '#' },
          { icon: '🗺️', label: 'Directions', href: `https://www.google.com/maps?q=${L.lat},${L.lng}` },
          { icon: '💬', label: 'WhatsApp', href: 'https://wa.me/' + (L.phone || '').replace(/\D/g, '') },
          { icon: '🌐', label: 'Website',    href: L.web ? 'https://' + L.web : '#' },
        ].map(b => (
          <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer" className="pr" style={{
            flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            background: '#EBF5F0', borderRadius: 10, padding: '10px 16px', cursor: 'pointer',
          }}>
            <span style={{ fontSize: 20 }}>{b.icon}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#006845' }}>{b.label}</span>
          </a>
        ))}
      </div>

      <div style={{ height: 8, background: '#f5f5f5' }} />

      {/* About */}
      <div style={{ padding: '16px' }}>
        <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 8 }}>About</h2>
        <p style={{ fontSize: 14, color: '#444', lineHeight: 1.8 }}>{L.description || L.desc}</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
   
      {(L.tags ?? []).map(t => (      
        <span key={t} style={{ background: '#f0f0f0', borderRadius: 6, padding: '3px 9px', fontSize: 12, color: '#555' }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ height: 8, background: '#f5f5f5' }} />

      {/* Map + Hours */}
      <div style={{ padding: '16px' }}>
        <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Location &amp; Hours</h2>
        <div style={{ borderRadius: 10, overflow: 'hidden', height: 165, marginBottom: 12, border: '1px solid #eee' }}>
          <iframe
            title="map"
            src={"https://www.openstreetmap.org/export/embed.html?bbox=" + (L.lng - 0.012) + "%2C" + (L.lat - 0.008) + "%2C" + (L.lng + 0.012) + "%2C" + (L.lat + 0.008) + "&layer=mapnik&marker=" + L.lat + "%2C" + L.lng}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>📍 {L.addr}</p>
        {L.phone && <a href={`tel:${L.phone}`} style={{ display: 'block', fontSize: 14, color: '#006845', fontWeight: 700, marginBottom: 3 }}>📞 {L.phone}</a>}
        {L.web && <p style={{ fontSize: 13, color: '#006845', marginBottom: 12 }}>🌐 {L.web}</p>}

        <div style={{ border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
          {[
            { d: 'Mon – Fri', h: L.hours },
            { d: 'Saturday',  h: 'Varies — call ahead' },
            { d: 'Sunday',    h: 'Contact for hours' },
          ].map(({ d, h }, i) => (
            <div key={d} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', background: i % 2 === 0 ? '#fff' : '#fafafa', borderBottom: i < 2 ? '1px solid #f0f0f0' : 'none' }}>
              <span style={{ fontSize: 13, color: '#666' }}>{d}</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{h}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
    {(L.reviews ?? []).length > 0 && (
        <>
          <div style={{ height: 8, background: '#f5f5f5' }} />
          <div style={{ padding: '16px' }}>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 14 }}>
              {L.rc} Review{L.rc !== 1 ? 's' : ''}
            </h2>
            {/* ✅ Use the fallback inside the map too! */}
          {(L.reviews ?? []).map((rv, i) => (
              <div key={i} style={{ paddingBottom: i < L.reviews.length - 1 ? 14 : 0, marginBottom: i < L.reviews.length - 1 ? 14 : 0, borderBottom: i < L.reviews.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 5 }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#006845', color: '#fff', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {rv.a[0]}
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 700 }}>{rv.a}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Stars r={rv.s} sz={11} />
                      <span style={{ fontSize: 11, color: '#888' }}>{rv.d}</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: '#444', lineHeight: 1.7, paddingLeft: 44 }}>{rv.t}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* More nearby */}
      {similar.length > 0 && (
        <>
          <div style={{ height: 8, background: '#f5f5f5' }} />
          <div>
            <div style={{ padding: '14px 16px 4px' }}>
              <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 15, fontWeight: 700 }}>More Nearby</h2>
              <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>Limuru Town &amp; Tigoni</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '12px' }}>
              {similar.map((s, i) => <BizCard key={s.id} L={s} type={type} idx={i} />)}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
