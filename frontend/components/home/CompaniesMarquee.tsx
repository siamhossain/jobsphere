import { CompanyLogo } from "@/components/jobs/CompanyLogo";

/** Scrolling strip of the companies that have jobs on JobSphere right now. */
export default function CompaniesMarquee({ companies }: { companies: string[] }) {
  if (companies.length < 4) return null;

  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {companies.map((company) => (
        <li key={company} className="flex items-center gap-3 whitespace-nowrap">
          <CompanyLogo company={company} size="sm" />
          <span className="font-heading text-lg font-semibold text-foreground/80">{company}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Companies hiring on JobSphere" className="border-b border-border py-10">
      <p className="mb-6 text-center text-sm font-medium text-muted-foreground">Companies hiring on JobSphere</p>
      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
