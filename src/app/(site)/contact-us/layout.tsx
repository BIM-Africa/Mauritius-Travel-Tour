import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Mauritius Travel & Tour",
  description:
    "Contact Adil for private taxi tours, airport transfers and personalised transportation services in Mauritius.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
