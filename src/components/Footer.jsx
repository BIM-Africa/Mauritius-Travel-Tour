// src/components/Footer.jsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Facebook, BadgeCheck, MessageCircle } from "lucide-react";
import PreFooter from "@/components/site/PreFooter";

// ✅ adjust paths if your folder structure is different
import logo from "@/assets/logo.jpeg";
import call from "@/assets/call.png";
import e from "@/assets/e.png";
import { T } from "@/lib/i18n-global";

const WHATSAPP_URL = "https://wa.me/23057526968?text=Hi%20Adil!%20I%27d%20like%20to%20book%20a%20ride%20in%20Mauritius.";

// TODO: put the TikTok profile link here.
const TIKTOK_URL = "#";

function TikTokIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.36-2.47V9.7a5.73 5.73 0 0 0-.77-.05 5.68 5.68 0 0 0-5.68 5.68A5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.33 7.33 0 0 0 4.29 1.38V7.32a4.28 4.28 0 0 1-3.23-1.5z" />
    </svg>
  );
}

export default function Footer() {


  return (
    <>
      <PreFooter />
      <footer id="contact" data-animate="fade" className="bg-[#071f24] hidden md:block text-[#cfe]">
        <div
          className="
      mx-auto w-full max-w-[1300px] 2xl:max-w-[1400px]
      px-6 py-12
      grid gap-8 md:gap-10
      grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1.2fr]
      justify-items-center lg:justify-items-start
      text-center md:text-left
      items-start 
    "
        >
          <div>
            
            <h2 className="text-[#3ec6c3] text-3xl font-bold mb-4"><T>Your Local Travel Partner</T></h2>

            <div className="flex items-center justify-center md:justify-start mb-4">
              <Link href="/" aria-label="Go to homepage"><Image
                src={logo}
                alt="Mauritius Logo"
                width={64}
                height={64}
                className="w-16 h-16 rounded-full mr-3 object-cover"
              /></Link>
            </div>
            

            <p className="text-sm leading-5 text-white max-w-md mx-auto md:mx-0">
              <T>Discover Mauritius with a trusted local taxi service. From airport transfers to private island tours, Adil offers friendly, reliable and personalised journeys to help you experience the very best of Mauritius.</T>
            </p>

            <div className="mt-5 flex items-center justify-center md:justify-start space-x-4">
              <span className="text-white font-medium">Follow Us</span>
              <div className="flex space-x-3 text-xl">
                <a href=" https://www.instagram.com/mauritiustraveltour?igsh=Zm5jMXN0dzJjN3N1" className="hover:text-[#3ec6c3] transition-colors" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="https://www.facebook.com/share/17JwrehYP6/" target="_blank" rel="noopener noreferrer" className="hover:text-[#3ec6c3] transition-colors" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href={TIKTOK_URL} {...(TIKTOK_URL !== "#" && { target: "_blank", rel: "noopener noreferrer" })} className="hover:text-[#3ec6c3] transition-colors" aria-label="TikTok">
                  <TikTokIcon size={20} />
                </a>

              </div>
            </div>
          </div>

          <div className="w-full md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {/* Quick Links */}
            <div className="md:pt-3">
              <h4 className="text-[#3ec6c3] mb-3 text-lg font-semibold"><T>Quick Links</T></h4>
              <ul className="space-y-2">
                <li><a href="/about-us" className="hover:underline"><T>About Adil</T></a></li>
                <li><a href="/#tours" className="hover:underline"><T>Our Tour Packages</T></a></li>
                <li><a href="/#transfer" className="hover:underline"><T>Airport Transfer</T></a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="md:pt-3">
              <h4 className="text-[#3ec6c3] mb-3 text-lg font-semibold"><T>Support</T></h4>
              <ul className="space-y-2">
                <li><a href="/contact-us" className="hover:underline"><T>Contact Us</T></a></li>
                <li><a href="/#how-booking" className="hover:underline"><T>How Booking Works</T></a></li>
              </ul>
            </div>

            {/* Communication */}
            <div className="md:pt-3">
              <h4 className="text-[#3ec6c3] mb-3 text-lg font-semibold"><T>Communication</T></h4>
              <ul className="space-y-2 whitespace-nowrap">
                <li>
                  <span className="inline-flex items-center gap-2">
                    <Image src={call} alt="Email" width={20} height={20} className="w-6 h-6 sm:w-5 sm:h-5 invert brightness-0 object-contain" />
                    <a href="mailto:info@mauritiustraveltour.com" className="hover:underline">info@mauritiustraveltour<br className="block 2xl:hidden" />.com</a>
                  </span>
                </li>
                <li>
                  <span className="inline-flex items-center gap-2">
                    <Image src={e} alt="Call" width={20} height={20} className="w-6 h-6 sm:w-5 sm:h-5 invert brightness-0 object-contain" />
                    <a href="tel:+23057526968" className="hover:underline">+230 5752 6968</a>
                  </span>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                    <MessageCircle className="w-5 h-5 text-[#25d366]" />
                    <T>WhatsApp 24/7</T>
                  </a>
                </li>
                <li className="whitespace-normal">
                  <span className="inline-flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-[#3ec6c3]" />
                    <T>Licensed Taxi Driver in Mauritius</T>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          {/* end wrapper */}
        </div>
      </footer>
      
      <footer id="contact" data-animate="fade" className="bg-[#071f24] block md:hidden text-[#cfe]">
        <div
          className="
          mx-auto w-full max-w-[1300px] 2xl:max-w-[1400px]
          px-6 py-12
          grid gap-8 md:gap-10
          grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1.2fr]
          justify-items-center lg:justify-items-start
          text-center md:text-left
          items-start
        "
        >
          {/* Left Section */}
          <div>
            <h2 className="text-[#3ec6c3] text-3xl font-bold mb-4"><T>Your Local Travel Partner</T></h2>

            <div className="flex items-center justify-center md:justify-start mb-4">
              <Link href="/" aria-label="Go to homepage"><Image
                src={logo}
                alt="Mauritius Logo"
                width={64}
                height={64}
                className="w-16 h-16 rounded-full mr-3 object-cover"
              /></Link>
            </div>

            <p className="text-sm leading-5 text-white max-w-md mx-auto md:mx-0">
              <T>Discover Mauritius with a trusted local taxi service. From airport transfers to private island tours, Adil offers friendly, reliable and personalised journeys to help you experience the very best of Mauritius.</T>
            </p>

            <div className="mt-5 flex items-center justify-center md:justify-start space-x-4">
              <span className="text-white font-medium">Follow Us</span>
              <div className="flex space-x-3 text-xl">
                <a href=" https://www.instagram.com/mauritiustraveltour?igsh=Zm5jMXN0dzJjN3N1" className="hover:text-[#3ec6c3] transition-colors" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="https://www.facebook.com/share/17JwrehYP6/" target="_blank" rel="noopener noreferrer" className="hover:text-[#3ec6c3] transition-colors" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href={TIKTOK_URL} {...(TIKTOK_URL !== "#" && { target: "_blank", rel: "noopener noreferrer" })} className="hover:text-[#3ec6c3] transition-colors" aria-label="TikTok">
                  <TikTokIcon size={20} />
                </a>

              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:pt-3">
            <h4 className="text-[#3ec6c3] mb-3 text-lg font-semibold"><T>Quick Links</T></h4>
            <ul className="space-y-2">
              <li>
                <a href="/about-us" className="hover:underline"><T>About Adil</T></a>
              </li>
              <li>
                <a href="/#tours" className="hover:underline"><T>Our Tour Packages</T></a>
              </li>
              <li>
                <a href="/#transfer" className="hover:underline"><T>Airport Transfer</T></a>
              </li>
            </ul>

          </div>


          {/* Support */}
          <div className="md:pt-3">
            <h4 className="text-[#3ec6c3] mb-3 text-lg font-semibold"><T>Support</T></h4>
            <ul className="space-y-2">
              <li><a href="/contact-us" className="hover:underline"><T>Contact Us</T></a></li>
              <li><a href="/#how-booking" className="hover:underline"><T>How Booking Works</T></a></li>
            </ul>
          </div>

          {/* Communication */}
          <div className="md:pt-3">
            <h4 className="text-[#3ec6c3] mb-3 text-lg font-semibold"><T>Communication</T></h4>
            <ul className="space-y-2 whitespace-nowrap">
              <li>
                <span className="inline-flex items-center gap-2">
                  <Image
                    src={call}
                    alt="Email"
                    width={20}
                    height={20}
                    className="w-6 h-6 sm:w-5 sm:h-5 invert brightness-0 object-contain"
                  />
                  <a href="mailto:info@mauritiustraveltour.com" className="hover:underline">
                    info@mauritiustraveltour.com
                  </a>
                </span>
              </li>
              <li>
                <span className="inline-flex items-center gap-2">
                  <Image
                    src={e}
                    alt="Call"
                    width={20}
                    height={20}
                    className="w-6 h-6 sm:w-5 sm:h-5 invert brightness-0 object-contain"
                  />
                  <a href="tel:+23057526968" className="hover:underline">
                    +230 5752 6968
                  </a>
                </span>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                  <MessageCircle className="w-5 h-5 text-[#25d366]" />
                  <T>WhatsApp 24/7</T>
                </a>
              </li>
              <li className="whitespace-normal">
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="w-5 h-5 text-[#3ec6c3]" />
                  <T>Licensed Taxi Driver in Mauritius</T>
                </span>
              </li>
            </ul>

      
          </div>
        </div>
      </footer>
    </>
  );
}
