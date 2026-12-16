import GlassBackdrop from '../site/GlassBackdrop';
import Link from 'next/link';
import { ArrowIcon, CheckIcon, ClocheIcon, ClockIcon, ParkingIcon, PersonIcon, SnowIcon, WifiIcon } from '../site/icons';
import { BOOK_URL, GhostButton, GoldButton, IMG, PHONE_HREF, PHONE_LABEL, Photo, ROUTES, SectionHeading } from '../site/ui';

const ROOMS = [
  {
    id: 'standard',
    no: '01',
    name: 'Standard Room',
    size: '151 sq ft',
    beds: 'King',
    bedsLong: 'King bed',
    text: "Smart, compact and calm, with everything you need for a good night's sleep in the heart of the city.",
    features: ['King bed, Bonnell spring', '40-inch Android TV', 'Mini bar', 'In-room safe', 'Free high-speed Wi-Fi', 'Central air-conditioning'],
    highlights: 'Mini bar, in-room safe, 40-inch Android TV',
    price: '₹4,499',
    img: IMG.standard,
    cta: 'Book this room',
  },
  {
    id: 'executive',
    no: '02',
    name: 'Executive Room',
    size: '253 sq ft',
    beds: 'King or twin',
    bedsLong: 'King or twin beds',
    text: 'Built for business: room to spread out, with a real desk and a proper chair for the work that travels with you.',
    features: ['King or twin beds', 'Work desk', 'High-back chair', 'Coffee & tea maker', 'Android TV', 'Free high-speed Wi-Fi'],
    highlights: 'Work desk, high-back chair, coffee & tea maker',
    price: '₹5,099',
    img: IMG.executive,
    cta: 'Book this room',
  },
  {
    id: 'deluxe',
    no: '03',
    name: 'Deluxe Room',
    size: '290 sq ft',
    beds: 'King or twin',
    bedsLong: 'King or twin beds',
    text: 'More space and warmer textures, with wooden floors and a bathroom split into separate dry and wet areas.',
    features: ['King or twin beds', 'Wooden flooring', 'Leather lounge chair', 'Dry & wet bath', 'Coffee maker', 'Free high-speed Wi-Fi'],
    highlights: 'Wooden floors, leather lounge chair, dry & wet bath',
    price: '₹5,699',
    img: IMG.deluxe,
    cta: 'Book this room',
  },
  {
    id: 'suite',
    no: '04',
    name: 'Deluxe Suite',
    size: '386 sq ft',
    beds: 'King or twin',
    bedsLong: 'King or twin beds',
    text: 'Our most spacious stay, with a separate drawing room for small meetings, family time or simply unwinding.',
    features: ['Separate drawing room', 'Two Android TVs', 'Leather lounge chair', 'Hair dryer', 'King or twin beds', 'Free high-speed Wi-Fi'],
    highlights: 'Separate drawing room, two Android TVs, hair dryer',
    price: '₹7,399',
    img: IMG.suite,
    cta: 'Book this suite',
  },
];

const ESSENTIALS = [
  { Icon: SnowIcon, text: 'Central air-conditioning' },
  { Icon: WifiIcon, text: 'Free high-speed Wi-Fi' },
  { Icon: ClockIcon, text: '24/7 front desk' },
  { Icon: ClocheIcon, text: 'Room service' },
  { Icon: PersonIcon, text: 'Concierge service' },
  { Icon: ParkingIcon, text: 'On-site parking' },
];

const th = 'px-6 py-[18px] border-b border-line-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-mute';
const td = 'px-6 py-[22px] border-b border-line-2 text-[15px]';

