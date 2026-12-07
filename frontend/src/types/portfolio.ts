export type VisualTheme =
  | "monolith"
  | "atelier"
  | "eclipse"
  | "wireframe"
  | "typography"
  | "orbital"
  | "lattice"
  | "acoustic"
  | "prism"
  | "arch"
  | "matrix";

export interface BrandConfig {
  preloaderMark: string;
  headerMark: string;
  ownerName: string;
  role: string;
  location: string;
  availability: string;
  year: string;
  email: string;
  phone?: string;
}

export interface HeroConfig {
  kicker: string;
  titleLines: string[];
  subtitle: string;
  portraitUrl?: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface AboutConfig {
  portalLabel: string;
  eyebrow: string;
  headline: string;
  bio: string;
  disciplines: string[];
  stats: StatItem[];
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  timeline: string;
  investment: string;
  description: string;
  deliverables: string[];
}

export interface TimelineMilestone {
  id: string;
  year: string;
  category: "learning" | "experience";
  watermark: string;
  imageUrl?: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export interface TimelineConfig {
  eyebrow: string;
  title: string;
  milestones: TimelineMilestone[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  category?: string;
  year: string;
  role: string;
  client: string;
  stack: string[];
  liveUrl: string;
  visualTheme: VisualTheme;
  summary: string;
  takeaways: string[];
}

export interface SocialItem {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface PortfolioData {
  brand: BrandConfig;
  hero: HeroConfig;
  about: AboutConfig;
  services: ServiceItem[];
  timeline: TimelineConfig;
  landingPages: ProjectItem[];
  works: ProjectItem[];
  socials: SocialItem[];
}

export interface ContactPayload {
  name: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  website?: string;
}
