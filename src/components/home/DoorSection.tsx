"use client";

import { useEffect, useRef, useState } from "react";
import Scene from "@/components/decorative/Scene";
import { APP_STORE_URL } from "@/lib/links";

const HOLD_SECONDS = 1.1;

/**
 * The app's door. Hold to swing it open, and the view behind it fills the card.
 * Let go early and it closes. The download link is there the whole time.
 */
const DoorSection = () => {
  const stage = useRef<HTMLDivElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const holding = useRef(false);
  const open = useRef(0);
  const raf = useRef(0);
  const [opened, setOpened] = useState(false);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const finish = () => {
    holding.current = false;
    open.current = 1;
    stage.current?.style.setProperty("--open", "1");
    if (document.activeElement?.classList.contains("door-hold"))
      link.current?.focus({ preventScroll: true });
    setOpened(true);
  };

  const run = () => {
    if (raf.current) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      open.current = Math.min(
        1,
        Math.max(0, open.current + (holding.current ? dt / HOLD_SECONDS : -dt / 0.5))
      );
      stage.current?.style.setProperty("--open", open.current.toFixed(3));
      raf.current = 0;
      if (open.current >= 1) finish();
      else if (holding.current || open.current > 0)
        raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const press = () => {
    holding.current = true;
    run();
  };
  const release = () => {
    holding.current = false;
  };
  const isKey = (e: React.KeyboardEvent) => e.key === " " || e.key === "Enter";

  return (
    <section id="download" className="scroll-mt-10">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div
          ref={stage}
          data-opened={opened}
          className="door-stage relative isolate h-[640px] overflow-hidden rounded-sheet bg-[#0B5A43] text-center text-white"
        >
          <div className="door-light" aria-hidden="true" />
          <div className="door-view" aria-hidden="true">
            <Scene tone="day" sun={{ x: "50%", y: "46%" }} />
          </div>
          <div className="door-leaf" aria-hidden="true" />

          <h2 className="relative px-6 pt-14 font-display text-4xl leading-tight sm:text-5xl">
            What are you getting done today?
          </h2>

          <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 px-6">
            {!opened && (
              <button
                type="button"
                className="door-hold relative overflow-hidden rounded-btn bg-white px-8 py-4 text-base font-semibold text-[#06281D]"
                onPointerDown={(e) => {
                  if (e.button === 0) press();
                }}
                onPointerUp={release}
                onPointerLeave={release}
                onPointerCancel={release}
                onContextMenu={(e) => e.preventDefault()}
                onKeyDown={(e) => {
                  if (!isKey(e)) return;
                  e.preventDefault();
                  if (!e.repeat) press();
                }}
                onKeyUp={(e) => {
                  if (!isKey(e)) return;
                  e.preventDefault();
                  release();
                }}
                onBlur={release}
                // Screen readers send a click with no press: just open it.
                onClick={(e) => {
                  if (e.detail === 0) finish();
                }}
              >
                <span className="door-hold-fill" aria-hidden="true" />
                <span className="relative">Hold to open</span>
              </button>
            )}
            <a
              ref={link}
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={
                opened
                  ? "rounded-btn bg-white px-8 py-4 text-base font-semibold text-[#06281D] shadow-lift transition-transform hover:-translate-y-[1px]"
                  : "py-1.5 text-[15px] font-medium text-white/90 underline underline-offset-4 hover:text-white"
              }
            >
              Download on the App Store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoorSection;
