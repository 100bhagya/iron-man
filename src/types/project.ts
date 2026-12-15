export type ProjectStatus = "shipped" | "in-progress" | "experiment";

export interface ProjectLinks {
  /**
   * Live demo: an internal route ("/deep-research"), an external URL, or
   * "#ask-ai" to open the AI assistant widget.
   */
  demo?: string;
  /** Source code repository. */
  code?: string;
}

export interface ArchitectureStage {
  name: string;
  detail: string;
}

export interface CaseStudyPoint {
  title: string;
  detail: string;
}

export interface CaseStudy {
  /** Opening paragraphs: the problem and why it matters. */
  problem: string[];
  decisions: CaseStudyPoint[];
  leadership: string[];
}

export interface Project {
  id: string;
  title: string;
  /** Where the project comes from, e.g. "Hexalog · Work" or "Side project". */
  context: string;
  description: string;
  /** 2–3 concrete points shown on the card. */
  highlights: string[];
  tags: string[];
  links: ProjectLinks;
  /** Main components or pipeline stages, drawn as a flow diagram. */
  architecture: ArchitectureStage[];
  /** Screenshot path under /public; shown on the card instead of the diagram. */
  image?: string;
  /** Featured projects get full cards; the rest go under "Other projects". */
  featured: boolean;
  status: ProjectStatus;
  /** When present, the project gets a page at /projects/[id]. */
  caseStudy?: CaseStudy;
}
