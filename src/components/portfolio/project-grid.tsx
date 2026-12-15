import Link from "next/link";

import { GitHubIcon } from "@/components/icons/social-icons";
import { ProjectCard } from "@/components/portfolio/project-card";
import type { Project } from "@/types/project";

interface ProjectGridProps {
  featured: Project[];
  other: Project[];
}

export function ProjectGrid({ featured, other }: ProjectGridProps) {
  return (
    <>
      <ul className="grid gap-6 md:grid-cols-2">
        {featured.map((project) => (
          <li key={project.id} className="min-h-0">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      {other.length > 0 && (
        <div className="mt-14">
          <h3 className="mb-4 text-lg font-semibold tracking-tight">
            Other projects
          </h3>
          <ul className="divide-y divide-border/60 rounded-xl border border-border/60">
            {other.map((project) => (
              <li
                key={project.id}
                className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="font-medium">{project.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground/80">
                    {project.tags.join(" · ")}
                  </p>
                </div>
                {project.links.code && (
                  <Link
                    href={project.links.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <GitHubIcon className="size-4" />
                    Code
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
