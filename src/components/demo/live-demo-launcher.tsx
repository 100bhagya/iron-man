"use client";

import { Loader2, Play } from "lucide-react";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LiveDemoLauncherProps {
  src: string;
  title: string;
  /** Short line shown on the launch card, above the button. */
  description: string;
  allow?: string;
}

/**
 * Shows a launch card first and loads the embedded demo only on click.
 * Hosted demos (e.g. Hugging Face Spaces) sleep when idle, so a visitor
 * gets a clear "waking up" state instead of a raw "Space is sleeping" page.
 */
export function LiveDemoLauncher({
  src,
  title,
  description,
  allow,
}: LiveDemoLauncherProps) {
  const [launched, setLaunched] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/50 shadow-[0_0_40px_-12px_var(--glow-soft)]">
      {launched ? (
        <>
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background px-6 text-center">
              <Loader2 className="size-6 animate-spin text-primary" aria-hidden />
              <p className="max-w-sm text-sm text-muted-foreground">
                Waking up the demo… this can take up to a minute if it has
                been idle.
              </p>
            </div>
          )}
          <iframe
            src={src}
            title={title}
            className="h-[min(80vh,900px)] w-full border-0"
            allow={allow}
            onLoad={() => setLoaded(true)}
          />
        </>
      ) : (
        <div className="flex h-[min(60vh,520px)] flex-col items-center justify-center gap-5 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,var(--glow-soft),transparent)] px-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_32px_-8px_var(--glow)]">
            <Play className="size-6" aria-hidden />
          </span>
          <p className="max-w-md text-muted-foreground">{description}</p>
          <button
            type="button"
            onClick={() => setLaunched(true)}
            className={cn(buttonVariants({ size: "lg" }), "gap-2 px-4")}
          >
            <Play className="size-4" aria-hidden />
            Launch live demo
          </button>
          <p className="text-xs text-muted-foreground/80">
            Hosted on Hugging Face Spaces. First load may take up to a minute.
          </p>
        </div>
      )}
    </div>
  );
}
