"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const BOOT_DURATION = 3000;

export default function SiteLoader({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const page = content.current;
    root.style.overflow = "hidden";
    if (page) page.inert = true;
    const unlock = () => {
      root.style.overflow = previousOverflow;
      if (page) page.inert = false;
    };
    const started = performance.now();
    const ticker = window.setInterval(() => {
      setProgress(Math.min(100, Math.round((performance.now() - started) / (BOOT_DURATION - 200) * 100)));
    }, 40);
    const finish = window.setTimeout(() => {
      window.clearInterval(ticker);
      unlock();
      setLoading(false);
    }, BOOT_DURATION);
    return () => {
      window.clearInterval(ticker);
      window.clearTimeout(finish);
      unlock();
    };
  }, []);

  return <div className="site-shell" data-boot={loading ? "loading" : "ready"}>
    <div className="site-content" ref={content}>{children}</div>
    {loading && <div className="site-boot" role="status" aria-label="Cargando Nubira">
      <div className="site-boot-window">
      <div className="hero-terminal-chrome site-boot-chrome" aria-hidden="true">
        <span className="hero-terminal-tab"><span className="hero-terminal-glyph">&gt;_</span><span className="hero-terminal-title">nubira / workspace</span></span>
        <span className="hero-terminal-indicator"><i /> cargando</span>
        <span className="hero-terminal-controls"><i>−</i><i>□</i><i>×</i></span>
      </div>
      <div className="site-boot-body">
        <div className="site-boot-branding">
          <span className="navbar-logo site-boot-logo" role="img" aria-label="Nubira" />
        </div>
        <div className="site-boot-loading">
          <div className="site-boot-loading-label" aria-hidden="true"><span>{progress === 100 ? "Todo listo" : "Cargando experiencia"}</span><span>{progress}%</span></div>
          <div className="site-boot-progress" role="progressbar" aria-label="Preparando Nubira" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
        </div>
      </div>
      </div>
    </div>}
    <noscript><style>{`.site-boot{display:none!important}.site-shell[data-boot="loading"] .site-content,.site-shell[data-boot="loading"] .site-content *{visibility:visible!important}html:has(.site-shell[data-boot="loading"]){overflow:auto!important}`}</style></noscript>
  </div>;
}
