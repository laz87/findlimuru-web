// components/Header.jsx
'use client'; // needs 'use client' because of the onMenu button click
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header({ onMenu }) {
  const path = usePathname();

  // Decide which tab is active based on current URL
  const isApartments = path === '/' || path.startsWith('/apartments');
  const isEvents     = path === '/events' || path.startsWith('/events');

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 200, background: '#006845', boxShadow: '0 2px 10px rgba(0,0,0,0.22)' }}>
      {/* Row 1: Logo + hamburger */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', height: 48 }}>
        <Link href="/" style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>
          Find<span style={{ color: '#FFD166' }}>Limuru</span>
        </Link>
        <button onClick={onMenu} className="pr" aria-label="Menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {[0, 1, 2].map(i => <span key={i} style={{ display: 'block', width: 22, height: 2, background: '#fff', borderRadius: 2 }} />)}
        </button>
      </div>

      {/* Row 2: Apartments / Events tab pills */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, paddingBottom: 10 }}>
        {[
          { href: '/',       label: 'Apartments', active: isApartments },
          { href: '/events', label: 'Events',     active: isEvents },
        ].map(t => (
          <Link key={t.href} href={t.href} style={{
            padding: '6px 22px', borderRadius: 20,
            border:      t.active ? 'none' : '1.5px solid rgba(255,255,255,0.5)',
            background:  t.active ? '#FFD166' : 'transparent',
            color:       t.active ? '#006845' : '#fff',
            fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap',
          }}>
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
