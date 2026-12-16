import GlassBackdrop from '../site/GlassBackdrop';
import EnquiryForm from '../site/EnquiryForm';
import {
  BedIcon,
  BriefcaseIcon,
  CakeIcon,
  CutleryIcon,
  GlassIcon,
  MailIcon,
  ParkingIcon,
  PersonIcon,
  PhoneIcon,
  RingsIcon,
  StarIcon,
} from '../site/icons';
import { EMAIL, GhostButton, GoldButton, IMG, PHONE_HREF, PHONE_LABEL, Photo, SectionHeading } from '../site/ui';

const OCCASIONS = [
  { Icon: RingsIcon, title: 'Weddings & receptions', text: 'Engagements, receptions and wedding celebrations, with planning and décor handled in-house.' },
  { Icon: BriefcaseIcon, title: 'Corporate events', text: 'Meetings, launches and team dinners, with event décor, dining and rooms for visiting guests.' },
  { Icon: CakeIcon, title: 'Family celebrations', text: 'Birthdays, anniversaries and get-togethers, made easy from the first call to the last guest.' },
  { Icon: GlassIcon, title: 'Private dining', text: 'Intimate dinners for family, friends or clients, served by the Ice & Spice kitchen.' },
];

const SPACES = [
  {
    img: IMG.banquet,
    alt: 'The banquet hall at Hotel Inner Circle',
    title: 'Banquet hall',
    text: 'Our main event space for weddings, receptions and corporate gatherings, dressed to suit your occasion.',
    facts: [
      ['Best for', 'Weddings, receptions & corporate events'],
      ['Layouts', 'Arranged to suit your event'],
    ],
  },
  {
    img: IMG.banquetLocal,
    alt: 'A private dining setup',
    title: 'Private dining room',
    text: 'A quieter setting for family dinners, business meals and small celebrations, with service from our restaurant team.',
    facts: [['Best for', 'Dinners & small gatherings']],
  },
];

const SERVICES = [
  { Icon: RingsIcon, title: 'Wedding planning', text: 'Help with the plan, the timings and the details on the day.' },
  { Icon: StarIcon, title: 'Event décor', text: 'Décor for weddings and corporate events, styled to your theme.' },
  { Icon: CutleryIcon, title: 'Dinner planning & fine dining', text: 'Menus planned with you and served by the Ice & Spice kitchen.' },
  { Icon: BedIcon, title: 'Rooms for your guests', text: 'Out-of-town guests can stay on-site in our rooms and suites.' },
  { Icon: ParkingIcon, title: 'Parking', text: 'On-site parking for you and your guests.' },
  { Icon: PersonIcon, title: 'Concierge service', text: 'Help for you and your guests before, during and after the event.' },
];

const STEPS = [
  { no: '01', title: 'Tell us your plans', text: 'Share the date, the guest count and the kind of event you have in mind.' },
  { no: '02', title: 'Visit and finalise', text: 'See the space, choose your menu and settle décor and timings with our team.' },
  { no: '03', title: 'Celebrate', text: 'On the day, we run everything behind the scenes so you can enjoy it.' },
];

