// app/events/[id]/page.js  →  URL: /events/tea-festival  etc.
import { notFound } from 'next/navigation';
import { EVENTS } from '@/lib/events';
import Shell from '@/components/Shell';
import DetailView from '@/components/DetailView';
import SocialFooter from '@/components/SocialFooter';

export async function generateStaticParams() {
  return EVENTS.map(e => ({ id: e.id }));
}

export async function generateMetadata({ params }) {
  const event = EVENTS.find(e => e.id === params.id);
  if (!event) return { title: 'Not Found' };
  return {
    title: `${event.name} – Limuru Events | FindLimuru`,
    description: event.desc,
    openGraph: { images: [event.img] },
  };
}

export default function EventDetailPage({ params }) {
  const event = EVENTS.find(e => e.id === params.id);
  if (!event) notFound();

  const similar = EVENTS.filter(e => e.id !== params.id).slice(0, 3);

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
