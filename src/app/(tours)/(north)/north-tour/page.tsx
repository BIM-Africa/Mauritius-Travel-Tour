// app/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import hero from "@/assets/hero2.png";
import hero1 from "@/assets/hero.png";
import money from "@/assets/money.png";
import group from "@/assets/groups.png";
import timing from "@/assets/timing.png";
import logo from "@/assets/logo.jpeg";
import e from "@/assets/e.png";
import call from "@/assets/call.png";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Instagram, Facebook, Music2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { T } from "@/lib/i18n-global";


export default function HomePage() {

  const router = useRouter();
  
  const [aboutOpen, setAboutOpen] = useState(false);

  
  // Reveal on scroll (same as first page)
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-animate]");
    
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="bg-[#082733] text-[#0d1b1e]">
      {/* Top strip */}
      <Navbar />
      {/* Hero (typo fixed + mobile CTA width like first page) */}
      <section id="home" className="relative h-[100vh] min-h-[560px] max-h-[940px] overflow-hidden">
        <Image src={hero} alt="Mauritius aerial" fill priority className="object-cover absolute z-0" />
       <div className="relative z-10 flex w-[90%] max-w-[1300px] mx-auto items-end justify-center h-full">
          <div className="flex justify-center items-center flex-wrap gap-8 mb-24" >
          <h1 className="md:text-6xl text-4xl text-white"><T>Explore Mauritius with Adil</T> <br /> <T>Private Island Tours</T> </h1>
         <a
  href="https://wa.me/23057526968?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20tours."
  target="_blank"
  aria-label="WhatsApp Us"
  rel="noopener noreferrer"
>
  <button className="bg-slate-600 text-white px-6 py-3 rounded-full hover:bg-slate-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2">
    <span>Book Your Mauritius Tour</span> &#8250;
  </button>
