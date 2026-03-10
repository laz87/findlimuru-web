// app/events/[id]/page.js  →  URL: /events/tea-festival  etc.

import { notFound } from 'next/navigation';
import { getAllEvents, getEventById } from '@/lib/firebase';
import Shell from '@/components/Shell';
import DetailView from '@/components/DetailView';
import SocialFooter from '@/components/SocialFooter';

export const dynamicParams = false; // this tells Next.js: "any ID not in generateStaticParams should return 404, not crash.


export async function generateStaticParams() {
  const events = await getAllEvents();
  return events.map(e => ({ id: e.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) return { title: 'Not Found' };
  return {
    // fixed added string concatenation
    title: event.name + ' – Limuru Events | FindLimuru',
    description: event.description,
    openGraph: { images: [event.photoRef] },
  };
}

export default async function EventDetailPage({ params }) {
  const { id } = await params;
  const allEvents = await getAllEvents();
  const event = allEvents.find(e => e.id === id);
  if (!event) notFound();
  const similar = allEvents.filter(e => e.id !== id).slice(0, 3);

  return (
    <Shell>
      <DetailView
        item={event}
        backHref="/events"
        similar={similar}
        type="events"
      />
      <SocialFooter />
    </Shell>
  );
}
