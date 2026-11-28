"use client";
import React, { useEffect } from "react";

/**
 * The site is English only. These stay as thin wrappers so existing pages that
 * use <GlobalI18n> and <T> keep working without changes.
 */
export function GlobalI18n({ children }: { children: React.ReactNode }) {
  // Visitors who picked another language on the old switcher still have it saved; clear it.
  useEffect(() => {
    try {
      localStorage.removeItem("lang");
    } catch {}
    document.documentElement.setAttribute("dir", "ltr");
    document.documentElement.lang = "en";
  }, []);

  return <>{children}</>;
}

/** Plain text wrapper (kept for existing markup). */
export function T({ children }: { children: string; source?: string }) {
  return <>{children}</>;
}
