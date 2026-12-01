"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";

import { GoogleIcon, FacebookIcon, EASE, Reveal } from "@/components/site/ui";
import { REVIEWS, REVIEW_SUMMARY, type ReviewSource } from "@/data/reviews";
import { T } from "@/lib/i18n-global";

/* ------------------------------------------------------------------ */
/* Reviews (home page section 2, About Us section 2)                   */
/* ------------------------------------------------------------------ */

const slide: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 90 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -90, transition: { duration: 0.35, ease: EASE } }),
};

function RatingStars({ rating, className = "w-4 h-4" }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${className} ${i < Math.round(rating) ? "text-[#f5b700]" : "text-[#0b2930]/15"}`}
          fill="currentColor"
          strokeWidth={0}
        />
      ))}
    </span>
  );
}

const PLATFORM: Record<ReviewSource, { label: string; icon: React.ReactNode; noun: string }> = {
  google: { label: "Google", icon: <GoogleIcon className="w-10 h-10" />, noun: "reviews" },
  facebook: { label: "Facebook", icon: <FacebookIcon className="w-10 h-10" />, noun: "recommendations" },
};

/** Rating badge that links to the platform's review page. */
function PlatformBadge({ source }: { source: ReviewSource }) {
  const { url, rating, count } = REVIEW_SUMMARY[source];
  const p = PLATFORM[source];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-left transition hover:bg-white hover:shadow-[0_8px_24px_rgba(11,41,48,.1)]"
      aria-label={`See our ${p.label} ${p.noun}`}
    >
      {p.icon}
      <div>
        <div className="flex items-center gap-2 text-[17px] font-bold text-[#0b2930] sm:text-[20px]">
          {rating != null ? <>{rating}/5</> : <T>{`${p.label} ${p.noun === "reviews" ? "Reviews" : "Recommendations"}`}</T>}
          {rating != null && <RatingStars rating={rating} className="w-5 h-5" />}
        </div>
        <p className="flex items-center gap-1 text-[13px] text-[#139a8c] group-hover:underline">
          {count != null ? (
            <>
              ({count} {p.noun}) · <T>Check them</T>
            </>
          ) : (
            <T>{`See all our ${p.label} ${p.noun}`}</T>
          )}
          <ExternalLink className="w-3.5 h-3.5" />
        </p>
      </div>
    </a>
  );
}

/** Cards per page: 3 on large screens, 2 on tablets, 1 on phones. */
function usePerPage() {
  const [perPage, setPerPage] = useState(3);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => setPerPage(lg.matches ? 3 : sm.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);
  return perPage;
}

/** Review card: long reviews are cut to a few lines with a "Read more" toggle, so all cards line up. */
function ReviewCard({ review: r }: { review: (typeof REVIEWS)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);
  // Show "Read more" only when the clamped text is actually cut off.
  const [clamped, setClamped] = useState(false);
  useEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;
    const check = () => setClamped(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded]);
  return (
    <article className="flex h-full min-h-[270px] select-none flex-col rounded-2xl bg-white p-5 text-left shadow-[0_10px_30px_rgba(11,41,48,.08)] ring-1 ring-[#0b2930]/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(11,41,48,.14)]">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e3f6f3] text-[18px] font-bold text-[#139a8c]">
          {r.name.charAt(0)}
        </span>
        <div>
          <p className="font-semibold text-[#0b2930]">{r.name}</p>
          <p className="flex items-center gap-1.5 text-[12px] text-[#3b4c4f]">
            {r.source === "google" ? <GoogleIcon className="w-3.5 h-3.5" /> : <FacebookIcon className="w-3.5 h-3.5" />}
            {r.source === "google" ? <T>Google Review</T> : <T>Facebook Recommendation</T>}
          </p>
          <RatingStars rating={r.rating} />
        </div>
      </div>
      <p
        ref={textRef}
        className={`mt-4 whitespace-pre-line text-[14.5px] leading-relaxed text-[#1c2b2d] ${expanded ? "" : "line-clamp-4"}`}
      >
        &ldquo;{r.text}&rdquo;
      </p>
      {(clamped || expanded) && (
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 self-start text-[13px] font-semibold text-[#139a8c] hover:underline"
        >
          {expanded ? <T>Show less</T> : <T>Read more</T>}
        </button>
      )}
      <div className="mt-auto pt-4">
        {r.date && (
          <p className="flex items-center gap-1.5 text-[12.5px] text-[#3b4c4f]">
            <CalendarDays className="w-4 h-4 text-[#139a8c]" />
            {r.date}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Reviews() {
  const count = REVIEWS.length;
  const perPage = usePerPage();
  const pages = Math.max(1, Math.ceil(count / perPage));
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  // Keep the page valid when the screen size (cards per page) changes.
  const current = Math.min(page, pages - 1);

  const go = useCallback(
    (step: number) => {
      if (pages < 2) return;
      setDir(step > 0 ? 1 : -1);
      setPage((p) => (Math.min(p, pages - 1) + step + pages) % pages);
    },
    [pages]
  );

  // Auto-advance 6s after the last change unless the visitor is hovering / touching the carousel.
  useEffect(() => {
    if (paused || pages < 2) return;
    const t = window.setTimeout(() => go(1), 6000);
    return () => window.clearTimeout(t);
  }, [paused, go, current, pages]);

  // Cards on this page; the last page is topped up from the start so rows stay full.
  const visible = Array.from({ length: Math.min(perPage, count) }, (_, k) => REVIEWS[(current * perPage + k) % count]);

  const arrowBtn =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0b2930] shadow-[0_6px_18px_rgba(11,41,48,.15)] ring-1 ring-black/5 transition hover:scale-110 hover:bg-[#139a8c] hover:text-white active:scale-95";

  return (
    <section className="bg-gradient-to-b from-white to-[#f1faf9] py-16">
      <Reveal className="mx-auto w-[92%] max-w-[1360px] text-center">
        <p className="flex items-center justify-center gap-3 text-[12.5px] font-semibold tracking-[.12em] text-[#0b3a40] uppercase">
          <span className="h-px w-8 bg-[#0b3a40]/50" />
          <T>Real Customer Reviews</T>
          <span className="h-px w-8 bg-[#0b3a40]/50" />
        </p>
        <h2 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-extrabold text-[#0b2930]">
          <T>What</T> <span className="text-[#139a8c]"><T>Holidaymakers</T></span> <T>Say</T>
        </h2>
        <p className="mt-2 text-[15px] text-[#3b4c4f]">
          <T>Trusted by visitors from around the world for reliable, friendly and personalised taxi tours in Mauritius.</T>
        </p>

        <div className="mx-auto mt-6 flex max-w-[340px] flex-col items-stretch gap-2 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-8">
          <PlatformBadge source="google" />
          <span className="hidden h-12 w-px bg-[#0b2930]/20 sm:block" />
          <PlatformBadge source="facebook" />
        </div>

        {count > 0 && (
          <>
            <div
              className="relative mt-10 px-6 md:px-8"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              role="region"
              aria-roledescription="carousel"
              aria-label="Customer reviews"
            >
              {pages > 1 && (
                <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={`${arrowBtn} -left-3 md:-left-2`}>
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="overflow-hidden py-3">
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                  <motion.div
                    key={`${current}-${perPage}`}
                    custom={dir}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    drag={pages > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60) go(1);
                      else if (info.offset.x > 60) go(-1);
                    }}
                    className="grid cursor-grab items-stretch gap-5 active:cursor-grabbing sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {visible.map((r, k) => (
                      // CSS also limits cards per screen size, so nothing extra flashes before JS knows the width.
                      <div key={`${r.source}-${r.name}`} className={k === 0 ? "" : k === 1 ? "hidden sm:block" : "hidden lg:block"}>
                        <ReviewCard review={r} />
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {pages > 1 && (
                <button type="button" onClick={() => go(1)} aria-label="Next review" className={`${arrowBtn} -right-3 md:-right-2`}>
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {pages > 1 && (
              <div className="mt-4 flex justify-center gap-2">
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show reviews page ${i + 1}`}
                    aria-current={i === current}
                    onClick={() => {
                      setDir(i > current ? 1 : -1);
                      setPage(i);
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? "w-7 bg-[#139a8c]" : "w-2.5 bg-[#0b2930]/20 hover:bg-[#0b2930]/40"}`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </Reveal>
    </section>
  );
}
