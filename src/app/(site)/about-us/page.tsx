// app/page.tsx
"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import bg from "@/assets/bg.jpg";
import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar";
import { T } from "@/lib/i18n-global";
import { MotionConfig } from "framer-motion";
import LocalBuddy from "@/components/site/LocalBuddy";
import Reviews from "@/components/site/Reviews";
import { siteFontClass } from "@/components/site/ui";
export default function HomePage() {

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

      {/* Hero */}
      <section
        id="home"
        className="relative h-[100vh] min-h-[560px] max-h-[800px] overflow-hidden"
      >
        <Image
          src={bg}
          alt="Mauritius aerial"
          fill
          priority
          className="object-cover absolute z-0"
        />

        {/* Overlay container */}
        <div className="relative z-10 flex w-[90%] max-w-[1300px] mx-auto items-end justify-center h-full">
          <div className="flex justify-center items-center flex-wrap gap-8 mb-24" >
          <h1 className="md:text-6xl text-4xl text-white"><T>Taking you to the</T> <br /> <T>Best Places in Mauritius</T> </h1>
         <a
  href="https://wa.me/23057526968?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20tours."
  target="_blank"
  aria-label="WhatsApp Us"
  rel="noopener noreferrer"
>
  <button className="bg-slate-600 text-white px-6 py-3 rounded-full hover:bg-slate-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2">
    <span>Book Your Ride Now</span> &#8250;
  </button>
</a>
          </div>
        </div>
      </section>

      {/* Section 1: More than just a ride (with Adil's video). Section 2: reviews. */}
      <MotionConfig reducedMotion="user">
        <div className={`${siteFontClass} overflow-x-clip`}>
          <LocalBuddy media="video" />
          <Reviews />
        </div>
      </MotionConfig>

      <Footer />
      {/* responsive + animation tweaks */}
      <style>{`
          /* Section reveal */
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
            /* compact nav pill on mobile */
            .brand strong{ display: none; }
          }
        `}</style>
    </main>
  );
}
