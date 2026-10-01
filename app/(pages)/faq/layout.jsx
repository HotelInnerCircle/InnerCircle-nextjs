export const metadata = {
  title: 'FAQs – Check-in, Rooms, Dining & Events | Hotel Inner Circle',
  description:
    'Find answers to common questions about rooms, amenities, dining, banquet halls, location and booking at Hotel Inner Circle, Somajiguda, Hyderabad.',
  keywords: [
    'Hotel Inner Circle FAQ',
    'hotel check-in Hyderabad',
    'hotel amenities Somajiguda',
    'hotel parking Somajiguda',
  ],
  alternates: {
    canonical: 'https://hotelinnercircle.in/faq',
  },
  openGraph: {
    title: 'FAQs – Check-in, Rooms, Dining & Events | Hotel Inner Circle',
    description:
      'Find answers to common questions about rooms, amenities, dining, banquet halls, location and booking at Hotel Inner Circle, Somajiguda, Hyderabad.',
    url: 'https://hotelinnercircle.in/faq',
    siteName: 'Hotel Inner Circle',
    images: [
      {
        url: 'https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/5.Inner%20Circle%20Reception%20Lobby.jpg',
        width: 1200,
        height: 630,
        alt: 'Hotel Inner Circle FAQ',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQs – Check-in, Rooms, Dining & Events | Hotel Inner Circle',
    description:
      'Find answers to common questions about rooms, amenities, dining, banquet halls, location and booking at Hotel Inner Circle, Somajiguda, Hyderabad.',
    images: [
      'https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/5.Inner%20Circle%20Reception%20Lobby.jpg',
    ],
  },
  robots: { index: true, follow: true },
};

export default function FaqLayout({ children }) {
  return children;
}