export default function RoomsPage() {
  return (
    <div className="site glass-page text-cream">
      <GlassBackdrop />
      {/* Intro */}
      <section className="wrap flex flex-wrap items-center gap-16 pb-16 pt-[128px]">
        <div className="min-w-0 flex-[1_1_440px]">
          <nav aria-label="Breadcrumb" className="mb-7 text-[13px] text-mute">
            <Link href={ROUTES.home} className="text-mute hover:text-gold">
              Home
            </Link>{' '}
            <span aria-hidden="true">/</span> <span className="text-cream">Rooms &amp; Suites</span>
          </nav>
          <p className="eyebrow text-gold">Rooms &amp; Suites</p>
          <h1 className="mb-[22px] mt-4 font-display text-[clamp(46px,5.6vw,80px)] font-medium leading-none tracking-[-0.015em]">
            Rooms for rest, work and everything <em className="italic text-gold">in between</em>.
          </h1>
          <p className="mb-9 mt-0 max-w-[520px] text-lg leading-[1.7] text-soft">
            Four room types, all centrally air-conditioned with free high-speed Wi-Fi, in a calm, minimal setting in the
            middle of Hyderabad.
          </p>
          <dl className="m-0 flex flex-wrap gap-x-9 gap-y-5 border-t border-line-2 pt-7">
            {[
              ['Room types', '4'],
              ['Room sizes', '151–386 sq ft'],
              ['Rates from', '₹4,499 / night', true],
            ].map(([k, v, gold]) => (
              <div key={k}>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mute">{k}</dt>
                <dd className={`mb-0 ml-0 mt-1.5 font-display text-[30px] leading-none ${gold ? 'text-gold' : ''}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 flex-[1_1_460px]">
          <Photo src={IMG.suiteSitOut} alt="The Deluxe Suite sit-out" priority sizes="(min-width: 1024px) 560px, 100vw" className="aspect-square w-full rounded-[32px]" />
        </div>
      </section>

      {/* Jump nav */}
      <nav aria-label="Room types" className="border-y border-line">
        <div className="wrap flex flex-wrap items-center gap-2.5 py-3.5">
          <span className="mr-2 text-xs font-semibold uppercase tracking-[0.18em] text-mute">Jump to</span>
          {[...ROOMS.map((r) => [r.id, r.name]), ['compare', 'Compare rooms']].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-line-3 px-[18px] text-sm font-medium text-cream hover:border-gold hover:text-gold"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* Room details */}
      <div className="wrap pb-6 pt-10">
        {ROOMS.map((r, i) => (
          <article
            key={r.id}
            id={r.id}
            className={`flex scroll-mt-24 flex-wrap items-center gap-14 py-14 ${i % 2 ? 'flex-row-reverse' : ''} ${
              i < ROOMS.length - 1 ? 'border-b border-line' : ''
            }`}
          >
            <Photo src={r.img} alt={r.name} sizes="(min-width: 1024px) 620px, 100vw" className="aspect-[4/3] min-w-0 flex-[1_1_520px] rounded-[28px]" />
            <div className="min-w-0 flex-[1_1_420px]">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {r.no} · {r.size} · {r.bedsLong}
              </p>
              <h2 className="mb-4 mt-3 font-display text-[clamp(38px,4vw,54px)] font-medium leading-[1.02]">{r.name}</h2>
              <p className="mb-6 mt-0 text-[17px] leading-[1.7] text-soft">{r.text}</p>
              <ul className="mb-8 mt-0 grid list-none grid-cols-1 gap-x-6 gap-y-3 p-0 text-[15px] text-cream-3 sm:grid-cols-2">
                {r.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <CheckIcon size={18} className="mt-[3px] shrink-0 text-gold" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line-2 pt-6">
                <p className="m-0 text-sm text-mute">
                  From <span className="font-display text-4xl font-semibold text-cream">{r.price}</span> / night
                </p>
                <GoldButton href={BOOK_URL}>{r.cta}</GoldButton>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Compare */}
      <section id="compare" className="wrap scroll-mt-24 pb-28 pt-[72px]">
        <SectionHeading eyebrow="Compare rooms" title="Which room is right for you?" className="mb-9" />
        <div className="overflow-x-auto rounded-[28px] border border-line-2">
          <table className="w-full min-w-[760px] border-separate border-spacing-0 bg-ink-2 text-left">
            <thead>
              <tr>
                <th scope="col" className={`${th} w-[22%]`}>Room</th>
                <th scope="col" className={`${th} w-[13%]`}>Size</th>
                <th scope="col" className={`${th} w-[16%]`}>Beds</th>
                <th scope="col" className={`${th} w-[33%]`}>Highlights</th>
                <th scope="col" className={`${th} w-[16%] text-right`}>From / night</th>
              </tr>
            </thead>
            <tbody className="[&>tr:last-child>*]:border-b-0">
              {ROOMS.map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="border-b border-line-2 px-6 py-[22px] font-display text-2xl font-medium text-cream">
                    {r.name}
                  </th>
                  <td className={`${td} text-cream-3`}>{r.size}</td>
                  <td className={`${td} text-cream-3`}>{r.beds}</td>
                  <td className={`${td} text-soft`}>{r.highlights}</td>
                  <td className={`${td} text-right text-lg font-semibold text-gold`}>{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-0 mt-4 text-[13px] text-mute">
          Starting rates per room, per night. Your final price is shown when you check availability.
        </p>
      </section>

      {/* Essentials */}
      <section className="glass-band text-cream">
        <div className="wrap py-[104px]">
          <SectionHeading light eyebrow="Every stay includes" title="The essentials, taken care of." className="mb-11 max-w-[720px]" />
          <ul className="m-0 flex list-none flex-wrap gap-4 p-0">
            {ESSENTIALS.map(({ Icon, text }) => (
              <li
                key={text}
                className="flex flex-[1_1_340px] items-center gap-4 rounded-[28px] border border-line-2 bg-ink-2 p-6"
              >
                <Icon size={28} strokeWidth={1.5} className="shrink-0 text-bronze" />
                <span className="text-base font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="wrap py-[104px]">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[36px] border border-line-2 bg-ink-2 p-8 sm:p-14">
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 className="mb-3 mt-0 font-display text-[clamp(34px,3.6vw,48px)] font-medium leading-[1.05]">Ready when you are.</h2>
            <p className="m-0 max-w-[520px] text-[17px] leading-[1.7] text-soft">
              Book direct on our website, or call the front desk any time, day or night.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <GoldButton href={BOOK_URL} size="lg">
              Check availability
              <ArrowIcon size={18} />
            </GoldButton>
            <GhostButton href={PHONE_HREF} size="lg">
              {PHONE_LABEL}
            </GhostButton>
          </div>
        </div>
      </section>
    </div>
  );
}
