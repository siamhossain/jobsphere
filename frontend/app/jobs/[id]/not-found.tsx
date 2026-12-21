import { SearchX } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { EmptyState } from "@/components/shared/EmptyState";

export default function JobNotFound() {
  return (
    <Container className="py-16 pt-[136px] md:py-24 md:pt-[168px]">
      <EmptyState
        icon={SearchX}
        title="This job isn't available"
        description="It may have been filled or removed. There are plenty of other open roles."
        action={{ label: "Browse all jobs", href: "/jobs" }}
      />
    </Container>
  );
}
