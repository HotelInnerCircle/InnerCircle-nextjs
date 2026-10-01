
import Hero from './components/Hero';
import RoomsSection from './components/RoomsSection';
import AboutSection from './components/AboutSection';
import TestimonialSection from './components/TestimonialSection';
import BlogPreview from './components/BlogPreview';

import ImageGallery from './(pages)/gallery.php/Gallery';

export const metadata = {
  title: "Hotel in Somajiguda, Hyderabad | Hotel Inner Circle",
  description:
    "Stay at Hotel Inner Circle on Raj Bhavan Road, Somajiguda, Hyderabad. Comfortable rooms & suites, Ice & Spice restaurant and banquet halls. Book direct.",
  keywords: [
    "hotel in Somajiguda Hyderabad",
    "hotel in Hyderabad",
    "Hotel Inner Circle Hyderabad",
    "hotels near Raj Bhavan Road",
    "hotels near Punjagutta",
    "Hyderabad hotel booking",
  ],
  alternates: {
    canonical: "https://hotelinnercircle.in/",
  },
  openGraph: {
    title: "Hotel in Somajiguda, Hyderabad | Hotel Inner Circle",
    description:
      "Stay at Hotel Inner Circle on Raj Bhavan Road, Somajiguda, Hyderabad. Comfortable rooms & suites, Ice & Spice restaurant and banquet halls. Book direct.",
    url: "https://hotelinnercircle.in",
    siteName: "Hotel Inner Circle",
    images: [
      {
        url: "https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/5.Inner%20Circle%20Reception%20Lobby.jpg",
        width: 1200,
        height: 630,
        alt: "Hotel Inner Circle – Somajiguda, Hyderabad",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel in Somajiguda, Hyderabad | Hotel Inner Circle",
    description:
      "Stay at Hotel Inner Circle on Raj Bhavan Road, Somajiguda, Hyderabad. Comfortable rooms & suites, Ice & Spice restaurant and banquet halls. Book direct.",
    images: [
      "https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/5.Inner%20Circle%20Reception%20Lobby.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};


export default function Home() {
  return (
    <>
      <Hero />
      <RoomsSection />
      <AboutSection />
      <ImageGallery />
      {/* <InstagramPost /> */}
      <BlogPreview />
      <TestimonialSection />
    </>
  );
}
