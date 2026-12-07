import type { ContactPayload, PortfolioData } from "../types/portfolio";

const API_BASE = import.meta.env.VITE_API_BASE ?? "/api";

export async function fetchPortfolio(): Promise<PortfolioData> {
  const res = await fetch(`${API_BASE}/portfolio`, {
    headers: { Accept: "application/json" }
  });
  if (!res.ok) {
    throw new Error(`Portfolio fetch failed (${res.status})`);
  }
  return (await res.json()) as PortfolioData;
}

export async function submitContactInquiry(payload: ContactPayload): Promise<{
  ok: boolean;
  message: string;
  inquiry: { id: string; createdAt: string };
}> {
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) {
    const firstIssue = Array.isArray(data?.issues) && data.issues[0]?.message;
    throw new Error(firstIssue || data?.error || "Failed to send inquiry.");
  }
  return data;
}

export async function trackView(path: string, projectId?: string): Promise<void> {
  try {
    await fetch(`${API_BASE}/views`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, projectId })
    });
  } catch {
    // Non-blocking analytics call
  }
}

export async function fetchViewStats(): Promise<{
  totalViews: number;
  projectViews: Record<string, number>;
}> {
  const res = await fetch(`${API_BASE}/views`);
  if (!res.ok) {
    throw new Error("Unable to load analytics");
  }
  return res.json();
}
