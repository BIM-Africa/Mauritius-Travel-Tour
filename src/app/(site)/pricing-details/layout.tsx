import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Taxi Tour Prices & Airport Transfers | Mauritius",
  description:
    "Discover taxi tour and airport transfer pricing in Mauritius. Contact Adil for personalised transport and private island tours.",
  alternates: { canonical: "/pricing-details" },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
