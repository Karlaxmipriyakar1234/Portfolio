import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { AboutConfig } from "../types/portfolio";
import { StarryPortalArt } from "./visuals/StarryPortalArt";
import { SpotlightSilhouette } from "./visuals/SpotlightSilhouette";

gsap.registerPlugin(ScrollTrigger);

interface AboutPortalSectionProps {
  about: AboutConfig;
  ownerName: string;
  portraitUrl?: string;
  onOpenContact: () => void;
  onOpenServices: () => void;
}

const DISCIPLINE_PROOFS: Record<string, string> = {
  "Python & SQL": "2 yrs production ML, ETL pipelines & PostgreSQL/MySQL systems.",
  "GenAI & RAG": "Powering HireMitra & IRMA Engine with LangChain & FAISS.",
  "LLMs & Agents": "Prompt workflows & AI agents running at IshvaraTech.",
  "YOLOv8 & CV": "86.3% mAP@50 (7,314 mine images) & 96% ResNet50 accuracy.",
  "Flask & APIs": "25+ third-party APIs & 10k/day SMTP backend automation.",
  "RPA & Playwright": "10 Python RPA workflows & 100+ Glassdoor NLP extractions."
};

export function AboutPortalSection({
  about,
  ownerName,
  portraitUrl,
  onOpenContact,
  onOpenServices
}: AboutPortalSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const portalCardRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const innerContentRef = useRef<HTMLDivElement>(null);
  const [activeDiscipline, setActiveDiscipline] = useState<string>(
    about.disciplines[0] ?? "Python & SQL"
  );

  useEffect(() => {
    const section = sectionRef.current;
    const pinStage = pinStageRef.current;
    const portalCard = portalCardRef.current;
    const label = labelRef.current;
    const innerContent = innerContentRef.current;
    if (!section || !pinStage || !portalCard || !label || !innerContent) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.innerWidth < 900;

    if (reducedMotion || isSmallScreen) {
      gsap.set(portalCard, { width: "100%", height: "100%", borderRadius: "0px" });
      gsap.set(label, { opacity: 0, display: "none" });
      gsap.set(innerContent, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinStage,
          start: "top top",
          end: "+=85%",
          pin: true,
          scrub: 0.75,
          anticipatePin: 1
        }
      });

      tl.to(
        label,
        {
          opacity: 0,
          scale: 0.92,
          duration: 0.25,
          ease: "power2.in"
        },
        0.04
      )
        .fromTo(
          portalCard,
          {
            width: "min(440px, 78vw)",
            height: "min(300px, 46vh)",
            borderRadius: "20px"
          },
          {
            width: "100%",
            height: "100%",
            borderRadius: "0px",
            duration: 0.65,
            ease: "power3.inOut"
          },
          0.02
        )
        .fromTo(
          innerContent,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
          0.22
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const activeProof =
    DISCIPLINE_PROOFS[activeDiscipline] ??
    "Click any discipline above to inspect production experience and benchmark metrics.";

  return (
    <section id="about" ref={sectionRef} className="about-portal-section" data-surface="dark">
      <div className="about-pin-stage" ref={pinStageRef}>
        <StarryPortalArt />

        <div className="about-portal-frame-meta">
          <span className="mono-tag">CHAPTER 01 / PORTAL</span>
          <span className="mono-tag">SCROLL TO EXPAND</span>
        </div>

        <div className="about-portal-card" ref={portalCardRef}>
          <div className="about-portal-label" ref={labelRef}>
            <span className="mono-tag">ENTER</span>
            <h2>{about.portalLabel}</h2>
          </div>

          <div className="about-dark-interior" ref={innerContentRef}>
            <div className="about-interior-grid">
              <div className="about-visual-col">
                <SpotlightSilhouette portraitUrl={portraitUrl} ownerName={ownerName} />
                <div className="about-visual-caption">
                  <span className="mono-tag">{ownerName.toUpperCase()}</span>
                  <span className="mono-muted">STUDIO PORTRAIT // 01</span>
                </div>
              </div>

              <div className="about-copy-col">
                <div className="about-eyebrow-row">
                  <Sparkles size={14} />
                  <span className="mono-tag">{about.eyebrow}</span>
                </div>

                <h2 className="about-headline">{about.headline}</h2>
                <p className="about-bio">{about.bio}</p>

                <div className="about-stats-row">
                  {about.stats.map((stat) => (
                    <div key={stat.label} className="about-stat-item">
                      <span className="about-stat-value">{stat.value}</span>
                      <span className="mono-muted">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className="about-disciplines" role="tablist" aria-label="Technical skills">
                  {about.disciplines.map((item) => {
                    const isSelected = activeDiscipline === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className={`discipline-tag discipline-interactive ${isSelected ? "is-active" : ""}`}
                        onClick={() => setActiveDiscipline(item)}
                        onMouseEnter={() => setActiveDiscipline(item)}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>

                <div className="about-proof-box">
                  <span className="mono-tag">{activeDiscipline.toUpperCase()} — IMPACT</span>
                  <p>{activeProof}</p>
                </div>

                <div className="about-cta-row">
                  <button
                    type="button"
                    className="pill-btn pill-btn-light"
                    onClick={onOpenContact}
                  >
                    <span>CONTACT ME</span>
                    <ArrowUpRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="pill-btn pill-btn-outline-light"
                    onClick={onOpenServices}
                  >
                    <span>SERVICES</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
