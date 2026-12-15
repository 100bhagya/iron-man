import { Section } from "@/components/portfolio/section";
import { Badge } from "@/components/ui/badge";
import { profileConfig } from "@/config/profile";

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profileConfig.skills.map((skill) => (
          <div
            key={skill.group}
            className="rounded-xl border border-border/60 bg-card/50 p-5"
          >
            <dt className="text-sm font-medium">{skill.group}</dt>
            <dd className="mt-3">
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <li key={item}>
                    <Badge variant="secondary" className="font-mono text-xs">
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
