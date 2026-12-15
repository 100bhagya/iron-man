import projectsData from "@/data/projects.json";

import type { Project } from "@/types/project";

const projects = projectsData as Project[];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getOtherProjects(): Project[] {
  return projects.filter((project) => !project.featured);
}

export function getCaseStudyProjects(): Project[] {
  return projects.filter((project) => project.caseStudy);
}

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
