"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import adilPhoto from "@/assets/home/adil-local.jpg";
import { T } from "@/lib/i18n-global";

/** Adil's introduction video (file lives in /public/videos). */
export const ADIL_VIDEO_SRC = "/videos/adil.mp4";

/**
 * Shows Adil's photo with a play button; clicking it plays the video in place.
 * The video file is only downloaded once the visitor presses play.
 */
export default function AdilVideo({
  caption = true,
  className = "",
  sizes = "(min-width:1024px) 560px, 92vw",
}: {
  caption?: boolean;
  className?: string;
  sizes?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className={`group relative aspect-video w-full overflow-hidden rounded-[18px] bg-black ${className}`}>
      {playing ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full bg-black object-contain"
          src={ADIL_VIDEO_SRC}
          poster={adilPhoto.src}
          controls
          autoPlay
          playsInline
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 h-full w-full cursor-pointer text-left"
          aria-label="Play Adil's video"
        >
          <Image
            src={adilPhoto}
            alt="Adil, your local taxi driver in Mauritius"
            fill
            placeholder="blur"
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes={sizes}
          />
          <span className="absolute top-1/2 left-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="absolute inset-0 rounded-full ring-4 ring-white/70 animate-ping [animation-duration:2.2s]" />
            <span className="relative grid h-full w-full place-items-center rounded-full bg-black/45 ring-2 ring-white/90 backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-[#139a8c]/80">
              <Play className="ml-1 h-8 w-8 text-white" fill="currentColor" />
            </span>
          </span>
          {caption && (
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#06262c]/95 via-[#06262c]/60 to-transparent px-5 pt-12 pb-4 text-white">
              <span>
                <span className="block text-[18px] font-bold">
                  <T>Meet Adil</T>
                </span>
                <span className="block text-[13px] text-white/85">
                  <T>Your local taxi driver in Mauritius</T>
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2fbf5b] px-3 py-1 text-[12px] font-semibold">
                <Play className="h-3 w-3" fill="currentColor" />
                <T>Click to play</T>
              </span>
            </span>
          )}
        </button>
      )}
    </div>
  );
}
