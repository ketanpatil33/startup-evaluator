export type FintechTheme = ReturnType<typeof getTheme>;

const darkPalette = {
  background: "#000000",
  backgroundSecondary: "#0A0A0A",
  card: "#111111",
  cardElevated: "#181818",
  cardMuted: "#0E0E0E",
  border: "rgba(255, 255, 255, 0.08)",
  borderStrong: "rgba(255, 255, 255, 0.14)",
  text: "#FAFAFA",
  textMuted: "#A1A1AA",
  textSoft: "#D4D4D8",
  accent: "#F5F5F5",
  accentStrong: "#FFFFFF",
  accentSoft: "rgba(255, 255, 255, 0.08)",
  success: "#22C55E",
  successSoft: "rgba(34, 197, 94, 0.14)",
  warning: "#F59E0B",
  warningSoft: "rgba(245, 158, 11, 0.14)",
  danger: "#F43F5E",
  dangerSoft: "rgba(244, 63, 94, 0.14)",
  overlay: "rgba(2, 6, 23, 0.82)",
  input: "#0D0D0D",
  tab: "rgba(12, 12, 12, 0.92)",
  white: "#FFFFFF",
};

const lightPalette = {
  background: "#FFFFFF",
  backgroundSecondary: "#FAFAFA",
  card: "#FFFFFF",
  cardElevated: "#FCFCFC",
  cardMuted: "#F5F5F5",
  border: "rgba(0, 0, 0, 0.08)",
  borderStrong: "rgba(0, 0, 0, 0.12)",
  text: "#09090B",
  textMuted: "#71717A",
  textSoft: "#27272A",
  accent: "#18181B",
  accentStrong: "#000000",
  accentSoft: "rgba(24, 24, 27, 0.08)",
  success: "#16A34A",
  successSoft: "rgba(22, 163, 74, 0.1)",
  warning: "#D97706",
  warningSoft: "rgba(217, 119, 6, 0.1)",
  danger: "#E11D48",
  dangerSoft: "rgba(225, 29, 72, 0.1)",
  overlay: "rgba(0, 0, 0, 0.45)",
  input: "#F7F7F8",
  tab: "rgba(255, 255, 255, 0.92)",
  white: "#FFFFFF",
};

export function getTheme(isDarkMode: boolean) {
  const colors = isDarkMode ? darkPalette : lightPalette;

  return {
    colors,
    gradients: {
      hero: isDarkMode ? (["#141414", "#050505"] as [string, string]) : (["#FFFFFF", "#F3F3F3"] as [string, string]),
      accent: isDarkMode ? (["#3A3A3A", "#FFFFFF"] as [string, string]) : (["#1A1A1A", "#4A4A4A"] as [string, string]),
      success: ["#4FD6A2", "#179B69"] as [string, string],
      warning: ["#FFD16E", "#D89008"] as [string, string],
      danger: ["#FF9A9A", "#EA5B5B"] as [string, string],
      surface: isDarkMode ? (["#181818", "#101010"] as [string, string]) : (["#FFFFFF", "#F6F6F6"] as [string, string]),
    },
    spacing: {
      xs: 6,
      sm: 10,
      md: 14,
      lg: 18,
      xl: 24,
      xxl: 32,
    },
    radius: {
      sm: 12,
      md: 18,
      lg: 24,
      pill: 999,
    },
    typography: {
      eyebrow: {
        fontSize: 12,
        fontWeight: "700" as const,
        letterSpacing: 1.2,
      },
      label: {
        fontSize: 13,
        fontWeight: "700" as const,
      },
      body: {
        fontSize: 15,
        lineHeight: 22,
      },
      metric: {
        fontSize: 34,
        fontWeight: "800" as const,
        letterSpacing: -1.1,
      },
      title: {
        fontSize: 30,
        fontWeight: "800" as const,
        letterSpacing: -1,
      },
      cardTitle: {
        fontSize: 17,
        fontWeight: "700" as const,
        letterSpacing: -0.3,
      },
    },
    shadows: {
      soft: isDarkMode
        ? "0 10px 24px rgba(0, 0, 0, 0.24)"
        : "0 10px 24px rgba(0, 0, 0, 0.06)",
      medium: isDarkMode
        ? "0 16px 36px rgba(0, 0, 0, 0.34)"
        : "0 18px 36px rgba(0, 0, 0, 0.1)",
      inset: isDarkMode
        ? "inset 0 1px 0 rgba(255,255,255,0.04)"
        : "inset 0 1px 0 rgba(255,255,255,0.65)",
    },
  };
}
