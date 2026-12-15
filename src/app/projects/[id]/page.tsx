import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { PipelineDiagram } from "@/components/portfolio/pipeline-diagram";
import { ProjectLinks } from "@/components/portfolio/project-links";
import { Badge } from "@/components/ui/badge";
import { getCaseStudyProjects, getProject } from "@/lib/projects";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getCaseStudyProjects().map((project) => ({ id: project.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  return {
    title: `${project.title} case study`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project?.caseStudy) notFound();

  const { problem, decisions, leadership } = project.caseStudy;

  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/#projects"
        className="mb-10 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All projects
      </Link>

      <header className="space-y-4">
        <p className="text-sm font-medium text-primary">{project.context}</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="text-lg text-muted-foreground">{project.description}</p>
        <ul className="flex flex-wrap gap-2 pt-1" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary" className="font-mono text-xs">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} hideCaseStudy />
      </header>

      <CaseStudySection title="The problem">
        <div className="space-y-4 leading-7 text-muted-foreground">
          {problem.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection title="The pipeline">
        <div className="rounded-xl border border-border/60 bg-card/50 p-5 sm:p-6">
          <PipelineDiagram stages={project.architecture} />
        </div>
      </CaseStudySection>

      <CaseStudySection title="Key design decisions">
        <dl className="grid gap-4 sm:grid-cols-2">
          {decisions.map((decision) => (
            <div
              key={decision.title}
              className="rounded-xl border border-border/60 bg-card/50 p-5"
            >
              <dt className="font-medium">{decision.title}</dt>
              <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                {decision.detail}
              </dd>
            </div>
          ))}
        </dl>
      </CaseStudySection>

      <CaseStudySection title="Leadership">
        <ul className="ml-4 list-disc space-y-2 leading-7 text-muted-foreground marker:text-primary/60">
          {leadership.map((item) => (
            <li key={item.slice(0, 32)} className="pl-1">
              {item}
            </li>
          ))}
        </ul>
      </CaseStudySection>
    </article>
  );
}

function CaseStudySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
