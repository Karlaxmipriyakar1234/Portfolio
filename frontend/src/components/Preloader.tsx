import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  mark: string;
  onComplete: () => void;
}

export function Preloader({ mark, onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setProgress(100);
      const timer = window.setTimeout(onComplete, 160);
      return () => window.clearTimeout(timer);
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({ onComplete });

    tl.to(counter, {
      val: 100,
      duration: 1.0,
      ease: "power2.out",
      onUpdate: () => setProgress(Math.round(counter.val))
    })
      .fromTo(
        wordRef.current,
        { opacity: 0.35, scale: 0.94, filter: "blur(6px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.65, ease: "power3.out" },
        0
      )
      .to(wordRef.current, {
        opacity: 0,
        scale: 1.05,
        duration: 0.3,
        ease: "power2.in"
      })
      .to(
        rootRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.75,
          ease: "expo.inOut"
        },
        "-=0.1"
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div className="preloader-curtain" ref={rootRef} aria-label="Loading portfolio">
      <div className="preloader-inner">
        <div className="preloader-glow-orb" aria-hidden="true" />
        <div className="preloader-mark" ref={wordRef}>
          {mark}
        </div>
        <div className="preloader-meta">
          <span className="mono-tag">LAXMIPRIYA KAR // PORTFOLIO</span>
          <span className="mono-tag">{String(progress).padStart(3, "0")}</span>
        </div>
        <div className="preloader-bar-track">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
