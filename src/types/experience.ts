export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  /** Display strings, e.g. "May 2026" and "Present". */
  start: string;
  end: string;
  /** Optional link to the company or product. */
  href?: string;
  highlights: string[];
  tech: string[];
}

export interface ExperienceData {
  roles: ExperienceEntry[];
  ventures: ExperienceEntry[];
}
