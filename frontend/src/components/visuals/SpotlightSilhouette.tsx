import { useEffect, useRef, useState } from "react";

interface SpotlightSilhouetteProps {
  portraitUrl?: string;
  ownerName: string;
}

/**
 * Flood-fills connected near-white pixels starting from the image perimeter
 * so the studio white background becomes transparent while preserving the
 * subject's white shirt inside the blazer.
 */
function createTransparentPortraitCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth || 800;
  const h = img.naturalHeight || 960;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return off;

  ctx.drawImage(img, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isBg = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const a = data[p + 3];
    if (a < 15) return true;
    return r > 232 && g > 232 && b > 232 && Math.max(r, g, b) - Math.min(r, g, b) < 22;
  };

  const enqueue = (idx: number) => {
    if (idx < 0 || idx >= total || visited[idx]) return;
    if (!isBg(idx)) return;
    visited[idx] = 1;
    queue[tail++] = idx;
  };

  // Seed perimeter pixels
  for (let x = 0; x < w; x++) {
    enqueue(x);
    enqueue((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    enqueue(y * w);
    enqueue(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const p = idx * 4;
    data[p + 3] = 0;

    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(idx - 1);
    if (x < w - 1) enqueue(idx + 1);
    if (y > 0) enqueue(idx - w);
    if (y < h - 1) enqueue(idx + w);
  }

  // Soft edge feather + editorial monochrome grading
  for (let i = 0; i < total; i++) {
    const p = i * 4;
    const a = data[p + 3];
    if (a === 0) continue;

    const x = i % w;
    const y = (i - x) / w;
    const touchesCleared =
      (x > 0 && visited[i - 1]) ||
      (x < w - 1 && visited[i + 1]) ||
      (y > 0 && visited[i - w]) ||
      (y < h - 1 && visited[i + w]);

    if (touchesCleared) {
      const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
      if (lum > 185) {
        data[p + 3] = Math.max(0, Math.round((245 - lum) * 3.5));
      }
    }

    // Preserve natural full-color portrait with subtle studio contrast
    data[p] = Math.max(0, Math.min(255, (data[p] - 128) * 1.04 + 130));
    data[p + 1] = Math.max(0, Math.min(255, (data[p + 1] - 128) * 1.04 + 129));
    data[p + 2] = Math.max(0, Math.min(255, (data[p + 2] - 128) * 1.04 + 128));
  }

  ctx.putImageData(imageData, 0, 0);
  return off;
}

export function SpotlightSilhouette({ portraitUrl, ownerName }: SpotlightSilhouetteProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cutoutReady, setCutoutReady] = useState(false);
  const [cutoutUrl, setCutoutUrl] = useState<string>("");
  const pointerRef = useRef({ x: 0.28, y: 0.14 });
  const targetPointerRef = useRef({ x: 0.28, y: 0.14 });

  useEffect(() => {
    if (!portraitUrl) return;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = portraitUrl;
    img.onload = () => {
      if (cancelled) return;
      try {
        const processed = createTransparentPortraitCanvas(img);
        setCutoutUrl(processed.toDataURL("image/png"));
        setCutoutReady(true);
      } catch {
        setCutoutUrl(portraitUrl);
        setCutoutReady(true);
      }
    };
    return () => {
      cancelled = true;
    };
  }, [portraitUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motes = Array.from({ length: 42 }, (_, idx) => ({
      x: ((idx * 73) % 100) / 100,
      y: ((idx * 41) % 100) / 100,
      r: 0.8 + (idx % 3) * 0.75,
      speed: 0.00045 + (idx % 5) * 0.00022
    }));

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = stage.getBoundingClientRect();
      const nx = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0.05, Math.min(0.6, (e.clientY - rect.top) / rect.height));
      targetPointerRef.current = { x: nx, y: ny };
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 560;
      const h = canvas.clientHeight || 640;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      pointerRef.current.x += (targetPointerRef.current.x - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (targetPointerRef.current.y - pointerRef.current.y) * 0.08;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural grid lines in soft blush
      ctx.strokeStyle = "rgba(202, 175, 165, 0.08)";
      ctx.lineWidth = 1;
      for (let gx = w * 0.25; gx < w; gx += w * 0.25) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = h * 0.25; gy < h; gy += h * 0.25) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Pointer-reactive warm gold & blush volumetric spotlight cone
      const originX = w * pointerRef.current.x;
      const beam = ctx.createLinearGradient(originX, 0, w * 0.65, h * 0.95);
      beam.addColorStop(0, "rgba(197, 159, 44, 0.34)");
      beam.addColorStop(0.45, "rgba(202, 175, 165, 0.14)");
      beam.addColorStop(1, "rgba(150, 94, 91, 0)");

      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(originX - w * 0.12, 0);
      ctx.lineTo(originX + w * 0.16, 0);
      ctx.lineTo(w * 0.98, h);
      ctx.lineTo(w * 0.18, h);
      ctx.closePath();
      ctx.fill();

      // Studio rim aura behind portrait head/shoulders (terracotta + blush + gold)
      const halo = ctx.createRadialGradient(w * 0.5, h * 0.42, 16, w * 0.5, h * 0.44, w * 0.48);
      halo.addColorStop(0, "rgba(202, 175, 165, 0.45)");
      halo.addColorStop(0.45, "rgba(150, 94, 91, 0.22)");
      halo.addColorStop(1, "rgba(24, 32, 21, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Floating gold & blush dust motes inside the spotlight beam
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reducedMotion) {
          m.y -= m.speed;
          if (m.y < 0.04) m.y = 0.96;
        }
        ctx.fillStyle =
          i % 3 === 0 ? "rgba(197, 159, 44, 0.6)" : "rgba(202, 175, 165, 0.45)";
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", draw);
    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", draw);
    };
  }, []);

  return (
    <div className="spotlight-stage" ref={stageRef}>
      <canvas ref={canvasRef} className="spotlight-canvas" aria-hidden="true" />

      <div className="spotlight-hud-top" aria-hidden="true">
        <span className="mono-tag">STUDIO // LIVE BEAM</span>
        <span className="mono-muted">AI / ML</span>
      </div>

      {cutoutReady && cutoutUrl ? (
        <img
          src={cutoutUrl}
          alt={ownerName}
          className="spotlight-portrait-img"
        />
      ) : (
        <svg viewBox="0 0 420 520" className="spotlight-figure-svg" aria-hidden="true">
          <path
            d="M78 520 C84 420 116 346 172 322 C180 318 186 298 184 282 C170 264 162 238 162 208 C162 158 186 122 216 122 C246 122 270 158 270 208 C270 238 262 264 248 282 C246 298 252 318 260 322 C316 346 348 420 354 520 Z"
            fill="#0d0d0f"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
          />
        </svg>
      )}

      <div className="spotlight-bottom-fade" aria-hidden="true" />
    </div>
  );
}