export default function BanquetsPage() {
  return (
    <div className="site glass-page text-cream">
      <GlassBackdrop />
      {/* Hero */}
      <section className="relative m-3 flex min-h-[540px] items-end md:min-h-[640px] overflow-hidden rounded-[32px] md:rounded-[44px]">
        <Photo src={IMG.banquet2} alt="" priority className="!absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[rgba(10,11,13,0.5)]" />
        <div className="wrap relative pt-[130px] pb-20 md:pb-24">
          <p className="eyebrow text-gold">Banquets &amp; private dining</p>
          <h1 className="mb-[22px] mt-4 max-w-[880px] font-display text-[clamp(52px,7vw,104px)] font-medium leading-[0.96] tracking-[-0.015em]">
            Celebrations, <em className="italic text-gold">beautifully</em> handled.
          </h1>
          <p className="mb-8 mt-0 max-w-[580px] text-[17px] leading-[1.6] text-cream-2 md:text-[19px]">
            Weddings, corporate events and family gatherings in the heart of Somajiguda. From concept to execution, we
            handle every detail.
          </p>
          <div className="flex flex-wrap gap-3">
            <GoldButton href="#enquire" size="lg">
              Send an enquiry
            </GoldButton>
            <GhostButton href={PHONE_HREF} tone="overlay" size="lg">
              Call our team
            </GhostButton>
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className="wrap pb-[104px] pt-[120px]">
        <SectionHeading
          className="mb-12 max-w-[680px]"
          eyebrow="Occasions"
          title="Whatever you're celebrating, we'll set the stage."
        />
        <div className="flex flex-wrap gap-5">
          {OCCASIONS.map(({ Icon, title, text }) => (
            <article
              key={title}
              className="flex min-w-0 flex-[1_1_250px] flex-col gap-3 rounded-[28px] border border-line-2 bg-ink-2 px-7 py-8"
            >
              <Icon size={30} strokeWidth={1.5} className="text-gold" />
              <h3 className="mb-0 mt-2 font-display text-[28px] font-medium leading-[1.1]">{title}</h3>
              <p className="m-0 text-[15px] leading-[1.65] text-soft">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Spaces */}
      <section className="border-y border-line-2 bg-ink-2">
        <div className="wrap py-28">
          <SectionHeading className="mb-12 max-w-[680px]" eyebrow="Our spaces" title="Room for a crowd, or just a few." />
          <div className="flex flex-wrap gap-8">
            {SPACES.map((s) => (
              <article key={s.title} className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
                <Photo src={s.img} alt={s.alt} sizes="(min-width: 1024px) 590px, 100vw" className="aspect-[16/10] w-full rounded-[28px]" />
                <h3 className="mb-0 mt-1.5 font-display text-[38px] font-medium leading-[1.05]">{s.title}</h3>
                <p className="m-0 text-base leading-[1.7] text-soft">{s.text}</p>
                <dl className="mb-0 mt-1 flex flex-wrap gap-x-10 gap-y-4 border-t border-line-2 pt-[18px]">
                  {s.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mute">{k}</dt>
                      <dd className="mb-0 ml-0 mt-1 text-[17px]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="glass-band text-cream">
        <div className="wrap py-28">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading light className="max-w-[640px]" eyebrow="Our services" title="From concept to execution." />
            <p className="m-0 max-w-[400px] text-base leading-[1.7] text-soft">
              One team plans, decorates, cooks and hosts, so you only have one call to make.
            </p>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-4 p-0">
            {SERVICES.map(({ Icon, title, text }) => (
              <li key={title} className="flex flex-[1_1_340px] gap-[18px] rounded-[28px] border border-line-2 bg-ink-2 p-[26px]">
                <Icon size={28} strokeWidth={1.5} className="shrink-0 text-bronze" />
                <div>
                  <p className="mb-1 mt-0 text-[17px] font-semibold">{title}</p>
                  <p className="m-0 text-[15px] leading-[1.6] text-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="wrap pb-10 pt-[120px]">
        <SectionHeading eyebrow="How it works" title="Three steps to a great event." className="mb-12" />
        <ol className="m-0 flex list-none flex-wrap gap-7 p-0">
          {STEPS.map((s) => (
            <li key={s.no} className="min-w-0 flex-[1_1_300px] border-t border-gold pt-6">
              <p className="mb-3 mt-0 font-display text-[44px] leading-none text-gold">{s.no}</p>
              <p className="mb-2 mt-0 text-[19px] font-semibold">{s.title}</p>
              <p className="m-0 text-[15px] leading-[1.65] text-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Enquire */}
      <section id="enquire" className="wrap flex scroll-mt-24 flex-wrap gap-14 pb-[120px] pt-20">
        <div className="min-w-0 flex-[1_1_360px]">
          <SectionHeading eyebrow="Enquire" title="Plan your event with us." />
          <p className="mb-8 mt-5 max-w-[420px] text-[17px] leading-[1.7] text-soft">
            Tell us a little about your occasion and our events team will get back to you.
          </p>
          <ul className="m-0 flex list-none flex-col gap-4 p-0 text-base">
            <li className="flex items-center gap-3.5">
              <PhoneIcon size={22} className="shrink-0 text-gold" />
              <a href={PHONE_HREF} className="text-cream hover:text-gold">
                {PHONE_LABEL}
              </a>
            </li>
            <li className="flex items-center gap-3.5">
              <MailIcon size={22} className="shrink-0 text-gold" />
              <a href={`mailto:${EMAIL}`} className="text-cream hover:text-gold">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
        <EnquiryForm />
      </section>
    </div>
  );
}
