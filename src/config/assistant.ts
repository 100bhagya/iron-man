export const assistantConfig = {
  embedUrl: "https://saubhagyag-ai-assistant.hf.space",
  title: "AI Assistant",
  subtitle: "Ask about my background",
  hintTitle: "Ask my AI about me",
  hintSubtitle: "Experience, projects, skills — just ask.",
  panelWidthPx: 380,
  panelHeightPx: 560,
  /**
   * Once per session, after this delay: screens at least `autoOpenMinWidthPx`
   * wide get the full chat panel; smaller screens get the hint bubble.
   * Both play the bell.
   */
  introDelayMs: 5_000,
  autoOpenMinWidthPx: 1024,
  introSessionKey: "assistant-intro-shown",
} as const;
