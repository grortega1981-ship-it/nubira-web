import type { ReactNode } from "react";
import ScrollBoomerang from "@/components/scroll-boomerang";

export default function SolutionsSection({ children }: { children: ReactNode }) {
  return <section id="soluciones" className="section solutions-section">
    <ScrollBoomerang />
    <div className="container solutions-content">
      <div className="solutions-secondary">
        <span className="eyebrow">AUTOMATIZACIÓN DE PROCESOS EMPRESARIALES</span>
        <h2>Procesos conectados.<br /><span>Una empresa más ágil.</span></h2>
        <p>Automatizamos los procesos que conectan ventas, administración y operaciones. Integramos tus sistemas para reducir la carga manual, evitar duplicaciones y dar seguimiento a cada etapa del trabajo.</p>
        <ul className="solutions-automation-list">
          <li><span aria-hidden="true">↗</span>Ventas: registro de consultas y seguimiento de clientes</li>
          <li><span aria-hidden="true">↗</span>Administración: facturación, aprobaciones y reportes</li>
          <li><span aria-hidden="true">↗</span>Operaciones: inventario, pedidos y coordinación de tareas</li>
        </ul>
      </div>
      <div className="solutions-card">{children}</div>
    </div>
  </section>;
}
