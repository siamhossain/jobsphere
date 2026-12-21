import { Container } from "@/components/shared/Container";
import type { HomeData } from "@/lib/home";

/** Real counts from the job data. Hidden when the API is down. */
export default function StatsStrip({ data }: { data: HomeData | null }) {
  if (!data || data.totalJobs === 0) return null;

  const stats = [
    { value: data.totalJobs, label: "Open jobs", highlight: true },
    { value: data.companies.length, label: "Hiring companies" },
    { value: data.categories.length, label: "Job categories" },
    { value: data.cityCount, label: "Cities" },
  ];

  return (
    <section aria-label="JobSphere in numbers" className="border-y border-border bg-surface">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={[
              "flex flex-col gap-1 py-7 sm:py-9",
              i % 2 === 1 ? "border-l border-border pl-6 sm:pl-10" : "",
              i >= 2 ? "border-t border-border lg:border-t-0" : "",
              i === 2 ? "lg:border-l lg:pl-10" : "",
            ].join(" ")}
          >
            <span className={`font-heading text-4xl font-bold md:text-5xl ${stat.highlight ? "text-primary" : "text-foreground"}`}>
              {stat.value}
            </span>
            <span className="text-sm text-muted-foreground md:text-base">{stat.label}</span>
          </div>
        ))}
      </Container>
    </section>
  );
}
