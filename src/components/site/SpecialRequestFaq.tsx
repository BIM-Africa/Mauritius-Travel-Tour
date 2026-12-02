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
    q: "Why choose Adil for a private taxi tour in Mauritius instead of using Uber?",
    a: "Uber and taxi apps can be convenient for individual journeys, but Mauritius Travel & Tour offers a more personal experience with Adil as your direct point of contact. You can arrange private island tours, airport transfers and hotel pickups, discuss your preferred destinations, and customise your itinerary before travelling. It is an ideal choice for visitors who want a dedicated local driver, flexible sightseeing and personalised transport around Mauritius.",
  },
  {
    q: "What is included in a private taxi tour in Mauritius?",
    a: "A private taxi tour includes transportation in a private vehicle with a driver and pickup and drop-off arrangements according to your itinerary. Fuel and parking are included where specified in the package. Attraction entrance fees, activities and meals are generally not included unless agreed in advance. Before booking, Adil will confirm what is covered in your selected tour package.",
  },
  {
    q: "Can I customise my Mauritius private tour itinerary?",
    a: "Yes. Mauritius Travel & Tour offers flexible private excursions that can be adapted to your interests, schedule and preferred destinations. You can discuss the attractions you want to visit, add scenic viewpoints, beaches or photography stops, and plan a route that suits your day. Custom itineraries are subject to travel time, distance and availability.",
  },
  {
    q: "What happens if it rains on the day of my Mauritius tour?",
    a: "Mauritius has a tropical climate, so weather conditions can vary between regions. If rain affects your planned activities, contact Adil to discuss possible itinerary adjustments or alternative destinations. Any changes or rescheduling will depend on weather conditions, availability and the arrangements agreed for your booking.",
  },
  {
    q: "How many passengers can join a private taxi tour in Mauritius?",
    a: "The standard vehicle accommodates up to 4 passengers. Larger vehicles can also be arranged for families and groups, including 15-seater and 30-seater options on request. When contacting Adil, provide your group size and luggage requirements so the appropriate vehicle can be confirmed.",
  },
  {
    q: "Does Mauritius Travel & Tour provide airport transfers from SSR International Airport?",
    a: "Yes. Mauritius Travel & Tour provides private airport transfers from Sir Seewoosagur Ramgoolam International Airport (SSR) to hotels, resorts and other destinations across Mauritius. To arrange your pickup, share your arrival date, flight details, destination, number of passengers and luggage requirements. Adil will confirm availability and the transfer price before your journey.",
  },
  {
    q: "How much does a private taxi tour cost in Mauritius?",
    a: "The cost of a private taxi tour depends on the selected itinerary, journey duration, vehicle and number of passengers. Tour package prices are generally charged per vehicle rather than per person. Contact Adil with your preferred travel date, pickup location and destinations to receive a quotation for your Mauritius excursion.",
  },
  {
    q: "Can I book a full-day private island tour in Mauritius?",
    a: "Yes. You can book a full-day private excursion to explore the attractions and landscapes of Mauritius with a dedicated driver. The listed full-day packages are approximately 8 hours and cover the destinations included in your selected itinerary. You can choose a regional tour or discuss a customised route with Adil.",
  },
  {
    q: "Which regions of Mauritius can I explore with a private driver?",
    a: "You can arrange private sightseeing excursions across the North, South, East and West of Mauritius. Each region offers different landscapes, beaches, viewpoints and attractions. Mauritius Travel & Tour provides regional tour options to help you explore the island, with the possibility of discussing a customised itinerary based on your interests and available time.",
  },
  {
    q: "What languages does the driver speak?",
    a: "Mauritius Travel & Tour offers excursions with an English- or French-speaking driver. If you have a preferred language, mention it when making your booking so the arrangements can be confirmed in advance.",
  },
  {
    q: "Can I arrange hotel pickup and drop-off anywhere in Mauritius?",
    a: "Hotel pickups and drop-offs can be arranged as part of your private tour or transfer, subject to availability and the agreed itinerary. When requesting a quotation, provide your hotel or accommodation name, location, pickup time and planned destination so Adil can confirm the arrangements.",
  },
  {
    q: "How do I book a private taxi tour or airport transfer with Adil?",
    a: "Booking is simple. Contact Adil directly by WhatsApp or phone on +230 5752 6968. For an airport transfer, share your flight details, arrival date, destination and passenger count. For a private island tour, provide your hotel location, preferred date, number of guests and the places you would like to visit. Adil will confirm availability and provide the relevant quotation.",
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
