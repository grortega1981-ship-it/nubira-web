"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const BARS = [24, 30, 36, 43, 49, 56, 63, 70, 78, 85, 93, 100];
const SALES = 48_500_000;
const INVOICES = 128;
const DURATION = 1600;
const format = new Intl.NumberFormat("es-PY", { maximumFractionDigits: 0 });

export function FormingText({ text, delay = 0 }: { text: string; delay?: number }) {
  let index = 0;
  return <span className="dash-forming-text" aria-label={text}>{text.split(" ").map((word, wordIndex) => <span className="dash-word" aria-hidden="true" key={wordIndex}>{[...word].map((letter) => {
    const order = index++;
    return <span className="dash-letter" key={order} style={{ "--letter-delay": `${delay + order * 18}ms`, "--letter-x": `${(order % 5 - 2) * 7}px`, "--letter-turn": `${(order % 3 - 1) * 9}deg` } as CSSProperties}>{letter}</span>;
  })}{" "}</span>)}</span>;
}

export default function BusinessDashboard() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dashboard = root.current;
    const sales = dashboard?.querySelector<HTMLElement>('[data-counter="sales"]');
    const invoices = dashboard?.querySelector<HTMLElement>('[data-counter="invoices"]');
    if (!dashboard || !sales || !invoices) return;
    const shell = dashboard.closest<HTMLElement>(".site-shell");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, started = false, inView = false;
    let observer: IntersectionObserver | undefined;
    const values = (progress: number) => {
      sales.textContent = `Gs. ${format.format(Math.round(SALES * progress))}`;
      invoices.textContent = format.format(Math.round(INVOICES * progress));
    };
    const finish = () => {
      cancelAnimationFrame(frame);
      values(1);
      dashboard.dataset.running = "true";
      dashboard.dataset.complete = "true";
    };
    if (!motion.matches) values(0);
    dashboard.dataset.animate = "true";
    dashboard.dataset.running = "false";
    delete dashboard.dataset.complete;
    const start = () => {
      if (started || !inView || (shell && shell.dataset.boot !== "ready")) return;
      started = true;
      observer?.disconnect();
      dashboard.dataset.running = "true";
      if (motion.matches) { finish(); return; }
      const beginning = performance.now();
      const tick = (time: number) => {
        const progress = Math.min(1, (time - beginning) / DURATION);
        values(1 - Math.pow(1 - progress, 3));
        if (progress < 1) frame = requestAnimationFrame(tick);
        else finish();
      };
      frame = requestAnimationFrame(tick);
    };
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting && entries[0].intersectionRatio >= .15;
        start();
      }, { threshold: .15, rootMargin: "0px 0px -5% 0px" });
      observer.observe(dashboard);
    } else { inView = true; start(); }
    const boot = new MutationObserver(start);
    if (shell) boot.observe(shell, { attributes: true, attributeFilter: ["data-boot"] });
    const preference = () => {
      if (motion.matches) { started = true; observer?.disconnect(); finish(); }
    };
    motion.addEventListener("change", preference);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      boot.disconnect();
      motion.removeEventListener("change", preference);
    };
  }, []);

  return <div className="business-dashboard" ref={root} aria-label="Vista ilustrativa de un sistema de gestión empresarial">
    <div className="dash-sidebar" aria-hidden="true"><span>✳</span><i>▦</i><i>▤</i><i>◷</i><i>⚙</i></div>
    <div className="dash-main">
      <div className="dash-top"><span><FormingText text="Tu empresa / Resumen" delay={0} /></span><span className="dash-avatar">N</span></div>
      <div className="dash-title"><h3><FormingText text="Todo en orden." delay={65} /></h3><span><FormingText text="Vista de ejemplo" delay={130} /></span></div>
      <div className="dash-metrics">
        <div><span><FormingText text="Ventas del mes" delay={195} /></span><strong data-counter="sales" aria-hidden="true">Gs. 48.500.000</strong><span className="sr-only">Gs. 48.500.000</span><small><FormingText text="Resumen de tu operación" delay={260} /></small></div>
        <div><span><FormingText text="Facturas emitidas" delay={325} /></span><strong data-counter="invoices" aria-hidden="true">128</strong><span className="sr-only">128</span><small><FormingText text="Sin perder el seguimiento" delay={390} /></small></div>
      </div>
      <div className="chart" aria-hidden="true">{BARS.map((height, index) => <i key={index} style={{ height: `${height}%`, "--bar-delay": `${index * 60}ms` } as CSSProperties} />)}</div>
      <div className="dash-table">
        <div><span><FormingText text="Últimos movimientos" delay={455} /></span><span><FormingText text="Estado" delay={520} /></span></div>
        <div><span><FormingText text="Factura #001-0248" delay={585} /></span><b><FormingText text="Emitida" delay={650} /></b></div>
        <div><span><FormingText text="Orden de compra #039" delay={650} /></span><b><FormingText text="Registrada" delay={650} /></b></div>
        <div><span><FormingText text="Inventario sincronizado" delay={650} /></span><b><FormingText text="Actualizado" delay={650} /></b></div>
      </div>
    </div>
  </div>;
}
