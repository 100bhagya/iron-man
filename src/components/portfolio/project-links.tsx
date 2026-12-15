import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";

import { GitHubIcon } from "@/components/icons/social-icons";
import type { Project } from "@/types/project";

const linkClass =
  "inline-flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-80";

interface ProjectLinksProps {
  project: Project;
  /** Hide the case study link, e.g. on the case study page itself. */
  hideCaseStudy?: boolean;
}

/** Case study, live demo and code links for a project. */
export function ProjectLinks({ project, hideCaseStudy = false }: ProjectLinksProps) {
  const { demo, code } = project.links;

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.caseStudy && !hideCaseStudy && (
        <Link href={`/projects/${project.id}`} className={`${linkClass} text-primary`}>
          Case study
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}

      {demo && <DemoLink href={demo} />}

      {code && (
        <Link
          href={code}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} text-muted-foreground hover:text-foreground`}
        >
          <GitHubIcon className="size-4" />
          Code
        </Link>
      )}
    </div>
  );
}

function DemoLink({ href }: { href: string }) {
  const className = `${linkClass} text-primary`;

  // "#ask-ai" opens the assistant widget. A plain <a> fires the native
  // hashchange event the widget listens for; next/link would not.
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        <Play className="size-4" aria-hidden />
        Try it now
      </a>
    );
  }

  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      <Play className="size-4" aria-hidden />
      Live demo
      {external && <ArrowUpRight className="size-4" aria-hidden />}
    </Link>
  );
}
