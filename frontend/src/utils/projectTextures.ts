import type { ProjectItem, VisualTheme } from "../types/portfolio";

const textureDataUrlCache = new Map<string, string>();

function drawNoise(ctx: CanvasRenderingContext2D, w: number, h: number, alpha = 0.035) {
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  let seed = 1337;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const grain = ((seed & 255) - 128) * alpha;
    data[i] = Math.max(0, Math.min(255, data[i] + grain));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + grain));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + grain));
  }
  ctx.putImageData(imageData, 0, 0);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawUiWindowMockup(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  project: ProjectItem,
  isLight: boolean
) {
  const padX = w * 0.1;
  const winY = h * 0.15;
  const winW = w * 0.8;
  const winH = h * 0.54;

  const panelBg = isLight ? "rgba(69,87,59,0.08)" : "rgba(69,87,59,0.28)";
  const panelStroke = isLight ? "rgba(150,94,91,0.38)" : "rgba(202,175,165,0.34)";
  const ink = isLight ? "#242e1f" : "#f5ede9";
  const inkMuted = isLight ? "rgba(69,87,59,0.78)" : "rgba(202,175,165,0.78)";
  const gold = "#c59f2c";
  const terracotta = "#965e5b";

  ctx.save();
  drawRoundedRect(ctx, padX, winY, winW, winH, 16);
  ctx.fillStyle = panelBg;
  ctx.fill();
  ctx.strokeStyle = panelStroke;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Window top chrome bar
  ctx.beginPath();
  ctx.moveTo(padX, winY + 42);
  ctx.lineTo(padX + winW, winY + 42);
  ctx.stroke();

  const dotColors = [terracotta, gold, "#45573b"];
  for (let d = 0; d < 3; d++) {
    ctx.fillStyle = dotColors[d];
    ctx.beginPath();
    ctx.arc(padX + 24 + d * 16, winY + 21, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = inkMuted;
  ctx.font = `500 13px "JetBrains Mono", monospace`;
  ctx.textAlign = "right";
  ctx.fillText(`SYS // ${project.id.toUpperCase()}`, padX + winW - 20, winY + 26);

  const innerX = padX + 26;
  const innerY = winY + 66;
  const innerW = winW - 52;

  if (project.id.includes("coal-mine")) {
    ctx.strokeStyle = panelStroke;
    ctx.strokeRect(innerX, innerY, innerW, winH * 0.48);
    const boxes = [
      { x: 0.08, y: 0.14, bw: 0.38, bh: 0.56, lbl: "LOADER 94%", color: gold },
      { x: 0.52, y: 0.2, bw: 0.4, bh: 0.52, lbl: "TRUCK 89%", color: terracotta }
    ];
    for (const b of boxes) {
      const bx = innerX + b.x * innerW;
      const by = innerY + b.y * (winH * 0.48);
      const bw = b.bw * innerW;
      const bh = b.bh * (winH * 0.48);
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, by - 18, 92, 18);
      ctx.fillStyle = "#182015";
      ctx.font = `600 10px "JetBrains Mono", monospace`;
      ctx.textAlign = "left";
      ctx.fillText(b.lbl, bx + 5, by - 5);
    }
    ctx.fillStyle = ink;
    ctx.font = `700 22px "Oswald", sans-serif`;
    ctx.textAlign = "left";
    ctx.fillText("86.3% mAP@50  ·  89% RECALL  ·  7,314 IMG", innerX, winY + winH - 36);
  } else if (project.id.includes("plant-disease")) {
    const bars = [
      { label: "RESNET50", pct: 0.96 },
      { label: "DENSENET121", pct: 0.93 },
      { label: "INCEPTIONV3", pct: 0.91 },
      { label: "VGG16", pct: 0.89 },
      { label: "BASE CNN", pct: 0.84 }
    ];
    bars.forEach((bar, i) => {
      const by = innerY + i * 44;
      ctx.fillStyle = i === 0 ? ink : inkMuted;
      ctx.font = `500 12px "JetBrains Mono", monospace`;
      ctx.textAlign = "left";
      ctx.fillText(bar.label, innerX, by + 14);
      ctx.textAlign = "right";
      ctx.fillText(`${Math.round(bar.pct * 100)}%`, innerX + innerW, by + 14);
      ctx.fillStyle = panelStroke;
      ctx.fillRect(innerX, by + 22, innerW, 8);
      ctx.fillStyle = i === 0 ? gold : i === 1 ? terracotta : "#45573b";
      ctx.fillRect(innerX, by + 22, innerW * bar.pct, 8);
    });
  } else if (project.id.includes("glassdoor")) {
    ctx.fillStyle = gold;
    ctx.font = `700 32px "Oswald", sans-serif`;
    ctx.textAlign = "left";
    ctx.fillText("SENTIMENT INDEX: +0.84", innerX, innerY + 34);
    ctx.fillStyle = inkMuted;
    ctx.font = `500 13px "JetBrains Mono", monospace`;
    ctx.fillText("100+ REVIEWS SCRAPED · SELENIUM + PLAYWRIGHT", innerX, innerY + 62);
    const chips = ["POSITIVE 74%", "NEUTRAL 18%", "CRITICAL 8%", "POSTGRESQL"];
    chips.forEach((chip, i) => {
      const cx = innerX + (i % 2) * (innerW * 0.5);
      const cy = innerY + 92 + Math.floor(i / 2) * 48;
      drawRoundedRect(ctx, cx, cy, innerW * 0.46, 36, 8);
      ctx.strokeStyle = i === 0 ? gold : panelStroke;
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.font = `500 12px "JetBrains Mono", monospace`;
      ctx.fillText(chip, cx + 14, cy + 22);
    });
  } else {
    const nodes = [
      { t: "01 INGEST", v: project.stack[0] ?? "PYTHON" },
      { t: "02 ENGINE", v: project.stack[1] ?? "LLMS / API" },
      { t: "03 ROUTE", v: project.stack[2] ?? "WORKFLOW" },
      { t: "04 OUTPUT", v: project.stack[3] ?? "PRODUCTION" }
    ];
    nodes.forEach((n, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const nx = innerX + col * (innerW * 0.52);
      const ny = innerY + row * 104;
      const nw = innerW * 0.48;
      const nh = 84;
      drawRoundedRect(ctx, nx, ny, nw, nh, 10);
      ctx.fillStyle = isLight ? "rgba(69,87,59,0.08)" : "rgba(24,32,21,0.72)";
      ctx.fill();
      ctx.strokeStyle = i === 0 ? gold : i === 1 ? terracotta : panelStroke;
      ctx.stroke();
      ctx.fillStyle = inkMuted;
      ctx.font = `500 11px "JetBrains Mono", monospace`;
      ctx.textAlign = "left";
      ctx.fillText(n.t, nx + 14, ny + 28);
      ctx.fillStyle = ink;
      ctx.font = `700 20px "Oswald", sans-serif`;
      ctx.fillText(n.v.toUpperCase(), nx + 14, ny + 60);
    });
    ctx.fillStyle = gold;
    ctx.font = `500 12px "JetBrains Mono", monospace`;
    ctx.textAlign = "left";
    ctx.fillText(
      project.id.includes("castwide")
        ? "THROUGHPUT: UP TO 10,000 EMAILS / DAY"
        : project.id.includes("ecse")
          ? "MODULES: ACADEMIC · ADMIN · INTEGRATION"
          : "STATUS: 25+ APIS INTEGRATED · 10 WORKFLOWS",
      innerX,
      winY + winH - 26
    );
  }

  ctx.restore();
}

function drawThemeBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: VisualTheme
) {
  const isLight = theme === "atelier" || theme === "typography";
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  if (isLight) {
    bgGrad.addColorStop(0, "#f4ebe7");
    bgGrad.addColorStop(1, "#caafa5");
  } else {
    bgGrad.addColorStop(0, "#192216");
    bgGrad.addColorStop(0.55, "#263320");
    bgGrad.addColorStop(1, "#131910");
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.4, w * 0.65);
  glow.addColorStop(0, isLight ? "rgba(197,159,44,0.22)" : "rgba(197,159,44,0.16)");
  glow.addColorStop(0.5, "rgba(150,94,91,0.08)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = isLight ? "rgba(69,87,59,0.09)" : "rgba(202,175,165,0.08)";
  ctx.lineWidth = 1;
  for (let x = 80; x < w; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 80; y < h; y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
}

export function createProjectCardCanvas(
  project: ProjectItem,
  width = 720,
  height = 900
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const isLightTheme =
    project.visualTheme === "atelier" || project.visualTheme === "typography";

  drawThemeBackdrop(ctx, width, height, project.visualTheme);
  drawUiWindowMockup(ctx, width, height, project, isLightTheme);

  const fg = isLightTheme ? "#222c1d" : "#f5ede9";
  const fgMuted = isLightTheme ? "rgba(69,87,59,0.8)" : "rgba(202,175,165,0.82)";

  const scrim = ctx.createLinearGradient(0, height * 0.66, 0, height);
  if (isLightTheme) {
    scrim.addColorStop(0, "rgba(244,235,231,0)");
    scrim.addColorStop(1, "rgba(202,175,165,0.96)");
  } else {
    scrim.addColorStop(0, "rgba(24,32,21,0)");
    scrim.addColorStop(1, "rgba(20,27,17,0.96)");
  }
  ctx.fillStyle = scrim;
  ctx.fillRect(0, height * 0.64, width, height * 0.36);

  drawRoundedRect(ctx, 18, 18, width - 36, height - 36, 22);
  ctx.strokeStyle = isLightTheme ? "rgba(69,87,59,0.32)" : "rgba(197,159,44,0.38)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = fgMuted;
  ctx.font = `500 17px "JetBrains Mono", monospace`;
  ctx.textAlign = "left";
  ctx.fillText(`NO. ${project.index}`, 42, 62);
  ctx.textAlign = "right";
  ctx.fillStyle = "#c59f2c";
  ctx.fillText(project.year, width - 42, 62);

  ctx.textAlign = "left";
  ctx.fillStyle = fgMuted;
  ctx.font = `500 16px "JetBrains Mono", monospace`;
  ctx.fillText((project.category ?? project.client).toUpperCase(), 42, height - 148);

  ctx.fillStyle = fg;
  ctx.font = `700 54px "Oswald", sans-serif`;
  ctx.fillText(project.title, 40, height - 92);

  let chipX = 42;
  const chipY = height - 66;
  ctx.font = `500 13px "JetBrains Mono", monospace`;
  for (const tech of project.stack.slice(0, 2)) {
    const label = tech.toUpperCase();
    const tw = ctx.measureText(label).width + 24;
    drawRoundedRect(ctx, chipX, chipY, tw, 30, 15);
    ctx.strokeStyle = isLightTheme ? "rgba(150,94,91,0.55)" : "rgba(202,175,165,0.45)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.fillText(label, chipX + 12, chipY + 19);
    chipX += tw + 10;
  }

  drawNoise(ctx, width, height, 0.03);
  return canvas;
}

export function getProjectArtworkDataUrl(project: ProjectItem): string {
  const key = `${project.id}-${project.visualTheme}-palette-v3`;
  const cached = textureDataUrlCache.get(key);
  if (cached) return cached;

  const canvas = createProjectCardCanvas(project, 640, 800);
  const url = canvas.toDataURL("image/jpeg", 0.92);
  textureDataUrlCache.set(key, url);
  return url;
}
