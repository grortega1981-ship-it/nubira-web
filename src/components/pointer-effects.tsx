"use client";

import { useEffect, useRef } from "react";

const RADIUS = 64;
const TRAIL_COUNT = 12;
const routes = [
  "M0 22 H42 L62 42 H112 L134 20 H160",
  "M0 52 H24 L44 72 H104 L124 52 H160",
  "M0 92 H34 L54 112 H102 L122 92 H160",
  "M0 132 H20 L40 152 H112 L132 132 H160",
  "M26 0 V32 L46 52 V110 L26 130 V160",
  "M72 0 V22 L92 42 V112 L72 132 V160",
  "M124 0 V34 L144 54 V102 L124 122 V160",
  "M0 76 H68 L88 96 H160",
];

export default function PointerEffects() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const shell = element.closest<HTMLElement>(".site-shell");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = Array.from(element.querySelectorAll<HTMLElement>(".pointer-trail-particle"));
    const circuit = element.querySelector<HTMLElement>(".pointer-circuit");
    const positions = particles.map(() => ({ x: 0, y: 0 }));
    let x = 0, y = 0, originX = 0, originY = 0;
    let initialized = false, pressed = false;
    let lastMove = 0, lastFrame = 0, frame = 0;

    const allowed = (event: PointerEvent) => !motion.matches &&
      (event.pointerType === "mouse" || event.pointerType === "pen") && shell?.dataset.boot === "ready";

    const release = () => {
      pressed = false;
      element.dataset.dragging = "false";
    };
    const clear = () => {
      release();
      cancelAnimationFrame(frame);
      frame = 0;
      initialized = false;
      particles.forEach(particle => { particle.style.opacity = "0"; });
    };
    const animate = (time: number) => {
      const delta = lastFrame ? Math.min(64, time - lastFrame) : 16;
      lastFrame = time;
      const remaining = Math.max(0, 1 - (time - lastMove) / 420);
      let leadX = x, leadY = y;
      positions.forEach((position, index) => {
        const follow = 1 - Math.exp(-delta / (22 + index * 5));
        position.x += (leadX - position.x) * follow;
        position.y += (leadY - position.y) * follow;
        const scale = 1 - index * .045;
        particles[index].style.transform = `translate3d(${position.x - 28}px,${position.y - 28}px,0) scale(${scale})`;
        particles[index].style.opacity = String(remaining * .45 * (1 - index / TRAIL_COUNT));
        leadX = position.x;
        leadY = position.y;
      });
      frame = remaining > 0 ? requestAnimationFrame(animate) : 0;
    };
    const move = (event: PointerEvent) => {
      if (!allowed(event)) return;
      if (!(event.buttons & 1)) { clear(); return; }
      if (!pressed) return;
      x = event.clientX;
      y = event.clientY;
      if (!initialized) {
        positions.forEach(position => { position.x = x; position.y = y; });
        initialized = true;
      }
      lastMove = performance.now();
      if (!frame) { lastFrame = 0; frame = requestAnimationFrame(animate); }
      if (circuit) circuit.style.transform = `translate3d(${x - RADIUS}px,${y - RADIUS}px,0)`;
      if (!(event.buttons & 1)) release();
      else if (pressed && Math.hypot(x - originX, y - originY) > 4) element.dataset.dragging = "true";
    };
    const down = (event: PointerEvent) => {
      if (!allowed(event) || event.button !== 0 || !event.isPrimary) return;
      originX = event.clientX;
      originY = event.clientY;
      pressed = true;
    };
    const leave = (event: PointerEvent) => { if (event.relatedTarget === null) clear(); };
    const preference = () => { if (motion.matches) clear(); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", clear, { passive: true });
    window.addEventListener("pointercancel", clear, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", clear);
    motion.addEventListener("change", preference);
    return () => {
      clear();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", clear);
      window.removeEventListener("pointercancel", clear);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", clear);
      motion.removeEventListener("change", preference);
    };
  }, []);

  return <div className="pointer-effects" ref={root} aria-hidden="true">
    {Array.from({ length: TRAIL_COUNT }, (_, index) => <span className="pointer-trail-particle" key={index} />)}
    <div className="pointer-circuit">
      <svg viewBox="0 0 160 160" fill="none" className="pointer-circuits">
        {routes.map((path, index) => <g key={path}>
          <path className="circuit-trace" d={path} />
          {[0, 1, 2, 3].map(snake => {
            const style = { animationDelay: `${index * -.73 - snake * 1.25}s` };
            return <g key={snake}>
              <path className="circuit-snake-tail" d={path} pathLength={100} style={style} />
              <path className="circuit-snake-body" d={path} pathLength={100} style={style} />
              <path className="circuit-signal" d={path} pathLength={100} style={style} />
            </g>;
          })}
        </g>)}
      </svg>
    </div>
  </div>;
}
