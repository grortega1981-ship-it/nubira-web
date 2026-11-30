"use client";

import { useEffect, useState } from "react";

const lines = [
  { text: "$ python automatizar_operacion.py", kind: "command" },
  { text: "→ Conectando ventas, inventario y facturación…", kind: "muted" },
  { text: "✓ Nueva orden recibida · #ORD-0248", kind: "success" },
  { text: "✓ Stock verificado y actualizado", kind: "success" },
  { text: "✓ Factura generada y enviada al cliente", kind: "success" },
  { text: "✓ Reporte sincronizado con administración", kind: "success" },
  { text: "Listo. Tu equipo puede seguir con lo importante.", kind: "result" },
];

export default function Terminal() {
  const [visible, setVisible] = useState(1);
  const [running, setRunning] = useState(true);
  useEffect(() => {
    if (!running || visible >= lines.length) return;
    const timer = setTimeout(() => setVisible((value) => value + 1), 850);
    return () => clearTimeout(timer);
  }, [visible, running]);
  return (
    <div className="terminal">
      <div className="terminal-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>nubira / workflows</span><span>python</span></div>
      <div className="terminal-body" role="img" aria-label="Simulación de un script que recibe una venta, actualiza el inventario, genera una factura y sincroniza un reporte.">
        <div className="terminal-comment"># Menos tareas repetidas. Más posibilidades.</div>
        {lines.slice(0, visible).map((line) => <div className={`terminal-line ${line.kind}`} key={line.text}>{line.text}</div>)}
        <span className={`cursor ${running ? "blinking" : ""}`} aria-hidden="true">▍</span>
      </div>
      <div className="terminal-bottom"><span><i className="status-dot" /> {visible === lines.length ? "Flujo completado" : running ? "Ejecutando simulación" : "Simulación pausada"}</span><button onClick={() => { if (visible === lines.length) { setVisible(1); setRunning(true); } else setRunning(!running); }}>{visible === lines.length ? "Volver a ejecutar ↻" : running ? "Pausar Ⅱ" : "Continuar ▷"}</button></div>
    </div>
  );
}
