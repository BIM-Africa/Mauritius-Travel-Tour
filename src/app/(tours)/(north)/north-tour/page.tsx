// app/page.tsx
"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import hero from "@/assets/hero2.png";
import hero1 from "@/assets/hero.png";
import money from "@/assets/money.png";
import group from "@/assets/groups.png";
import timing from "@/assets/timing.png";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { T } from "@/lib/i18n-global";

const northTourPackages = [
  {
    title: "North Tour 1: Pamplemousses Botanical Garden",
    shortTitle: "Pamplemousses Botanical Garden",
    desc: "Discover the Pamplemousses Botanical Garden in Mauritius, founded in the 18th century and spread across 60 acres of lush greenery. Explore rare palms, exotic plants and the iconic giant water lilies.",
    img: hero1.src,
    link: "/pricing-details",
    places: [
      "Pamplemousses Garden of Mauritius",
      "Aventure Du Sucre",
      "Chateau De Labourdonnais",
    ],
  },
  {
    title: "North Tour 2: Grand Baie and Local Markets",
    shortTitle: "Grand Baie Bazaar",
    desc: "Experience the lively atmosphere of Grand Baie Bazaar in Mauritius. Browse stalls offering handmade crafts, local textiles, fragrant spices and unique souvenirs in a colourful island marketplace.",
    img: hero1.src,
    link: "/north-tour-package-2",
    places: ["Caudan Waterfront", "Bazar Port Louis", "Fort Adelaide At Citadelle"],
  },
  {
    title: "North Tour 3: Fort Adelaide and Citadel",
    shortTitle: "Fort Adelaide (The Citadel)",
    desc: "Visit Fort Adelaide, also known as the Citadel, a historic hilltop fortress overlooking Port Louis. Discover its stone ramparts, colonial architecture and panoramic views across the capital.",
    img: hero1.src,
    link: "/north-tour-package-3",
    places: ["Fort Adelaide At Citadelle"],
  },
  {
    title: "North Tour 4: Caudan Waterfront",
    shortTitle: "Caudan Waterfront",
    desc: "Explore Caudan Waterfront in Port Louis, a lively seaside destination combining shopping, culture and leisure. Discover boutiques, local craft markets, waterfront cafés and views of the harbour.",
    img: hero1.src,
    link: "/north-tour-package-4",
    places: ["Caudan Waterfront"],
  },
  {
    title: "North Tour 5: Kuanfu Tea Shop",
    shortTitle: "Kuanfu Tea Shop",
    desc: "Take a break at Kuanfu Tea Shop, known for bubble teas and handcrafted drinks. Choose from milk teas, fruit infusions and signature blends in a relaxed setting.",
    img: hero1.src,
    link: "/north-tour-package-5",
    places: ["Kuanfu Tea Shop"],
  },
  {
    title: "North Tour 6: Odysseo Oceanarium",
    shortTitle: "Odysseo Oceanarium",
    desc: "Discover Odysseo Oceanarium in Port Louis and explore marine life through immersive exhibits and large aquariums. Learn about ocean habitats, marine species and the importance of conservation.",
    img: hero1.src,
    link: "/north-tour-package-6",
    places: ["Odysseo Oceanarium"],
  },
  {
    title: "North Tour 7: L’Aventure du Sucre",
    shortTitle: "L’Aventure du Sucre",
    desc: "Explore L’Aventure du Sucre, a museum sharing the story of Mauritius’ sugar industry and heritage. Discover historic machinery, interactive exhibits and the island’s cultural and trading history.",
    img: hero1.src,
    link: "/north-tour-package-7",
    places: ["L’Aventure du Sucre"],
  },
  {
    title: "North Tour 8: Château de Labourdonnais",
    shortTitle: "Château de Labourdonnais",
    desc: "Visit Château de Labourdonnais, a restored colonial estate surrounded by gardens and orchards. Discover a part of Mauritius’ history through its mansion and landscaped grounds.",
    img: hero1.src,
    link: "/north-tour-package-8",
    places: ["Château de Labourdonnais"],
  },
  {
    title: "North Tour 9: Blue Safari",
    shortTitle: "Blue Safari",
    desc: "Discover the underwater world with Blue Safari. This submarine-style marine experience offers views of Mauritius’ coral reefs, tropical fish and underwater scenery.",
    img: hero1.src,
    link: "/north-tour-package-9",
    places: ["Blue Safari"],
  },
  {
    title: "North Tour 10: Grand Baie La Croisette",
    shortTitle: "Grand Baie La Croisette",
    desc: "Visit Grand Baie La Croisette, a modern shopping and lifestyle destination in Mauritius. Enjoy its shops, dining options and entertainment spaces in a relaxed setting.",
    img: hero1.src,
    link: "/north-tour-package-10",
    places: ["Grand Baie La Croisette"],
  },
  {
    title: "North Tour 11: Red Church at Cap Malheureux",
    shortTitle: "Red Church (Notre-Dame Auxiliatrice)",
    desc: "See Notre-Dame Auxiliatrice, the famous Red Church at Cap Malheureux. Admire its distinctive red roof, peaceful seaside setting and views across the northern lagoon.",
    img: hero1.src,
    link: "/north-tour-package-11",
    places: ["Red Church (Notre-Dame Auxiliatrice)"],
  },
  {
    title: "North Tour 12: Grand Baie Bazaar",
    shortTitle: "Grand Baie Bazaar",
    desc: "Explore Grand Baie Bazaar in Mauritius, a lively market with local crafts, textiles, spices and souvenirs. Discover colourful stalls and enjoy the atmosphere of a traditional island marketplace.",
    img: hero1.src,
    link: "/north-tour-package-12",
    places: ["Casela Nature and Leisure Park"],
  },
];

