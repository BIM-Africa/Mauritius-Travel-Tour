/**
 * Customer reviews shown on the home and About Us pages.
 *
 * Only add REAL reviews here, copied exactly as they appear on Google / Facebook
 * (name, text, date). Nothing in this file is generated.
 */

export type ReviewSource = "google" | "facebook";

export type Review = {
  name: string;
  source: ReviewSource;
  /** Review text, word for word. */
  text: string;
  /** As shown on the platform, e.g. "12 Oct 2025". Leave out if unknown. */
  date?: string;
  /** 1–5. Facebook recommendations can use 5. */
  rating: number;
};

export type ReviewSummary = {
  /** Link that opens the reviews on the platform. */
  url: string;
  /** Average rating as shown on the platform, e.g. 4.9. Leave null if unknown. */
  rating: number | null;
  /** Total number of reviews / recommendations shown on the platform. Leave null if unknown. */
  count: number | null;
};

export const REVIEW_SUMMARY: Record<ReviewSource, ReviewSummary> = {
  google: {
    // TODO: replace with the business's Google Maps / Google reviews link.
    url: "https://www.google.com/maps/search/?api=1&query=Mauritius+Travel+%26+Tour",
    rating: null,
    count: null,
  },
  facebook: {
    url: "https://www.facebook.com/MauritiusTravelTour/reviews",
    rating: null,
    count: null,
  },
};

// Facebook: copied from https://www.facebook.com/MauritiusTravelTour/reviews
// Google: the reviews previously shown in the site footer.
export const REVIEWS: Review[] = [
  {
    name: "Mevin Mev Chad",
    source: "facebook",
    text: "Mr.Adil,\nOne of the best taxi services in Mauritius island\nalways on time\nvery friendly\nI recommended him for all your trip 🙏😊",
    date: "6 Nov 2026",
    rating: 5,
  },
  {
    name: "Sarah M.",
    source: "google",
    text: "Excellent service! The driver was on time and very friendly.",
    rating: 5,
  },
  {
    name: "AD Berthier",
    source: "facebook",
    text: "Adil est un chauffeur fabuleux\nConnaît très bien son pays et très sympathique de surcroît.\nPlus qu’un taxi driver , il a su aussi nous guider et nous expliquer les spécificités de son pays et de la culture mauricienne.\nJe recommande vivement 👍🏻",
    date: "11 Nov 2025",
    rating: 5,
  },
  {
    name: "David L.",
    source: "google",
    text: "Clean cars and smooth ride, highly recommended!",
    rating: 5,
  },
  {
    name: "Sandrine Marcille",
    source: "facebook",
    text: "Quelle journée formidable 😀\nJ ai visité le sud de l'île (terre des 7 couleurs, Black river, bois chéri...) avec Adil qui est un très bon conducteur. Sa disponibilité, sa patience lorsqu il attend sur chaque excursion, son sourire vous permettent de découvrir les paysages sans stress. Le petit plus il parle français et le tarif est très raisonnable. …",
    date: "29 Jul 2026",
    rating: 5,
  },
  {
    name: "Priya K.",
    source: "google",
    text: "Mauritius Travel & Tour made our trip unforgettable!",
    rating: 5,
  },
  {
    name: "Marilou Meirone",
    source: "facebook",
    text: "Services parfait !🦋\ntrès bon dialogue et excellente conduite,\nde nombreuses explications sur l’île Maurice.🥥🦜\nje recommande vivement 🥰",
    date: "11 Nov 2025",
    rating: 5,
  },
  {
    name: "François Deberdt",
    source: "facebook",
    text: "Je recommande Adil pour sa gentillesse et sa disponibilité",
    date: "20 Sep 2026",
    rating: 5,
  },
];
