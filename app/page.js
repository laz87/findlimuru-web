// app/page.js  →  URL: /
// This is the Apartments home page
import { LISTINGS } from '@/lib/listings';
import Shell from '@/components/Shell';
import TopSearch from '@/components/TopSearch';
import BizCard from '@/components/BizCard';
import SocialFooter from '@/components/SocialFooter';

export const metadata = {
  title: 'FindLimuru – Apartments in Limuru, Kenya',
  description: 'Find apartments and rental properties in Limuru, Kiambu County, Kenya.',
};

export default function ApartmentsPage({ searchParams }) {
  // Read the ?q= search query from the URL
  const q = (searchParams?.q ?? '').toLowerCase();

  // Filter listings based on the search query
  const results = LISTINGS.filter(L => {
    if (!q) return true;
    return (
      L.name.toLowerCase().includes(q) ||
      L.cat.toLowerCase().includes(q) ||
      L.tags.some(t => t.toLowerCase().includes(q))
    );
  });

  return (
    <Shell>
      <TopSearch />
      <div style={{ background: '#fff' }}>
        {/* Result count */}
        <div style={{ padding: '8px 16px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
          <span style={{ fontSize: 12, color: '#888' }}>
            {results.length} result{results.length !== 1 ? 's' : ''} · Limuru, Kenya
          </span>
        </div>

        {/* No results */}
        {results.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏘️</div>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
              No results found
            </p>
            <p style={{ fontSize: 14, color: '#888' }}>Try a different search term</p>
          </div>
        ) : (
          results.map((L, i) => <BizCard key={L.id} L={L} type="apartments" idx={i} />)
        )}
      </div>
      <SocialFooter />
    </Shell>
  );
}
