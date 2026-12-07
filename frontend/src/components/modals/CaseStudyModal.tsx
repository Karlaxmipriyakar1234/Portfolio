import { useCallback, useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "../../types/portfolio";
import { trackView } from "../../api/client";
import { ProjectInteractiveStage } from "./ProjectInteractiveStage";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export function CaseStudyModal({
  project,
  allProjects,
  onSelectProject,
  onClose,
  onInquire
}: CaseStudyModalProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  const currentIdx = useMemo(() => {
    if (!project) return -1;
    return allProjects.findIndex((p) => p.id === project.id);
  }, [allProjects, project]);

  const handleAnimatedClose = useCallback(() => {
    if (closingRef.current) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !panelRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    closingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        onClose();
      }
    });

    tl.to(panelRef.current, {
      y: 26,
      opacity: 0,
      scale: 0.97,
      duration: 0.28,
      ease: "power2.in"
    }).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.22,
        ease: "power2.in"
      },
      "-=0.14"
    );
  }, [onClose]);

  const goNeighbor = useCallback(
    (delta: number) => {
      if (allProjects.length <= 1 || currentIdx < 0) return;
      const nextIdx = (currentIdx + delta + allProjects.length) % allProjects.length;
      const nextProject = allProjects[nextIdx];
      if (!nextProject) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion || !contentRef.current) {
        onSelectProject(nextProject);
        return;
      }

      gsap.to(contentRef.current, {
        opacity: 0,
        x: delta > 0 ? -18 : 18,
        duration: 0.16,
        ease: "power2.in",
        onComplete: () => {
          onSelectProject(nextProject);
        }
      });
    },
    [allProjects, currentIdx, onSelectProject]
  );

  // Smooth modal entrance on open
  useEffect(() => {
    if (!project) return;
    closingRef.current = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !backdropRef.current || !panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.32, ease: "power2.out" }
      );
      gsap.fromTo(
        panelRef.current,
        { y: 36, opacity: 0, scale: 0.96, clipPath: "inset(4% 0% 4% 0%)" },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.48,
          ease: "power3.out"
        }
      );
    });

    return () => ctx.revert();
  }, [Boolean(project)]);

  // Smooth content reveal whenever active project changes
  useEffect(() => {
    if (!project) return;
    trackView(`/projects/${project.id}`, project.id);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, x: 0, duration: 0.34, ease: "power2.out" }
      );
    }
  }, [project]);

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleAnimatedClose();
      else if (e.key === "ArrowRight") goNeighbor(1);
      else if (e.key === "ArrowLeft") goNeighbor(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, handleAnimatedClose, goNeighbor]);

  if (!project) return null;

  return (
    <div
      ref={backdropRef}
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={handleAnimatedClose}
    >
      <div
        ref={panelRef}
        className="modal-panel modal-case-study"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-top-bar">
          <span className="mono-tag">
            CASE STUDY // NO. {project.index} — {project.year}
          </span>

          <div className="modal-top-actions">
            {allProjects.length > 1 && (
              <div className="modal-pager" aria-label="Switch case study">
                <button
                  type="button"
                  className="circle-icon-btn dark-surface modal-pager-btn"
                  onClick={() => goNeighbor(-1)}
                  aria-label="Previous project"
                  title="Previous (←)"
                >
                  <ArrowLeft size={14} />
                </button>
                <span className="mono-muted">
                  {String(currentIdx + 1).padStart(2, "0")} /{" "}
                  {String(allProjects.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="circle-icon-btn dark-surface modal-pager-btn"
                  onClick={() => goNeighbor(1)}
                  aria-label="Next project"
                  title="Next (→)"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            )}

            <button
              type="button"
              className="circle-icon-btn dark-surface"
              onClick={handleAnimatedClose}
              aria-label="Close case study"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="case-study-grid" ref={contentRef}>
          <ProjectInteractiveStage project={project} />

          <div className="case-study-body">
            <span className="mono-muted">
              {(project.category ?? project.subtitle ?? project.client).toUpperCase()}
            </span>
            <h2 id="case-study-title" className="case-study-heading">
              {project.title}
            </h2>
            <p className="case-study-summary">{project.summary}</p>

            <div className="case-study-meta-grid">
              <div>
                <span className="mono-muted">CLIENT / CONTEXT</span>
                <p>{project.client}</p>
              </div>
              <div>
                <span className="mono-muted">ROLE</span>
                <p>{project.role}</p>
              </div>
            </div>

            <div className="case-study-section">
              <span className="mono-tag">ENGINEERING TAKEAWAYS</span>
              <ul className="case-study-takeaways">
                {project.takeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="case-study-section">
              <span className="mono-tag">STACK</span>
              <div className="case-study-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="discipline-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="case-study-actions">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn-light"
              >
                <span>VISIT GITHUB / LIVE</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="pill-btn pill-btn-outline-light"
                onClick={() => onInquire(project.title)}
              >
                <span>DISCUSS THIS BUILD</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
