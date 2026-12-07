
import React from "react";
import ServicePage from "@/components/ServicePage";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  "@id": "https://mauritiustraveltour.com/#business",
  "name": "Mauritius Travel & Tour",
  "url": "https://mauritiustraveltour.com/",
  "telephone": "+23057526968",
  "description":
    "Private island taxi tours, airport transfers and personalised transportation services across Mauritius.",
  "areaServed": {
    "@type": "Country",
    "name": "Mauritius"
  }
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <ServicePage />
    </>
  );
}
