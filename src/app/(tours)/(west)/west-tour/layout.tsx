import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "West Mauritius Tour | Private Taxi Tours",
  description:
    "Discover West Mauritius with Adil. Explore stunning sunsets, beaches and scenic attractions with a private taxi tour.",
  alternates: { canonical: "/west-tour" },
};

export default function WestTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
