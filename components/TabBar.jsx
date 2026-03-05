// components/TabBar.jsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function TabBar() {
  const path = usePathname();
  const tabs = [
    { href: '/',       icon: '🏢', label: 'Apartments' },
    { href: '/events', icon: '🎉', label: 'Events' },
  ];
  return (
    <div style={{ position: 'sticky', bottom: 0, zIndex: 200, background: '#fff', borderTop: '1px solid #e0e0e0', boxShadow: '0 -2px 12px rgba(0,0,0,0.10)', display: 'flex' }}>
      {tabs.map(t => {
        const active = t.href === '/'
          ? (path === '/' || path.startsWith('/apartments'))
          : path.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', gap: 4, padding: '10px 0 12px',
            background: active ? '#006845' : '#fff',
            textDecoration: 'none',
          }}>
            <span style={{ fontSize: 22 }}>{t.icon}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: active ? '#fff' : '#888' }}>{t.label}</span>
            {active && <span style={{ width: 24, height: 3, borderRadius: 2, background: '#FFD166', marginTop: 2 }} />}
          </Link>
        );
      })}
    </div>
  );
}
