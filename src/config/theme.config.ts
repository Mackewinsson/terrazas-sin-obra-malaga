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
  colorScheme: "dark",
  bgBase: "#090D12",
  surface: "#111822",
  surfaceHover: "#182230",
  surfaceElevated: "#1E293B",
  accent: "#10B981",
  accentHover: "#059669",
  accentText: "#06281E",
  textPrimary: "#F8FAFC",
  textMuted: "#94A3B8",
  badgeSuccess: "#6EE7B7",
  borderSubtle: "rgba(255,255,255,0.10)",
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
