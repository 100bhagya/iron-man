export const siteConfig = {
  name: "Saubhagya Gaurav",
  tagline: "Senior Software Engineer · Backend & AI",
  /** Used in the default page title. */
  role: "Backend & AI Engineer",
  description:
    "Saubhagya Gaurav: Senior Software Engineer with 6 years building scalable backend systems (Java, Spring Boot, Kafka, Temporal, Spark) and production AI platforms with LLMs, agents and RAG. Ex co-founder & CTO. IIT (BHU).",
  availability: "Open to conversations · Remote / Bangalore / Gurugram",
  introduction:
    "I'm Saubhagya, a software engineer with 6 years of experience building distributed systems in Java, Kotlin and Python. At Hexalog, I architected Pulse ADP, an AI platform that turns any business document into validated data, from client onboarding and KYC to customs. Before that, I built the reporting pipelines behind a $10M+ ads business at Expedia, and as co-founder & CTO of My Analytics School I took a learning platform from zero to 500+ users. Ask the assistant in the corner anything about my work.",
  author: "Saubhagya Gaurav",
  links: {
    github: "https://github.com/100bhagya",
    linkedin: "https://linkedin.com/in/saubhagya-gaurav",
    email: "mailto:gauravsaubhagya3@gmail.com",
    resume: "/Saubhagya-Gaurav-Resume.pdf",
  },
} as const;

export const mainNav = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Writing", href: "/#writing" },
  { label: "Deep Research", href: "/deep-research" },
  { label: "Contact", href: "/#contact" },
] as const;
