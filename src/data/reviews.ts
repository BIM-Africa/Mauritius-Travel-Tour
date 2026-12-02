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
    name: "Annika Hartwall-Wahlman",
    source: "google",
    text: "A wonderful day exploring Mauritius with Adil!

We had a fantastic experience with Adil and couldn’t recommend him more!

We first received his contact details during our airport transfer. He offered various excursions but was also happy to tailor a trip entirely to our wishes.

As we were changing hotels from Grand Baie to Bel Ombre, we decided to turn the transfer into a day of exploring the island. We suggested three places we’d love to visit, but Adil went above and beyond, adding several wonderful stops along the way.

What could have been a simple hotel transfer turned into one of the highlights of our holiday! We experienced so much of this beautiful island and still arrived at our new hotel perfectly on schedule.

Adil is friendly, funny, talkative and full of local knowledge, making the whole day even more enjoyable.

A huge thank you to Adil for such a memorable day! We warmly recommend his services to anyone visiting Mauritius!",
    date: "12 Nov 2026",
    rating: 5,
  },
  {
    name: "Tariq Alanazi",
    source: "google",
    text: "Adel is truly one of a kind he is honest kind trustworthy and consistently respectful during our time in Mauritius he helped us discover so many places we never would have found on our own he made everything smoother warmer and far more memorable than we expected I honestly don’t think I’ll meet anyone like him again I’m deeply grateful for his integrity his character and the way he shows up for people thank you Adel",
    date: "06 Nov 2026",
    rating: 5,
  },
  {
    name: "Mevin Mev Chad",
    source: "facebook",
    text: "Mr.Adil, 
One of the best taxi services in Mauritius island
always on time
very friendly
I recommended him for all your trip 🙏😊",
    date: "11 Nov 2025",
    rating: 5,
  },
  {
    name: "Sandrine Marcille",
    source: "facebook",
    text: "Quelle journée formidable 😃
J ai visité le sud de l'île (terre des 7 couleurs, Black river, bois chéri...) avec Adil qui est un très bon conducteur.  Sa disponibilité, sa patience lorsqu il attend sur chaque excursion, son sourire vous permettent de découvrir les paysages sans stress. Le petit plus il parle français et le tarif est très raisonnable. Je n oublierai pas les cerfs, les singes, les tortues et le ramassage des goyaves ni les petits cours sur la végétation mauricienne 😃 un grand merci pour cette journée.  Vous pouvez l appeler les yeux fermés. J étais seule et je me suis sentie en sécurité tout du long 😊",
  date: "29 Jul 2026",  
  rating: 5,
  },
  {
    name: "Marilou Meirone",
    source: "facebook",
    text: "Services parfait !🦋
très bon dialogue et excellente conduite,
de nombreuses explications sur l’île Maurice.🥥🦜
je recommande vivement 🥰",
    date: "11 Nov 2026",
    rating: 5,
  },
  {
    name: "يوسف",
    source: "google",
    text: "Adel was more of a tour guide and travel companion than a driver. He was polite, trustworthy with luggage during transport, and professional in his work. He made a huge difference to the Mauritius trip, and it was a great choice, thank God.",
    date: "7 May 2026",
    rating: 5,
  },
  {
    name: "Joan Guitart",
    source: "google",
    text: "Adil is so nice, we enjoy our travel a lot with him. He became our Guide during all the trip and there was fantastic",
    date: "9 Sept 2026",
    rating: 5,
  },
  {
    name: "AD Berthier",
    source: "facebook",
    text: "Adil est un chauffeur fabuleux
Connaît très bien son pays et très sympathique de surcroît.
Plus qu’un taxi driver , il a su aussi nous guider et nous expliquer les spécificités de son pays et de la culture mauricienne.
Je recommande vivement 👍🏻
",
    date: "11 Nov 2026",
    rating: 5,
  },
    {
    name: "François Deberdt",
    source: "facebook",
    text: "Je recommande Adil pour sa gentillesse et sa disponibilité",
    date: "20 Sept 2026",
    rating: 5,
  },
];
