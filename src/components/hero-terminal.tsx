"use client";

import { useEffect, useState, type ReactNode } from "react";
import TerminalCircuits from "@/components/terminal-circuits";



export default function HeroTerminal({ children }: { children: ReactNode }) {
  const [ambience, setAmbience] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setAmbience(true), 4450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="hero-terminal-stage" data-ambience={ambience ? "visible" : "hidden"}>
      <TerminalCircuits />
      <div className="hero-terminal" data-phase="ready">
        <div className="hero-terminal-chrome">
          <span className="hero-terminal-tab"><span className="hero-terminal-glyph" aria-hidden="true">&gt;_</span><span className="hero-terminal-title">nubira / workspace</span></span>
          <span className="hero-terminal-indicator" aria-hidden="true"><i /> en línea</span>
          <span className="hero-terminal-controls" aria-hidden="true"><i>−</i><i>□</i><i>×</i></span>
        </div>
        <div className="hero-reveal-row">
          <div className="hero-reveal-clip"><div className="hero-reveal-content">{children}</div></div>
        </div>
      </div>
      <noscript><style>{`.hero-terminal{width:100%}.hero-boot-row{display:none}.hero-reveal-row{grid-template-rows:1fr!important}.hero-reveal-content{opacity:1!important;transform:none!important;visibility:visible!important}`}</style></noscript>
    </div>
  );
}
