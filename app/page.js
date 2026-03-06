// app/page.js  →  URL: /
// SSG-compatible: fetches all apartments at BUILD TIME
// Search filtering happens client-side in ApartmentsClient

import { getAllApartments } from '@/lib/firebase';
import Shell from '@/components/Shell';
import SocialFooter from '@/components/SocialFooter';
import ApartmentsClient from '@/components/ApartmentsClient';

export const metadata = {
  title: 'FindLimuru – Apartments in Limuru, Kenya',
  description: 'Find apartments and rental properties in Limuru, Kiambu County, Kenya.',
};

export default async function ApartmentsPage() {
  // This runs at build time — no searchParams needed
  const apartments = await getAllApartments();

  return (
    <Shell>
      <ApartmentsClient apartments={apartments} />
      <SocialFooter />
    </Shell>
  );
}