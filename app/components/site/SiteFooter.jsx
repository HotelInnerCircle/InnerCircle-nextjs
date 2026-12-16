import Image from 'next/image';
import Link from 'next/link';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './icons';
import { EMAIL, IMG, PHONE_HREF, PHONE_LABEL, ROUTES } from './ui';

const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/hotelinnercircle/', Icon: InstagramIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/hotelinnercirclehyderabad', Icon: FacebookIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/showcase/saboorks/?viewAsMember=true', Icon: LinkedInIcon },
];

const EXPLORE = [
  { label: 'Home', href: ROUTES.home },
  { label: 'Rooms & Suites', href: ROUTES.rooms },
  { label: 'Ice & Spice', href: ROUTES.dining },
  { label: 'Banquets & Events', href: ROUTES.banquets },
  { label: 'Gallery', href: ROUTES.gallery },
  { label: 'Journal', href: ROUTES.blog },
  { label: 'FAQs', href: ROUTES.faq },
  { label: 'Privacy policy', href: '/privacy.php' },
];

const colTitle = 'm-0 mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cream';

export default function SiteFooter() {
  return (
    <footer id="site-footer" className="site border-t border-line bg-ink-deep text-sm text-mute">
      <div className="wrap pb-8 pt-[72px]">
        <div className="flex flex-wrap gap-12">
          <div className="flex min-w-0 flex-[2_1_280px] flex-col gap-[18px]">
            <Link href={ROUTES.home} aria-label="Hotel Inner Circle, home" className="w-fit">
              <Image src={IMG.logo} alt="Hotel Inner Circle" width={176} height={56} className="h-14 w-auto object-contain" />
            </Link>
            <p className="m-0 max-w-[320px] leading-[1.7]">
              A modern business hotel on Raj Bhavan Road, Somajiguda, crafted for comfort, style and a stay worth
              remembering.
            </p>
            <div className="flex gap-2.5">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-2 text-cream-3 hover:border-gold hover:text-gold"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explore" className="flex flex-[1_1_160px] flex-col gap-2.5">
            <p className={colTitle}>Explore</p>
            {EXPLORE.map((l) => (
              <Link key={l.href} href={l.href} className="text-mute hover:text-gold">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-[1_1_160px] flex-col gap-2.5">
            <p className={colTitle}>Guest services</p>
            <p className="m-0">24/7 front desk</p>
            <p className="m-0">Concierge</p>
            <p className="m-0">Room service</p>
            <p className="m-0">Free Wi-Fi</p>
            <p className="m-0">Parking</p>
          </div>

          <div className="flex flex-[1_1_220px] flex-col gap-2.5">
            <p className={colTitle}>Contact</p>
            <a href={PHONE_HREF} className="text-mute hover:text-gold">
              {PHONE_LABEL}
            </a>
            <a href={`mailto:${EMAIL}`} className="text-mute hover:text-gold">
              {EMAIL}
            </a>
            <p className="m-0 leading-[1.7]">6-3-905, Raj Bhavan Road, Somajiguda, Hyderabad 500082</p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-[#1E2127] pt-6 text-[13px]">
          <p className="m-0">© {new Date().getFullYear()} Hotel Inner Circle. All rights reserved.</p>
          <p className="m-0">
            Designed and developed by{' '}
            <a href="https://broaddcast.com" target="_blank" rel="noopener noreferrer" className="text-mute hover:text-gold">
              BroaddCast
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
