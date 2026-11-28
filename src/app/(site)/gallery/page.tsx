"use client";

import React from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { Camera } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GalleryGrid } from "@/components/site/Gallery";
import { EASE, siteFontClass } from "@/components/site/ui";
import { GALLERY } from "@/data/gallery";
import { T } from "@/lib/i18n-global";
import heroBg from "@/assets/bg.jpg";

export default function GalleryPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className={`${siteFontClass} overflow-x-clip bg-[#082733] text-[#0d1b1e]`}>
        <Navbar />

        <section className="relative isolate overflow-hidden text-white">
          <Image src={heroBg} alt="" fill priority className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062f36]/95 via-[#0a4a4f]/85 to-[#0a4a4f]/40" />
          <motion.div
            className="mx-auto w-[92%] max-w-[1360px] pt-36 pb-16 text-center md:pt-44 md:pb-20"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-medium ring-1 ring-white/25 backdrop-blur">
              <Camera className="w-4 h-4 text-[#4fe0c9]" />
              <T>Our Gallery</T>
            </span>
            <h1 className="mt-4 text-[clamp(32px,4.6vw,54px)] font-extrabold leading-[1.1]">
              <T>Moments from</T> <span className="text-[#3fe0c5]"><T>Mauritius</T></span>
            </h1>
            <p className="mx-auto mt-4 max-w-[620px] text-[16px] text-white/90">
              <T>Beaches, viewpoints, waterfalls and happy travellers — a look at the trips Adil shares with visitors around the island.</T>
            </p>
          </motion.div>
        </section>

        <section className="bg-gradient-to-b from-[#f3fafb] to-white py-14 md:py-20">
          <div className="mx-auto w-[92%] max-w-[1360px]">
            <GalleryGrid photos={GALLERY} />
          </div>
        </section>

        <Footer />
      </main>
    </MotionConfig>
  );
}
