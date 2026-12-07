import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FALLBACK_PORTFOLIO } from "./data/fallbackPortfolio";
import { fetchPortfolio, fetchViewStats, trackView } from "./api/client";
import type { PortfolioData, ProjectItem } from "./types/portfolio";
import { Preloader } from "./components/Preloader";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutPortalSection } from "./components/AboutPortalSection";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { LandingPagesSection } from "./components/LandingPagesSection";
import { WorksSection } from "./components/WorksSection";
import { ContactFooter } from "./components/ContactFooter";
import { CaseStudyModal } from "./components/modals/CaseStudyModal";
import { ServicesModal } from "./components/modals/ServicesModal";
import { ContactModal } from "./components/modals/ContactModal";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(FALLBACK_PORTFOLIO);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isDarkHeader, setIsDarkHeader] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [totalViews, setTotalViews] = useState<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Fetch live portfolio JSON + analytics from Express backend
  useEffect(() => {
    let active = true;
    fetchPortfolio()
      .then((data) => {
        if (active && data?.brand) {
          setPortfolio((prev) =>
            JSON.stringify(prev) === JSON.stringify(data) ? prev : data
          );
        }
      })
      .catch(() => {
        // Keep fallback data silently if offline
      });

    trackView("/")
      .then(() => fetchViewStats())
      .then((stats) => {
        if (active && typeof stats?.totalViews === "number") {
          setTotalViews(stats.totalViews);
        }
      })
      .catch(() => {
        // Non-blocking
      });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
    };
  }, []);

  // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while a modal is open
  useEffect(() => {
    const anyModalOpen = Boolean(selectedProject) || servicesOpen || contactOpen;
    if (anyModalOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
    }
  }, [selectedProject, servicesOpen, contactOpen]);

  // Adaptive header contrast based on section under header
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-surface]"));
    if (sections.length === 0) return;

    const updateSurface = () => {
      const probeY = 48;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          setIsDarkHeader(sec.dataset.surface === "dark");
          return;
        }
      }
    };

    updateSurface();
    window.addEventListener("scroll", updateSurface, { passive: true });
    return () => window.removeEventListener("scroll", updateSurface);
  }, [preloaderDone]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const openContactWithTopic = useCallback((topic?: string) => {
    setSelectedProject(null);
    setServicesOpen(false);
    setContactTopic(topic);
    setContactOpen(true);
  }, []);

  return (
    <div className="portfolio-root">
      {!preloaderDone && (
        <Preloader
          mark={portfolio.brand.preloaderMark}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      <Header
        mark={portfolio.brand.headerMark}
        isDarkSurface={isDarkHeader}
        socials={portfolio.socials}
        onNavigate={scrollToSection}
        onOpenContact={() => openContactWithTopic()}
        onOpenServices={() => setServicesOpen(true)}
      />

      <main>
        <HeroSection
          brand={portfolio.brand}
          hero={portfolio.hero}
          ready={preloaderDone}
          onScrollDown={() => scrollToSection("about")}
        />

        <AboutPortalSection
          about={portfolio.about}
          ownerName={portfolio.brand.ownerName}
          portraitUrl={portfolio.hero.portraitUrl}
          onOpenContact={() => openContactWithTopic()}
          onOpenServices={() => setServicesOpen(true)}
        />

        <ExperienceTimeline timeline={portfolio.timeline} />

        <LandingPagesSection
          projects={portfolio.landingPages}
          onSelectProject={setSelectedProject}
        />

        <WorksSection works={portfolio.works} onSelectProject={setSelectedProject} />
      </main>

      <ContactFooter
        brand={portfolio.brand}
        socials={portfolio.socials}
        totalViews={totalViews}
        onOpenContact={() => openContactWithTopic()}
        onScrollTop={() => scrollToSection("hero")}
      />

      <CaseStudyModal
        project={selectedProject}
        allProjects={[...portfolio.landingPages, ...portfolio.works]}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(title) => openContactWithTopic(`Project Inquiry: ${title}`)}
      />

      <ServicesModal
        open={servicesOpen}
        services={portfolio.services}
        onClose={() => setServicesOpen(false)}
        onSelectService={(serviceTitle) => openContactWithTopic(serviceTitle)}
      />

      <ContactModal
        open={contactOpen}
        services={portfolio.services}
        preselectedTopic={contactTopic}
        ownerEmail={portfolio.brand.email}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
