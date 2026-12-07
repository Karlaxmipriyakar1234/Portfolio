import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import type { BrandConfig, HeroConfig } from "../types/portfolio";
import { HeroSilhouette } from "./visuals/HeroSilhouette";

interface HeroSectionProps {
  brand: BrandConfig;
  hero: HeroConfig;
  ready: boolean;
  onScrollDown: () => void;
}

export function HeroSection({ brand, hero, ready, onScrollDown }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready || !sectionRef.current) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-title-line", {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "power4.out"
      });
      gsap.from(".hero-corner-meta", {
        opacity: 0,
        y: 12,
        duration: 0.7,
        delay: 0.35,
        stagger: 0.08,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="section-light hero-section"
      data-surface="light"
    >
      <div className="hero-top-meta">
        <div className="hero-corner-meta">
          <span className="mono-tag">{hero.kicker}</span>
          <span className="mono-muted">{brand.role.toUpperCase()}</span>
        </div>
        <div className="hero-corner-meta text-right">
          <span className="mono-tag">
            <span className="live-dot" aria-hidden="true" /> {brand.availability}
          </span>
          <span className="mono-muted">{brand.location}</span>
        </div>
      </div>

      <div className="hero-display-wrap">
        <h1 className="hero-display-title" aria-label={hero.titleLines.join(" ")}>
          {hero.titleLines.map((line, i) => (
            <span className="hero-title-mask" key={i}>
              <span className="hero-title-line">{line}</span>
            </span>
          ))}
        </h1>
      </div>

      <HeroSilhouette portraitUrl={hero.portraitUrl} ownerName={brand.ownerName} />

      <div className="hero-bottom-meta">
        <p className="hero-corner-meta hero-subtitle">{hero.subtitle}</p>
        <button
          type="button"
          className="hero-corner-meta hero-scroll-cue"
          onClick={onScrollDown}
          aria-label="Scroll to About section"
        >
          <span className="mono-tag">SCROLL TO ENTER</span>
          <span className="scroll-cue-circle">
            <ArrowDown size={14} />
          </span>
        </button>
      </div>
    </section>
  );
}
