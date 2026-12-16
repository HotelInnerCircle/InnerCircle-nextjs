import HomePage from '@/app/components/home/HomePage'

export const revalidate = 3600;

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
    url: "https://hotelinnercircle.in/",
    siteName: "Hotel Inner Circle",
    images: [
      {
        url: "/Deluxe-King.avif",
        width: 1200,
        height: 630,
        alt: "Hotel Inner Circle Hyderabad",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel in Somajiguda, Hyderabad | Hotel Inner Circle",
    description:
      "Stay at Hotel Inner Circle on Raj Bhavan Road, Somajiguda, Hyderabad. Comfortable rooms & suites, Ice & Spice restaurant and banquet halls. Book direct.",
    images: ["/Deluxe-King.avif"],
  },
};

export default function page() {
  return <HomePage />

}
