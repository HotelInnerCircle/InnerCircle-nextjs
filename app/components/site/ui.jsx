import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon } from './icons';

export const BOOK_URL =
  'https://bookings.resavenue.com/resBooking/rooms?regCode=TZVG1203&roomSearchId=51cc932e10db47048a8e45b7a7ff1ee5&adult_1=2';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Hotel+Inner+Circle+Somajiguda+Hyderabad';
export const PHONE_HREF = 'tel:+919951699516';
export const PHONE_LABEL = '+91 99516 99516';
export const EMAIL = 'info@hotelinnercircle.in';

export const ROUTES = {
  home: '/',
  rooms: '/rooms.php',
  dining: '/ice_spice.php',
  banquets: '/banqueting-halls-&-private-dining',
  gallery: '/gallery.php',
  about: '/about-us',
  contact: '/contact.php',
  blog: '/blog',
  faq: '/faq',
};

export const IMG = {
  logo: '/logos/HIC-white-logo.png',
  lobby: 'https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/5.Inner%20Circle%20Reception%20Lobby.jpg',
  banquet: 'https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/9.Inner%20Circle%20Influence.%20Banquet%20Hall.jpg',
  banquet2: 'https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/10.Inner%20Circle%20In-fluence%20Banquet%20Hall.jpg',
  event: 'https://ik.imagekit.io/b7gayfw2v/Gallery/Events/DSC02608.webp',
  event2: 'https://ik.imagekit.io/b7gayfw2v/Gallery/Events/DSC02641.webp',
  restaurant: '/banquet/Restaurant 1 (1).webp',
  banquetLocal: '/banquet/DSC02785.webp',
  deluxeKing: '/Deluxe-King.avif',
  standard: '/Roomimages/StandardRoom/17.Inner Circle Standard Room.jpg',
  executive: '/Roomimages/ExecutiveRoom/18.Inner Circle Executive Room.jpg',
  deluxe: '/Roomimages/DeluxeRoom/20.Inner_Circle_Deluxe.Room.jpg',
  suite: '/Roomimages/DeluxeSuite/23.Iner Circle Deluxe  suit.Room.JPG',
  suiteSitOut: '/Roomimages/DeluxeSuite/22.Inner Circle Delux Suit Room sit-out.JPG',
};

/** A cover photo filling its (sized) box. */
export function Photo({ src, alt, className = '', sizes = '100vw', priority = false }) {
  return (
    <div className={`relative overflow-hidden bg-ink-3 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

const btnBase =
  'inline-flex items-center justify-center gap-2.5 rounded-full font-semibold box-border transition-colors whitespace-nowrap';

/** Gold pill button (internal or external link). */
export function GoldButton({ href, children, className = '', size = 'md', ...rest }) {
  const sz = size === 'lg' ? 'min-h-[52px] px-7 text-[15px]' : 'min-h-12 px-[26px] text-[15px]';
  return (
    <SmartLink
      href={href}
      className={`${btnBase} ${sz} bg-gold text-ink hover:bg-gold-light hover:text-ink ${className}`}
      {...rest}
    >
      {children}
    </SmartLink>
  );
}

/** Outline pill button. `tone="light"` for use on cream sections. */
export function GhostButton({ href, children, className = '', tone = 'dark', size = 'md', ...rest }) {
  const sz = size === 'lg' ? 'min-h-[52px] px-7 text-[15px]' : 'min-h-12 px-[26px] text-[15px]';
  const tones =
    tone === 'light'
      ? 'glass-btn border border-line-4 text-cream hover:border-gold hover:text-gold'
      : tone === 'overlay'
        ? 'glass-btn border border-white/30 text-cream hover:border-gold hover:text-gold'
        : 'glass-btn border border-line-4 text-cream hover:border-gold hover:text-gold';
  return (
    <SmartLink href={href} className={`${btnBase} ${sz} ${tones} ${className}`} {...rest}>
      {children}
    </SmartLink>
  );
}

/** Gold text link with trailing arrow. */
export function ArrowLink({ href, children, className = '', ...rest }) {
  return (
    <SmartLink
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-gold hover:text-gold-light ${className}`}
      {...rest}
    >
      {children}
      <ArrowIcon size={18} />
    </SmartLink>
  );
}

/** next/link for internal paths, <a> for external / tel / mailto / hash. */
export function SmartLink({ href, children, ...rest }) {
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    const newTab = href.startsWith('http');
    return (
      <a href={href} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

/** Eyebrow + display heading pair. */
export function SectionHeading({ eyebrow, title, light = false, className = '', as: Tag = 'h2' }) {
  return (
    <div className={className}>
      <p className={`eyebrow ${light ? 'font-bold text-bronze' : 'text-gold'}`}>{eyebrow}</p>
      <Tag className="h-display mt-3.5 mb-0">{title}</Tag>
    </div>
  );
}
