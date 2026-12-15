/** Content for the hero photo and the About, Skills and Contact sections. */
export const profileConfig = {
  /**
   * Hero photo: a path under /public, e.g. "/profile.jpg". While null, the
   * hero shows an initials avatar instead.
   */
  photo: "/profile.jpg" as string | null,
  initials: "SG",

  /** Each string is one paragraph. */
  bio: [
    "I'm a backend engineer at heart. Over six years I've built distributed systems at Deskera, Expedia and now Hexalog, where I lead the architecture of Pulse ADP, an AI platform that reads business documents so people don't have to.",
    "I see AI as a new layer of the backend, not a separate job: the same pipelines, queues and data models, with LLMs as one more component that needs validation, fallbacks and a human in the loop.",
    "I've also been on the founder side. As co-founder and CTO of My Analytics School, I led a team of 8+ engineers and shipped a product to 500+ learners. Building a company of my own again is the long-term plan.",
  ],

  stats: [
    { value: "6 yrs", label: "building backend systems" },
    { value: "$10M+", label: "ad revenue served by my reporting platform" },
    { value: "50%", label: "latency cut by moving Trino to Spark" },
    { value: "500+", label: "users on the LMS I built as CTO" },
  ],

  education: {
    school: "Indian Institute of Technology (BHU)",
    degree: "Bachelor's in Chemical Engineering",
    grade: "CGPA 8.20/10",
  },

  beyondWork: [
    {
      title: "Chess",
      detail: "2000+ rapid on Chess.com (peak 2042), top 0.2% globally",
      href: "/writing/chess-and-software-engineering",
    },
    {
      title: "Volleyball",
      detail: "Gold (2018) and Silver (2019) at Spardha, IIT (BHU)",
    },
  ],

  skills: [
    {
      group: "Languages",
      items: ["Java", "Kotlin", "Python", "SQL", "JavaScript", "TypeScript", "C++"],
    },
    {
      group: "Backend & distributed systems",
      items: ["Spring Boot", "REST APIs", "Microservices", "Kafka", "Temporal"],
    },
    {
      group: "Data",
      items: ["Apache Spark", "Trino", "Hive", "Cassandra", "PostgreSQL"],
    },
    {
      group: "AI",
      items: ["LLMs", "RAG", "LangChain", "AI agents", "Vector stores", "Human-in-the-loop review"],
    },
    {
      group: "Cloud & DevOps",
      items: ["AWS (ECS/Fargate, S3, RDS)", "Docker", "Kubernetes", "CI/CD"],
    },
    {
      group: "Frontend",
      items: ["React", "Next.js", "Tailwind CSS"],
    },
  ],

  contact: {
    title: "Let's talk",
    description:
      "I'm open to conversations about backend and AI engineering, remote or in Bangalore or Gurugram. Email is the fastest way to reach me.",
  },
} as const;
