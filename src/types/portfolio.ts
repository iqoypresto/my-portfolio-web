export type ProjectId = "archistudio" | "popo-laundry" | "arena-hub";

export type ProjectCategory = "All" | "Freelance" | "Team" | "Full Stack";

export type SkillCategory =
  | "All"
  | "Frontend"
  | "Backend"
  | "Database & Auth"
  | "Tools & Cloud";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  usedIn: ProjectId[];
  detail: string;
}

export interface JourneyItem {
  id: string;
  title: string;
  role: string;
  period: string;
  type: "Freelance" | "Bootcamp" | "Education";
  location?: string;
  imageUrl?: string;
  initials: string;
  accentClass: string;
  highlights: string[];
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  category: Exclude<ProjectCategory, "All">;
  collaboration: string;
  role: string;
  isFeatured?: boolean;
  isPrivate?: boolean;
  imageSrc?: string;
  imageAlt: string;
  galleryImage?: {
    src: string;
    caption: string;
  };
  summary: string;
  problem: string;
  metrics: { label: string; value: string }[];
  stackGroups: { label: string; items: string[] }[];
  topStack: string[];
  highlights: ProjectHighlight[];
  liveUrl?: string;
  repos?: { label: string; url: string }[];
  note?: string;
}

export interface SocialLink {
  id: string;
  title: string;
  handle: string;
  description: string;
  href: string;
}
