import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GlobalI18n } from "@/lib/i18n-global";
import Script from "next/script"; // ✅ import Script
import SectionLinks from "@/components/SectionLinks";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://mauritiustraveltour.com"),

  title: {
    default: "Mauritius Taxi Tours & Airport Transfers | Adil",
    template: "%s | Mauritius Travel & Tour",
  },

  description:
    "Explore Mauritius with Adil, a local taxi driver offering private island tours, personalised excursions and airport transfers. Book your Mauritius transport directly on WhatsApp.",

  applicationName: "Mauritius Travel & Tour",

  keywords: [
    "taxi Mauritius",
    "Mauritius taxi service",
    "private taxi Mauritius",
    "Mauritius airport transfers",
    "Mauritius private tours",
    "Mauritius sightseeing tours",
    "local taxi driver Mauritius",
    "North Mauritius tour",
    "South Mauritius tour",
    "East Mauritius tour",
    "West Mauritius tour",
    "Adil Mauritius taxi",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_MU",
    url: "https://mauritiustraveltour.com/",
    siteName: "Mauritius Travel & Tour",
    title: "Explore Mauritius with Adil | Private Taxi Tours",
    description:
      "Discover Mauritius with a local driver. Private tours, airport transfers and personalised island experiences.",
    images: [
      {
        url: "/images/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Mauritius Travel & Tour",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mauritius Travel & Tour | Adil",
    description:
      "Private Mauritius tours and airport transfers with a local driver.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/images/logo.jpeg",
    apple: "/apple-touch-icon.png",
  },
};


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SectionLinks />
        <GlobalI18n>{children}</GlobalI18n>

        {/* ✅ Rybbit Analytics Script */}
        <Script
          src="https://app.rybbit.io/api/script.js"  // you can use this direct URL
          data-site-id="3d74e06ee877"                // your real Rybbit site ID ✅
          strategy="afterInteractive"                // same as defer, runs after hydration
        />
      </body>
    </html>
  );
}
