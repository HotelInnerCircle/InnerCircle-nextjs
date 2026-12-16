// Stroke icons used across the Inner Circle redesign.
// All decorative (aria-hidden); pair with visible text or an aria-label on the control.

function Svg({ size = 20, strokeWidth = 1.6, className, children, style }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      {children}
    </svg>
  );
}

export const PinIcon = (p) => (
  <Svg {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
);
export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </Svg>
);
export const MailIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Svg>
);
export const ArrowIcon = (p) => (
  <Svg strokeWidth={1.8} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);
export const CheckIcon = (p) => (
  <Svg strokeWidth={1.8} {...p}>
    <path d="m5 12 4 4 10-10" />
  </Svg>
);
export const AwardIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5" />
  </Svg>
);
export const ClockIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);
export const WifiIcon = (p) => (
  <Svg {...p}>
    <path d="M2 9a15 15 0 0 1 20 0" />
    <path d="M5.5 12.5a10 10 0 0 1 13 0" />
    <path d="M9 16a5 5 0 0 1 6 0" />
    <path d="M12 19.5h.01" />
  </Svg>
);
export const ParkingIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M10 17V7h3.5a3 3 0 0 1 0 6H10" />
  </Svg>
);
export const SnowIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3v18M5.5 6.5l13 11M18.5 6.5l-13 11M3 12h18" />
  </Svg>
);
export const ClocheIcon = (p) => (
  <Svg {...p}>
    <path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 9V7M10 7h4" />
  </Svg>
);
export const PersonIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="7" r="3.5" />
    <path d="M5 21a7 7 0 0 1 14 0" />
  </Svg>
);
export const GlassIcon = (p) => (
  <Svg {...p}>
    <path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3zM12 13v8M9 21h6" />
  </Svg>
);
export const RingsIcon = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="14" r="5" />
    <circle cx="15" cy="14" r="5" />
    <path d="M10 4l2 3 2-3" />
  </Svg>
);
export const BriefcaseIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
  </Svg>
);
export const CakeIcon = (p) => (
  <Svg {...p}>
    <path d="M4 21h16M5 21v-8h14v8M8 13V9M12 13V9M16 13V9M8 6v.01M12 5v.01M16 6v.01" />
  </Svg>
);
export const StarIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
  </Svg>
);
export const CutleryIcon = (p) => (
  <Svg {...p}>
    <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1-3 3-3 6v4h3" />
  </Svg>
);
export const BedIcon = (p) => (
  <Svg {...p}>
    <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
    <circle cx="7" cy="11" r="1.5" />
  </Svg>
);
export const MenuIcon = (p) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);
export const CloseIcon = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
export const InstagramIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </Svg>
);
export const FacebookIcon = (p) => (
  <Svg {...p}>
    <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
  </Svg>
);
export const LinkedInIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7v.01M12 17v-7M12 13a3 3 0 0 1 6 0v4" />
  </Svg>
);
