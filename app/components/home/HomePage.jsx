import GlassBackdrop from '../site/GlassBackdrop';
import Link from 'next/link';
import AvailabilityBar from '../site/AvailabilityBar';
import { getJournalPosts } from '../site/journal';
import { AwardIcon, ArrowIcon, ClockIcon, MailIcon, ParkingIcon, PhoneIcon, PinIcon, WifiIcon } from '../site/icons';
import {
  ArrowLink,
  EMAIL,
  GhostButton,
  GoldButton,
  IMG,
  MAPS_URL,
  PHONE_HREF,
  PHONE_LABEL,
  Photo,
  ROUTES,
  SectionHeading,
  BOOK_URL,
} from '../site/ui';

const ROOMS = [
  {
    name: 'Standard Room',
    meta: '151 sq ft · King bed',
    text: 'Bonnell spring bed, mini bar, in-room safe and a 40-inch Android TV.',
    price: '₹4,499',
    img: IMG.standard,
  },
  {
    name: 'Executive Room',
    meta: '253 sq ft · King or twin beds',
    text: 'A real work desk and high-back chair, coffee and tea maker, and Android TV.',
    price: '₹5,099',
    img: IMG.executive,
  },
  {
    name: 'Deluxe Room',
    meta: '290 sq ft · King or twin beds',
    text: 'Wooden floors, a leather lounge chair, separate dry and wet bath, and a coffee maker.',
    price: '₹5,699',
    img: IMG.deluxe,
  },
  {
    name: 'Deluxe Suite',
    meta: '386 sq ft · King or twin beds',
    text: 'A separate drawing room, two Android TVs, leather lounge chair and hair dryer.',
    price: '₹7,399',
    img: IMG.suite,
  },
];

const HIGHLIGHTS = [
  { Icon: AwardIcon, text: 'Best Maintained Property · Govt. of Andhra Pradesh' },
  { Icon: ClockIcon, text: '24/7 front desk & concierge' },
  { Icon: WifiIcon, text: 'Free high-speed Wi-Fi' },
  { Icon: ParkingIcon, text: 'On-site parking' },
];

const GALLERY = [
  { src: IMG.lobby, alt: 'Reception lobby', big: true },
  { src: IMG.suiteSitOut, alt: 'Deluxe Suite sit-out' },
  { src: IMG.banquet, alt: 'Banquet hall' },
  { src: IMG.restaurant, alt: 'Ice & Spice restaurant' },
  { src: IMG.executive, alt: 'Executive Room' },
];