export default function HomePage() {
  const router = useRouter();

  // Reveal sections as they enter the viewport.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-animate]");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="bg-[#082733] text-[#0d1b1e]">
      {/* Existing site navigation: unchanged */}
      <Navbar />

      {/* Existing hero section: unchanged */}
      <section
        id="home"
        className="relative h-[100vh] min-h-[560px] max-h-[940px] overflow-hidden"
        aria-label="North Mauritius tours"
      >
        <Image
          src={hero}
          alt="Scenic aerial view of Mauritius"
          fill
          priority
          sizes="100vw"
          className="absolute z-0 object-cover"
        />
        <div className="relative z-10 mx-auto flex h-full w-[90%] max-w-[1300px] items-end justify-center">
          <div className="mb-24 flex flex-wrap items-center justify-center gap-8">
            <h1 className="text-4xl text-white md:text-6xl">
              <T>Refresh Your Soul with</T>
              <br />
              <T>Exclusive North Tours</T>
            </h1>
            <a
              href="https://wa.me/23057526968?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20North%20Tours."
              target="_blank"
              aria-label="Enquire about North Mauritius tours on WhatsApp"
              rel="noopener noreferrer"
            >
              <span className="flex items-center gap-2 rounded-full bg-slate-600 px-6 py-3 text-white shadow-md transition-all duration-300 hover:bg-slate-700 hover:shadow-lg">
                <span>Book Your Ride Now</span> &#8250;
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* North tours introduction and regional navigation */}
      <section
        id="tours"
        data-animate="fade"
        aria-labelledby="north-tours-heading"
        className="overflow-x-hidden bg-white py-12 sm:py-16"
      >
        <div className="mx-auto w-[92%] max-w-[1300px]">
          <div className="mx-auto mb-8 grid max-w-[1100px] items-center gap-7 md:grid-cols-2 md:gap-10">
            <div>
              <h2
                id="north-tours-heading"
                className="m-0 text-[clamp(28px,3.2vw,46px)] font-semibold leading-[1.12] text-[#11aaa6]"
              >
                <T>Choose a tour that</T>
                <br className="hidden md:block" />
                <T>satisfies your Soul</T>
              </h2>
              <p className="mt-3 max-w-[66ch] text-[15.5px] leading-6 text-[#24383b]">
                <T>
                  Discover the highlights of North Mauritius with Mauritius Travel &amp;
                  Tours, your trusted local travel guide for more than 10 years.
                  Explore historic landmarks, gardens, markets and coastal attractions
                  on a private North Island tour.
                </T>
              </p>
            </div>

            <nav
              className="flex flex-col items-center md:pt-1"
              aria-label="Explore other Mauritius tour regions"
            >
              <h3 className="mb-3 text-center text-[22px] font-medium text-[#0e4f53]">
                <T>Our Awesome Services</T>
              </h3>
              <div className="grid w-full max-w-[390px] grid-cols-2 gap-3">
                <button
                  type="button"
                  aria-current="page"
                  className="rounded-full bg-[#11c6c1] px-4 py-3 text-[14px] font-semibold text-[#073436] shadow-sm transition hover:bg-[#0fb0ad]"
                  onClick={() => router.push("/north-tour")}
                >
                  <T>North Tour</T>
                </button>
                <button
                  type="button"
                  className="rounded-full bg-[#0f2f33] px-4 py-3 text-[14px] font-medium text-[#e8ffff] shadow-sm transition hover:bg-[#17454a]"
                  onClick={() => router.push("/south-tour")}
                >
                  <T>South Tour</T>
                </button>
                <button
                  type="button"
                  className="rounded-full bg-[#0f2f33] px-4 py-3 text-[14px] font-medium text-[#e8ffff] shadow-sm transition hover:bg-[#17454a]"
                  onClick={() => router.push("/east-tour")}
                >
                  <T>East Tour</T>
                </button>
                <button
                  type="button"
                  className="rounded-full bg-[#0f2f33] px-4 py-3 text-[14px] font-medium text-[#e8ffff] shadow-sm transition hover:bg-[#17454a]"
                  onClick={() => router.push("/west-tour")}
                >
                  <T>West Tour</T>
                </button>
              </div>
            </nav>
          </div>

                className="group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#dce9e9] bg-white shadow-[0_5px_18px_rgba(7,52,54,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(7,52,54,0.15)]"
              >
                {/* Image area. Replace the shared placeholder image with each
                    package's own photograph when individual images are available. */}
                <div className="relative h-[190px] overflow-hidden bg-[#dcefee] sm:h-[205px]">
                  <Image
                    src={card.img}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 30vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062b30]/45 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0e4f53] shadow-sm">
                    <T>Package</T> {idx + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-[18px]">
                  <h3 className="text-[17px] font-bold leading-snug text-[#0b3038] sm:text-[19px]">
                    <T>{card.title}</T>
                  </h3>

                  <p className="mt-2 flex-1 text-[13px] leading-[1.55] text-[#405356] sm:text-[14px]">
                    <T>{card.desc}</T>
                  </p>

                  {/* Tour details */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="flex min-h-[65px] flex-col items-center justify-center gap-1 rounded-xl bg-[#eff9f8] px-2 py-2 text-center">
                      <Image src={timing} alt="" width={21} height={21} />
                      <span className="text-[10px] font-medium leading-tight text-[#234448] sm:text-[11px]">
                        <T>Approx. 8 hours</T>
                      </span>
                    </div>
                    <div className="flex min-h-[65px] flex-col items-center justify-center gap-1 rounded-xl bg-[#eff9f8] px-2 py-2 text-center">
                      <Image src={group} alt="" width={21} height={21} />
                      <span className="text-[10px] font-medium leading-tight text-[#234448] sm:text-[11px]">
                        <T>1–4 persons</T>
                      </span>
                    </div>
                    <div className="flex min-h-[65px] flex-col items-center justify-center gap-1 rounded-xl bg-[#eff9f8] px-2 py-2 text-center">
                      <Image src={money} alt="" width={21} height={21} />
                      <span className="text-[10px] font-medium leading-tight text-[#234448] sm:text-[11px]">
                        <T>Private tour</T>
                      </span>
                    </div>
                  </div>

                  {/* Existing starting price retained */}
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#073f43] px-3 py-3 text-white">
                    <div className="min-w-0">
                      <span className="block text-[10px] leading-tight text-white/80">
                        <T>Pricing from</T>
                      </span>
                      <span className="block text-[17px] font-bold leading-tight sm:text-[19px]">
                        Rs 3,000
                      </span>
                    </div>
                    <Link
                      href={card.link}
                      aria-label={`View details and pricing for ${card.shortTitle} in North Mauritius`}
                      className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#11c6c1] px-4 py-2.5 text-center text-[11px] font-semibold text-[#073436] shadow-sm transition hover:bg-[#7be4df] sm:text-[12px]"
                    >
                      <T>Get Details &amp; Pricing</T>
                      <span className="ml-1" aria-hidden="true">
                        ›
                      </span>
                    </Link>
                  </div>

                  {/* Destination names remain visible as useful contextual text */}
                  <p className="mt-3 text-[10px] leading-relaxed text-[#718486]">
                    {card.places.map((place, placeIndex) => (
                      <React.Fragment key={place}>
                        {placeIndex > 0 ? " · " : ""}
                        <T>{place}</T>
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    {/* Existing site footer: unchanged */}
      <Footer />

      <style>{`
        [data-animate="fade"] {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity .6s ease, transform .6s ease;
        }

        [data-animate="fade"].in-view {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          [data-animate="fade"] {
            opacity: 1;
            transform: none;
            transition: none;
          }

          #tours article,
          #tours article img {
            transition: none !important;
          }
        }

        @media (max-width: 768px), (max-height: 700px) {
          [data-animate="fade"] {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </main>
  );
}

