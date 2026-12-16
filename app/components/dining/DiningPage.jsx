import GlassBackdrop from '../site/GlassBackdrop';
import Link from 'next/link';
import Menu from '@/app/(pages)/ice_spice.php/Menu';
import { getJournalPosts } from '../site/journal';
import { ClocheIcon, GlassIcon } from '../site/icons';
import { ArrowLink, EMAIL, GhostButton, GoldButton, IMG, PHONE_HREF, PHONE_LABEL, Photo, ROUTES, SectionHeading } from '../site/ui';

const KITCHEN = [
  {
    title: 'Soups & starters',
    text: 'Warming shorbas and crisp, shareable bites to start, including our crispy veg spring rolls.',
    img: 'https://i.pinimg.com/736x/fa/48/34/fa4834158a907a5fe92697ba440c9a85.jpg',
    alt: 'A bowl of tomato shorba',
  },
  {
    title: 'Indian classics',
    text: 'Familiar favourites, cooked fresh and plated with care.',
    img: IMG.restaurant,
    alt: 'The Ice & Spice dining room',
  },
  {
    title: 'Continental & mocktails',
    text: 'Pizza, pasta and sizzlers, with fresh mocktails and coolers to match.',
    img: 'https://i.pinimg.com/1200x/57/cd/dd/57cddd925ee9c23164c2cfb69faf0e92.jpg',
    alt: 'A virgin mojito',
  },
];

