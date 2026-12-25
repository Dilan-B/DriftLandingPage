"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Scene from "@/components/decorative/Scene";
import { useScrollFrame } from "@/lib/useScrollFrame";

const STEPS = [
  {
    title: "Plan your day",
    body: "Your apps start the day locked. Add two tasks and you get 30 minutes.",
    shot: "/app/plan.webp",
    alt: "Two tasks planned and a button to unlock 30 minutes",
  },
  {
    title: "Do the work",
    body: "Start a task and your apps lock while the timer runs. Film yourself, or just use the timer.",
    shot: "/app/session.webp",
    alt: "A focus timer at 19:54 with apps locked",
  },
  {
    title: "Show what you did",
    body: "AI checks your recording, a photo or a few words, so finished means finished.",
    shot: "/app/prove.webp",
    alt: "A screen to add a photo, a video or a note about a finished task",
  },
  {
    title: "Take your break",
    body: "Trade 30 minutes of finished work for 15 minutes of screen time, or 60 for 30.",
    shot: "/app/claim.webp",
    alt: "A choice of 15 or 30 minutes of screen time",
  },
];

/**
 * How it works, as one day. The phone and sky stay put while the steps scroll
 * past; the sun comes up and the phone's screen follows the step you're on.
 * The steps are ordinary text in the page, so they're there without scripts.
 */
const ScrollStory = () => {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
    el.style.setProperty("--day", p.toFixed(4));
    setActive(Math.round(p * (STEPS.length - 1)));
  });

  return (
    <section
      id="how"
      ref={ref}
      className="story relative text-white"
      style={{ "--day": 0 } as React.CSSProperties}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Scene tone="scroll" />
        <div className="relative mx-auto flex h-full max-w-6xl justify-center px-5 pt-24 sm:px-8 lg:items-center lg:justify-end lg:pr-28 lg:pt-16">
          <div className="h-fit w-[min(64vw,calc(62svh*0.46),270px)] rounded-[42px] bg-[#070B1F] p-2 shadow-lift ring-1 ring-white/15 lg:w-[min(300px,calc(78svh*0.46))]">
            <div className="relative overflow-hidden rounded-[34px]">
              {STEPS.map((s, i) => (
                <Image
                  key={s.shot}
                  src={s.shot}
                  alt={s.alt}
                  width={660}
                  height={1435}
                  loading="eager"
                  data-on={i === active}
                  aria-hidden={i !== active}
                  className={`story-screen block h-auto w-full ${i ? "absolute inset-0" : "relative"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <ol className="story-steps relative mx-auto -mt-[100svh] max-w-6xl list-none px-5 sm:px-8">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="lg:flex lg:h-[100svh] lg:items-center"
          >
            <div className="story-card w-full max-w-md rounded-card bg-[#071B3A] p-5 max-lg:mx-auto lg:bg-transparent lg:p-0">
              <p className="text-sm font-semibold text-[#FFE27A]">
                Step {i + 1} of {STEPS.length}
              </p>
              <h2 className="mt-2 font-display text-3xl leading-tight sm:text-4xl lg:text-6xl">
                {s.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/90 lg:mt-5 lg:text-xl">
                {s.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ScrollStory;
