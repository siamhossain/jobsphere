import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import LatestJobCards from "@/components/home/Latest/LatestJobCards";

export default function LatestSection() {
  return (
    <Section>
      <SectionHeader
        title="Latest jobs"
        description="Fresh openings, newest first."
        action={{ label: "Show all jobs", href: "/jobs/latest" }}
      />
      <LatestJobCards limit={8} />
    </Section>
  );
}
