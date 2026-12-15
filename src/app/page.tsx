import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AssistantChatWidget } from "@/components/assistant/assistant-chat-widget";
import { AboutSection } from "@/components/portfolio/about-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { ProjectGrid } from "@/components/portfolio/project-grid";
import { Section } from "@/components/portfolio/section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { WritingGrid } from "@/components/writing/writing-grid";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { getFeaturedProjects, getOtherProjects } from "@/lib/projects";
import { getLatestWritingPosts } from "@/lib/writing";

function SectionDivider() {
  return <Separator className="mx-auto max-w-6xl opacity-40" />;
}

export default function HomePage() {
  const latestPosts = getLatestWritingPosts(3);

  return (
    <>
      <HeroSection />

      <AboutSection />
      <SectionDivider />

      <ExperienceSection />
      <SectionDivider />

      <Section id="projects" title="Featured work">
        <ProjectGrid
          featured={getFeaturedProjects()}
          other={getOtherProjects()}
        />
      </Section>
      <SectionDivider />

      <SkillsSection />
      <SectionDivider />

      <Section
        id="writing"
        title="Writing"
        description="Thoughts on software, product, and building things. Cross-posted from LinkedIn and Medium."
        action={
          <Link
            href="/writing"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "shrink-0 gap-2 border-border/80"
            )}
          >
            All posts
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      >
        <WritingGrid posts={latestPosts} />
      </Section>

      <ContactSection />

      <AssistantChatWidget />
    </>
  );
}
