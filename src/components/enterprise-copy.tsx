"use client";

import { useEffect, useRef } from "react";
import { FormingText } from "@/components/business-dashboard";

const features = ["Gestión de clientes, equipos y operaciones", "Facturación, compras y control de inventario", "Paneles, indicadores y reportes a medida"];

export default function EnterpriseCopy() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const copy = root.current;
    if (!copy) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const reveal = () => {
      copy.dataset.running = "true";
      observer?.disconnect();
    };
    if (motion.matches || typeof IntersectionObserver === "undefined") reveal();
    else {
      copy.dataset.animate = "true";
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) reveal();
      }, { threshold: .15, rootMargin: "0px 0px -5% 0px" });
      observer.observe(copy);
    }
    const preference = () => { if (motion.matches) reveal(); };
    motion.addEventListener("change", preference);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", preference);
      delete copy.dataset.animate;
      delete copy.dataset.running;
    };
  }, []);

  return <div className="section-copy enterprise-copy" ref={root}>
    <span className="eyebrow"><FormingText text="02 / SISTEMAS EMPRESARIALES" /></span>
    <h2><FormingText text="Tu operación." delay={100} /><br /><span><FormingText text="En un solo lugar." delay={200} /></span></h2>
    <p><FormingText text="Desarrollamos plataformas y aplicaciones que simplifican la gestión y crecen al ritmo de tu negocio. Información conectada para tomar mejores decisiones." delay={250} /></p>
    <ul className="feature-list">{features.map((text, i) => <li key={text}><span>0{i + 1}</span> <FormingText text={text} delay={450 + i * 120} /><span aria-hidden="true">↗</span></li>)}</ul>
    <a className="text-link" href="#contacto"><FormingText text="Diseñemos tu sistema" delay={700} /><span aria-hidden="true">↗</span></a>
  </div>;
}
