"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Heart,
  Map as MapIcon,
  Mountain,
  Play,
} from "lucide-react";

import adilBuddy from "@/assets/home/adil-buddy.jpg";

import {
  Underline,
  Eyebrow,
  WhatsAppButton,
  fadeUp,
  fadeLeft,
  fadeRight,
  stagger,
  inView,
  Reveal,
  hoverLift,
} from "@/components/site/ui";
import { T } from "@/lib/i18n-global";

/* ------------------------------------------------------------------ */
/* 4. More than just a ride                                            */
/* ------------------------------------------------------------------ */

/**
 * Path or URL of Adil's video for the About Us page, e.g. "/videos/adil.mp4" (put the file in /public/videos).
 * While it is empty, the About Us page shows a video placeholder.
 */
export const ABOUT_VIDEO_SRC = "";

export default function LocalBuddy({ media = "image" }: { media?: "image" | "video" }) {
  const cards = [
    {
      icon: MapIcon,
      title: "Tailored to Your Travel Style",
      text: "Whether it’s a relaxed day at the beach, a cultural tour or a full island adventure, Adil adapts to your plans.",
    },
    {
      icon: Mountain,
      title: "Local Tips & Hidden Gems",
      text: "Discover authentic places, great food and scenic spots that most visitors miss.",
    },
    {
      icon: Heart,
      title: "A Friendly, Personal Service",
      text: "A warm welcome, clear communication and a genuine passion for sharing Mauritius with you.",
    },
  ];

  return (
    <section className="overflow-hidden bg-white py-16 md:py-20">
      <div className="mx-auto w-[92%] max-w-[1360px]">
        <div className="grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr]">
          <Reveal variants={fadeLeft}>
            <Eyebrow>Your Mauritius Experience</Eyebrow>
            <h2 className="mt-4 text-[clamp(30px,3.8vw,46px)] font-extrabold leading-[1.12] text-[#0b2930]">
              <T>More Than Just a Ride.</T>
              <br />
              <T>Explore Mauritius with</T>
              <span className="relative mt-1 block w-fit font-[family-name:var(--font-script)] text-[1.15em] font-bold text-[#139a8c]">
                <T>Your Local Buddy!</T>
                <Underline className="absolute -bottom-2 left-6 w-[75%]" />
              </span>
            </h2>
            <p className="mt-7 max-w-[540px] text-[15.5px] leading-relaxed text-[#2b3b3e]">
              <T>With Adil, it’s not just a taxi service — it’s a friendly, flexible and fun way to discover Mauritius. Whether it’s</T>{" "}
              <strong><T>tasting local food</T></strong>, <T>soaking in a</T> <strong><T>stunning viewpoint</T></strong>, <T>or</T>{" "}
              <strong><T>exploring hidden gems</T></strong>, <T>Adil is your local buddy who makes the journey part of the adventure.</T>
            </p>
            <p className="mt-4 max-w-[540px] text-[15.5px] leading-relaxed text-[#2b3b3e]">
              <T>With experience serving over 1,000 clients before bringing his services online, Adil brings local knowledge, experience and a genuine passion for helping visitors discover Mauritius.</T>
            </p>
          </Reveal>

          <Reveal variants={fadeRight} className="relative mx-auto w-full max-w-[640px]">
            {media === "video" ? (
              <div className="overflow-hidden rounded-[26px] bg-[#06262c] p-1.5 ring-2 ring-[#139a8c]/30 shadow-[0_24px_50px_rgba(11,41,48,.2)]">
                {ABOUT_VIDEO_SRC ? (
                  <video
                    className="aspect-video w-full rounded-[20px] bg-black object-cover"
                    src={ABOUT_VIDEO_SRC}
                    poster={adilBuddy.src}
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <div className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-[20px]">
                    <Image src={adilBuddy} alt="" fill className="object-cover opacity-40 blur-[2px]" sizes="640px" />
                    <div className="relative flex flex-col items-center gap-3 text-center text-white">
                      <span className="grid h-20 w-20 place-items-center rounded-full bg-white/20 ring-2 ring-white/70 backdrop-blur">
                        <Play className="ml-1 w-9 h-9" fill="currentColor" />
                      </span>
                      <p className="text-[18px] font-bold">
                        <T>Meet Adil</T>
                      </p>
                      <p className="text-[13px] text-white/85">
                        <T>Video coming soon</T>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <motion.div whileHover={{ rotate: -1.2, scale: 1.02 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}>
                <Image
                  src={adilBuddy}
                  alt="Adil pointing at Le Morne Brabant – Explore Mauritius like a local"
                  className="h-auto w-full drop-shadow-[0_20px_30px_rgba(11,41,48,.12)]"
                  sizes="(min-width:1024px) 640px, 90vw"
                  placeholder="blur"
                />
              </motion.div>
            )}
          </Reveal>
        </div>

        <motion.div variants={stagger(0.14)} {...inView} className="mt-12 grid gap-4 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={hoverLift}
              className="group flex items-start gap-4 rounded-2xl bg-gradient-to-b from-white to-[#f4fbfa] p-4 shadow-[0_6px_20px_rgba(11,41,48,.06)] ring-1 ring-[#0b5a55]/8 transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(11,41,48,.12)]"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#e3f6f2] text-[#139a8c] transition duration-300 group-hover:bg-[#139a8c] group-hover:text-white">
                <Icon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-[16px] font-bold text-[#0b2930]">
                  <T>{title}</T>
                </h3>
                <p className="mt-1 text-[13.5px] leading-snug text-[#2b3b3e]">
                  <T>{text}</T>
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-4">
          <WhatsAppButton>Chat with Adil on WhatsApp</WhatsAppButton>
          <Link
            href="/contact-us"
            className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-[#0b5a55] ring-2 ring-[#0b5a55]/70 transition duration-300 hover:-translate-y-0.5 hover:bg-[#0b5a55] hover:text-white"
          >
            <CalendarDays className="w-5 h-5" />
            <T>Plan Your Mauritius Trip</T>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
