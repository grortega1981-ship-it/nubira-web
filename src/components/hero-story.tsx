"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Two equal scroll segments. The new copy grows gently from 85% to 100%.
const HANDOFF = .5;
const MIDPOINT_TEXT_RATIO = .85;
const ease = (value: number) => value * value * (3 - 2 * value);
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export default function HeroStory({ hero, solutions }: { hero: ReactNode; solutions: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = root.current;
    const source = story?.querySelector<HTMLElement>(".hero-reveal-content");
    const terminal = story?.querySelector<HTMLElement>(".hero-terminal");
    const destination = story?.querySelector<HTMLElement>(".solutions-section");
    const target = destination?.querySelector<HTMLElement>(".solutions-primary");
    const card = destination?.querySelector<HTMLElement>(".solutions-card");
    if (!story || !source || !terminal || !destination || !target || !card) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = document.createElement("div");
    frame.className = "hero-transfer-frame";
    frame.setAttribute("aria-hidden", "true");
    frame.inert = true;
    frame.hidden = true;
    const copy = source.cloneNode(true) as HTMLElement;
    copy.className = "hero-transfer-copy";
    copy.removeAttribute("id");
    copy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
    const nextCopy = target.cloneNode(true) as HTMLElement;
    nextCopy.className = "hero-transfer-copy hero-transfer-destination section-copy";
    nextCopy.removeAttribute("id");
    nextCopy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
    nextCopy.hidden = true;
    frame.append(copy, nextCopy);
    story.append(frame);
    let pending = 0;
    let geometry = "";
    let copyHeight = 0;
    let nextHeight = 0;
    let heroHeadingSize = 1;
    let nextHeadingSize = 1;

    const update = () => {
      pending = 0;
      if (terminal.dataset.phase !== "ready") {
        story.dataset.transfer = "idle";
        frame.hidden = true;
        return;
      }
      const sourceRect = source.getBoundingClientRect();
      const heroRect = terminal.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const sectionRect = destination.getBoundingClientRect();
      const padding = getComputedStyle(source);
      const cardRect = card.getBoundingClientRect();
      const border = getComputedStyle(card);
      const sourceWidth = sourceRect.width - parseFloat(padding.paddingLeft) - parseFloat(padding.paddingRight);
      const endWidth = cardRect.width;
      const endHeight = cardRect.height;
      const headerHeight = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 86;
      // Start at the very first downward scroll, rather than waiting for the
      // hero to cross an observer/viewport threshold.
      const start = Math.max(0, story.getBoundingClientRect().top + window.scrollY - headerHeight);
      const landingTextTop = Math.max(headerHeight + 16, (innerHeight - targetRect.height) / 2);
      const end = targetRect.top + window.scrollY - landingTextTop;
      const progress = clamp((window.scrollY - start) / Math.max(1, end - start));
      const moving = progress > 0 && progress < 1 && !motion.matches;
      story.dataset.transfer = progress === 1 ? "arrived" : moving ? "moving" : "idle";
      const leftArrival = motion.matches ? (progress === 1 ? 1 : 0) : ease(clamp((progress - .88) / .12));
      story.style.setProperty("--solutions-left-reveal", String(leftArrival));
      story.dataset.leftReady = leftArrival > 0 ? "true" : "false";
      frame.hidden = progress === 0 || motion.matches;
      if (progress === 0 || motion.matches) return;

      const key = `${sourceWidth}:${sourceRect.height}:${targetRect.width}:${targetRect.height}:${innerWidth}`;
      if (key !== geometry) {
        geometry = key;
        copy.style.width = `${sourceWidth}px`;
        nextCopy.style.width = `${targetRect.width}px`;
        for (const [original, visual, selector] of [[source, copy, "h1"], [target, nextCopy, "h2"]] as const) {
          const heading = original.querySelector(selector);
          const visualHeading = visual.querySelector<HTMLElement>(selector);
          if (heading && visualHeading) {
            const style = getComputedStyle(heading);
            for (const property of ["font-size", "font-weight", "line-height", "letter-spacing", "margin-top", "margin-bottom", "margin-left", "margin-right", "max-width"]) {
              visualHeading.style.setProperty(property, style.getPropertyValue(property));
            }
            if (selector === "h1") heroHeadingSize = parseFloat(style.fontSize);
            else nextHeadingSize = parseFloat(style.fontSize);
          }
        }
        copy.hidden = false;
        nextCopy.hidden = false;
        copyHeight = copy.offsetHeight;
        nextHeight = nextCopy.offsetHeight;
      }
      const eased = progress * progress * (3 - 2 * progress);
      const width = mix(heroRect.width, endWidth, eased);
      const height = mix(heroRect.height, endHeight, eased);
      const endX = cardRect.left;
      const endY = cardRect.top;
      if (progress === 1) {
        if (frame.parentElement !== card) card.append(frame);
        frame.dataset.anchored = "true";
        frame.style.transform = "translate3d(0,0,0)";
        copy.hidden = true;
        nextCopy.hidden = true;
      } else {
        if (frame.parentElement !== story) story.append(frame);
        delete frame.dataset.anchored;
        copy.hidden = progress >= HANDOFF;
        nextCopy.hidden = progress < HANDOFF;
        const startY = heroRect.top + window.scrollY - start;
        const finishY = endY + window.scrollY - end;
        const y = mix(startY, finishY, eased);
        // Fast scrolling cannot carry the frame into the third section.
        const limitedY = Math.min(y, sectionRect.bottom - height);
        frame.style.transform = `translate3d(${mix(heroRect.left, endX, eased)}px,${limitedY}px,0)`;
      }
      frame.style.width = `${width}px`;
      frame.style.height = `${height}px`;
      frame.style.borderRadius = `${mix(parseFloat(getComputedStyle(terminal).borderRadius), parseFloat(border.borderRadius), eased)}px`;
      const midpointHeadingSize = nextHeadingSize * MIDPOINT_TEXT_RATIO;
      const showingHero = progress < HANDOFF;
      const heroProgress = clamp(progress / HANDOFF);
      const solutionsProgress = clamp((progress - HANDOFF) / (1 - HANDOFF));
      const activeCopy = showingHero ? copy : nextCopy;
      const activeWidth = showingHero ? sourceWidth : targetRect.width;
      const activeHeight = showingHero ? copyHeight : nextHeight;
      // Shrink the hero to the midpoint, switch copy there, then grow the
      // destination text to its actual size. No opacity/filter is animated.
      const scale = showingHero
        ? mix(1, midpointHeadingSize / heroHeadingSize, ease(heroProgress))
        : mix(MIDPOINT_TEXT_RATIO, 1, ease(solutionsProgress));
      const sourceY = sourceRect.top + parseFloat(padding.paddingTop) - heroRect.top;
      const startCenter = sourceY + copyHeight / 2;
      const finishCenter = targetRect.top - endY + nextHeight / 2;
      const sourceCenterX = sourceRect.left + parseFloat(padding.paddingLeft) - heroRect.left + sourceWidth / 2;
      const finishCenterX = targetRect.left - endX + targetRect.width / 2;
      const x = mix(sourceCenterX, finishCenterX, eased) - activeWidth * scale / 2;
      const y = mix(startCenter, finishCenter, eased) - activeHeight * scale / 2;
      activeCopy.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
      frame.dataset.content = showingHero ? "hero" : "solutions";
      frame.dataset.phase = showingHero ? "shrink" : "grow";
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    for (const node of [source, terminal, target, destination, card]) resize.observe(node);
    const phase = new MutationObserver(schedule);
    phase.observe(terminal, { attributes: true, attributeFilter: ["data-phase"] });
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(pending);
      resize.disconnect();
      phase.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      frame.remove();
      delete story.dataset.transfer;
      delete story.dataset.leftReady;
      story.style.removeProperty("--solutions-left-reveal");
    };
  }, []);

  return <div className="hero-story" ref={root}>
    {hero}{solutions}
    <noscript><style>{`.hero-story .solutions-content .section-copy,.hero-story .solutions-secondary{visibility:visible!important;clip-path:none!important;transform:none!important}.solutions-card{box-shadow:inset 0 0 0 1px #409dccaa}`}</style></noscript>
  </div>;
}
