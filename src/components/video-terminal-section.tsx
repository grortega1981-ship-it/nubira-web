"use client";

import { useEffect, useRef } from "react";
import TerminalCircuits from "@/components/terminal-circuits";

export default function VideoTerminalSection() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = root.current;
    const player = video.current;
    if (!section || !player) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let nearby = false;
    let playing = false;
    const syncPlayback = () => {
      const shouldPlay = nearby && !document.hidden && !motion.matches;
      if (shouldPlay === playing) return;
      playing = shouldPlay;
      if (shouldPlay) void player.play().catch(() => { playing = false; });
      else player.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby && !player.getAttribute("src")) {
        player.src = "/nuvi-web.mp4";
        player.load();
      }
      syncPlayback();
      schedule();
    });
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const progress = motion.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .9 - rect.top) / (innerHeight * .65)));
      const opening = Math.min(1, progress / .6);
      const content = Math.max(0, Math.min(1, (progress - .2) / .8));
      section.style.setProperty("--terminal-open", String(opening));
      section.style.setProperty("--video-reveal", String(Math.max(0, (progress - .35) / .65)));
      section.style.setProperty("--copy-grow", String(content));
      syncPlayback();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    observer.observe(section);
    document.addEventListener("visibilitychange", syncPlayback);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      player.pause();
    };
  }, []);

  return <section className="section video-story" ref={root} aria-label="Marketing y crecimiento">
    <div className="container video-story-grid">
      <TerminalCircuits />
      <div className="video-terminal">
        <div className="video-terminal-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>nubira / conexiones que crecen</span><span aria-hidden="true">↗</span></div>
        <div className="video-terminal-screen"><video ref={video} poster="/nuvi-poster.jpg" muted loop playsInline controls preload="none" aria-label="Presentación de Nubira" />
        <div className="section-copy video-info-content">
          <span className="eyebrow">03 / MARKETING & CRECIMIENTO</span>
          <h2>Cada contacto,<br /><span>una nueva posibilidad.</span></h2>
          <p>Conecta tus campañas con tu equipo comercial. Organiza oportunidades, automatiza seguimientos y entiende qué acciones acercan a tus clientes.</p>
          <div className="small-tags"><span>CRM</span><span>Seguimientos</span><span>Campañas</span></div>
          <a className="text-link" href="#contacto">Potencia tu estrategia <span aria-hidden="true">↗</span></a>
        </div>
        </div>
        <div className="video-terminal-foot"><span><i className="status-dot" /> Una nueva forma de conectar</span><span>NUBIRA / EN ACCIÓN</span></div>
      </div>

    </div>
  </section>;
}
