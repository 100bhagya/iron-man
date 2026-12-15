import Image from "next/image";

import { PipelineDiagram } from "@/components/portfolio/pipeline-diagram";
import { ProjectLinks } from "@/components/portfolio/project-links";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/types/project";

const statusLabels: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In Progress",
  experiment: "Experiment",
};

const statusStyles: Record<ProjectStatus, string> = {
  shipped: "border-primary/40 bg-primary/10 text-primary",
  "in-progress":
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  experiment: "border-muted-foreground/30 bg-muted text-muted-foreground",
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "h-full transition-shadow hover:ring-primary/40",
        hasVisual(project) && "pt-0"
      )}
    >
      <ProjectVisual project={project} />

      <CardHeader>
        <p className="text-xs font-medium text-muted-foreground">
          {project.context}
        </p>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg">{project.title}</CardTitle>
          <Badge
            variant="outline"
            className={cn("shrink-0 text-xs", statusStyles[project.status])}
          >
            {statusLabels[project.status]}
          </Badge>
        </div>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        {project.highlights.length > 0 && (
          <ul className="ml-4 list-disc space-y-1 text-sm text-muted-foreground marker:text-primary/60">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary" className="font-mono text-xs">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="border-t border-border/60 bg-transparent">
        <ProjectLinks project={project} />
      </CardFooter>
    </Card>
  );
}

function hasVisual(project: Project) {
  return Boolean(project.image || project.architecture.length > 0);
}

/** Screenshot if there is one, otherwise the architecture diagram. */
function ProjectVisual({ project }: ProjectCardProps) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border/60 bg-muted">
        <Image
          src={project.image}
          alt={`Preview of ${project.title}`}
          fill
          sizes="(min-width: 640px) 36rem, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }

  if (project.architecture.length > 0) {
    return (
      <div className="flex aspect-[16/9] items-center border-b border-border/60 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,var(--glow-soft),transparent)] px-6">
        <PipelineDiagram stages={project.architecture} compact />
      </div>
    );
  }

  return null;
}
