'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from './icons';
import { BOOK_URL, EMAIL, IMG, PHONE_HREF, PHONE_LABEL, ROUTES } from './ui';

const NAV = [
  { label: 'Rooms', href: ROUTES.rooms },
  { label: 'Dining', href: ROUTES.dining },
  { label: 'Events', href: ROUTES.banquets },
  { label: 'Gallery', href: ROUTES.gallery },
  { label: 'About', href: ROUTES.about },
  { label: 'Contact', href: ROUTES.contact },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href) => decodeURI(pathname) === decodeURI(href);

  return (
    <div className="site text-cream">
      <header className="fixed inset-x-0 top-3 z-40 px-3">
        <div className="glass-strong glass-in mx-auto flex max-w-[1180px] items-center justify-between gap-4 rounded-full py-2 pl-5 pr-2 md:pl-7">
          <Link href={ROUTES.home} aria-label="Hotel Inner Circle, home" className="shrink-0">
            <Image
              src={IMG.logo}
              alt="Hotel Inner Circle"
              width={176}
              height={56}
              priority
              className="h-10 w-auto object-contain md:h-11"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`rounded-full px-4 py-2.5 transition-colors hover:bg-white/15 ${
                  isActive(item.href) ? 'bg-white/15 text-gold-light' : 'text-cream'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center whitespace-nowrap rounded-full bg-gold px-6 text-sm font-semibold text-ink hover:text-ink"
            >
              Book now
            </a>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-line-4 bg-white/10 text-cream lg:hidden"
            >
              {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(7,8,13,0.72)] backdrop-blur-2xl lg:hidden"
        >
          <div className="wrap flex items-center justify-between py-4">
            <Image src={IMG.logo} alt="Hotel Inner Circle" width={176} height={56} className="h-12 w-auto object-contain" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="inline-flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-line-4 bg-transparent text-cream"
            >
              <CloseIcon size={20} />
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex flex-col pb-10 pt-4">
            {[{ label: 'Home', href: ROUTES.home }, ...NAV].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`border-b border-line py-4 font-display text-[30px] leading-tight ${
                  isActive(item.href) ? 'text-gold' : 'text-cream'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-8 flex flex-col gap-3 text-[15px] text-mute">
              <a href={PHONE_HREF} className="flex items-center gap-3 text-cream">
                <PhoneIcon size={18} /> {PHONE_LABEL} · 24/7
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-cream">
                <MailIcon size={18} /> {EMAIL}
              </a>
            </div>
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[52px] items-center justify-center rounded-full bg-gold text-[15px] font-semibold text-ink"
            >
              Book direct
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
