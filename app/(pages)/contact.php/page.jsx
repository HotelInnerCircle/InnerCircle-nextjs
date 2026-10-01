import React from 'react'
import ContactPage from './contact'
export const metadata = {
  title: "Contact & Location – Hotel Inner Circle Somajiguda",
  description:
    "Contact Hotel Inner Circle, Raj Bhavan Road, Somajiguda, Hyderabad 500082. Call +91 99516 99516 for room bookings, banquet enquiries and directions.",
  keywords: [
    "Hotel Inner Circle contact number",
    "Hotel Inner Circle address",
    "hotel Raj Bhavan Road Somajiguda",
    "hotel booking phone Hyderabad",
  ],
  alternates: {
    canonical: "https://hotelinnercircle.in/contact.php",
  },
  openGraph: {
    title: "Contact & Location – Hotel Inner Circle Somajiguda",
    description:
      "Contact Hotel Inner Circle, Raj Bhavan Road, Somajiguda, Hyderabad 500082. Call +91 99516 99516 for room bookings, banquet enquiries and directions.",
    url: "https://hotelinnercircle.in/contact.php",
    siteName: "Hotel Inner Circle",
    images: [
      {
        url: "/Deluxe-King.avif",
        width: 1200,
        height: 630,
        alt: "Hotel Inner Circle Contact Page",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Location – Hotel Inner Circle Somajiguda",
    description:
      "Contact Hotel Inner Circle, Raj Bhavan Road, Somajiguda, Hyderabad 500082. Call +91 99516 99516 for room bookings, banquet enquiries and directions.",
    images: ["/Deluxe-King.avif"],
  },
};

export default function page() {
  return (
    <div><ContactPage /></div>
  )
}
