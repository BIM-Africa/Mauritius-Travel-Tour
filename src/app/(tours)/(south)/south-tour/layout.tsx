import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "South Mauritius Tour | Private Taxi Tours",
  description:
    "Discover South Mauritius with Adil. Explore waterfalls, natural landscapes and scenic attractions with a private taxi tour.",
  alternates: { canonical: "/south-tour" },
};

export default function SouthTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