export default async function DiningPage() {
  const all = await getJournalPosts(6);
  const kitchenPosts = (all.filter((p) => /ice|spice|kitchen|dining|food|roll|culinary/i.test(p.title + p.tag)).length
    ? all.filter((p) => /ice|spice|kitchen|dining|food|roll|culinary/i.test(p.title + p.tag))
    : all
  ).slice(0, 2);

  return (
    <div className="site glass-page text-cream">
      <GlassBackdrop />
      {/* Hero */}
      <section className="relative m-3 flex min-h-[520px] items-end md:min-h-[620px] overflow-hidden rounded-[32px] md:rounded-[44px]">
        <Photo src={IMG.restaurant} alt="" priority className="!absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[rgba(10,11,13,0.5)]" />
        <div className="wrap relative pt-[130px] pb-[72px] md:pb-[88px]">
          <p className="eyebrow text-gold">The restaurant at Hotel Inner Circle</p>
          <h1 className="mb-5 mt-4 font-display text-[clamp(64px,9vw,132px)] font-medium leading-[0.92] tracking-[-0.02em]">
            Ice <em className="italic text-gold">&amp;</em> Spice
          </h1>
          <p className="mb-8 mt-0 max-w-[560px] text-[17px] leading-[1.6] text-cream-2 md:text-[19px]">
            Indian and continental dishes, plated with pride, in the heart of Somajiguda.
          </p>
          <div className="flex flex-wrap gap-3">
            <GoldButton href={PHONE_HREF} size="lg">
              Reserve a table
            </GoldButton>
            <GhostButton href="#menu" tone="overlay" size="lg">
              See the menu
            </GhostButton>
          </div>
        </div>
      </section>

      {/* Details */}
      <section aria-label="Restaurant details" className="border-b border-line">
        <dl className="wrap m-0 flex flex-wrap gap-x-10 gap-y-6 py-9">
          {[
            ['Cuisine', 'Indian & continental'],
            ['Room service', 'For hotel guests'],
            ['Reservations', <a key="t" href={PHONE_HREF} className="text-cream hover:text-gold">{PHONE_LABEL}</a>],
            ['Find us', 'Hotel Inner Circle, Raj Bhavan Road'],
          ].map(([k, v]) => (
            <div key={k} className="flex-[1_1_200px]">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mute">{k}</dt>
              <dd className="mb-0 ml-0 mt-1.5 text-[17px] text-cream">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Story */}
      <section className="glass-band text-cream">
        <div className="wrap flex flex-wrap items-center gap-[72px] py-20 md:py-28">
          <div className="min-w-0 flex-[1_1_440px]">
            <SectionHeading light eyebrow="Plated with pride" title="Familiar flavours, cooked with care." />
            <p className="mb-[18px] mt-6 text-[17px] leading-[1.75] text-soft">
              Ice &amp; Spice is the in-house restaurant at Hotel Inner Circle, serving Indian and continental dishes and
              beverages in a relaxed, premium setting.
            </p>
            <p className="m-0 text-[17px] leading-[1.75] text-soft">
              Drop in for a working lunch, bring the family for dinner, or meet friends for a quick bite between plans.
              Every plate leaves the kitchen looking as good as it tastes.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <Photo src={IMG.restaurant} alt="The Ice & Spice dining room" sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[5/4] w-full rounded-[32px]" />
          </div>
        </div>
      </section>

      {/* From the kitchen */}
      <section id="menu" className="wrap scroll-mt-24 pb-[104px] pt-[120px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading className="max-w-[640px]" eyebrow="From the kitchen" title="Something for every appetite." />
          <GhostButton href="#full-menu" className="!min-h-[46px] !px-[22px] !text-sm">
            Browse the full menu
          </GhostButton>
        </div>
        <div className="flex flex-wrap gap-7">
          {KITCHEN.map((k) => (
            <article key={k.title} className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-ink-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.img} alt={k.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <h3 className="mb-0 mt-2 font-display text-[32px] font-medium leading-[1.1]">{k.title}</h3>
              <p className="m-0 text-[15px] leading-[1.65] text-soft">{k.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Private & in-room dining */}
      <section className="border-y border-line-2 bg-ink-2">
        <div className="wrap flex flex-wrap gap-7 py-[104px]">
          {[
            {
              Icon: GlassIcon,
              title: 'Private dining',
              text: 'Hosting a small celebration or a business dinner? Our banquet team can set a private table for you, with dinner planning and décor handled in-house.',
              href: ROUTES.banquets,
              cta: 'Plan a private dinner',
            },
            {
              Icon: ClocheIcon,
              title: 'In-room dining',
              text: 'Staying with us and prefer a quiet night in? Room service brings the Ice & Spice kitchen to your door.',
              href: ROUTES.rooms,
              cta: 'See our rooms',
            },
          ].map(({ Icon, title, text, href, cta }) => (
            <article
              key={title}
              className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5 rounded-[28px] border border-line-2 bg-ink p-8 sm:p-10"
            >
              <Icon size={32} strokeWidth={1.5} className="text-gold" />
              <h3 className="mb-0 mt-1.5 font-display text-4xl font-medium leading-[1.1]">{title}</h3>
              <p className="m-0 text-base leading-[1.7] text-soft">{text}</p>
              <ArrowLink href={href}>{cta}</ArrowLink>
            </article>
          ))}
        </div>
      </section>

      {/* Full (orderable) menu — the existing menu & order system */}
      <section id="full-menu" className="mx-3 scroll-mt-24 overflow-hidden rounded-[32px] bg-white md:rounded-[44px]">
        <div className="site wrap pt-20 text-[#16181D] [&_.eyebrow]:!text-[#B8480A]">
          <SectionHeading light eyebrow="The full menu" title="Browse and order." />
          <p className="mb-0 mt-4 max-w-[560px] text-base leading-[1.7] text-[#4A4E59]">
            Search the menu by category. Staying with us? Place an order and we&apos;ll bring it to your room.
          </p>
        </div>
        <Menu />
      </section>

      {/* Journal */}
      {kitchenPosts.length > 0 && (
        <section className="wrap py-28">
          <SectionHeading eyebrow="From the journal" title="Stories from the kitchen." className="mb-10" />
          <div className="flex flex-wrap gap-7">
            {kitchenPosts.map((p) => (
              <article
                key={p.href}
                className="flex min-w-0 flex-[1_1_420px] flex-wrap items-center gap-6 rounded-[28px] border border-line-2 bg-ink-2 p-5"
              >
                <div className="relative aspect-square flex-[0_0_140px] overflow-hidden rounded-xl bg-ink-4 sm:flex-[0_0_180px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-[1_1_200px]">
                  <p className="mb-2 mt-0 text-xs font-semibold uppercase tracking-[0.16em] text-gold">{p.date}</p>
                  <h3 className="m-0 font-display text-[25px] font-semibold leading-[1.2]">
                    <Link href={p.href} className="text-cream hover:text-gold">
                      {p.title}
                    </Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Reserve */}
      <section className="wrap pb-28">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[36px] glass-card border border-line-2 bg-ink-2 p-8 text-cream sm:p-14">
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 className="mb-3 mt-0 font-display text-[clamp(34px,3.6vw,48px)] font-medium leading-[1.05]">Reserve your table.</h2>
            <p className="m-0 max-w-[520px] text-[17px] leading-[1.7] text-soft">
              Call us to book a table or plan a group meal. We&apos;ll have everything ready when you arrive.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={PHONE_HREF}
              className="inline-flex min-h-[52px] items-center rounded-full bg-gold px-7 text-[15px] font-semibold text-ink hover:bg-gold-light"
            >
              Call {PHONE_LABEL}
            </a>
            <GhostButton href={`mailto:${EMAIL}`} tone="light" size="lg">
              Email us
            </GhostButton>
          </div>
        </div>
      </section>
    </div>
  );
}
