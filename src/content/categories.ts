export type WorkCategory = "software" | "marketing" | "ai" | "design" | "business";

export const workFilters: { value: WorkCategory; label: string }[] = [
  { value: "software", label: "Software" },
  { value: "marketing", label: "Marketing" },
  { value: "ai", label: "AI Agents" },
  { value: "design", label: "Design" },
];

export const categoryLabels: Record<WorkCategory, string> = {
  software: "Software",
  marketing: "Marketing",
  ai: "AI Agents",
  design: "Design",
  business: "Business & Compliance",
};
