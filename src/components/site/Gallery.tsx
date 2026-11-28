"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Camera, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import { fadeUp, inView, Reveal, Spark, stagger } from "@/components/site/ui";
import { GALLERY, HOME_GALLERY_COUNT, type GalleryPhoto } from "@/data/gallery";
import { T } from "@/lib/i18n-global";

/* ------------------------------------------------------------------ */
/* Photo grid with a full-screen viewer                                */
/* ------------------------------------------------------------------ */

export function GalleryGrid({ photos, className = "" }: { photos: GalleryPhoto[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const count = photos.length;

  const step = useCallback((d: number) => setOpen((i) => (i == null ? i : (i + d + count) % count)), [count]);

  // Keyboard controls and no page scrolling while the viewer is open.
  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <>
      <motion.ul variants={stagger(0.06)} {...inView} className={`grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 ${className}`}>
        {photos.map((p, i) => (
          <motion.li key={p.src} variants={fadeUp}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-square h-full w-full overflow-hidden rounded-2xl bg-[#e3f6f3] shadow-[0_8px_24px_rgba(11,41,48,.12)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#3fe0c5]"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#06262c]/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <span className="absolute right-3 bottom-3 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white/90 text-[#0b2930] opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Expand className="w-4 h-4" />
              </span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {open != null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#031418]/92 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <motion.div
              key={open}
              className="relative h-[80vh] w-full max-w-[1100px]"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="object-contain" />
            </motion.div>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-4 py-1.5 text-center text-[13px] text-white">
              {photos[open].alt} · {open + 1} / {count}
            </p>

            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
            >
              <X className="w-6 h-6" />
            </button>
            {count > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:left-6"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:right-6"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Home page section                                                   */
/* ------------------------------------------------------------------ */

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-gradient-to-b from-[#f3fafb] to-white pt-4 pb-16 md:pb-20">
      <div className="mx-auto w-[92%] max-w-[1360px]">
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#e3f6f3] px-3 py-1 text-[11.5px] font-semibold tracking-[.08em] text-[#0b5a55] uppercase">
            <Camera className="w-4 h-4 text-[#16a596]" />
            <T>Our Gallery</T>
          </p>
          <h2 className="mt-3 inline-flex items-start gap-1 text-[clamp(28px,3.4vw,42px)] font-extrabold text-[#0b2930]">
            <span>
              <T>Moments from</T> <span className="text-[#139a8c]"><T>Mauritius</T></span>
            </span>
            <Spark className="-mt-2" />
          </h2>
          <p className="mx-auto mt-2 max-w-[620px] text-[15.5px] text-[#3b4c4f]">
            <T>A glimpse of the beaches, viewpoints and adventures you can enjoy with Adil around the island.</T>
          </p>
        </Reveal>

        <GalleryGrid photos={GALLERY.slice(0, HOME_GALLERY_COUNT)} className="mt-8" />

        <Reveal className="mt-10 text-center">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#0b5a55] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(11,90,85,.3)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#139a8c]"
          >
            <Camera className="w-5 h-5" />
            <T>View More Pictures</T>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
