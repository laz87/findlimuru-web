// components/WhatsAppFloat.jsx
'use client';
import { useState, useEffect } from 'react';

export default function WhatsAppFloat() {
  const [tip, setTip] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setTip(false), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ position: 'fixed', bottom: 90, right: 16, zIndex: 500, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
      {tip && (
        <div style={{ background: '#006845', color: '#fff', fontSize: 13, fontWeight: 700, padding: '7px 14px', borderRadius: 22, boxShadow: '0 4px 14px rgba(0,0,0,0.18)', whiteSpace: 'nowrap', position: 'relative' }}>
          Need help?
          <span style={{ position: 'absolute', bottom: -7, right: 20, width: 0, height: 0, borderLeft: '7px solid transparent', borderRight: '7px solid transparent', borderTop: '8px solid #006845' }} />
        </div>
      )}
      <a href="https://wa.me/254700000000" target="_blank" rel="noopener noreferrer" className="pr"
        onMouseEnter={() => setTip(true)} onMouseLeave={() => setTip(false)}
        style={{ width: 52, height: 52, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 18px rgba(37,211,102,0.5)' }}>
        <svg width="28" height="28" viewBox="0 0 32 32" fill="#fff">
          <path d="M16 2C8.28 2 2 8.28 2 16c0 2.46.66 4.76 1.8 6.76L2 30l7.44-1.76A13.92 13.92 0 0 0 16 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.4a11.4 11.4 0 0 1-5.82-1.6l-.42-.24-4.4 1.04 1.06-4.3-.28-.44A11.38 11.38 0 0 1 4.6 16c0-6.28 5.12-11.4 11.4-11.4S27.4 9.72 27.4 16 22.28 27.4 16 27.4zm6.26-8.52c-.34-.18-2.02-1-2.34-1.1-.32-.12-.56-.18-.8.18-.24.34-.9 1.1-1.1 1.34-.2.22-.4.24-.74.08-.34-.18-1.44-.54-2.74-1.7-1.02-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.14-.7.16-.16.34-.4.52-.6.16-.2.22-.34.34-.58.1-.22.06-.42-.02-.6-.08-.16-.8-1.94-1.1-2.66-.28-.7-.58-.6-.8-.6h-.68c-.22 0-.6.08-.9.4-.32.34-1.2 1.16-1.2 2.84s1.22 3.3 1.4 3.52c.18.24 2.4 3.66 5.82 5.14.82.34 1.46.54 1.96.7.82.26 1.56.22 2.14.14.66-.1 2.02-.82 2.3-1.62.3-.8.3-1.48.22-1.62-.08-.16-.32-.24-.66-.42z"/>
        </svg>
      </a>
    </div>
  );
}
