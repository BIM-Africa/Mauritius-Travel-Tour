"use client";

import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";

import SpecialRequestAndFaq from "@/components/site/SpecialRequestFaq";
import { siteFontClass } from "@/components/site/ui";

/** "Special request" + FAQ block shown above the footer on every page except Contact Us. */
export default function PreFooter() {
  const pathname = usePathname();
  if (pathname?.replace(/\/$/, "").endsWith("/contact-us")) return null;

  return (
    <MotionConfig reducedMotion="user">
      <div className={`${siteFontClass} overflow-x-clip`}>
        <SpecialRequestAndFaq />
      </div>
    </MotionConfig>
  );
}
