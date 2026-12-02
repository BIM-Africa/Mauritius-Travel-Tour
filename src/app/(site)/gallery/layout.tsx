import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mauritius Travel Gallery | Explore the Island",
  description:
    "Explore photos of Mauritius, its beautiful beaches, scenic landscapes, attractions and unforgettable island experiences.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
