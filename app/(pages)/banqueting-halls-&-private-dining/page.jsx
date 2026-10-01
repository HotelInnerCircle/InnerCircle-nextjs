import EventHero from "@/app/components/EventHero";
import ServicesSwiper from "@/app/components/ServicesSwiper";

export const metadata = {
  title: "Banquet Halls in Somajiguda, Hyderabad | Hotel Inner Circle",
  description:
    "Host weddings, corporate events and family gatherings in elegant banquet halls and private dining spaces at Hotel Inner Circle, Somajiguda. Enquire now.",
  keywords: [
    "banquet hall Somajiguda",
    "banquet halls Hyderabad",
    "wedding venue Somajiguda",
    "corporate event venue Hyderabad",
    "private dining Hyderabad",
    "party hall Somajiguda",
    "Hotel Inner Circle banquet",
  ],
  alternates: {
    canonical: "https://hotelinnercircle.in/banqueting-halls-&-private-dining",
  },
  openGraph: {
    title: "Banquet Halls in Somajiguda, Hyderabad | Hotel Inner Circle",
    description:
      "Host weddings, corporate events and family gatherings in elegant banquet halls and private dining spaces at Hotel Inner Circle, Somajiguda. Enquire now.",
    url: "https://hotelinnercircle.in/banqueting-halls-&-private-dining",
    siteName: "Hotel Inner Circle",
    images: [
      {
        url: "https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/9.Inner%20Circle%20Influence.%20Banquet%20Hall.jpg",
        width: 1200,
        height: 630,
        alt: "Banquet Hall – Hotel Inner Circle Hyderabad",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Banquet Halls in Somajiguda, Hyderabad | Hotel Inner Circle",
    description:
      "Host weddings, corporate events and family gatherings in elegant banquet halls and private dining spaces at Hotel Inner Circle, Somajiguda. Enquire now.",
    images: [
      "https://ik.imagekit.io/b7gayfw2v/Gallery/banquetHall/9.Inner%20Circle%20Influence.%20Banquet%20Hall.jpg",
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
    },
  },
};

export default function Page() {
  return (
    <div className="mt-30">
      <EventHero />
      <ServicesSwiper />
    </div>
  );
}
