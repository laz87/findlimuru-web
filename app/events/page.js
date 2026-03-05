// app/events/page.js  →  URL: /events
import { EVENTS } from '@/lib/events';
import Shell from '@/components/Shell';
import TopSearch from '@/components/TopSearch';
import BizCard from '@/components/BizCard';
import SocialFooter from '@/components/SocialFooter';

export const metadata = {
  title: 'Events in Limuru | FindLimuru',
  description: 'Discover events, markets and activities in Limuru, Kiambu County, Kenya.',
};

export default function EventsPage() {
  return (
    <Shell>
      <TopSearch />
      <div style={{ background: '#fff' }}>
        <div style={{ padding: '8px 16px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
          <span style={{ fontSize: 12, color: '#888' }}>
            {EVENTS.length} event{EVENTS.length !== 1 ? 's' : ''} · Limuru, Kenya
          </span>
        </div>
        {EVENTS.map((E, i) => <BizCard key={E.id} L={E} type="events" idx={i} />)}
      </div>
      <SocialFooter />
    </Shell>
  );
}
