// app/page.tsx
"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import hero from "@/assets/hero2.png";
import hero1 from "@/assets/hero.png";
import money from "@/assets/money.png";
import group from "@/assets/groups.png";
import timing from "@/assets/timing.png";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { T } from "@/lib/i18n-global";

const northTourPackages = [
  {
    title: "North Tour 1: Pamplemousses Botanical Garden",
    shortTitle: "Pamplemousses Botanical Garden",
    desc: "Discover the Pamplemousses Botanical Garden in Mauritius, founded in the 18th century and spread across 60 acres of lush greenery. Explore rare palms, exotic plants and the iconic giant water lilies.",
    img: hero1.src,
    link: "/pricing-details",
    places: [
      "Pamplemousses Garden of Mauritius",
      "Aventure Du Sucre",
      "Chateau De Labourdonnais",
    ],
  },
  {
    title: "North Tour 2: Grand Baie and Local Markets",
    shortTitle: "Grand Baie Bazaar",
    desc: "Experience the lively atmosphere of Grand Baie Bazaar in Mauritius. Browse stalls offering handmade crafts, local textiles, fragrant spices and unique souvenirs in a colourful island marketplace.",
    img: hero1.src,
    link: "/north-tour-package-2",
    places: ["Caudan Waterfront", "Bazar Port Louis", "Fort Adelaide At Citadelle"],
  },
  {
    title: "North Tour 3: Fort Adelaide and Citadel",
    shortTitle: "Fort Adelaide (The Citadel)",
    desc: "Visit Fort Adelaide, also known as the Citadel, a historic hilltop fortress overlooking Port Louis. Discover its stone ramparts, colonial architecture and panoramic views across the capital.",
    img: hero1.src,
    link: "/north-tour-package-3",
    places: ["Fort Adelaide At Citadelle"],
  },
  {
    title: "North Tour 4: Caudan Waterfront",
    shortTitle: "Caudan Waterfront",
    desc: "Explore Caudan Waterfront in Port Louis, a lively seaside destination combining shopping, culture and leisure. Discover boutiques, local craft markets, waterfront cafés and views of the harbour.",
    img: hero1.src,
    link: "/north-tour-package-4",
    places: ["Caudan Waterfront"],
  },
  {
    title: "North Tour 5: Kuanfu Tea Shop",
    shortTitle: "Kuanfu Tea Shop",
    desc: "Take a break at Kuanfu Tea Shop, known for bubble teas and handcrafted drinks. Choose from milk teas, fruit infusions and signature blends in a relaxed setting.",
    img: hero1.src,
    link: "/north-tour-package-5",
    places: ["Kuanfu Tea Shop"],
  },
  {
    title: "North Tour 6: Odysseo Oceanarium",
    shortTitle: "Odysseo Oceanarium",
    desc: "Discover Odysseo Oceanarium in Port Louis and explore marine life through immersive exhibits and large aquariums. Learn about ocean habitats, marine species and the importance of conservation.",
    img: hero1.src,
    link: "/north-tour-package-6",
    places: ["Odysseo Oceanarium"],
  },
  {
    title: "North Tour 7: L’Aventure du Sucre",
    shortTitle: "L’Aventure du Sucre",
    desc: "Explore L’Aventure du Sucre, a museum sharing the story of Mauritius’ sugar industry and heritage. Discover historic machinery, interactive exhibits and the island’s cultural and trading history.",
    img: hero1.src,
    link: "/north-tour-package-7",
    places: ["L’Aventure du Sucre"],
  },
  {
    title: "North Tour 8: Château de Labourdonnais",
    shortTitle: "Château de Labourdonnais",
    desc: "Visit Château de Labourdonnais, a restored colonial estate surrounded by gardens and orchards. Discover a part of Mauritius’ history through its mansion and landscaped grounds.",
    img: hero1.src,
    link: "/north-tour-package-8",
    places: ["Château de Labourdonnais"],
  },
  {
    title: "North Tour 9: Blue Safari",
    shortTitle: "Blue Safari",
    desc: "Discover the underwater world with Blue Safari. This submarine-style marine experience offers views of Mauritius’ coral reefs, tropical fish and underwater scenery.",
    img: hero1.src,
    link: "/north-tour-package-9",
    places: ["Blue Safari"],
  },
  {
    title: "North Tour 10: Grand Baie La Croisette",
    shortTitle: "Grand Baie La Croisette",
