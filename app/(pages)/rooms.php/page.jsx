import RoomsPage from "@/app/components/rooms/RoomsPage";

export const metadata = {
  title: "Hotel Rooms & Suites in Somajiguda | Hotel Inner Circle",
  description:
    "Choose from Standard, Deluxe, Executive and Deluxe Suite rooms in Somajiguda, Hyderabad. Air-conditioned rooms with high-speed Wi-Fi and room service.",
  keywords: [
    "hotel rooms Somajiguda Hyderabad",
    "hotel rooms Hyderabad",
    "hotel suites Somajiguda",
    "hotels near Punjagutta",
    "deluxe rooms Hyderabad",
    "executive rooms Hyderabad",
    "Hotel Inner Circle rooms",
  ],
  alternates: {
    canonical: "https://hotelinnercircle.in/rooms.php",
  },
  openGraph: {
    title: "Hotel Rooms & Suites in Somajiguda | Hotel Inner Circle",
    description:
      "Choose from Standard, Deluxe, Executive and Deluxe Suite rooms in Somajiguda, Hyderabad. Air-conditioned rooms with high-speed Wi-Fi and room service.",
    url: "https://hotelinnercircle.in/rooms.php",
    siteName: "Hotel Inner Circle",
    images: [
      {
        url: "https://ik.imagekit.io/b7gayfw2v/Gallery/Rooms/18.Inner%20Circle%20Executive%20Room.jpg",
        width: 1200,
        height: 630,
        alt: "Hotel Rooms – Hotel Inner Circle Hyderabad",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Rooms & Suites in Somajiguda | Hotel Inner Circle",
    description:
      "Choose from Standard, Deluxe, Executive and Deluxe Suite rooms in Somajiguda, Hyderabad. Air-conditioned rooms with high-speed Wi-Fi and room service.",
    images: [
      "https://ik.imagekit.io/b7gayfw2v/Gallery/Rooms/18.Inner%20Circle%20Executive%20Room.jpg",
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

export default function page() {
  return <RoomsPage />;
}
