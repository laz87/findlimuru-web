// components/SocialFooter.jsx
// No 'use client' needed — this is just static HTML with links
export default function SocialFooter() {
  const links = [ // change # with real URLs when available
    { label: 'Facebook',  href: '#', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
    { label: 'TikTok',    href: '#', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg> },
    { label: 'Instagram', href: '#', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> },
    { label: 'LinkedIn',  href: '#', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
  ];
  return (
    <div style={{ borderTop: '1px solid #e8e8e8', background: '#fff', padding: '18px 16px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        {links.map(l => (
          <a key={l.label} href={l.href} aria-label={l.label} className="pr"
            style={{ color: '#2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {l.icon}
          </a>
        ))}
      </div>
      <p style={{ fontSize: 11, fontWeight: 700, color: '#888', letterSpacing: 0.5, textAlign: 'center', textTransform: 'uppercase' }}>
        © 2026 FINDLIMURU. ALL RIGHTS RESERVED
      </p>
    </div>
  );
}
