// components/Stars.jsx
// No 'use client' needed — this just displays stars, no interaction
export default function Stars({ r, sz = 13 }) {
  if (!r) return <span style={{ fontSize: 11, color: '#aaa' }}>No reviews yet</span>;
  return (
    <span style={{ display: 'inline-flex', gap: 1 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{ fontSize: sz, color: i <= Math.round(r) ? '#d32323' : '#ddd', lineHeight: 1 }}>★</span>
      ))}
    </span>
  );
}
