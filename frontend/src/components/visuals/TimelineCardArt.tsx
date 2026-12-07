import { useEffect, useRef } from "react";

interface TimelineCardArtProps {
  milestoneId: string;
  watermark: string;
  imageUrl?: string;
}

export function TimelineCardArt({
  milestoneId,
  watermark,
  imageUrl
}: TimelineCardArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (imageUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let t = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 420;
      const h = canvas.clientHeight || 160;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep olive-charcoal chiaroscuro backdrop (#45573b family)
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#192216");
      bg.addColorStop(0.55, "#2b3825");
      bg.addColorStop(1, "#141b11");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural grid
      ctx.strokeStyle = "rgba(202,175,165,0.08)";
      ctx.lineWidth = 1;
      for (let gx = 32; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      const cx = w * 0.5;
      const cy = h * 0.5;

      // Diagonal burnished gold & blush studio beam
      const beam = ctx.createLinearGradient(w * 0.12, 0, w * 0.78, h);
      beam.addColorStop(0, "rgba(197,159,44,0.26)");
      beam.addColorStop(0.55, "rgba(202,175,165,0.08)");
      beam.addColorStop(1, "rgba(150,94,91,0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(w * 0.05, 0);
      ctx.lineTo(w * 0.32, 0);
      ctx.lineTo(w * 0.92, h);
      ctx.lineTo(w * 0.25, h);
      ctx.closePath();
      ctx.fill();

      if (milestoneId.includes("bsc")) {
        const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 85);
        glow.addColorStop(0, "rgba(197,159,44,0.92)");
        glow.addColorStop(0.38, "rgba(150,94,91,0.25)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 4; i++) {
          ctx.strokeStyle =
            i % 2 === 0 ? "rgba(202,175,165,0.62)" : "rgba(197,159,44,0.45)";
          ctx.lineWidth = i === 0 ? 1.8 : 1.1;
          ctx.beginPath();
          ctx.ellipse(
            cx,
            cy,
            78 + i * 16,
            24 + i * 7,
            i * 0.42 + Math.sin(t * 0.5) * 0.04,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }

        ctx.strokeStyle = "#c59f2c";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 18; x <= w - 18; x += 4) {
          const y =
            cy + Math.sin(x * 0.045 + t * 1.4) * 18 * Math.cos(x * 0.012 - t * 0.5);
          if (x === 18) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (milestoneId.includes("mca")) {
        const layers = [
          [0.25, 0.5, 0.75],
          [0.18, 0.4, 0.62, 0.84],
          [0.22, 0.48, 0.76],
          [0.35, 0.65]
        ];
        const layerX = [w * 0.16, w * 0.39, w * 0.62, w * 0.84];

        for (let l = 0; l < layers.length - 1; l++) {
          for (const y1 of layers[l]) {
            for (const y2 of layers[l + 1]) {
              ctx.strokeStyle = "rgba(202,175,165,0.22)";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(layerX[l], y1 * h);
              ctx.lineTo(layerX[l + 1], y2 * h);
              ctx.stroke();
            }
          }
        }

        layers.forEach((ys, l) => {
          ys.forEach((yn, idx) => {
            const px = layerX[l];
            const py = yn * h;
            const pulse = 0.5 + 0.5 * Math.sin(t * 2 + l + idx);
            const nodeGlow = ctx.createRadialGradient(px, py, 1, px, py, 14);
            nodeGlow.addColorStop(0, `rgba(197,159,44,${0.5 + pulse * 0.4})`);
            nodeGlow.addColorStop(1, "rgba(197,159,44,0)");
            ctx.fillStyle = nodeGlow;
            ctx.beginPath();
            ctx.arc(px, py, 14, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = idx % 2 === 0 ? "#c59f2c" : "#caafa5";
            ctx.beginPath();
            ctx.arc(px, py, 3.2, 0, Math.PI * 2);
            ctx.fill();
          });
        });
      } else if (milestoneId.includes("invincix")) {
        for (let r = 0; r < 5; r++) {
          ctx.strokeStyle =
            r === 2
              ? "#c59f2c"
              : r % 2 === 0
                ? "rgba(202,175,165,0.42)"
                : "rgba(150,94,91,0.55)";
          ctx.lineWidth = r === 2 ? 2 : 1.2;
          ctx.beginPath();
          for (let x = 14; x <= w - 14; x += 6) {
            const env = Math.sin(((x - 14) / (w - 28)) * Math.PI);
            const y =
              cy +
              Math.sin(x * 0.035 + t * 1.5 + r * 0.65) * (24 + r * 4) * env;
            if (x === 14) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        for (let bx = 28; bx < w - 28; bx += 16) {
          const barH = 10 + Math.abs(Math.sin(bx * 0.08 + t)) * 32;
          ctx.fillStyle = "rgba(150,94,91,0.42)";
          ctx.fillRect(bx, h - barH - 10, 6, barH);
        }
      } else {
        const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 78);
        coreGlow.addColorStop(0, "rgba(197,159,44,0.95)");
        coreGlow.addColorStop(0.38, "rgba(150,94,91,0.28)");
        coreGlow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 78, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(202,175,165,0.48)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, 48, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#1a2216";
        ctx.strokeStyle = "#c59f2c";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + t * 0.45;
          const nx = cx + Math.cos(a) * 96;
          const ny = cy + Math.sin(a) * 44;

          ctx.strokeStyle = "rgba(202,175,165,0.36)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(nx, ny);
          ctx.stroke();

          ctx.fillStyle = i % 2 === 0 ? "#c59f2c" : "#965e5b";
          ctx.beginPath();
          ctx.arc(nx, ny, 4.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      if (!reducedMotion) {
        t += 0.016;
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener("resize", render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", render);
    };
  }, [milestoneId, imageUrl]);

  if (imageUrl) {
    return (
      <div className="timeline-art-frame">
        <img src={imageUrl} alt={watermark} className="timeline-art-img" />
        <span className="timeline-art-tag mono-tag">{watermark}</span>
      </div>
    );
  }

  return (
    <div className="timeline-art-frame" aria-hidden="true">
      <canvas ref={canvasRef} className="timeline-art-canvas" />
      <span className="timeline-art-tag mono-tag">{watermark}</span>
    </div>
  );
}
