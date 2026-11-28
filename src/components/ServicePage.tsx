"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Car,
  ChevronRight,
  Camera,
  MapPin,
  Moon,
  Mountain,
  Phone,
  Plane,
  Sun,
  TreePalm,
} from "lucide-react";

import heroBg from "@/assets/bg.jpg";
import adilHero from "@/assets/home/adil-hero.jpg";
import airportImg from "@/assets/home/airport.jpg";
import resortImg from "@/assets/first.jpeg";
import boatImg from "@/assets/second.jpg";
import islandImg from "@/assets/third.jpg";
import leMorneImg from "@/assets/fourth.jpg";

import {
  poppins,
  kalam,
  AIRPORT_WHATSAPP,
  WhatsAppIcon,
  Spark,
  Underline,
  WhatsAppButton,
  EASE,
  fadeUp,
  fadeLeft,
  fadeRight,
  stagger,
  inView,
  Reveal,
} from "@/components/site/ui";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reviews from "@/components/site/Reviews";
import LocalBuddy from "@/components/site/LocalBuddy";
import Gallery from "@/components/site/Gallery";
import { T } from "@/lib/i18n-global";

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

function Hero() {
  const features = [
    { icon: Plane, label: "Airport Transfers" },
    { icon: TreePalm, label: "Island Tours" },
    { icon: Car, label: "Private Taxi Service" },
    { icon: MapPin, label: "Discover Mauritius" },
  ];

  return (
    <section id="home" className="relative isolate overflow-hidden text-white">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: EASE }}
      >
        <Image src={heroBg} alt="" fill priority className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062f36]/95 via-[#0a4a4f]/85 to-[#0a4a4f]/30" />
      {/* soft glow blobs */}
      <div className="hero-blob pointer-events-none absolute -left-24 top-1/3 -z-10 h-72 w-72 rounded-full bg-[#3fe0c5]/20 blur-3xl" />
      <div className="hero-blob pointer-events-none absolute right-10 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#2fbf5b]/15 blur-3xl [animation-delay:-4s]" />

      <div className="mx-auto grid w-[90%] max-w-[1360px] items-center gap-10 pt-32 pb-16 md:pt-40 md:pb-24 lg:grid-cols-[1.2fr_.8fr]">
        <motion.div variants={stagger(0.12, 0.15)} initial="hidden" animate="show">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-medium ring-1 ring-white/25 backdrop-blur"
          >
            <Car className="w-4 h-4 text-[#4fe0c9]" />
            <T>Taxi Service in Mauritius</T>
          </motion.span>

          <motion.h1 variants={fadeUp} className="mt-5 text-[clamp(32px,4.6vw,54px)] font-extrabold leading-[1.1]">
            <T>Discover Mauritius with</T>{" "}
            <span className="shimmer-text">Adil,</span> <T>Your Local Taxi Driver</T>
          </motion.h1>
          <motion.span
            className="mt-4 block h-1.5 w-20 origin-left rounded-full bg-[#3fe0c5]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          />

          <motion.p variants={fadeUp} className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-white/90">
            <T>
              Explore Mauritius with a licensed local taxi driver. From airport transfers to private island tours, Adil offers friendly, reliable and personalised transportation to help you discover the island with confidence.
            </T>
          </motion.p>

          <motion.ul variants={fadeUp} className="mt-7 grid grid-cols-2 gap-y-4 sm:flex sm:flex-wrap sm:divide-x sm:divide-white/25">
            {features.map(({ icon: Icon, label }) => (
              <li key={label} className="group flex items-center gap-2.5 sm:px-5 first:sm:pl-0">
                <Icon className="w-7 h-7 shrink-0 text-[#3fe0c5] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" strokeWidth={1.8} />
                <span className="max-w-[90px] text-[13px] font-semibold leading-tight">
                  <T>{label}</T>
                </span>
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <WhatsAppButton>Book Your Taxi on WhatsApp</WhatsAppButton>
            <Link
              href="/#tours"
              className="group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[15px] font-semibold text-white ring-1 ring-white/70 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#0b2930]"
            >
              <Mountain className="w-5 h-5" />
              <T>Explore Our Tours</T>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Meet Adil card */}
        <motion.div
          className="relative mx-auto w-full max-w-[520px]"
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
        >
          <div className="float-slow overflow-hidden rounded-[22px] bg-white/10 p-1.5 ring-2 ring-white/80 shadow-[0_24px_60px_rgba(0,0,0,.45)] backdrop-blur">
            <div className="group relative aspect-[588/400] overflow-hidden rounded-[18px]">
              <Image
                src={adilHero}
                alt="Adil, your local taxi driver in Mauritius"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(min-width:1024px) 520px, 90vw"
              />
              {/* pulse around the play button in the photo */}
              <span className="pointer-events-none absolute top-[61%] left-[49.3%] h-[26%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white/70 animate-ping [animation-duration:2.2s]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06262c]/95 via-[#06262c]/70 to-transparent px-5 pt-12 pb-4">
                <p className="text-[18px] font-bold">
                  <T>Meet Adil</T>
                </p>
                <p className="text-[13px] text-white/85">
                  <T>Your local taxi driver in Mauritius</T>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. How booking works                                                */
/* ------------------------------------------------------------------ */

function HowBooking() {
  const steps = [
    { icon: <WhatsAppIcon className="w-8 h-8" />, label: "Message Adil on WhatsApp", tone: "bg-[#25b14c] text-white" },
    { icon: <CalendarCheck className="w-8 h-8" />, label: "Plan your trip, get your price and confirmation", tone: "bg-white text-[#0b5a55] ring-2 ring-[#0b5a55]/20" },
    { icon: <Car className="w-8 h-8" />, label: "Adil picks you up and you enjoy your trip", tone: "bg-[#0b5a55] text-white" },
  ];

  return (
    <section id="how-booking" className="scroll-mt-24 bg-[#f1faf9] pb-16">
      <Reveal className="relative mx-auto w-[92%] max-w-[1360px] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#dff4f0] to-[#eaf8f5] px-6 py-10 text-center ring-1 ring-[#0b5a55]/10">
        <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#3fe0c5]/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#2fbf5b]/10 blur-2xl" />
        <h2 className="relative inline-flex items-start gap-1 text-[clamp(26px,3.2vw,38px)] font-extrabold text-[#0b2930]">
          <span>
            <T>How</T> <span className="text-[#139a8c]"><T>Booking Works?</T></span>
          </span>
          <Spark className="-mt-2" />
        </h2>

        <motion.ol
          variants={stagger(0.18, 0.15)}
          {...inView}
          className="relative mx-auto mt-8 flex max-w-[860px] flex-col items-center gap-6 md:flex-row md:justify-between"
        >
          {steps.map((s, i) => (
            <React.Fragment key={s.label}>
              <motion.li variants={fadeUp} className="group flex items-center gap-4">
                <span className="relative">
                  <span className={`grid h-16 w-16 place-items-center rounded-2xl shadow-md transition duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg] group-hover:shadow-lg ${s.tone}`}>
                    {s.icon}
                  </span>
                  <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-[#0b2930] text-[12px] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <span className="max-w-[190px] text-left text-[15px] font-semibold leading-snug text-[#0b2930]">
                  <T>{s.label}</T>
                </span>
              </motion.li>
              {i < steps.length - 1 && (
                <motion.span variants={fadeUp} className="hidden md:block">
                  <ChevronRight className="nudge-x w-7 h-7 text-[#139a8c]" />
                </motion.span>
              )}
            </React.Fragment>
          ))}
        </motion.ol>

        <div className="relative mt-8">
          <WhatsAppButton className="pulse-glow">Start Booking On WhatsApp</WhatsAppButton>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Airport transfer                                                 */
/* ------------------------------------------------------------------ */

function AirportTransfer() {
  return (
    <section id="transfer" className="relative isolate overflow-hidden text-white">
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#0a4148] to-[#062f36]" />
      {/* Airport photo (desktop): behind the right side, fading into the teal */}
      <motion.div
        className="absolute top-0 right-[2%] -z-10 hidden aspect-[815/328] w-[58%] xl:block"
        initial={{ opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <Image src={airportImg} alt="Sir Seewoosagur Ramgoolam International Airport" fill className="object-cover" sizes="58vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a4148] via-[#0a4148]/0 via-30% to-transparent" />
        <div className="absolute inset-y-0 -right-px w-3 bg-gradient-to-l from-[#0a4148] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-60% to-[#083a40]" />
      </motion.div>

      <div className="mx-auto w-[92%] max-w-[1360px] py-16 md:py-20">
        <div className="xl:min-h-[250px]">
          <Reveal variants={fadeLeft} className="max-w-[580px]">
            <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[.1em] uppercase">
              <Plane className="w-4 h-4 text-[#3fe0c5]" />
              <T>Airport Transfer</T>
              <span className="h-0.5 w-12 bg-[#3fe0c5]" />
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,44px)] font-extrabold leading-[1.12]">
              <T>Start Your Mauritius Trip</T>
              <br />
              <T>with a</T> <em className="text-[#3fe0c5]"><T>Hassle-Free Airport Transfer</T></em>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/90">
              <T>
                Arriving in Mauritius? Let Adil take care of your transfer. Enjoy a punctual, comfortable and stress-free ride from the airport to your hotel, with well-maintained vehicles and a friendly, local service you can count on.
              </T>
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 rounded-full bg-white/10 px-4 py-1.5 text-[14px] ring-1 ring-white/25">
              <T>As from</T> <strong className="text-[#3fe0c5]">Rs 1,500 – Rs 2,500</strong> <T>for up to 4 persons</T>
            </p>
          </Reveal>

          {/* Airport photo (mobile / tablet) */}
          <Reveal className="relative mt-8 aspect-[815/328] overflow-hidden rounded-[20px] xl:hidden">
            <Image src={airportImg} alt="Sir Seewoosagur Ramgoolam International Airport" fill className="object-cover" sizes="90vw" />
          </Reveal>
        </div>

        {/* Route bar */}
        <Reveal className="mt-10 grid grid-cols-1 items-center gap-6 rounded-[26px] bg-[#06262c]/70 px-6 py-6 ring-1 ring-white/40 backdrop-blur transition-colors duration-300 hover:ring-[#3fe0c5]/70 md:grid-cols-[1fr_1.4fr_auto] md:px-10">
          <div>
            <p className="pl-11 text-[13px] text-white/80"><T>From</T></p>
            <p className="mt-1 flex items-center gap-3 text-[18px] font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#0b2930]"><MapPin className="w-4 h-4" /></span>
              <T>Airport (Mauritius)</T>
            </p>
          </div>
          <div>
            <p className="pl-11 text-[13px] text-white/80"><T>To</T></p>
            <p className="mt-1 flex items-center gap-3 text-[18px] font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#0b2930]"><MapPin className="w-4 h-4" /></span>
              <T>Hotel / Accommodation / Anywhere in Mauritius</T>
            </p>
          </div>
          <div className="flex items-center gap-5 md:border-l md:border-white/30 md:pl-8">
            <div className="flex flex-col items-center gap-1">
              <span className="text-[13px]"><T>Day</T></span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#3fe0c5] text-white shadow-[0_0_18px_rgba(63,224,197,.6)]"><Sun className="spin-slow w-5 h-5" /></span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[13px]"><T>Night</T></span>
              <span className="grid h-10 w-10 place-items-center rounded-full ring-2 ring-white"><Moon className="w-5 h-5" /></span>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6 grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-10 lg:px-[6%]">
          <a
            href="tel:+23057526968"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-white to-[#e6f6f3] px-6 py-3 text-[15px] font-semibold text-[#0b2930] shadow-[0_6px_18px_rgba(0,0,0,.2)] ring-1 ring-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,0,0,.28)]"
          >
            <Phone className="ring-phone w-5 h-5 text-[#139a8c]" fill="currentColor" strokeWidth={0} />
            +230 5752 6968 (<T>Call or WhatsApp</T>)
          </a>
          <WhatsAppButton href={AIRPORT_WHATSAPP} arrow={false}>Book Your Airport Transfer on WhatsApp</WhatsAppButton>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Dream it, tell Adil + pre-planned tours                          */
/* ------------------------------------------------------------------ */

function DreamAndTours() {
  const services = [
    { icon: Plane, label: "Airport Transfers" },
    { icon: Car, label: "Island Tours" },
    { icon: Mountain, label: "Customised Tours" },
    { icon: CalendarDays, label: "Flexible & Private Service" },
  ];


  return (
    <section
      id="tours"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#f7fcfd] via-white to-[#f3fafb] pt-10 pb-14 md:pt-12 md:pb-16"
    >
      {/* Palm leaves in the top corners */}
      <PalmLeaf className="sway pointer-events-none absolute -top-16 -left-16 -z-10 w-[130px] rotate-[10deg] opacity-90 md:w-[170px]" />
      <PalmLeaf className="sway sway-rev pointer-events-none absolute -top-16 -right-16 -z-10 w-[130px] -scale-x-100 rotate-[-10deg] opacity-90 md:w-[170px]" />

      <div className="mx-auto w-[92%] max-w-[1360px]">
        {/* Dream it */}
        <div className="grid items-center gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)_minmax(0,1fr)] xl:gap-0">
          <Reveal variants={fadeLeft} className="relative z-10">
            <h2 className="text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.08] text-[#0b2930] xl:whitespace-nowrap">
              <span className="relative inline-block pr-8">
                <T>Dream It, Tell Adil!</T>
                <Spark className="absolute -top-3 right-0" />
              </span>
              <span className="relative mt-1 block w-fit font-[family-name:var(--font-script)] text-[1.08em] text-[#139a3c]">
                <T>Let’s Make It Happen!</T>
                <Underline className="absolute -bottom-2 left-4 w-[85%]" />
              </span>
            </h2>
            <p className="mt-6 max-w-[440px] text-[15.5px] leading-relaxed text-[#1c2b2d]">
              <T>Have a specific place in mind? A mix of stops? Or a special experience you’d like to include? Just tell Adil your idea and he’ll create a personalised trip for you.</T>
            </p>
          </Reveal>

          {/* Beach photo that melts into the background on every side */}
          <div className="relative -mx-[6%] hidden h-[300px] xl:block [mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)]">
            <motion.div
              className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_70%,transparent)]"
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              <Image src={leMorneImg} alt="Le Morne beach, Mauritius" fill className="object-cover object-[70%_center]" sizes="460px" />
            </motion.div>
          </div>

          <Reveal variants={fadeRight} className="relative z-10 rounded-[22px] bg-white/95 px-5 py-6 shadow-[0_18px_44px_rgba(11,41,48,.13)] ring-1 ring-[#0b5a55]/10 sm:px-7">
            <h3 className="flex items-start justify-center gap-1 text-[21px] font-bold text-[#0b2930]">
              <T>Our Awesome Services</T>
              <Spark className="-mt-2 w-6 h-6" />
            </h3>
            <motion.ul variants={stagger(0.1, 0.3)} {...inView} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {services.map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04 }}
                  className="group flex items-center gap-3 rounded-full bg-gradient-to-b from-white to-[#f2faf9] py-2 pr-4 pl-2 shadow-[0_3px_10px_rgba(11,41,48,.07)] ring-1 ring-[#0b5a55]/10"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e3f6f2] text-[#0b5a55] transition duration-300 group-hover:bg-[#139a8c] group-hover:text-white">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[14px] font-semibold leading-tight text-[#0b2930]">
                    <T>{label}</T>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>
        </div>

        {/* Pre-planned tours */}
        <Reveal className="relative mt-12 text-center md:mt-14">
          <div className="flex items-center justify-center gap-3 md:gap-5">
            <span className="hidden shrink-0 items-center gap-2 text-[#139a8c] md:flex">
              <Camera className="bob w-10 h-10 -rotate-12" strokeWidth={1.7} />
              <DashedSwoosh className="w-24 lg:w-36" />
            </span>
            <h2 className="text-[clamp(24px,3vw,38px)] font-extrabold italic leading-tight text-[#0b2930]">
              <T>View Some of Our Pre-Planned Tours</T>
            </h2>
            <span className="hidden shrink-0 items-center gap-2 text-[#139a8c] md:flex">
              <DashedSwoosh className="w-24 -scale-x-100 lg:w-36" />
              <IslandOutline className="bob w-12 h-12 [animation-delay:-1.5s]" />
            </span>
          </div>
          <p className="mx-auto mt-3 max-w-[680px] text-[15.5px] leading-relaxed text-[#1c2b2d]">
            <T>Explore Mauritius with our popular island tours, from stunning beaches and waterfalls to scenic viewpoints and cultural sites. Comfortable, private and at your own pace.</T>
          </p>
        </Reveal>

        {/* cards — clickable links (expand on hover on large screens) */}
        <div
          className="
            mt-10 grid gap-6 sm:gap-7 grid-cols-1 md:grid-cols-2
            xl:[grid-template-columns:var(--c1)_var(--c2)_var(--c3)_var(--c4)]
            xl:[--c1:1.60fr] xl:[--c2:0.90fr] xl:[--c3:0.90fr] xl:[--c4:0.90fr]
            xl:transition-all xl:duration-700 xl:ease-in-out
            xl:[&:has(>a:nth-child(2):hover)]:[--c1:0.90fr]
            xl:[&:has(>a:nth-child(2):hover)]:[--c2:1.60fr]
            xl:[&:has(>a:nth-child(3):hover)]:[--c1:0.90fr]
            xl:[&:has(>a:nth-child(3):hover)]:[--c3:1.60fr]
            xl:[&:has(>a:nth-child(4):hover)]:[--c1:0.90fr]
            xl:[&:has(>a:nth-child(4):hover)]:[--c4:1.60fr]
          "
        >
          {[
            { img: resortImg, alt: "North Tour", title: "NORTH TOUR", href: "/north-tour" },
            { img: boatImg, alt: "South Tour", title: "SOUTH TOUR", href: "/south-tour" },
            { img: islandImg, alt: "East Tour", title: "EAST TOUR", href: "/east-tour" },
            { img: leMorneImg, alt: "West Tour", title: "WEST TOUR", href: "/west-tour" },
          ].map((c, i) => (
            <Link
              key={i}
              href={c.href}
              aria-label={`Open ${c.alt}`}
              className="group relative block
                h-[500px] md:h-[550px] xl:h-[640px]
                max-[480px]:h-[400px] max-[360px]:h-[350px]
                rounded-[22px] overflow-hidden text-white
                transition-all duration-[2500ms] ease-in-out
                hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,.35)] focus:outline-none"
            >
              <Image
                src={c.img}
                alt={c.alt}
                fill
                className="object-cover transition-all duration-[2500ms] ease-in-out group-hover:scale-[1.08] group-hover:brightness-[1.08]"
                placeholder="blur"
              />

              {/* corner icon */}
              <div className="absolute right-0 w-11 h-11 max-[360px]:w-9 max-[360px]:h-9 rounded-full grid place-items-center bg-[#0f2f33] text-[#e8ffff] ring-2 ring-white/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 max-[360px]:w-4 max-[360px]:h-4" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M8 16 L16 8 M10 8h6v6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* text */}
              <div className="absolute inset-x-0 bottom-0 p-5 max-[360px]:p-4 text-left">
                <h3 className="m-0 mb-1 tracking-[.02em] text-[17px] font-semibold drop-shadow-[0_1px_6px_rgba(0,0,0,.35)]">
                  <T>{c.title}</T>
                </h3>
                <p className="m-0 text-[13.5px] leading-relaxed text-white/95 max-w-[36ch] drop-shadow-[0_1px_6px_rgba(0,0,0,.35)]">
                  <T>Welcome to Mauritius Travel & Tours, your gateway to unforgettable island adventures — explore the South’s nature, the North’s charm, the East’s serenity, and the West’s sunsets.</T>
                </p>

                {/* Read More */}
                <span className="mt-4 inline-block rounded-full px-4 py-2 text-[13px] text-white bg-gray-500/90 ring-1 ring-white/15 transition duration-[2500ms] ease-in-out group-hover:bg-gray-500 group-hover:shadow-[0_6px_20px_rgba(0,0,0,.35)]">
                  <T>View Tours</T> &#8250;
                </span>
              </div>

              <div className="absolute inset-0 ring-1 ring-white/10 rounded-[22px] pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Simple palm frond used as corner decoration. */
function PalmLeaf({ className = "" }: { className?: string }) {
  const leaflets = Array.from({ length: 13 }, (_, i) => i);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="palm-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f9e3a" />
          <stop offset="1" stopColor="#1f6b2a" />
        </linearGradient>
      </defs>
      <path d="M8 10 Q 90 40 190 150" stroke="#2d7a2f" strokeWidth="3" fill="none" />
      {leaflets.map((i) => {
        const t = (i + 1) / 14;
        // point along the quadratic curve
        const x = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 90 + t * t * 190;
        const y = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 40 + t * t * 150;
        const len = 58 - Math.abs(i - 5) * 3.2;
        const angle = 20 + t * 35;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse cx={len / 2} cy="0" rx={len / 2} ry="5.5" fill="url(#palm-g)" transform={`rotate(${angle + 70})`} />
            <ellipse cx={len / 2} cy="0" rx={len / 2} ry="5.5" fill="url(#palm-g)" transform={`rotate(${angle - 75})`} />
          </g>
        );
      })}
    </svg>
  );
}

function DashedSwoosh({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 30" className={`h-auto ${className}`} aria-hidden="true">
      <path d="M2 20 C 30 2, 50 30, 80 14 S 110 10, 118 16" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Rough outline of Mauritius island. */
function IslandOutline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M26 3c4 1 7 4 9 7 3 3 6 5 7 9 1 4-1 7-2 10-1 4-2 8-5 11-3 3-7 5-11 5-4 0-7-2-9-5-3-3-6-5-7-9-1-4 1-8 3-11 2-3 2-7 5-10 3-3 6-7 10-7z"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-animate]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <main className={`${poppins.variable} ${kalam.variable} overflow-x-clip bg-[#082733] font-[family-name:var(--font-home)] text-[#0d1b1e]`}>
      <Navbar />
      <Hero />
      <Reviews />
      <HowBooking />
      <LocalBuddy />
      <AirportTransfer />
      <DreamAndTours />
      <Gallery />
      <Footer />

      <style>{`
        /* Footer reveal (Footer uses data-animate) */
        [data-animate="fade"]{
          opacity: 0;
          transform: translateY(16px);
          transition: opacity .6s ease, transform .6s ease;
        }
        [data-animate="fade"].in-view{
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce){
          [data-animate="fade"]{ opacity: 1; transform: none; transition: none; }
        }
      `}</style>
    </main>
    </MotionConfig>
  );
}
