import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CategoryGrid } from "@/components/home/Categories/CategoryGrid";
import type { CategoryCount } from "@/lib/home";

export default function CategorySection({ categories }: { categories: CategoryCount[] }) {
  if (categories.length === 0) return null;

  return (
    <Section>
      <SectionHeader
        title="Browse by category"
        description="Jump straight to the kind of work you do best."
        action={{ label: "All jobs", href: "/jobs" }}
      />
      <CategoryGrid categories={categories} />
    </Section>
  );
}
