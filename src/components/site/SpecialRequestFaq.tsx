"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  ChevronDown,
  Hotel,
  Signpost,
  Users,
} from "lucide-react";

import underwater from "@/assets/hero2.jpg";

import {
  Underline,
  WhatsAppButton,
  fadeUp,
  stagger,
  inView,
  Reveal,
  hoverLift,
} from "@/components/site/ui";
import { T } from "@/lib/i18n-global";

/* ------------------------------------------------------------------ */
/* 7 + 8. Special request and FAQ                                      */
/* ------------------------------------------------------------------ */

// Answers as already published on the Contact Us page.
const FAQS = [
  {
    q: "How do I book a tour?",
    a: "Send us a WhatsApp message or call us with your preferred date, pickup point, and number of guests. We’ll confirm availability and share payment options.",
  },
  {
    q: "What’s included in the tour price?",
    a: "Private vehicle with experienced driver, hotel pickup/drop-off, fuel, and parking. Attraction tickets and meals are usually not included unless specified.",
  },
  {
    q: "Can tours be customized?",
    a: "Yes. We happily tailor itineraries to your schedule and interests—family-friendly, photography stops, restaurant choices, and more.",
  },
  {
    q: "What if the weather is bad?",
    a: "We monitor forecasts. If weather is unsafe, we’ll reschedule at no cost or suggest safe alternatives for the day.",
  },
  {
    q: "How many people can join a tour?",
    a: "Our standard vehicle fits up to 4 passengers comfortably. Bigger groups can be arranged—just let us know the headcount.",
  },
  {
    q: "Do you provide airport transfers?",
    a: "Yes, 24/7 airport pickups and drop-offs with flight tracking. Ask for our fixed rates by zone.",
  },
];

export default function SpecialRequestAndFaq() {
  const [open, setOpen] = useState<number | null>(null);

  const cards = [
    { icon: Signpost, title: "Special Stops", text: "Visit specific places that matter to you." },
    { icon: Users, title: "Group & Family Trips", text: "Comfortable travel for families and friends." },
    { icon: Hotel, title: "Hotel & Villa", text: "Pickups & Drop-offs Reliable and on time." },
    { icon: CalendarCheck, title: "Flexible Plans", text: "Adjust your itinerary to suit your needs." },
  ];

  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image src={underwater} alt="" fill className="-z-20 object-cover" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a4a4a]/85 via-[#073a40]/90 to-[#06262c]" />

      <div className="mx-auto w-[92%] max-w-[1360px] pt-12 pb-14 md:pt-14">
        {/* Special request */}
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h2 className="text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.12] md:pl-[4%]">
            <T>Have a Special Request</T>
            <br />
            <T>or a</T> <span className="text-[#3fe0c5]"><T>Custom Plan</T></span> <T>in Mind?</T>
          </h2>
          <WhatsAppButton arrow={false} className="self-start md:self-center">Chat with Adil on WhatsApp</WhatsAppButton>
        </Reveal>

        <motion.div variants={stagger(0.12)} {...inView} className="mt-7 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4 lg:px-[3%]">
          {cards.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={hoverLift}
              className="group flex flex-col items-center gap-1.5 rounded-[18px] bg-[#0b4f52]/55 px-3 py-5 text-center ring-1 ring-[#7fe6d6]/45 backdrop-blur-sm transition duration-300 hover:bg-[#0e6062]/70 hover:ring-[#7fe6d6] hover:shadow-[0_0_30px_rgba(63,224,197,.25)] md:px-5"
            >
              <Icon className="mb-1 w-9 h-9 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" strokeWidth={1.5} />
              <h3 className="text-[15.5px] font-bold leading-snug">
                <T>{title}</T>
              </h3>
              <p className="max-w-[190px] text-[13.5px] leading-snug text-white/90">
                <T>{text}</T>
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQ */}
        <Reveal className="mt-10 grid gap-6 rounded-[26px] bg-white p-6 text-[#0b2930] shadow-[0_20px_50px_rgba(0,0,0,.25)] md:p-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-10">
          <div className="lg:pt-4">
            <h2 className="text-[clamp(28px,3.2vw,40px)] font-extrabold leading-[1.12] text-[#126e55]">
              <T>Frequently</T>
              <br />
              <T>Asked Questions</T>
            </h2>
            <Underline className="mt-2 w-36" />
          </div>

          <div>
            <motion.ul variants={stagger(0.07, 0.2)} {...inView} className="flex flex-col gap-2.5">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <motion.li
                    key={f.q}
                    variants={fadeUp}
                    className={`rounded-xl bg-gradient-to-b from-white to-[#f6f9f9] shadow-[0_2px_8px_rgba(11,41,48,.06)] ring-1 transition duration-300 hover:ring-[#139a8c]/40 ${isOpen ? "ring-[#139a8c]/50" : "ring-[#0b2930]/8"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-[15px] font-semibold text-[#0b2930] hover:text-[#139a8c]"
                    >
                      <T>{f.q}</T>
                      <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <p className="overflow-hidden px-4 text-[14px] leading-relaxed text-[#3b4c4f]">
                        <span className="block pb-3">
                          <T>{f.a}</T>
                        </span>
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>

            <p className="mt-6 rounded-xl bg-[#f3e3bd] px-5 py-3 text-center text-[15px] text-[#0b2930]">
              <T>Have a different question?</T>{" "}
              <Link href="/contact-us" className="font-semibold underline underline-offset-2 hover:text-[#139a8c]">
                <T>Contact us directly.</T>
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
