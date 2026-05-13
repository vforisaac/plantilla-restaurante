import type { CSSProperties } from "react";
import type { ThemeConfig } from "@/types/business";

export const getThemeVariables = (theme: ThemeConfig): CSSProperties => {
  return {
    "--color-background": theme.background,
    "--color-background-gradient-to": theme.backgroundGradientTo,
    "--color-panel": theme.panel,
    "--color-panel-strong": theme.panelStrong,
    "--color-text": theme.text,
    "--color-muted-text": theme.mutedText,
    "--color-primary": theme.primary,
    "--color-primary-foreground": theme.primaryForeground,
    "--color-secondary": theme.secondary,
    "--color-secondary-foreground": theme.secondaryForeground,
    "--color-border": theme.border,
    "--color-glow": theme.glow,
    "--color-whatsapp": theme.whatsapp,
    "--color-whatsapp-foreground": theme.whatsappForeground
  } as CSSProperties;
};
