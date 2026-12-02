import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "East Mauritius Tour | Private Taxi Tours",
  description:
    "Explore East Mauritius with Adil. Discover beautiful beaches, coastal scenery and local attractions with a private taxi tour.",
  alternates: { canonical: "/east-tour" },
};

export default function EastTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
