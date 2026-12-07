import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "../types/portfolio";
import { getProjectArtworkDataUrl } from "../utils/projectTextures";

gsap.registerPlugin(ScrollTrigger);

interface WorksSectionProps {
  works: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function WorksSection({ works, onSelectProject }: WorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleCenterRef = useRef<HTMLDivElement>(null);
  const detailColRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isStackMode, setIsStackMode] = useState(false);

  const artworkUrls = useMemo(() => works.map((w) => getProjectArtworkDataUrl(w)), [works]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const centerTitle = titleCenterRef.current;
    const detailCol = detailColRef.current;
    if (!section || !stage || !centerTitle || !detailCol) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.innerWidth < 960;

    if (reducedMotion || isSmallScreen) {
      setIsStackMode(true);
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.set(card, { clearProps: "all" });
        card.style.zIndex = String(works.length - i);
      });
      return;
    }

    const cards = cardRefs.current.filter((c): c is HTMLButtonElement => Boolean(c));
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Initial hexagonal ring positions orbiting around centered WORKS '26 label
      const rx = Math.min(window.innerWidth * 0.28, 400);
      const ry = Math.min(window.innerHeight * 0.27, 235);

      cards.forEach((card, i) => {
        const angle = (i / cards.length) * Math.PI * 2 - Math.PI / 2;
        const ringX = Math.cos(angle) * rx;
        const ringY = Math.sin(angle) * ry;
        const ringRot = Number((Math.cos(angle) * 7.5).toFixed(2));
        gsap.set(card, {
          x: ringX,
          y: ringY,
          scale: 0.72,
          rotateZ: ringRot,
          rotateY: 0,
          rotateX: 0
        });
      });

      gsap.set(detailCol, { opacity: 0, x: -36 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=105%",
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          onUpdate: (self) => {
            setIsStackMode(self.progress > 0.35);
          }
        }
      });

      tl.to(
        centerTitle,
        {
          opacity: 0.14,
          scale: 0.86,
          y: -165,
          duration: 0.45,
          ease: "power2.out"
        },
        0
      );

      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            x: 78 + i * 16,
            y: -26 + (i - 2) * 14,
            scale: 1 - i * 0.032,
            rotateZ: (i - 2) * 2.2,
            rotateY: -12,
            rotateX: 4,
            duration: 0.7,
            ease: "power3.inOut"
          },
          0.05 + i * 0.025
        );
      });

      tl.to(
        detailCol,
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
          ease: "power3.out"
        },
        0.26
      );
    }, section);

    return () => ctx.revert();
  }, [works.length]);

  const activeWork = works[activeIdx] ?? works[0];

  // Dynamically fan & foreground the active card when user picks from index list in stack mode
  const handleIndexSelect = (idx: number) => {
    setActiveIdx(idx);
    if (!isStackMode || window.innerWidth < 960) return;

    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const offset = (i - idx + works.length) % works.length;
      gsap.to(card, {
        x: 78 + offset * 18,
        y: -32 + offset * 14,
        scale: 1 - offset * 0.036,
        rotateZ: offset === 0 ? 0 : (offset - 2) * 2.1,
        rotateY: offset === 0 ? -6 : -12,
        duration: 0.45,
        ease: "power3.out"
      });
    });
  };

  return (
    <section
      id="works"
      ref={sectionRef}
      className="section-dark works-section"
      data-surface="dark"
    >
      <div className="works-pin-stage" ref={stageRef}>
        <div className="works-top-bar">
          <div>
            <span className="mono-tag">CHAPTER 04 / SELECTED SYSTEMS</span>
            <h2 className="works-header-mini">WORKS &apos;26</h2>
          </div>

          {/* Vertical index list on the top-right */}
          <nav className="works-index-list" aria-label="Selected works index">
            {works.map((work, idx) => (
              <button
                key={work.id}
                type="button"
                className={`works-index-item ${idx === activeIdx ? "is-active" : ""}`}
                onClick={() => handleIndexSelect(idx)}
                onDoubleClick={() => onSelectProject(work)}
              >
                <span className="mono-tag">{work.index}</span>
                <span>{work.title}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Centered WORKS '26 label inside initial hexagonal ring */}
        <div className="works-center-label" ref={titleCenterRef} aria-hidden="true">
          <span className="mono-tag">HEXAGONAL ARCHIVE</span>
          <div className="works-giant-mark">WORKS &apos;26</div>
        </div>

        {/* Left active project spotlight (appears as ring unfolds into stack) */}
        {activeWork && (
          <div className="works-detail-panel" ref={detailColRef}>
            <div className="works-detail-top-row">
              <span className="mono-tag">
                {activeWork.index} — {activeWork.category}
              </span>
              <span className="mono-muted">{activeWork.year}</span>
            </div>

            <h3 className="works-active-title">{activeWork.title}</h3>
            <p className="works-active-summary">{activeWork.summary}</p>

            <div className="works-stack-pills">
              {activeWork.stack.map((tech) => (
                <span key={tech} className="discipline-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="works-detail-actions">
              <button
                type="button"
                className="pill-btn pill-btn-light"
                onClick={() => onSelectProject(activeWork)}
              >
                <span>OPEN INTERACTIVE LAB</span>
                <ArrowUpRight size={15} />
              </button>

              <div className="works-stack-nav">
                <button
                  type="button"
                  className="circle-icon-btn dark-surface"
                  onClick={() =>
                    handleIndexSelect((activeIdx - 1 + works.length) % works.length)
                  }
                  aria-label="Previous work"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  className="circle-icon-btn dark-surface"
                  onClick={() => handleIndexSelect((activeIdx + 1) % works.length)}
                  aria-label="Next work"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 6-card hexagonal ring / tilted 3D stack */}
        <div className={`works-cards-arena ${isStackMode ? "is-stack" : "is-ring"}`}>
          {works.map((work, idx) => {
            const isActive = idx === activeIdx;
            const orderOffset = (idx - activeIdx + works.length) % works.length;
            const zPriority = isStackMode ? works.length - orderOffset : works.length - idx;
            return (
              <button
                key={work.id}
                type="button"
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ zIndex: zPriority }}
                className={`works-3d-card ${isActive ? "is-active" : ""}`}
                onClick={() => {
                  if (isActive || !isStackMode) {
                    onSelectProject(work);
                  } else {
                    handleIndexSelect(idx);
                  }
                }}
                aria-label={`${work.title} — Open case study`}
              >
                <img src={artworkUrls[idx]} alt={work.title} />
                <div className="works-card-overlay">
                  <span className="mono-tag">{work.index}</span>
                  <span className="works-card-cta">
                    OPEN <ArrowUpRight size={13} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
