import {
  Briefcase,
  ChartLine,
  Code,
  Database,
  GraduationCap,
  Headset,
  HeartPulse,
  Layers,
  Megaphone,
  Palette,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

/** Keyword → icon. The first keyword found in the category name wins. */
const rules: [string[], LucideIcon][] = [
  [["develop", "engineer", "software", "frontend", "backend", "devops", "it"], Code],
  [["design", "ui", "ux", "creative"], Palette],
  [["market", "seo", "content", "brand"], Megaphone],
  [["financ", "account", "bank"], ChartLine],
  [["data", "analytic", "ai", "machine"], Database],
  [["health", "medic", "nurs", "care"], HeartPulse],
  [["support", "customer", "service"], Headset],
  [["educat", "teach", "train"], GraduationCap],
  [["secur", "legal", "complian"], ShieldCheck],
  [["logistic", "supply", "transport", "operation"], Truck],
  [["sales", "business", "manage"], Briefcase],
];

export function categoryIcon(name: string): LucideIcon {
  const words = name.toLowerCase().split(/[^a-z]+/);
  for (const [keywords, icon] of rules) {
    if (words.some((word) => keywords.some((k) => word.startsWith(k)))) return icon;
  }
  return Layers;
}

export const categoryHref = (name: string) => `/jobs?category=${encodeURIComponent(name)}`;
