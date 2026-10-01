import AboutSection from '@/app/components/AboutSection'
import Hero from '@/app/components/Hero'
import RoomsSection from '@/app/components/RoomsSection'
import React from 'react'
import ImageGallery from '../gallery.php/Gallery'
import InstagramPost from '@/app/components/InstagramPost'
import TestimonialSection from '@/app/components/TestimonialSection'
import FaqSection from '@/app/components/FaqSection'
import BlogPreview from '@/app/components/BlogPreview'

export const revalidate = 0;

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
  return (
    <div> <Hero />
      <RoomsSection />
      <AboutSection />
      <ImageGallery />
      {/* <InstagramPost /> */}
      <TestimonialSection />
      <BlogPreview />
      <FaqSection /></div>
  )
}
