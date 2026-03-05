// app/not-found.js
// Shows when someone visits a URL that doesn't exist
import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>🏘️</div>
      <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
        Page not found
      </h1>
      <p style={{ fontSize: 14, color: '#888', marginBottom: 24 }}>
        That listing may have moved or been removed.
      </p>
      <Link href="/" style={{
        background: '#006845', color: '#fff', borderRadius: 20,
        padding: '10px 24px', fontSize: 14, fontWeight: 700,
        display: 'inline-block',
      }}>
        Back to Home
      </Link>
    </div>
  );
}
