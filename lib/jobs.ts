export const CATEGORIES = ["Growth", "Brand", "Content", "Performance", "Product"] as const;
export const LEVELS = ["Internship", "Fresher", "1–3 yrs", "3+ yrs"] as const;
export const COLORS = ["#3b4cff", "#c4245c", "#0b7a8a", "#8a6a00", "#a3401c", "#5b3fd6"];

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  salary: string;
  category: (typeof CATEGORIES)[number];
  level: (typeof LEVELS)[number];
  description: string;
  apply_url: string;
  color: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

export function ago(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m`;
  if (s < 86400) return `${Math.round(s / 3600)}h`;
  return `${Math.round(s / 86400)}d`;
}
