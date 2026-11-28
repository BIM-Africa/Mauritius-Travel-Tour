"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { Poppins, Kalam } from "next/font/google";
import {
  ArrowRight,
  Star,
  TreePalm,
} from "lucide-react";
import { T } from "@/lib/i18n-global";

export const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-home" });
export const kalam = Kalam({ subsets: ["latin"], weight: ["700"], variable: "--font-script" });

/** Fonts used by the redesigned sections; put this on the page wrapper. */
export const siteFontClass = `${poppins.variable} ${kalam.variable} font-[family-name:var(--font-home)]`;
export const WHATSAPP = "https://wa.me/23057526968?text=Hi%20Adil!%20I'd%20like%20to%20book%20a%20ride%20in%20Mauritius.";
export const AIRPORT_WHATSAPP = "https://wa.me/23057526968?text=Hi%20Adil!%20I'd%20like%20to%20book%20an%20airport%20transfer.";

/* ------------------------------------------------------------------ */
/* Small shared pieces                                                 */
/* ------------------------------------------------------------------ */

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.43 9.45-9.43a9.4 9.4 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.44 9.43zm8.04-17.47A11.3 11.3 0 0 0 12.04.7C5.77.7.67 5.8.67 12.06c0 2 .52 3.96 1.52 5.68L.57 23.65l6.04-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.04-1.18-5.89-3.33-8.04z" />
    </svg>
  );
}

export function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path fill="#fff" d="M13.3 19.5v-6.2h2.1l.3-2.4h-2.4V9.4c0-.7.2-1.2 1.2-1.2h1.3V6.1c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.8H8.6v2.4h2.1v6.2h2.6z" />
    </svg>
  );
}

export function Stars({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-[#f5b700]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

/** Small yellow "spark" lines used next to headings in the design. */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={`spark w-7 h-7 text-[#f6b928] ${className}`} aria-hidden="true">
      <path d="M6 22 L12 16 M10 8 L13 14 M20 4 L17 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Brush-stroke underline drawn under script words. */
export function Underline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" className={`h-3 text-[#f6b928] ${className}`} aria-hidden="true">
      <path d="M3 10 C 50 3, 120 2, 197 6" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-semibold tracking-[.08em] uppercase ${
        light ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-[#e3f6f3] text-[#0b5a55]"
      }`}
    >
      <TreePalm className={`w-4 h-4 ${light ? "text-[#4fe0c9]" : "text-[#16a596]"}`} />
      <T>{children}</T>
    </span>
  );
}

export function WhatsAppButton({
  href = WHATSAPP,
  children,
  className = "",
  arrow = true,
}: {
  href?: string;
  children: string;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex max-w-full items-center justify-center gap-2.5 overflow-hidden rounded-full text-center bg-gradient-to-b from-[#2fbf5b] to-[#1a9a43] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(26,154,67,.35)] ring-1 ring-white/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(26,154,67,.45)] hover:brightness-110 active:translate-y-0 ${className}`}
    >
      {/* light sweep on hover */}
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/35 blur-[2px] transition-all duration-700 ease-out group-hover:left-[120%]" />
      <WhatsAppIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-[-12deg] group-hover:scale-110" />
      <T>{children}</T>
      {arrow && <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Motion helpers                                                      */
/* ------------------------------------------------------------------ */

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 50, rotate: 1.5 },
  show: { opacity: 1, x: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } },
};

export const stagger = (gap = 0.12, delay = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.2 } } as const;

/** Fades and slides its content up the first time it scrolls into view. */
export function Reveal({ children, className = "", variants = fadeUp }: { children: React.ReactNode; className?: string; variants?: Variants }) {
  return (
    <motion.div className={className} variants={variants} {...inView}>
      {children}
    </motion.div>
  );
}

export const hoverLift = { y: -6, transition: { duration: 0.25 } };
