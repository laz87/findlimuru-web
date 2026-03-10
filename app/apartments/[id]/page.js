// app/apartments/[id]/page.js  →  URL: /apartments/brantfold  etc.

import { notFound } from 'next/navigation';
import { getAllApartments, getApartmentById } from '@/lib/firebase';
import Shell from '@/components/Shell';
import DetailView from '@/components/DetailView';
import SocialFooter from '@/components/SocialFooter';

export const dynamicParams = false; // this tells Next.js: "any ID not in generateStaticParams should return 404, not crash.

export async function generateStaticParams() {
  const apartments = await getAllApartments();
  return apartments.map(a => ({ id: a.id }));
}

export async function generateMetadata({ params }) {
   const { id } = await params;
  const apartment = await getApartmentById(id);
  if (!apartment) return { title: 'Not Found' };
  return {
   // ✅ FIXED — string concatenation
title: apartment.name + ' – Limuru Apartments | FindLimuru',
    description: apartment.description,
    openGraph: { images: [apartment.photoRef] },
  };
}

export default async function ApartmentDetailPage({ params }) {
  const { id } = await params;

  // ONE call instead of two
  const allApartments = await getAllApartments();
  const apartment = allApartments.find(a => a.id === id);

  if (!apartment) notFound();

  const similar = allApartments.filter(a => a.id !== id).slice(0, 3);

  return (
    <Shell>
      <DetailView
        item={apartment}
        backHref="/"
        similar={similar}
        type="apartments"
      />
      <SocialFooter />
    </Shell>
  );
}
