import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "North Mauritius Tour | Private Taxi Tours",
  description:
    "Explore North Mauritius with Adil. Discover beautiful beaches, attractions and local experiences with a private taxi tour.",
  alternates: { canonical: "/north-tour" },
};

export default function NorthTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
