// components/SideMenu.jsx
'use client';
import Link from 'next/link';

export default function SideMenu({ open, onClose }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(0,0,0,0.45)', display: 'flex', justifyContent: 'flex-end' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 245, background: '#fff', height: '100%', padding: '60px 24px 24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 19, fontWeight: 800, color: '#006845', marginBottom: 24 }}>
          Find<span style={{ color: '#FFD166' }}>Limuru</span>
        </div>
        {[
          { label: 'ℹ️  About Us',          href: '/' },
          { label: '🏢  Our Services',      href: '/' },
          { label: '➕  Add Your Business', href: '/' },
        ].map(item => (
          <Link key={item.href + item.label} href={item.href} onClick={onClose}
            style={{ display: 'block', padding: '13px 0', fontSize: 14, fontWeight: 600, color: '#1a1a1a', borderBottom: '1px solid #f0f0f0' }}>
            {item.label}
          </Link>
        ))}
        <div style={{ marginTop: 'auto', fontSize: 12, color: '#aaa' }}>© 2026 FindLimuru · Kiambu County</div>
      </div>
    </div>
  );
}