export default async function HomePage() {
  const posts = await getJournalPosts(3);

  return (
    <div className="site glass-page text-cream">
      <GlassBackdrop />
      {/* Hero */}
      <section className="relative m-3 flex min-h-[620px] items-end overflow-hidden rounded-[32px] bg-ink md:min-h-[780px] md:rounded-[44px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={IMG.lobby}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/HIC_Hero_Banner.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,14,0.55)_0%,rgba(8,8,14,0.25)_40%,rgba(8,8,14,0.78)_100%)]"
        />

        <div className="glass-light glass-float absolute right-[clamp(28px,6vw,96px)] top-[150px] hidden w-[230px] rounded-[30px] p-[22px] lg:block">
          <p className="m-0 text-[13px] font-medium text-white/75">Rooms from</p>
          <p className="m-0 mt-1.5 text-[44px] font-semibold leading-none tracking-[-0.03em]">₹4,499</p>
          <p className="m-0 mt-2 text-[13px] text-white/75">per night · best rate direct</p>
        </div>
        <div className="glass-light glass-float absolute right-[clamp(60px,11vw,190px)] top-[330px] hidden w-[200px] rounded-[30px] px-[22px] py-5 [animation-delay:-2.5s] lg:block">
          <p className="m-0 text-[13px] font-medium text-white/75">Front desk</p>
          <p className="m-0 mt-1.5 text-[34px] font-semibold leading-none tracking-[-0.03em]">24 / 7</p>
          <p className="m-0 mt-2 flex items-center gap-2 text-[13px] text-white/85">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#3DDC84]" />
            Open now
          </p>
        </div>

        <div className="wrap relative pb-[150px] md:pb-[170px]">
          <p className="glass-light glass-in m-0 inline-flex items-center gap-2.5 rounded-full px-[18px] py-2 text-[13px] font-medium">
            <span aria-hidden="true" className="size-2 rounded-full bg-gold-light" />
            Best Maintained Property · Hyderabad
          </p>
          <h1 className="glass-in mb-[22px] mt-[26px] max-w-[820px] font-display text-[clamp(46px,6.6vw,100px)] leading-[0.98] [animation-delay:0.15s]">
            Step into the <span className="whitespace-nowrap text-gold-light">Inner Circle</span>.
          </h1>
          <p className="glass-in m-0 max-w-[520px] text-[17px] leading-[1.6] text-white/85 [animation-delay:0.3s] md:text-[19px]">
            A modern hotel on Raj Bhavan Road, Somajiguda. Calm rooms, an in-house restaurant and spaces made for
            celebrations, in the heart of Hyderabad.
          </p>
        </div>
      </section>

      {/* Availability */}
      <div className="wrap relative z-[2] -mt-[104px]">
        <AvailabilityBar />
      </div>

      {/* Highlights */}
      <section aria-label="Highlights" className="wrap pt-11">
        <ul className="m-0 flex list-none flex-wrap justify-between gap-x-8 gap-y-4 p-0 text-[15px] text-cream-3">
          {HIGHLIGHTS.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon size={22} className="shrink-0 text-gold" />
              {text}
            </li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section id="about" className="mt-14 glass-band text-cream">
        <div className="wrap flex flex-wrap items-center gap-[72px] py-20 md:py-28">
          <div className="min-w-0 flex-[1_1_440px]">
            <SectionHeading light eyebrow="Welcome to Inner Circle" title="Style and substance, right in the city's centre." />
            <p className="mb-[18px] mt-6 text-[17px] leading-[1.75] text-soft">
              Inner Circle is a young business hotel in Somajiguda, made for travellers who want comfort, style and fair
              value under one roof. Interiors are minimal and urban; rooms are centrally air-conditioned, with
              high-speed Wi-Fi and proper workspaces.
            </p>
            <p className="mb-8 mt-0 text-[17px] leading-[1.75] text-soft">
              In town for meetings? Expect a quiet, professional atmosphere. Here to explore? Shopping and dining are all
              around you. And the whole house runs on eco-friendly, sustainable practices.
            </p>
            <div className="flex flex-wrap gap-3">
              <GoldButton href={ROUTES.rooms}>
                Explore rooms
                <ArrowIcon size={18} />
              </GoldButton>
              <GhostButton href="#contact" tone="light">
                Find us
              </GhostButton>
            </div>
          </div>
          <div className="relative min-w-0 flex-[1_1_440px]">
            <Photo
              src={IMG.executive}
              alt="A guest room at Hotel Inner Circle"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-square w-full rounded-[32px]"
            />
            <div className="absolute -bottom-10 left-6 flex size-[172px] flex-col items-center justify-center rounded-full border border-gold bg-ink p-[22px] text-center text-cream">
              <AwardIcon size={24} className="text-gold" />
              <p className="mb-1 mt-2 font-display text-[19px] leading-[1.1]">Best Maintained Property</p>
              <p className="m-0 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#BDB6AB]">
                Govt. of Andhra Pradesh
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="wrap pb-28 pt-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            className="max-w-[660px]"
            eyebrow="Rooms & Suites"
            title="Four ways to stay, from smart Standard to the Deluxe Suite."
          />
          <GhostButton href={ROUTES.rooms} className="!min-h-[46px] !px-[22px] !text-sm">
            Compare all rooms
            <ArrowIcon size={18} />
          </GhostButton>
        </div>
        <div className="flex flex-wrap gap-6">
          {ROOMS.map((r) => (
            <article
              key={r.name}
              className="flex min-w-0 flex-[1_1_250px] flex-col overflow-hidden rounded-[28px] border border-line-2 bg-ink-2"
            >
              <Photo src={r.img} alt={r.name} sizes="(min-width: 1240px) 290px, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full" />
              <div className="flex grow flex-col gap-2.5 p-6">
                <p className="m-0 text-xs tracking-[0.04em] text-mute">{r.meta}</p>
                <h3 className="m-0 font-display text-[30px] font-medium leading-[1.1]">{r.name}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-soft">{r.text}</p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line-2 pt-[18px]">
                  <p className="m-0 text-[13px] text-mute">
                    From <span className="text-xl font-semibold text-cream">{r.price}</span> / night
                  </p>
                  <a
                    href={BOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book the ${r.name}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-light"
                  >
                    Book
                    <ArrowIcon size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dine & celebrate */}
      <section className="border-y border-line-2 bg-ink-2">
        <div className="wrap py-28">
          <SectionHeading className="max-w-[680px]" eyebrow="Dine & celebrate" title="Come for the room. Stay for the table." />
          <div className="mt-12 flex flex-wrap gap-8">
            {[
              {
                img: IMG.restaurant,
                alt: 'Ice & Spice restaurant',
                eyebrow: 'Restaurant · Indian & continental',
                title: 'Ice & Spice',
                text: 'Our in-house restaurant brings Indian and continental favourites to the table, plated with pride, from a working lunch to a long family dinner.',
                href: ROUTES.dining,
                cta: 'Explore the restaurant',
              },
              {
                img: IMG.banquet,
                alt: 'Banquet hall',
                eyebrow: 'Banquets · Private dining',
                title: 'Celebrations & events',
                text: 'Weddings, corporate events and family gatherings, with planning, décor and dining handled by our in-house team, from concept to execution.',
                href: ROUTES.banquets,
                cta: 'Plan your event',
              },
            ].map((c) => (
              <article key={c.title} className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
                <Photo src={c.img} alt={c.alt} sizes="(min-width: 1024px) 590px, 100vw" className="aspect-[16/10] w-full rounded-[28px]" />
                <p className="mb-0 mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-mute">{c.eyebrow}</p>
                <h3 className="m-0 font-display text-[42px] font-medium leading-[1.05]">{c.title}</h3>
                <p className="m-0 max-w-[520px] text-base leading-[1.7] text-soft">{c.text}</p>
                <ArrowLink href={c.href}>{c.cta}</ArrowLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="wrap pb-28 pt-[120px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Gallery" title="A look inside." />
          <div className="flex max-w-[400px] flex-col items-start gap-2">
            <p className="m-0 text-[15px] leading-[1.7] text-mute">
              Rooms, restaurant, banquets and the moments our guests share with us.
            </p>
            <ArrowLink href={ROUTES.gallery}>View the full gallery</ArrowLink>
          </div>
        </div>
        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[230px] md:grid-cols-4">
          {GALLERY.map((g) => (
            <Photo
              key={g.alt}
              src={g.src}
              alt={g.alt}
              sizes={g.big ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
              className={`h-full w-full rounded-[28px] ${g.big ? 'col-span-2 row-span-2' : ''}`}
            />
          ))}
        </div>
      </section>

      {/* Journal */}
      <section className="glass-band text-cream">
        <div className="wrap py-28">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading light eyebrow="From the journal" title="Stories from the house." />
            <GhostButton href={ROUTES.blog} tone="light" className="!min-h-[46px] !px-[22px] !text-sm">
              View all articles
              <ArrowIcon size={18} />
            </GhostButton>
          </div>
          <div className="flex flex-wrap gap-7">
            {posts.map((p) => (
              <article key={p.href} className="group flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-ink-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mb-0 mt-1.5 text-xs font-bold uppercase tracking-[0.16em] text-bronze">
                  {p.date} · {p.tag}
                </p>
                <h3 className="m-0 font-display text-[26px] font-semibold leading-[1.2]">
                  <Link href={p.href} className="text-cream hover:text-bronze">
                    {p.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="wrap flex flex-wrap items-center gap-16 py-[120px]">
        <div className="min-w-0 flex-[1_1_400px]">
          <SectionHeading eyebrow="Find us" title="Central, connected and easy to reach." />
          <p className="mb-8 mt-5 max-w-[480px] text-[17px] leading-[1.7] text-soft">
            On Raj Bhavan Road in Somajiguda, close to Punjagutta, with shopping, dining and the city&apos;s business
            districts all around.
          </p>
          <ul className="mb-9 mt-0 flex list-none flex-col gap-[18px] p-0 text-base leading-[1.6]">
            <li className="flex gap-3.5">
              <PinIcon size={22} className="shrink-0 text-gold" />
              <span>House No 6-3-905, Raj Bhavan Road, Matha Nagar, Somajiguda, Hyderabad, Telangana 500082</span>
            </li>
            <li className="flex gap-3.5">
              <PhoneIcon size={22} className="shrink-0 text-gold" />
              <a href={PHONE_HREF} className="text-cream hover:text-gold">
                {PHONE_LABEL} <span className="text-mute">· front desk, 24/7</span>
              </a>
            </li>
            <li className="flex gap-3.5">
              <MailIcon size={22} className="shrink-0 text-gold" />
              <a href={`mailto:${EMAIL}`} className="text-cream hover:text-gold">
                {EMAIL}
              </a>
            </li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <GoldButton href={MAPS_URL}>Get directions</GoldButton>
            <GhostButton href={PHONE_HREF}>Call the front desk</GhostButton>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-line-2 bg-ink-3">
            <iframe
              title="Map showing Hotel Inner Circle, Somajiguda"
              src="https://www.google.com/maps?q=Hotel+Inner+Circle+Somajiguda+Hyderabad&output=embed"
              className="h-full w-full border-0 [filter:grayscale(0.4)_invert(0.9)_hue-rotate(180deg)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
