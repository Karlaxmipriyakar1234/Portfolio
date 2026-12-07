import { useEffect, useRef } from "react";

export function StarryPortalArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let t = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 1440;
      const h = canvas.clientHeight || 900;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Warm blush-parchment sky (#f4ebe7 -> #caafa5)
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#f4ebe7");
      sky.addColorStop(0.6, "#dfd0c9");
      sky.addColorStop(1, "#caafa5");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Swirling terracotta & olive Starry Night brushstrokes
      const swirls = [
        { x: w * 0.22, y: h * 0.28, r: Math.min(w, h) * 0.19, dir: 1 },
        { x: w * 0.78, y: h * 0.24, r: Math.min(w, h) * 0.22, dir: -1 },
        { x: w * 0.5, y: h * 0.16, r: Math.min(w, h) * 0.14, dir: 1 }
      ];

      ctx.lineCap = "round";
      for (const s of swirls) {
        for (let ring = 14; ring <= s.r; ring += 13) {
          const segments = Math.max(10, Math.floor(ring / 8));
          for (let i = 0; i < segments; i++) {
            const a0 = (i / segments) * Math.PI * 2 + t * 0.25 * s.dir + ring * 0.04;
            const a1 = a0 + (Math.PI * 1.1) / segments;
            ctx.strokeStyle =
              (i + Math.floor(ring)) % 3 === 0
                ? "rgba(150, 94, 91, 0.34)"
                : (i + Math.floor(ring)) % 2 === 0
                  ? "rgba(69, 87, 59, 0.24)"
                  : "rgba(197, 159, 44, 0.25)";
            ctx.lineWidth = ring % 26 === 14 ? 2.6 : 1.5;
            ctx.beginPath();
            ctx.arc(s.x, s.y, ring, a0, a1);
            ctx.stroke();
          }
        }
      }

      // Flowing horizon wind ribbons
      for (let row = 0; row < 12; row++) {
        const baseY = h * (0.14 + row * 0.055);
        ctx.strokeStyle =
          row % 3 === 0
            ? "rgba(150, 94, 91, 0.2)"
            : row % 2 === 0
              ? "rgba(69, 87, 59, 0.18)"
              : "rgba(255, 250, 246, 0.5)";
        ctx.lineWidth = row % 3 === 0 ? 2.4 : 1.2;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) {
          const wave =
            Math.sin(x * 0.008 + row * 0.9 + t * 0.6) * 18 +
            Math.cos(x * 0.016 - row * 0.4) * 9;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Luminous burnished gold stars
      const stars = [
        { x: w * 0.12, y: h * 0.18, r: 16 },
        { x: w * 0.34, y: h * 0.14, r: 12 },
        { x: w * 0.66, y: h * 0.15, r: 14 },
        { x: w * 0.87, y: h * 0.2, r: 22 }
      ];
      for (const st of stars) {
        const g = ctx.createRadialGradient(st.x, st.y, 1, st.x, st.y, st.r * 2.4);
        g.addColorStop(0, "rgba(197, 159, 44, 0.92)");
        g.addColorStop(0.38, "rgba(150, 94, 91, 0.26)");
        g.addColorStop(1, "rgba(150, 94, 91, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(69, 87, 59, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r * 1.1, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Deep olive gothic spires & foreground cathedral silhouette (#222c1d)
      ctx.fillStyle = "#222c1d";
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.72);
      ctx.lineTo(w * 0.06, h * 0.55);
      ctx.lineTo(w * 0.1, h * 0.7);
      // Left cathedral spire
      ctx.lineTo(w * 0.15, h * 0.68);
      ctx.lineTo(w * 0.18, h * 0.28);
      ctx.lineTo(w * 0.21, h * 0.68);
      ctx.lineTo(w * 0.26, h * 0.65);
      ctx.lineTo(w * 0.29, h * 0.44);
      ctx.lineTo(w * 0.32, h * 0.71);
      // Village roofline dip around centered portal
      ctx.lineTo(w * 0.42, h * 0.76);
      ctx.lineTo(w * 0.58, h * 0.76);
      // Right gothic spires
      ctx.lineTo(w * 0.67, h * 0.7);
      ctx.lineTo(w * 0.71, h * 0.42);
      ctx.lineTo(w * 0.75, h * 0.69);
      ctx.lineTo(w * 0.81, h * 0.64);
      ctx.lineTo(w * 0.84, h * 0.26);
      ctx.lineTo(w * 0.88, h * 0.66);
      ctx.lineTo(w * 0.94, h * 0.52);
      ctx.lineTo(w, h * 0.7);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Subtle gold architectural spire highlight lines
      ctx.strokeStyle = "rgba(197, 159, 44, 0.36)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.18, h * 0.28);
      ctx.lineTo(w * 0.18, h * 0.78);
      ctx.moveTo(w * 0.84, h * 0.26);
      ctx.lineTo(w * 0.84, h * 0.78);
      ctx.stroke();

      ctx.restore();

      if (!reducedMotion) {
        t += 0.008;
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener("resize", render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", render);
    };
  }, []);

  return <canvas ref={canvasRef} className="starry-portal-canvas" aria-hidden="true" />;
}
