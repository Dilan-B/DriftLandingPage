"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import "./ScrollThread.css";

interface Pt {
  x: number;
  y: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return "";
  const f = (n: number) => n.toFixed(1);
  let d = `M ${f(pts[0].x)} ${f(pts[0].y)}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2.x)} ${f(p2.y)}`;
  }

  return d;
}

/**
 * The app's sun, travelling a winding path down the homepage as you scroll.
 * It runs behind the cards and screenshots, and passes each heading.
 *
 * The path is as tall as the page, so nothing in it is redrawn on scroll: the
 * coloured part sits in a window that slides down over it, and the sun moves
 * with a transform.
 */
const ScrollThread = () => {
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const drawRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const wrap = wrapRef.current;
    const reveal = revealRef.current;
    const track = trackRef.current;
    const draw = drawRef.current;
    const ball = ballRef.current;
    const drawSvg = draw?.ownerSVGElement;
    const trackSvg = track?.ownerSVGElement;
    if (!wrap || !reveal || !track || !draw || !ball || !drawSvg || !trackSvg)
      return;

    let samples: Pt[] = [];
    // Tall enough to cover the screen above the sun, even mid-flick.
    let windowHeight = 0;
    let endY = 0;
    let currentY = 0;
    let targetY = 0;
    let rafId = 0;
    let lastFrame = 0;
    let resizeQueued = false;

    // The path only ever goes down, so each height has one x.
    const xAt = (y: number) => {
      let lo = 0;
      let hi = samples.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (samples[mid].y < y) lo = mid;
        else hi = mid;
      }
      const a = samples[lo];
      const c = samples[hi];
      const t = c.y > a.y ? clamp((y - a.y) / (c.y - a.y), 0, 1) : 0;
      return a.x + (c.x - a.x) * t;
    };

    const render = () => {
      const top = Math.round(currentY) - windowHeight;
      reveal.style.transform = `translate3d(0, ${top}px, 0)`;
      drawSvg.style.transform = `translate3d(0, ${-top}px, 0)`;
      ball.style.transform = `translate3d(${xAt(currentY)}px, ${currentY}px, 0)`;
    };

    const animate = (time: number) => {
      const dt = lastFrame ? Math.min(0.05, (time - lastFrame) / 1000) : 0.016;
      lastFrame = time;
      currentY += (targetY - currentY) * (1 - Math.exp(-16 * dt));

      if (Math.abs(targetY - currentY) > 0.35) {
        rafId = requestAnimationFrame(animate);
      } else {
        currentY = targetY;
        rafId = 0;
        lastFrame = 0;
      }
      render();
    };

    const aim = () => {
      targetY = Math.min(window.scrollY + window.innerHeight * 0.5, endY);
    };

    const onScroll = () => {
      aim();
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const build = () => {
      const width = Math.max(1, wrap.clientWidth || window.innerWidth);
      const footer = document.querySelector("footer");
      const footerTop = footer
        ? footer.getBoundingClientRect().top + window.scrollY
        : document.documentElement.scrollHeight;
      const height = Math.max(window.innerHeight + 1, footerTop);
      windowHeight = window.innerHeight * 2;
      const isNarrow = width < 768;
      const leftX = width * 0.09;
      const rightX = width * 0.91;
      const mobileRailX = width - 9;

      const pts: Pt[] = [
        { x: isNarrow ? mobileRailX : width * 0.5, y: 0 },
        {
          x: isNarrow ? mobileRailX : width * 0.55,
          y: clamp(window.innerHeight * 0.18, 100, 180),
        },
      ];
      const main = document.querySelector("main");

      if (main) {
        const heads = Array.from(main.querySelectorAll("h1, h2"));
        heads.forEach((el, i) => {
          const rect = el.getBoundingClientRect();
          if (rect.height === 0) return;

          const y = rect.top + window.scrollY + rect.height / 2;
          if (y > height - 120) return;

          if (isNarrow) {
            pts.push({ x: mobileRailX, y });
            return;
          }

          const clearance = 56;
          const wantsRight = i % 2 === 0;
          const rightClears = rightX > rect.right + clearance;
          const leftClears = leftX < rect.left - clearance;
          let x = wantsRight ? rightX : leftX;

          if (wantsRight && !rightClears && leftClears) x = leftX;
          if (!wantsRight && !leftClears && rightClears) x = rightX;
          pts.push({ x, y });
        });
      }

      pts.push({
        x: isNarrow ? mobileRailX : width * 0.5,
        // Room for the whole glow above the footer.
        y: Math.max(height - 64, 240),
      });

      const d = smoothPath(pts);
      wrap.style.height = `${height}px`;
      reveal.style.height = `${windowHeight}px`;
      for (const svg of [trackSvg, drawSvg]) {
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        svg.setAttribute("width", String(width));
        svg.setAttribute("height", String(height));
      }
      track.setAttribute("d", d);
      draw.setAttribute("d", d);

      const length = track.getTotalLength();
      const count = Math.ceil(length / 24);
      samples = Array.from({ length: count + 1 }, (_, i) => {
        const { x, y } = track.getPointAtLength((length * i) / count);
        return { x, y };
      });

      endY = pts[pts.length - 1].y;
      aim();
      currentY = targetY;
      render();
      wrap.style.visibility = "visible";
    };

    const onResize = () => {
      if (resizeQueued) return;
      resizeQueued = true;
      requestAnimationFrame(() => {
        resizeQueued = false;
        build();
      });
    };

    build();
    const t1 = window.setTimeout(build, 400);
    const t2 = window.setTimeout(build, 1200);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", build);

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", build);
      ro.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <div ref={wrapRef} className="scroll-thread" aria-hidden="true">
      <svg>
        <path ref={trackRef} className="thread-track" fill="none" />
      </svg>
      <div ref={revealRef} className="thread-reveal">
        <svg>
          <defs>
            <linearGradient id="thread-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd968" />
              <stop offset="45%" stopColor="#5db887" />
              <stop offset="75%" stopColor="#2ec27e" />
              <stop offset="100%" stopColor="#ffc83d" />
            </linearGradient>
          </defs>
          <path ref={drawRef} className="thread-draw" fill="none" />
        </svg>
      </div>
      <div ref={ballRef} className="thread-ball">
        <div className="thread-ball-halo" />
        <div className="thread-ball-core" />
      </div>
    </div>
  );
};

export default ScrollThread;