</a>
          </div>
        </div>
      </section>

      {/* Tours + Services */}
      <section id="tours" data-animate="fade" className="py-16 bg-white overflow-x-hidden">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          {/* header row */}
          <div className="grid gap-6 md:gap-4 md:grid-cols-2 xl:max-w-[1100px] max-w-[900px] mx-auto items-start mb-12">
            <div>
              <h2 className="text-[clamp(28px,3.2vw,52px)]  leading-[1.12] text-[#11c6c1] m-0">
                <T>Discover Mauritius Your Way</T><br className="hidden md:block" /> with Adil’s Private Tours
              </h2>

              {/* aligned like first page: center on small, preserve your layout on larger */}
              <p className="mt-3  text-[15.5px] text-black max-w-[66ch] md:w-[75%] max-sm:mx-auto break-words">
                <T>
                            Explore the best of northern Mauritius with Adil, your local private tour guide. Discover iconic attractions, cultural landmarks, beautiful gardens and coastal highlights at your own pace.
                          </T>
                 
              </p>
            </div>

            {/* pills right */}
            <div className="lex flex-col items-center md:pt-1">
              <h3 className="text-[#0e4f53] text-[24px] font-medium mb-3 text-center">
                <T>Explore Our Mauritius Tours</T>
              </h3>

              <div className="flex flex-wrap justify-center gap-8">
                <button
      className="sm:w-44 w-36 rounded-full py-3 text-[14px] bg-[#11c6c1] text-[#073436] shadow-sm ring-1 ring-[#0e4f53]/10"
      onClick={() => router.push("/north-tour")}
    >
      <T>North Tour</T>
    </button>
                <button
      className="sm:w-44 w-36 rounded-full py-3 text-[14px] bg-[#0f2f33] text-[#e8ffff] shadow-sm ring-1 ring-[#0e4f53]/10"
      onClick={() => router.push("/south-tour")}
    >
      <T>South Tour</T>
    </button>
              </div>

              <div className="mt-3 flex flex-wrap justify-center gap-8">
               <button
      className="sm:w-44 w-36 rounded-full py-3 text-[14px] bg-[#0f2f33] text-[#e8ffff] shadow-sm ring-1 ring-[#0e4f53]/10"
      onClick={() => router.push("/east-tour")}
    >
      <T>East Tour</T>
    </button>
                 <button
      className="sm:w-44 w-36 rounded-full py-3 text-[14px] bg-[#0f2f33] text-[#e8ffff] shadow-sm ring-1 ring-[#0e4f53]/10"
      onClick={() => router.push("/west-tour")}
    >
      <T>West Tour</T>
    </button>
              </div>
            </div>
          </div>

          {/* cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 bg-white w-full max-w-[1400px] mx-auto overflow-hidden">

  {[
    {
      title: "North Mauritius Tour: Botanical Garden & Heritage",
      desc: "Visit the famous Sir Seewoosagur Ramgoolam Botanical Garden in Pamplemousses, explore the L’Aventure du Sucre museum and discover the historic Château de Labourdonnais. This private North Mauritius tour with Adil combines tropical gardens, local history and Mauritian heritage.",
      img: hero1.src,
      link: "/pricing-details",
      places: ["Pamplemousses Garden of Mauritius", "Aventure Du Sucre", "Chateau De Labourdonnais"],
    },
    {
      title: "North Mauritius Tour: Port Louis & Citadel",
      desc: "Discover the highlights of Port Louis, Mauritius, including Caudan Waterfront, the Central Market and the historic Fort Adelaide (Citadel). Enjoy local shopping, vibrant street life and panoramic views of the capital with your private driver-guide, Adil.",
      img: hero1.src,
      link: "/north-tour-package-2",
      places: ["Caudan Waterfront", "Bazar Port Louis", "Fort Adelaide At Citadelle"],
    },
    {
      title: "Fort Adelaide & Port Louis City Tour",
      desc: "Visit Fort Adelaide, also known as the Citadel of Port Louis, one of Mauritius’s best-known historical landmarks. Explore its impressive stone architecture and enjoy panoramic views across the capital, harbour and surrounding mountains on a private Mauritius sightseeing tour.",
      img: hero1.src,
      link: "/north-tour-package-3",
      places: ["Fort Adelaide At Citadelle"],
    },
    {
      title: "Caudan Waterfront & Port Louis Tour",
      desc: "Explore Caudan Waterfront in Port Louis, Mauritius, a popular destination for shopping, local crafts, restaurants and waterfront views. Add this lively capital-city stop to your private North Mauritius tour with Adil.",
      img: hero1.src,
      link: "/north-tour-package-4",
      places: ["Caudan Waterfront"],
    },
    {
      title: "Kuanfu Tea Shop & Local Experiences",
      desc: "Enjoy a refreshing stop at Kuanfu Tea Shop during your Mauritius tour. Discover its selection of bubble teas and handcrafted drinks while experiencing a relaxed local stop as part of your private island outing with Adil.",
      img: hero1.src,
      link: "/north-tour-package-5",
      places: ["Kuanfu Tea Shop"],
    },
    {
      title: "Odysseo Oceanarium & Port Louis",
      desc: "Discover marine life at Odysseo Oceanarium in Port Louis, Mauritius. This popular oceanarium offers an engaging indoor experience for visitors interested in the island’s underwater world and marine conservation. Include Odysseo in your personalised Mauritius sightseeing itinerary with Adil.",
      img: hero1.src,
      link: "/north-tour-package-6",
      places: ["Odysseo Oceanarium"],
    },
    {
      title: "L’Aventure du Sucre: Mauritius Sugar Museum",
      desc: "Visit L’Aventure du Sucre in Pamplemousses, a museum dedicated to the history of sugar production and its role in Mauritius. Learn about the island’s heritage, culture and trade during this private North Mauritius excursion with Adil.",
      img: hero1.src,
      link: "/north-tour-package-7",
      places: ["L’Aventure du Sucre"],
    },
    
    {
      title: "Château de Labourdonnais Heritage Tour",
      desc: "Explore Château de Labourdonnais in Mapou, a beautifully restored colonial estate in northern Mauritius. Discover its historic mansion, landscaped gardens and orchards while enjoying a private island tour with Adil.",
      img: hero1.src,
      link: "/north-tour-package-8",
      places: ["Château de Labourdonnais"],
    },
    {
      title: "Blue Safari Underwater Experience",
      desc: "Discover the underwater world of Mauritius with a Blue Safari experience. See the island’s marine environment and colourful tropical sea life, then enjoy the convenience of private transport with Adil as part of your customised Mauritius tour.",
      img: hero1.src,
      link: "/north-tour-package-9",
      places: ["Blue Safari"],
    },
    {
      title: "Grand Baie La Croisette Shopping Tour",
      desc: "Visit Grand Baie La Croisette, a popular shopping and lifestyle centre in northern Mauritius. Browse its shops, enjoy dining options and take a break in one of the island’s best-known northern hubs during your private tour with Adil.",
      img: hero1.src,
      link: "/north-tour-package-10",
      places: ["Grand Baie La Croisette"],
    },
    {
      title: "Notre-Dame Auxiliatrice: Red Church, Cap Malheureux",
      desc: "Visit Notre-Dame Auxiliatrice, the famous Red Roof Church in Cap Malheureux, northern Mauritius. Admire its distinctive red roof, peaceful seaside setting and beautiful views towards the northern islands, a favourite photo stop on a Mauritius private tour with Adil.",
      img: hero1.src,
      link: "/north-tour-package-11",
      places: ["Red Church (Notre-Dame Auxiliatrice)"],
    },
    {
          title: "Casela Nature Parks & Wildlife Experience",
          desc: "Discover Casela Nature Parks in the west of Mauritius, a popular attraction for nature and wildlife experiences. Enjoy the park’s outdoor activities and natural surroundings, with private transport arranged as part of your personalised Mauritius tour with Adil.",
          img: hero1.src,
          link: "/north-tour-package-12",
          places: ["Casela Nature and Leisure Park"],
        },
        
  ].map((card, idx) => (
     <article
      key={idx}
      className="relative w-full h-[580px] sm:h-[600px] rounded-[22px] overflow-hidden ring-4 ring-gray-300 flex flex-col"
      style={{
        backgroundImage: `url(${card.img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* subtle top-to-bottom gradient overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />

      <div className="relative z-[1] px-5 pb-6 flex flex-col justify-end h-full text-white">
        <h3 className="m-0 text-[18px] md:text-[20px] font-semibold text-white/95 text-center">
          <T>{card.title}</T>
        </h3>

        <p className="mt-1 text-[14px] md:text-[15px] leading-5 text-white/90 text-center"><T>{card.desc}</T></p>

        <div className="mt-4 flex justify-center items-center gap-4">
          {[
            {
              icon: money,
              text: (
                <>
                  Price per car - <br />From EUR 70 to EUR 130<br />USD 76 to USD 140
                </>
              ),
            },
            {
              icon: group,
              text: (
                <>
                  Car capacity <br />1–4 persons per car
                </>
              ),
            },
            {
              icon: timing,
              text: (
                <>
                  Tour duration <br />Approx. 8 hours
                </>
              ),
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center gap-2 w-[90px] sm:w-[100px] h-[90px] sm:h-[100px]
                rounded-[18px] bg-white/25 ring-1 ring-white/35 backdrop-blur-[2px] text-center"
            >
              <Image src={item.icon} alt="" width={26} height={26} className="opacity-95" />
              <span className="text-[11px] sm:text-[12px] leading-tight">{item.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <Link
            href={card.link}
            className="inline-flex items-center justify-center text-center rounded-full px-6 py-3 text-[13px] sm:text-[14px]
              bg-[#11c6c1] text-[#073436] font-medium shadow-[0_8px_24px_rgba(0,0,0,.25)] hover:bg-[#0fb0ad] transition"
          >
            View Tour &amp; Pricing
          </Link>
        </div>

     <div className="mt-3 text-[10px] text-center text-white/85">
  {Array.isArray(card.places) && card.places.length
    ? card.places.join(" | ")
    : <T>place | place | place</T>}
</div>


      </div>
    </article>
  ))}
</div>

        </div>
      </section>


      <Footer/>
      {/* responsive + animation tweaks (same as first file) */}
      <style>{`
        [data-animate="fade"]{
          opacity: 0;
          transform: translateY(16px);
          transition: opacity .6s ease, transform .6s ease;
        }
        [data-animate="fade"].in-view{
          opacity: 1;
          transform: translateY(0);
        }

        /* Card text legibility on very small devices */
        @media (max-width: 380px){
          #tours article .text-[17px]{ font-size: 16px; }
          #tours article .text-[13.5px]{ font-size: 13px; }
        }

        /* Hero CTA: keep off edges on tiny screens */
        @media (max-width: 480px){
          #home a[href="#book"]{
            width: 85vw !important;
            min-width: 0 !important;
          }
        }

        @media (max-width: 780px){
          .brand strong{ display: none; }
        }
          /* 🔥 CRITICAL FIX: mobile IntersectionObserver bug */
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
