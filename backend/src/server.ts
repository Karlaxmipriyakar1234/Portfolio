import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  createInquiry,
  getAnalytics,
  getPortfolioData,
  listInquiries,
  recordView,
  updatePortfolioData
} from "./storage.js";
import { contactInquirySchema, viewEventSchema } from "./validation.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT ?? 4000);
const ADMIN_TOKEN = process.env.ADMIN_TOKEN ?? "";
const FRONTEND_DIST = path.resolve(__dirname, "..", "..", "frontend", "dist");

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(
  cors({
    origin: [
      "http://localhost:8080",
      "http://127.0.0.1:8080",
      "http://localhost:5173",
      "http://127.0.0.1:5173"
    ],
    methods: ["GET", "POST", "PUT", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Admin-Token"]
  })
);

app.use(express.json({ limit: "256kb" }));

// Simple in-memory rate limit for contact submissions (10 per 15 mins per IP)
const contactRateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkContactRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const current = contactRateBuckets.get(ip);
  if (!current || current.resetAt < now) {
    contactRateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= 10) {
    return false;
  }
  current.count += 1;
  return true;
}

function requireAdminIfConfigured(req: Request, res: Response, next: NextFunction): void {
  if (!ADMIN_TOKEN) {
    next();
    return;
  }
  const token = req.header("X-Admin-Token") ?? "";
  if (token !== ADMIN_TOKEN) {
    res.status(401).json({ error: "Unauthorized. Missing or invalid X-Admin-Token." });
    return;
  }
  next();
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "laxmipriya-portfolio-api",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/portfolio", async (_req, res, next) => {
  try {
    const data = await getPortfolioData();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.put("/api/portfolio", requireAdminIfConfigured, async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      res.status(400).json({ error: "Payload must be a JSON object." });
      return;
    }
    const updated = await updatePortfolioData(req.body as Record<string, unknown>);
    res.json({ ok: true, portfolio: updated });
  } catch (err) {
    next(err);
  }
});

app.get("/api/services", async (_req, res, next) => {
  try {
    const data = await getPortfolioData();
    res.json({ services: data.services ?? [] });
  } catch (err) {
    next(err);
  }
});

app.post("/api/contact", async (req, res, next) => {
  try {
    const ip = req.ip ?? req.socket.remoteAddress ?? "unknown";
    if (!checkContactRateLimit(ip)) {
      res.status(429).json({
        error: "Too many submissions from this IP. Please try again in a few minutes."
      });
      return;
    }

    const parsed = contactInquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Validation failed.",
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
      return;
    }

    // Honeypot check: silently accept without storing spam
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      res.status(201).json({
        ok: true,
        inquiry: {
          id: "INQ-ACCEPTED",
          createdAt: new Date().toISOString()
        }
      });
      return;
    }

    const { website: _honeypot, ...cleanPayload } = parsed.data;
    const saved = await createInquiry(cleanPayload);

    res.status(201).json({
      ok: true,
      message: "Inquiry received. I will respond within 24–48 hours.",
      inquiry: saved
    });
  } catch (err) {
    next(err);
  }
});

app.get("/api/inquiries", requireAdminIfConfigured, async (_req, res, next) => {
  try {
    const inquiries = await listInquiries();
    res.json({ count: inquiries.length, inquiries });
  } catch (err) {
    next(err);
  }
});

app.get("/api/views", async (_req, res, next) => {
  try {
    const stats = await getAnalytics();
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

app.post("/api/views", async (req, res, next) => {
  try {
    const parsed = viewEventSchema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid view payload." });
      return;
    }
    const stats = await recordView(parsed.data.projectId);
    res.json({ ok: true, stats });
  } catch (err) {
    next(err);
  }
});

// Serve built frontend in production if frontend/dist exists
if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
  app.get("/{*splat}", (req, res, next) => {
    if (req.path.startsWith("/api")) {
      next();
      return;
    }
    res.sendFile(path.join(FRONTEND_DIST, "index.html"));
  });
}

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[API Error]", err);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Laxmipriya Kar Portfolio API listening on http://localhost:${PORT}`);
});
