import Link from "next/link";
import { Download, Mail } from "lucide-react";

import { LinkedInIcon } from "@/components/icons/social-icons";
import { buttonVariants } from "@/components/ui/button";
import { profileConfig } from "@/config/profile";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const { title, description } = profileConfig.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-card/60 px-6 py-12 text-center sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,var(--glow-soft),transparent)]"
        />
        <div className="relative space-y-4">
          <h2
            id="contact-heading"
            className="text-2xl font-semibold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground sm:text-lg">
            {description}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Link
              href={siteConfig.links.email}
              className={cn(buttonVariants({ size: "lg" }), "gap-2 px-4")}
            >
              <Mail className="size-4" aria-hidden />
              Email me
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "gap-2 px-4"
              )}
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </Link>
            <a
              href={siteConfig.links.resume}
              download
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "gap-2 px-4"
              )}
            >
              <Download className="size-4" aria-hidden />
              Download resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
