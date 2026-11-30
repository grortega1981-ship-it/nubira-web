import BusinessDashboard from "@/components/business-dashboard";
import EnterpriseCopy from "@/components/enterprise-copy";
import VideoTerminalSection from "@/components/video-terminal-section";
import FooterCircuits from "@/components/footer-circuits";
import ScrollBoomerang from "@/components/scroll-boomerang";
import HeroStory from "@/components/hero-story";
import HeroTerminal from "@/components/hero-terminal";
import SolutionsSection from "@/components/solutions-section";

function Arrow() { return <span aria-hidden="true">↗</span>; }
function Brand() { return <a className="brand navbar-brand" href="#inicio" aria-label="Nubira, inicio"><span className="navbar-logo" aria-hidden="true" /></a>; }
const sectors = ["Comercio & retail", "Servicios profesionales", "Industria & logística", "Salud & bienestar", "Gastronomía", "Educación", "Inmobiliarias", "Tu próximo proyecto"];

export default function Home() {
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="header"><div className="container header-inner"><Brand /><nav aria-label="Navegación principal"><a href="#soluciones">Soluciones</a><a href="#nosotros">Cómo trabajamos</a></nav></div></header>
    <main id="contenido">
      <HeroStory hero={<section id="inicio" className="hero container"><HeroTerminal>
        <div className="hero-top"><span className="eyebrow"><i className="status-dot" /> TECNOLOGÍA QUE MUEVE TU NEGOCIO</span><span className="hero-index">ESTRATEGIA / DISEÑO / DESARROLLO</span></div>
        <h1>Tu negocio avanza.<br /><span>Lo repetitivo,</span><br />en automático<span className="lilac">.</span></h1>
        <div className="hero-bottom"><p>¿Todavía haces a mano lo que una máquina haría en segundos? Automatizamos ventas, atención, administración y reportes para que te enfoques en lo que importa.</p><div className="hero-actions"><a className="button" href="#contacto">Impulsa tu negocio <Arrow /></a><a className="text-link" href="#soluciones">Explorar soluciones <span>↓</span></a></div></div>
        <div className="hero-footnote"><span>Soluciones a tu medida</span><span>Acompañamiento cercano</span><span>De la idea a la operación ↗</span></div>
      </HeroTerminal></section>} solutions={<SolutionsSection>
        <div className="section-copy solutions-primary">
          <span className="eyebrow"><i className="solutions-icon" aria-hidden="true">✳</i>01 / AUTOMATIZACIÓN INTELIGENTE</span>
          <h2>Menos trabajo manual.<br /><span>Más tiempo para crecer.</span></h2>
          <p>Conectamos tus herramientas y automatizamos las tareas que se repiten. Cada venta activa el siguiente paso, sin copiar datos de un sistema a otro.</p>
          <a className="text-link" href="#contacto">Conectemos tu operación <Arrow /></a>
          <div className="small-tags"><span>Integraciones</span><span>Scripts a medida</span><span>Reportes</span></div>
        </div>
      </SolutionsSection>} />
      <div className="discipline-strip"><div className="container"><span>AUTOMATIZACIÓN</span><i>✳</i><span>SISTEMAS A MEDIDA</span><i>✳</i><span>DISEÑO WEB</span><i>✳</i><span>CONSULTORÍA</span></div></div>
      <section id="sistemas" className="enterprise-section section"><div className="container split-section"><BusinessDashboard /><EnterpriseCopy /></div></section>
      <VideoTerminalSection />
      <div className="circuit-section"><FooterCircuits /><section className="container sectors-section"><span className="eyebrow">DISTINTOS RUBROS. UNA MISMA FORMA DE AVANZAR.</span><h2>La tecnología se adapta a tu negocio.</h2><div className="sector-grid">{sectors.map((sector, i) => <a key={sector} href="#contacto"><span className="sector-icon" aria-hidden="true">{["▦", "◈", "⬡", "✳", "◒", "▱", "⌂", "+"][i]}</span>{sector}<Arrow /></a>)}</div></section></div>
      <div className="circuit-section"><FooterCircuits /><section id="nosotros" className="container section approach"><div><span className="eyebrow">04 / CÓMO TRABAJAMOS</span><h2>Buenas preguntas.<br /><span>Soluciones concretas.</span></h2><p>Cada empresa es distinta. Empezamos por entender cómo trabajas hoy y construimos contigo el siguiente paso.</p></div><div className="steps">{[{ title: "Entendemos tu operación", text: "Escuchamos a tu equipo y encontramos dónde la tecnología puede generar un cambio real." }, { title: "Diseñamos la solución", text: "Definimos una estrategia práctica, priorizada y alineada con tus objetivos." }, { title: "Construimos y mejoramos", text: "Implementamos contigo, medimos resultados y seguimos optimizando cada etapa." }].map((step, i) => <article key={step.title}><span>0{i + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><Arrow /></article>)}</div></section></div>
    </main><footer id="contacto" className="site-footer"><ScrollBoomerang /><div className="container footer-contact"><p>Cuéntanos qué quieres mejorar.<br />Juntos podemos hacerlo posible.</p><a className="button" href="mailto:hola@nubira.tech">Conversemos <Arrow /></a></div><div className="container footer"><Brand /><span>© 2026 Nubira. Tecnología con propósito.</span><a href="mailto:hola@nubira.tech">hola@nubira.tech <Arrow /></a><a href="#inicio" aria-label="Volver al inicio">↑</a></div></footer>
  </>;
}
