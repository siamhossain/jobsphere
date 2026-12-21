import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import FeaturedJobCards from "@/components/home/Featured/FeaturedJobCards";

export default function FeaturedSection() {
  return (
    <Section tone="surface">
      <SectionHeader
        eyebrow="Hand-picked"
        title="Featured jobs"
        description="Standout roles from teams that are actively hiring."
        action={{ label: "See all featured", href: "/jobs/featured" }}
      />
      <FeaturedJobCards limit={4} />
    </Section>
  );
}
