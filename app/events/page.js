// app/events/page.js  →  URL: /events

import { getAllEvents } from '@/lib/firebase';
import Shell from '@/components/Shell';
import TopSearch from '@/components/TopSearch';
import BizCard from '@/components/BizCard';
import SocialFooter from '@/components/SocialFooter';


export const metadata = {
  title: 'Events in Limuru | FindLimuru',
  description: 'Discover events, markets and activities in Limuru, Kiambu County, Kenya.',
};

export default async function EventsPage() {
  const events = await getAllEvents();

  return (
    <Shell>
      <TopSearch />
      <div style={{ background: '#fff' }}>
        <div style={{ padding: '8px 16px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
          <span style={{ fontSize: 12, color: '#888' }}>
            {events.length} event{events.length !== 1 ? 's' : ''} · Limuru, Kenya
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '12px' }}>
          {events.map((E, i) => (
            <BizCard key={E.id} L={E} type="events" idx={i} />
          ))}
        </div>
      </div>
      <SocialFooter />
    </Shell>
  );
}
