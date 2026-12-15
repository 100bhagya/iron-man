import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { profileConfig } from "@/config/profile";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/hero-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Readability overlays */}
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-12 lg:px-8 lg:pt-28">
        <HeroPhoto />

        <div className="max-w-3xl space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-background/50 px-3 py-1 text-xs font-medium text-emerald-700 backdrop-blur-sm dark:text-emerald-300">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {siteConfig.availability}
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            I build backend systems that{" "}
            <span className="text-primary">scale</span> — and the AI
            products on top of them.
          </h1>

          <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {siteConfig.introduction}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="#projects" className={cn(buttonVariants(), "gap-2")}>
              View projects
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={siteConfig.links.resume}
              download
              className={cn(
                buttonVariants({ variant: "outline" }),
                "gap-2 border-border/80 bg-background/40 backdrop-blur-sm"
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

function HeroPhoto() {
  const { photo, initials } = profileConfig;

  return (
    <div className="relative size-28 shrink-0 sm:size-36 lg:size-72 xl:size-80">
      {/* Glow behind the photo */}
      <div
        aria-hidden
        className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,var(--glow-soft),transparent_70%)] blur-xl"
      />
      <div className="relative size-full overflow-hidden rounded-full border-2 border-primary/40 bg-card">
        {photo ? (
          <Image
            src={photo}
            alt={`Photo of ${siteConfig.name}`}
            fill
            priority
            sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 18rem, 9rem"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="flex size-full items-center justify-center text-4xl font-semibold tracking-tight text-primary lg:text-7xl"
          >
            {initials}
          </div>
        )}
      </div>
    </div>
  );
}
