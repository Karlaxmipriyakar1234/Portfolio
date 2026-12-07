import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, "..", "data");

const PORTFOLIO_PATH = path.join(DATA_DIR, "portfolio.json");
const INQUIRIES_PATH = path.join(DATA_DIR, "inquiries.json");
const ANALYTICS_PATH = path.join(DATA_DIR, "analytics.json");

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  createdAt: string;
  status: "new" | "reviewed";
}

export interface AnalyticsState {
  totalViews: number;
  projectViews: Record<string, number>;
  lastUpdatedAt: string;
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      return fallback;
    }
    throw err;
  }
}

async function writeJsonAtomic(filePath: string, data: unknown): Promise<void> {
  await ensureDataDir();
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tempPath, filePath);
}

export async function getPortfolioData(): Promise<Record<string, unknown>> {
  return readJsonFile<Record<string, unknown>>(PORTFOLIO_PATH, {});
}

export async function updatePortfolioData(
  patch: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const current = await getPortfolioData();
  const merged = { ...current, ...patch };
  await writeJsonAtomic(PORTFOLIO_PATH, merged);
  return merged;
}

export async function listInquiries(): Promise<StoredInquiry[]> {
  return readJsonFile<StoredInquiry[]>(INQUIRIES_PATH, []);
}

export async function createInquiry(
  payload: Omit<StoredInquiry, "id" | "createdAt" | "status">
): Promise<StoredInquiry> {
  const existing = await listInquiries();
  const entry: StoredInquiry = {
    id: `INQ-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    ...payload,
    createdAt: new Date().toISOString(),
    status: "new"
  };
  existing.unshift(entry);
  await writeJsonAtomic(INQUIRIES_PATH, existing);
  return entry;
}

export async function getAnalytics(): Promise<AnalyticsState> {
  return readJsonFile<AnalyticsState>(ANALYTICS_PATH, {
    totalViews: 0,
    projectViews: {},
    lastUpdatedAt: new Date().toISOString()
  });
}

export async function recordView(projectId?: string): Promise<AnalyticsState> {
  const state = await getAnalytics();
  state.totalViews += 1;
  if (projectId) {
    state.projectViews[projectId] = (state.projectViews[projectId] ?? 0) + 1;
  }
  state.lastUpdatedAt = new Date().toISOString();
  await writeJsonAtomic(ANALYTICS_PATH, state);
  return state;
}
