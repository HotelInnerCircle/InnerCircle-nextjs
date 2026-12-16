import { ConnectDB } from '@/lib/config/db';
import Blog from '@/lib/models/Blog';
import { IMG } from './ui';

const FALLBACK = [
  {
    href: '/blog/best-hotels-near-hospitals-somajiguda-hyderabad',
    tag: 'Medical travel',
    title: 'Best Hotels Near Top Hospitals in Somajiguda – Why Hotel Inner Circle is the Smart Choice',
    img: IMG.lobby,
    date: '4 Jun 2026',
  },
  {
    href: '/blog/travel-smarter-benefits-of-booking-hotel-inner-circle',
    tag: 'Travel guide',
    title: 'Travel Smarter: Benefits of Booking a Stay at Hotel Inner Circle in Somajiguda',
    img: IMG.executive,
    date: '2 Jun 2026',
  },
  {
    href: '/blog/hotels-in-somajiguda-hyderabad',
    tag: 'Travel guide',
    title: 'Hotels in Somajiguda Hyderabad – Comfortable Stay Near Key Locations',
    img: IMG.banquet,
    date: '27 May 2026',
  },
];

/** Latest published posts from the blog DB, falling back to the static set. */
export async function getJournalPosts(limit = 3) {
  try {
    await ConnectDB();
    const raw = await Blog.find({ published: true }).sort({ createdAt: -1 }).limit(limit).lean();
    if (raw.length > 0) {
      return raw.map((b) => ({
        href: `/blog/${b.slug}`,
        tag: b.tag || 'Journal',
        title: b.title,
        img: b.img || IMG.lobby,
        date: new Date(b.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      }));
    }
  } catch (err) {
    console.error('Journal fetch failed, using fallback posts:', err?.message);
  }
  return FALLBACK.slice(0, limit);
}
