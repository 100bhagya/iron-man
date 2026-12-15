import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ArchitectureStage } from "@/types/project";

interface PipelineDiagramProps {
  stages: ArchitectureStage[];
  /** Compact: stage names only, for card previews. */
  compact?: boolean;
}

export function PipelineDiagram({ stages, compact = false }: PipelineDiagramProps) {
  return (
    <ol
      aria-label="Architecture"
      className={cn(
        "flex flex-wrap items-stretch",
        compact ? "gap-1.5" : "gap-2"
      )}
    >
      {stages.map((stage, index) => (
        <li key={stage.name} className="flex items-center gap-1.5">
          <div
            className={cn(
              "rounded-lg border border-primary/30 bg-primary/10",
              compact ? "px-2 py-1" : "px-3 py-2"
            )}
          >
            <p
              className={cn(
                "font-mono font-medium text-primary",
                compact ? "text-[11px]" : "text-sm"
              )}
            >
              <span className="text-primary/60">{index + 1}.</span> {stage.name}
            </p>
            {!compact && (
              <p className="mt-0.5 max-w-44 text-xs text-muted-foreground">
                {stage.detail}
              </p>
            )}
          </div>
          {index < stages.length - 1 && (
            <ArrowRight
              className="size-3.5 shrink-0 text-muted-foreground/60"
              aria-hidden
            />
          )}
        </li>
      ))}
    </ol>
  );
}
