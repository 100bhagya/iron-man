import experienceData from "@/data/experience.json";

import type { ExperienceData } from "@/types/experience";

const data = experienceData as ExperienceData;

export function getExperience(): ExperienceData {
  return data;
}
