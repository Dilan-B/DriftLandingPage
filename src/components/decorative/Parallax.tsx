"use client";

import { useEffect, useRef } from "react";

/**
 * Put inside a section: tells it where the cursor is (--px, --py, -1..1),
 * eased, so its Scene shifts a little. Mouse only, and off for reduced motion.
 */
const Parallax = () => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (
      !host ||
      !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
    )
      return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const tick = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      host.style.setProperty("--px", x.toFixed(3));
      host.style.setProperty("--py", y.toFixed(3));
      raf =
        Math.abs(tx - x) + Math.abs(ty - y) > 0.004
          ? requestAnimationFrame(tick)
          : 0;
    };
    const aim = (nx: number, ny: number) => {
      tx = nx;
      ty = ny;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      aim(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        ((e.clientY - r.top) / r.height) * 2 - 1
      );
    };
    const onLeave = () => aim(0, 0);

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={ref} hidden />;
};

export default Parallax;
