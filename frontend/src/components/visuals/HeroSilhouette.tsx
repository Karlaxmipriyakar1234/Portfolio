import { useEffect, useRef } from "react";

interface HeroSilhouetteProps {
  portraitUrl?: string;
  ownerName: string;
}

export function HeroSilhouette({ portraitUrl, ownerName }: HeroSilhouetteProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const handleMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 16;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      el.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  if (portraitUrl && portraitUrl.trim().length > 0) {
    return (
      <div className="hero-silhouette-stage" ref={wrapRef} aria-hidden="true">
        <div className="hero-rim-halo" />
        <img
          src={portraitUrl}
          alt={ownerName}
          className="hero-portrait-photo"
          loading="eager"
        />
      </div>
    );
  }

  return (
    <div className="hero-silhouette-stage" ref={wrapRef} aria-hidden="true">
      <div className="hero-rim-halo" />
      <svg
        viewBox="0 0 640 720"
        className="hero-silhouette-svg"
        role="img"
        aria-label="Backlit monochrome editorial silhouette"
      >
        <defs>
          <radialGradient id="heroBacklight" cx="50%" cy="34%" r="52%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="42%" stopColor="#ebe7de" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f4f2ed" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bodyShade" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#1e1e21" />
            <stop offset="38%" stopColor="#09090b" />
            <stop offset="100%" stopColor="#040405" />
          </linearGradient>
          <linearGradient id="rimStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.92)" />
          </linearGradient>
          <filter id="rimBlur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Luminous studio backlight */}
        <circle cx="320" cy="240" r="245" fill="url(#heroBacklight)" filter="url(#rimBlur)" />

        {/* Outer backlit rim glow */}
        <path
          d="M92 720 C98 585 144 480 238 442 C252 436 260 410 258 386 C236 364 224 328 224 282 C224 206 266 154 320 154 C374 154 416 206 416 282 C416 328 404 364 382 386 C380 410 388 436 402 442 C496 480 542 585 548 720 Z"
          fill="none"
          stroke="url(#rimStroke)"
          strokeWidth="9"
          filter="url(#rimBlur)"
          opacity="0.95"
        />

        {/* Sculpted editorial silhouette */}
        <path
          d="M100 720 C106 588 152 484 242 446 C256 440 264 412 262 387 C240 364 228 328 228 282 C228 210 268 158 320 158 C372 158 412 210 412 282 C412 328 400 364 378 387 C376 412 384 440 398 446 C488 484 534 588 540 720 Z"
          fill="url(#bodyShade)"
        />

        {/* Crisp studio rim highlight on crown & shoulders */}
        <path
          d="M236 266 C238 205 273 162 320 162 C367 162 402 205 404 266"
          fill="none"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="2.5"
        />
        <path
          d="M126 650 C142 545 178 475 244 447 M514 650 C498 545 462 475 396 447"
          fill="none"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="2"
        />
        <path
          d="M258 448 L320 516 L382 448"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}
