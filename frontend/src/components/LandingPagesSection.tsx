import type { ProjectItem } from "../types/portfolio";
import { CurvedWebGLCarousel } from "./visuals/CurvedWebGLCarousel";

interface LandingPagesSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function LandingPagesSection({
  projects,
  onSelectProject
}: LandingPagesSectionProps) {
  return (
    <section
      id="landing-pages"
      className="section-light landing-pages-section"
      data-surface="light"
    >
      <div className="landing-header-grid">
        <div>
          <span className="mono-tag">CHAPTER 03 / WEBGL CYLINDER</span>
          <h2 className="section-display-title">AI PLATFORMS</h2>
        </div>

        <p className="landing-intro-copy">
          Production AI platforms, NLP pipelines, and automation systems engineered with Python,
          LLMs, and computer vision. Drag across the curved plane or click any card to inspect
          architecture and metrics.
        </p>
      </div>

      <CurvedWebGLCarousel projects={projects} onSelectProject={onSelectProject} />
    </section>
  );
}
