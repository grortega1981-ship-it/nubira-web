"use client";

import { useEffect, useId, useRef } from "react";

const SHAPE = "M62 157 C45 105 100 85 150 100 C192 112 202 54 267 54 C330 54 342 93 391 72 C450 46 497 87 511 116 C533 150 603 113 625 157 C654 215 582 250 529 228 C487 212 457 278 395 258 C345 242 315 277 261 246 C210 216 190 252 137 225 C94 203 78 204 62 157Z";

export default function ScrollBoomerang() {
  const root = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    const host = root.current;
    const section = host?.closest("section, footer");
    const light = host?.querySelector("svg");
    if (!host || !section || !light) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight || document.hidden) return;
      const progress = motion.matches ? .5 : Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
      // A small circular orbit accelerates as scroll progress increases.
      const accelerated = progress * progress;
      const orbit = accelerated * Math.PI * 2;
      const x = motion.matches ? 0 : Math.cos(orbit) * 32;
      const y = motion.matches ? 0 : Math.sin(orbit) * 32;
      const angle = motion.matches ? -14 : -20 + accelerated * 12;
      light.style.width = `${Math.min(1120, Math.max(640, rect.width * .8))}px`;
      light.style.height = `${Math.min(580, Math.max(380, rect.height * .65))}px`;
      light.style.transform = `translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),0) rotate(${angle}deg)`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    resize.observe(section);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return <div className="boomerang-backdrop" ref={root} aria-hidden="true">
    <svg className="boomerang-light" viewBox="0 0 680 310" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id={`${id}-plum`} x1="62" y1="100" x2="625" y2="250" gradientUnits="userSpaceOnUse">
          <stop stopColor="#245f7c" />
          <stop offset=".5" stopColor="#7eb8d4" />
          <stop offset="1" stopColor="#275a73" />
        </linearGradient>
        <filter id={`${id}-haze`} x="-50%" y="-70%" width="200%" height="240%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="55" /></filter>
        <filter id={`${id}-core`} x="-30%" y="-40%" width="160%" height="180%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="26" /></filter>
      </defs>
      <path d={SHAPE} fill={`url(#${id}-plum)`} filter={`url(#${id}-haze)`} opacity=".65" />
      <path d={SHAPE} fill={`url(#${id}-plum)`} filter={`url(#${id}-core)`} opacity=".32" />
    </svg>
  </div>;
}
