import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { Section } from "@/components/portfolio/section";
import { profileConfig } from "@/config/profile";

export function AboutSection() {
  const { bio, stats, education, beyondWork } = profileConfig;

  return (
    <Section id="about" title="About">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
        <div className="space-y-5 text-muted-foreground sm:text-lg sm:leading-8">
          {bio.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border/60 bg-card/50 p-4 text-sm">
            <p className="flex items-center gap-2 font-medium">
              <GraduationCap className="size-4 text-primary" aria-hidden />
              {education.school}
            </p>
            <p className="mt-1 text-muted-foreground">
              {education.degree} · {education.grade}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/50 p-4 text-sm">
            <p className="font-medium">Beyond work</p>
            <ul className="mt-2 space-y-2 text-muted-foreground">
              {beyondWork.map((item) => (
                <li key={item.title}>
                  <span className="text-foreground">{item.title}:</span>{" "}
                  {"href" in item && item.href ? (
                    <Link
                      href={item.href}
                      className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      {item.detail}
                    </Link>
                  ) : (
                    item.detail
                  )}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border/60 bg-card/50 p-5"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight text-primary">
              {stat.value}
            </dd>
            <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
