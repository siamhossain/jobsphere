import { EmptyState } from "@/components/shared/EmptyState";

export default function EditJobNotFound() {
  return (
    <EmptyState
      title="This job doesn't exist"
      description="It may have been deleted. Go back to the dashboard to see every job."
      action={{ label: "Back to dashboard", href: "/admin" }}
    />
  );
}
