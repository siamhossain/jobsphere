import { FileCheck2, Search, UserPlus } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";

const steps = [
  {
    icon: UserPlus,
    title: "Create your free account",
    text: "Sign up in under a minute. All you need is your name, email and a password.",
  },
  {
    icon: Search,
    title: "Search and filter",
    text: "Look for roles by keyword, category or city and open any job to read the full description.",
  },
  {
    icon: FileCheck2,
    title: "Apply in minutes",
    text: "Send your resume link and a short note straight to the hiring team from the job page.",
  },
];

export default function HowItWorks() {
  return (
    <Section>
      <SectionHeader align="center" title="How JobSphere works" description="Three steps from browsing to applying." />
      <ol className="relative grid gap-5 md:grid-cols-3">
        {/* Connecting line behind the icons on wide screens */}
        <span
          className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block"
          aria-hidden
        />
        {steps.map((step) => (
          <li
            key={step.title}
            className="relative flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-7 text-center"
          >
            <span className="flex size-16 items-center justify-center rounded-2xl border border-primary/30 bg-forest-950 text-primary">
              <step.icon className="size-7" aria-hidden />
            </span>
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
