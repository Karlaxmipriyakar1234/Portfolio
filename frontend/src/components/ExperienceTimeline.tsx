import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TimelineConfig } from "../types/portfolio";
import { TimelineCardArt } from "./visuals/TimelineCardArt";

gsap.registerPlugin(ScrollTrigger);

interface ExperienceTimelineProps {
  timeline: TimelineConfig;
}

type FilterMode = "all" | "learning" | "experience";

export function ExperienceTimeline({ timeline }: ExperienceTimelineProps) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleMilestones = useMemo(() => {
    if (filter === "all") return timeline.milestones;
    return timeline.milestones.filter((m) => m.category === filter);
  }, [filter, timeline.milestones]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.innerWidth < 900;

    gsap.set(track, { x: 0 });
    if (reducedMotion || isSmallScreen || visibleMilestones.length <= 1) {
      ScrollTrigger.refresh();
      return;
    }

    const ctx = gsap.context(() => {
      const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 160);
      if (getScrollDistance() <= 40) return;

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(420, getScrollDistance())}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });
    }, section);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [visibleMilestones]);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="section-dark timeline-section"
      data-surface="dark"
    >
      <div className="timeline-header">
        <div>
          <span className="mono-tag">{timeline.eyebrow}</span>
          <h2 className="section-display-title">{timeline.title}</h2>
        </div>

        <div className="timeline-filter-pills" role="group" aria-label="Filter experience milestones">
          {(["all", "learning", "experience"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              className={`filter-pill ${filter === mode ? "is-active" : ""}`}
              onClick={() => setFilter(mode)}
              aria-pressed={filter === mode}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="timeline-viewport">
        <div className="timeline-track" ref={trackRef}>
          {visibleMilestones.map((item, idx) => (
            <article key={item.id} className="timeline-column">
              <div className="timeline-watermark" aria-hidden="true">
                {item.watermark}
              </div>

              <div className="timeline-card">
                <TimelineCardArt
                  milestoneId={item.id}
                  watermark={item.watermark}
                  imageUrl={item.imageUrl}
                />

                <div className="timeline-card-top">
                  <span className="timeline-year">{item.year}</span>
                  <span className="timeline-category-badge">{item.category.toUpperCase()}</span>
                </div>

                <div className="timeline-axis-line" aria-hidden="true">
                  <span className="timeline-node-dot" />
                  <span className="mono-muted">0{idx + 1}</span>
                </div>

                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-org">{item.organization}</div>
                <p className="timeline-summary">{item.summary}</p>

                <div className="timeline-highlights-chips">
                  {item.highlights.map((h) => (
                    <span key={h} className="timeline-highlight-chip">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="timeline-footer-bar">
        <span className="mono-muted">SCROLL HORIZONTALLY THROUGH MILESTONES</span>
        <span className="mono-tag">
          SHOWING {visibleMilestones.length} / {timeline.milestones.length} ENTRIES
        </span>
      </div>
    </section>
  );
}
