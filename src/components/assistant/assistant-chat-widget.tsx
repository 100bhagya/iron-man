"use client";

import { Loader2, MessageCircle, Sparkles, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import { assistantConfig } from "@/config/assistant";
import { playSoftBell, unlockAudio } from "@/lib/play-soft-bell";
import { cn } from "@/lib/utils";

const ASK_AI_HASH = "#ask-ai";

export function AssistantChatWidget() {
  const [open, setOpen] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const userInteractedRef = useRef(false);

  const openAssistant = useCallback(() => {
    userInteractedRef.current = true;
    unlockAudio();
    setHintVisible(false);
    setOpen(true);
    requestAnimationFrame(() => playSoftBell());
  }, []);

  const close = useCallback(() => {
    userInteractedRef.current = true;
    setOpen(false);
  }, []);

  const toggle = useCallback(() => {
    if (open) close();
    else openAssistant();
  }, [open, close, openAssistant]);

  const dismissHint = useCallback(() => {
    userInteractedRef.current = true;
    setHintVisible(false);
  }, []);

  useEffect(() => {
    const onInteract = () => unlockAudio();
    window.addEventListener("pointerdown", onInteract, { passive: true });
    window.addEventListener("keydown", onInteract);
    window.addEventListener("scroll", onInteract, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("scroll", onInteract);
    };
  }, []);

  // Links to "#ask-ai" (e.g. the project card's "Try it now") open the chat.
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash !== ASK_AI_HASH) return;
      const { pathname, search } = window.location;
      window.history.replaceState(null, "", pathname + search);
      openAssistant();
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [openAssistant]);

  // Once per session: open the full panel on large screens, where it only
  // covers a corner; show a small hint bubble on smaller screens, where the
  // panel would hide the page. The bell plays either way.
  useEffect(() => {
    if (sessionStorage.getItem(assistantConfig.introSessionKey) === "true") {
      return;
    }

    const timer = window.setTimeout(() => {
      if (userInteractedRef.current) return;

      sessionStorage.setItem(assistantConfig.introSessionKey, "true");
      const isLargeScreen = window.matchMedia(
        `(min-width: ${assistantConfig.autoOpenMinWidthPx}px)`
      ).matches;

      if (isLargeScreen) {
        unlockAudio();
        setOpen(true);
      } else {
        setHintVisible(true);
      }
      requestAnimationFrame(() => playSoftBell());
    }, assistantConfig.introDelayMs);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open && !hintVisible) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (open) close();
      else dismissHint();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, hintVisible, close, dismissHint]);

  const panelStyle = {
    "--assistant-width": `${assistantConfig.panelWidthPx}px`,
    "--assistant-height": `${assistantConfig.panelHeightPx}px`,
  } as CSSProperties;

  return (
    <div
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
      data-assistant-widget
    >
      <div
        role="dialog"
        aria-label={assistantConfig.title}
        aria-hidden={!open}
        className={cn(
          "origin-bottom-right w-[min(var(--assistant-width),calc(100vw-2rem))] transition-all duration-300 ease-out",
          open
            ? "pointer-events-auto scale-100 opacity-100"
            : "hidden scale-95 opacity-0"
        )}
        style={panelStyle}
      >
        <div
          className={cn(
            "flex flex-col overflow-hidden rounded-2xl border border-primary/25",
            "bg-card/95 shadow-2xl shadow-black/40 backdrop-blur-md"
          )}
        >
          <header className="flex items-center justify-between gap-2 border-b border-border/60 px-3 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <Sparkles className="size-3.5" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold leading-tight">
                  {assistantConfig.title}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {assistantConfig.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
              aria-label="Close chat"
            >
              <X className="size-4" aria-hidden />
            </button>
          </header>

          {/* Shorter on phones so the page stays visible behind the chat. */}
          <div className="relative h-[min(var(--assistant-height),65dvh)] sm:h-[min(var(--assistant-height),calc(100dvh-7rem))]">
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background px-6 text-center">
                <Loader2
                  className="size-5 animate-spin text-primary"
                  aria-hidden
                />
                <p className="text-sm text-muted-foreground">
                  Waking up the assistant… this can take up to a minute on the
                  first visit.
                </p>
              </div>
            )}
            <iframe
              src={assistantConfig.embedUrl}
              title={assistantConfig.title}
              className="size-full border-0 bg-background"
              allow="microphone"
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
            />
          </div>
        </div>
      </div>

      {hintVisible && !open && (
        <div
          role="status"
          className="pointer-events-auto relative max-w-[min(18rem,calc(100vw-2rem))] animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
          <button
            type="button"
            onClick={openAssistant}
            className={cn(
              "flex w-full items-start gap-3 rounded-2xl rounded-br-sm border border-primary/30 bg-card/95 py-3 pr-9 pl-3 text-left",
              "shadow-xl shadow-black/30 backdrop-blur-md transition-colors hover:border-primary/50",
              "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            )}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
              <Sparkles className="size-4" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-tight">
                {assistantConfig.hintTitle}
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {assistantConfig.hintSubtitle}
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={dismissHint}
            className="absolute top-1.5 right-1.5 inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
            aria-label="Dismiss hint"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
        aria-expanded={open}
        className={cn(
          "pointer-events-auto relative flex size-14 items-center justify-center rounded-full",
          "border border-primary/40 bg-primary text-primary-foreground",
          "shadow-[0_0_32px_-6px_var(--glow)] transition-all",
          "hover:scale-105",
          "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          open && "bg-card text-primary hover:bg-card"
        )}
      >
        {open ? (
          <X className="size-6" aria-hidden />
        ) : (
          <>
            <MessageCircle className="size-6" aria-hidden />
            <span
              className="absolute top-1 right-1 size-2.5 rounded-full bg-primary-foreground ring-2 ring-primary"
              aria-hidden
            />
          </>
        )}
      </button>
    </div>
  );
}
