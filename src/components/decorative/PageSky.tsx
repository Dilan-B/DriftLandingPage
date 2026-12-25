"use client";

import { useRef } from "react";
import { useScrollFrame } from "@/lib/useScrollFrame";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The homepage's background: plain under the hero, a warm morning in the
 * middle, daylight by the end. Two fixed layers that only change opacity.
 */
const PageSky = () => {
  const morning = useRef<HTMLDivElement>(null);
  const daylight = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    if (!morning.current || !daylight.current) return;
    const vh = window.innerHeight;
    const start = vh * 1.2;
    const end = document.documentElement.scrollHeight - vh * 2;
    const p = clamp((window.scrollY - start) / Math.max(1, end - start));
    morning.current.style.opacity = clamp(p * 3).toFixed(3);
    daylight.current.style.opacity = clamp((p - 0.55) * 2.6).toFixed(3);
  });

  return (
    <div className="page-sky" aria-hidden="true">
      <div ref={morning} className="page-sky-morning" />
      <div ref={daylight} className="page-sky-daylight" />
    </div>
  );
};

export default PageSky;
