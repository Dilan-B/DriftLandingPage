import { useEffect, useRef } from "react";

/** Runs `update` once now and then at most once a frame while scrolling. */
export const useScrollFrame = (update: () => void) => {
  const latest = useRef(update);
  latest.current = update;

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      latest.current();
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
    };
  }, []);
};
