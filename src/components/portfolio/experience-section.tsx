import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/portfolio/section";
import { Badge } from "@/components/ui/badge";
import { getExperience } from "@/lib/experience";
import type { ExperienceEntry } from "@/types/experience";

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const current = entry.end === "Present";

  return (
    <li className="relative pl-8 sm:pl-10">
      {/* Timeline dot */}
      <span
        aria-hidden
        className={
          current
            ? "absolute top-1.5 left-0 size-3.5 -translate-x-1/2 rounded-full border-2 border-primary bg-primary"
            : "absolute top-1.5 left-0 size-3.5 -translate-x-1/2 rounded-full border-2 border-primary/60 bg-background"
        }
      />

      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold tracking-tight">
          {entry.role}{" "}
          <span className="text-muted-foreground">·</span>{" "}
          {entry.href ? (
            <Link
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-primary transition-opacity hover:opacity-80"
            >
              {entry.company}
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          ) : (
            <span className="text-primary">{entry.company}</span>
          )}
        </h3>
        <p className="shrink-0 text-sm text-muted-foreground tabular-nums">
          {entry.start} – {entry.end} · {entry.location}
        </p>
      </div>

      <ul className="mt-3 ml-4 list-disc space-y-2 text-muted-foreground marker:text-primary/60">
        {entry.highlights.map((highlight) => (
          <li key={highlight.slice(0, 40)} className="pl-1 leading-relaxed">
            {highlight}
          </li>
        ))}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {entry.tech.map((tech) => (
          <li key={tech}>
            <Badge variant="secondary" className="font-mono text-xs">
              {tech}
            </Badge>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function ExperienceSection() {
  const { roles, ventures } = getExperience();

  return (
    <Section id="experience" title="Experience">
      <ol className="ml-1.5 space-y-12 border-l border-border">
        {roles.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </ol>

      <div className="mt-16">
        <h3 className="mb-2 text-xl font-semibold tracking-tight">Ventures</h3>
        <p className="mb-8 max-w-2xl text-muted-foreground">
          Companies I&apos;ve built outside my employment.
        </p>
        <ol className="ml-1.5 space-y-12 border-l border-border">
          {ventures.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
