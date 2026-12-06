export interface ThemeConfig {
  colorScheme: "dark" | "light";
  bgBase: string;
  surface: string;
  surfaceHover: string;
  surfaceElevated: string;
  accent: string;
  accentHover: string;
  accentText: string;
  textPrimary: string;
  textMuted: string;
  badgeSuccess: string;
  borderSubtle: string;
}

export const themeConfig: ThemeConfig = {
  colorScheme: "light",
  bgBase: "#FFFFFF",
  surface: "#F8FAFC",
  surfaceHover: "#F1F5F9",
  surfaceElevated: "#FFFFFF",
  accent: "#047857",
  accentHover: "#065F46",
  accentText: "#FFFFFF",
  textPrimary: "#0F172A",
  textMuted: "#475569",
  badgeSuccess: "#047857",
  borderSubtle: "#E2E8F0",
};

export function getThemeCssVars(): Record<string, string> {
  return {
    "--theme-bg": themeConfig.bgBase,
    "--theme-surface": themeConfig.surface,
    "--theme-surface-hover": themeConfig.surfaceHover,
    "--theme-surface-elevated": themeConfig.surfaceElevated,
    "--theme-accent": themeConfig.accent,
    "--theme-accent-hover": themeConfig.accentHover,
    "--theme-accent-text": themeConfig.accentText,
    "--theme-text": themeConfig.textPrimary,
    "--theme-muted": themeConfig.textMuted,
    "--theme-badge": themeConfig.badgeSuccess,
    "--theme-border": themeConfig.borderSubtle,
  };
}
