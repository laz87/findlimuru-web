// app/apartments/[id]/page.js  →  URL: /apartments/brantfold  etc.
import { notFound } from 'next/navigation';
import { LISTINGS } from '@/lib/listings';
import Shell from '@/components/Shell';
import DetailView from '@/components/DetailView';
import SocialFooter from '@/components/SocialFooter';

// Tell Next.js all valid IDs at build time (for static export)
export async function generateStaticParams() {
  return LISTINGS.map(l => ({ id: l.id }));
}

// Unique SEO title + image for each apartment page
export async function generateMetadata({ params }) {
  const listing = LISTINGS.find(l => l.id === params.id);
  if (!listing) return { title: 'Not Found' };
  return {
    title: `${listing.name} – Limuru Apartments | FindLimuru`,
    description: listing.desc,
    openGraph: { images: [listing.img] },
  };
}

export default function ApartmentDetailPage({ params }) {
  const listing = LISTINGS.find(l => l.id === params.id);
  if (!listing) notFound();

  const similar = LISTINGS.filter(l => l.id !== params.id).slice(0, 3);

  return (
    <Shell>
      <DetailView
        item={listing}
        backHref="/"
        similar={similar}
        type="apartments"
      />
      <SocialFooter />
    </Shell>
  );
}
