
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "About Adil | Local Taxi Driver in Mauritius",
  description:
    "Meet Adil, your local taxi driver in Mauritius. Discover personalised private tours, airport transfers and local island experiences.",
  alternates: {
    canonical: "/about-us",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://mauritiustraveltour.com/about-us#adil",
  name: "Adil",
  jobTitle: "Local Taxi Driver",
  description:
    "Adil provides private taxi tours, airport transfers and personalised travel experiences in Mauritius.",
  worksFor: {
    "@type": "TaxiService",
    "@id": "https://mauritiustraveltour.com/#business",
    name: "Mauritius Travel & Tour",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
