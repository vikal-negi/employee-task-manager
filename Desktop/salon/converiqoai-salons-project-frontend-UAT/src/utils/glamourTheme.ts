/**
 * GLAMOUR UNISEX SALON THEME
 * Luxury Black + Gold + Cream Theme System
 * Based on OptimizedSignInForm design language
 */

// Typography (offline-safe local fallbacks)
export const playfair = {
  className: "",
  variable: "--font-heading",
  style: { fontFamily: "'Times New Roman', Georgia, serif" },
};

export const inter = {
  className: "",
  variable: "--font-body",
  style: { fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
};

// Color Palette - CHAMPAGNE MINIMALIST THEME
export const GLAMOUR_COLORS = {
  // Primary Gold Accent
  gold: "var(--color-gold)",
  softGold: "var(--color-gold-soft)",
  warmGold: "var(--color-gold-hover)",
  goldAccent: "var(--color-gold-muted)",

  // Light Mode
  light: {
    background: "var(--color-champagne-light)",
    backgroundSecondary: "var(--color-champagne)",
    panel: "var(--color-white)",
    card: "var(--color-white)",
    sidebar: "var(--color-champagne-light)",
    headerPanel: "var(--color-champagne)",
    text: "var(--color-charcoal)",
    textMuted: "var(--color-charcoal-muted)",
    textLabel: "var(--color-gray-500)",
    border: "var(--color-gray-200)",
    borderGold: "rgba(201, 169, 98, 0.3)",
    borderHeader: "var(--color-gray-200)",
    borderAnalytics: "var(--color-gray-100)",
    icon: "var(--color-charcoal-muted)",
    iconGold: "var(--color-gold)",
    iconActive: "var(--color-gold)",
    gold: "var(--color-gold)",
    buttonText: "#FFFFFF",
    cream: "var(--color-cream)",
    champagne: "var(--color-champagne)",

    action: "#7E6042", // Bronze
    success: "#2F5E41",
    error: "#8B3A3A",
  },

  // Dark Mode
  dark: {
    background: "#121212",
    backgroundSecondary: "#1A1A1A",
    panel: "#1A1A1A",
    card: "#1F1F1F",
    sidebar: "#0F0F0F",
    headerPanel: "#1F1F1F",
    text: "var(--color-champagne)",
    textMuted: "var(--color-gray-400)",
    textLabel: "var(--color-gray-500)",
    border: "rgba(255, 255, 255, 0.08)",
    borderGold: "rgba(201, 169, 98, 0.25)",
    borderHeader: "rgba(201, 169, 98, 0.2)",
    borderAnalytics: "rgba(255, 255, 255, 0.05)",
    icon: "var(--color-gray-400)",
    iconGold: "var(--color-gold)",
    iconActive: "var(--color-gold-soft)",
    gold: "var(--color-gold)",
    buttonText: "var(--color-champagne)",
    warmGrey: "#252525",

    action: "#8C6A48",
    success: "#407A58",
    error: "#A64444",
  },
};

/**
 * Get theme-aware colors
 */
export const getGlamourColors = (theme: "light" | "dark") => {
  return theme === "dark" ? GLAMOUR_COLORS.dark : GLAMOUR_COLORS.light;
};

/**
 * Glass card style for luxury panels
 */
export const getGlassCard = (theme: "light" | "dark", variant: "default" | "soft" = "default"): React.CSSProperties => {
  if (theme === "dark") {
    // Luxury glass black cards - cinematic premium look
    // Use specific border properties to avoid conflicts with borderColor
    return {
      background: "#1A1A1A", // Solid background
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgba(255,255,255,0.08)",
      borderRadius: 24,
      // backdropFilter removed
      boxShadow: variant === "soft"
        ? "0 18px 40px rgba(0,0,0,0.65), 0 0 12px rgba(212,175,55,0.08)"
        : "0 18px 40px rgba(0,0,0,0.65), 0 0 12px rgba(212,175,55,0.08)",
    };
  } else {
    // Light mode: white-glass with proper shadows
    // Use specific border properties to avoid conflicts with borderColor
    return {
      background: "#FFFFFF",
      borderWidth: "0px", // Border removed for cleaner look
      borderStyle: "solid",
      borderColor: "transparent",
      borderRadius: 24,
      // backdropFilter removed
      boxShadow: variant === "soft"
        ? "0 10px 24px rgba(0,0,0,0.04)"
        : "0 14px 34px rgba(0,0,0,0.06)",
    };
  }
};

/**
 * Gold edge button style
 */
export const getGoldButton = (theme: "light" | "dark", variant: "primary" | "ghost" = "primary"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  if (theme === "dark") {
    return {
      background: "rgba(255,255,255,0.04)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "var(--color-gold)",
      color: "var(--color-champagne)",
      borderRadius: 12,
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      boxShadow: `0 0 12px rgba(201, 169, 98, 0.15)`,
    };
  }

  // Light mode buttons
  if (variant === "ghost") {
    return {
      background: "rgba(255,255,255,0.85)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: GLAMOUR_COLORS.gold,
      color: colors.textMuted, // #7E6042 in light mode
      borderRadius: 12,
      transition: "all 0.3s ease",
    };
  }

  // Primary Button - Updated to Bronze for Accessibility
  return {
    background: colors.action || "#7E6042", // Use Bronze
    borderWidth: "0px", // No border for solid buttons
    borderStyle: "solid",
    borderColor: "transparent",
    color: "#FFFFFF", // White text on Bronze passes AA
    borderRadius: 12,
    transition: "all 0.3s ease",
    boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
    fontWeight: 500,
  };
};

/**
 * Gold divider line
 */
export const getGoldDivider = (theme: "light" | "dark"): React.CSSProperties => {
  return {
    height: "1px",
    background: theme === "dark"
      ? "linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)"
      : "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)",
    border: "none",
    margin: "24px 0",
  };
};

/**
 * Background with vignette
 */
export const getBackgroundStyle = (theme: "light" | "dark"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  if (theme === "dark") {
    // Premium warm black gradient with brown undertone and soft vignette
    return {
      background: `linear-gradient(165deg, #0C0C0E, #161518),
         radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%),
         radial-gradient(ellipse at 0% 100%, rgba(212,175,55,0.03) 0%, transparent 50%),
         radial-gradient(ellipse at 100% 50%, rgba(20,16,12,0.25) 0%, transparent 40%)`,
      minHeight: "100vh",
      position: "relative" as const,
    };
  } else {
    // Light mode: #FBF6EE with soft vignette, no strong gradient
    return {
      background: colors.background,
      // Vignette removed for cleaner look
      backgroundImage: "none",
      minHeight: "100vh",
      position: "relative" as const,
    };
  }
};

/**
 * Section title style
 */
export const getSectionTitle = (theme: "light" | "dark"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  return {
    fontFamily: playfair.style.fontFamily,
    fontSize: "28px",
    fontWeight: 600,
    color: colors.text, // #1F140C in light mode, #F5E6BE in dark mode
    letterSpacing: "0.02em",
    lineHeight: 1.3,
  };
};

/**
 * Card title style
 */
export const getCardTitle = (theme: "light" | "dark"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  return {
    fontFamily: inter.style.fontFamily,
    fontSize: "16px",
    fontWeight: 500,
    color: colors.text,
    letterSpacing: "0.01em",
  };
};

/**
 * Muted text style
 */
export const getMutedText = (theme: "light" | "dark"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  return {
    fontFamily: inter.style.fontFamily,
    fontSize: "14px",
    color: colors.textMuted, // #7E6042 in light mode
    letterSpacing: "0.01em",
  };
};

/**
 * Label text style (section labels with letter-spacing)
 */
export const getLabelText = (theme: "light" | "dark"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  return {
    fontFamily: inter.style.fontFamily,
    fontSize: "11px",
    color: colors.textLabel || colors.textMuted,
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
    fontWeight: 500,
  };
};

/**
 * Icon wrapper style (gold circle)
 */
export const getIconWrapper = (theme: "light" | "dark"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  return {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    background: theme === "dark"
      ? "rgba(18,18,20,0.65)" // Glass black background
      : "rgba(255,255,255,0.85)", // Light mode: white-glass background
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: theme === "dark" ? "rgba(212,175,55,0.18)" : "rgba(200,180,150,0.18)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.iconGold, // #C3A878 in dark mode, #BF9B63 in light mode
  };
};

/**
 * Filter/Button pill style
 */
export const getPillStyle = (theme: "light" | "dark", active: boolean = false): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  if (active) {
    return {
      background: theme === "dark"
        ? "rgba(212,175,55,0.15)"
        : "rgba(212,175,55,0.2)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: GLAMOUR_COLORS.gold,
      color: theme === "dark" ? colors.text : colors.text, // #F5E6BE in dark mode
      borderRadius: 20,
      padding: "8px 16px",
      fontFamily: inter.style.fontFamily,
      fontSize: "14px",
      fontWeight: 500,
      transition: "all 0.3s ease",
    };
  }

  return {
    background: "transparent",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: colors.border,
    color: colors.textMuted, // #C8B89A in dark mode
    borderRadius: 20,
    padding: "8px 16px",
    fontFamily: inter.style.fontFamily,
    fontSize: "14px",
    fontWeight: 400,
    transition: "all 0.3s ease",
  };
};

/**
 * Header panel style (top section)
 */
export const getHeaderPanel = (theme: "light" | "dark"): React.CSSProperties => {
  const colors = getGlamourColors(theme);

  if (theme === "light") {
    return {
      background: colors.headerPanel,
      borderBottom: `1px solid ${colors.borderHeader}`,
      borderRadius: 24,
      padding: "32px",
    };
  } else {
    // Dark mode: Cinematic glass header panel
    return {
      background: "linear-gradient(165deg, #1F1F1F, #252525 100%)", // Solid gradient
      borderBottom: `1px solid ${colors.borderHeader}`,
      borderRadius: 24,
      padding: "32px",
      // backdropFilter removed
    };
  }
};

/**
 * Filter panel style
 */
export const getFilterPanel = (theme: "light" | "dark"): React.CSSProperties => {
  if (theme === "light") {
    return {
      background: "rgba(255,255,255,0.85)",
      borderWidth: "0px", // Border removed
      borderStyle: "solid",
      borderColor: "transparent",
      borderRadius: 24,
      boxShadow: "0 10px 24px rgba(0,0,0,0.08)", // Shadow defines edge
      padding: "24px",
    };
  } else {
    // Dark mode: Glass black filter panel
    // Dark mode: Dark filter panel
    return {
      background: "#1A1A1A", // Solid background
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgba(255,255,255,0.08)",
      borderRadius: 24,
      boxShadow: "0 18px 40px rgba(0,0,0,0.65), 0 0 12px rgba(212,175,55,0.08)",
      padding: "24px",
      // backdropFilter removed
    };
  }
};

/**
 * KPI card style
 */
export const getKPICard = (theme: "light" | "dark"): React.CSSProperties => {
  if (theme === "light") {
    return {
      background: "rgba(255,255,255,0.85)",
      borderWidth: "0px", // Border removed
      borderStyle: "solid",
      borderColor: "transparent",
      borderRadius: 24,
      boxShadow: "0 14px 34px rgba(0,0,0,0.12)", // Shadow maintains hierarchy
      padding: "24px",
    };
  } else {
    return getGlassCard(theme, "default");
  }
};

/**
 * Analytics container style
 */
export const getAnalyticsContainer = (theme: "light" | "dark"): React.CSSProperties => {
  if (theme === "light") {
    return {
      background: "rgba(255,255,255,0.85)",
      borderWidth: "0px", // Border removed
      borderStyle: "solid",
      borderColor: "transparent",
      borderRadius: 24,
      boxShadow: "0 14px 34px rgba(0,0,0,0.12)", // Shadow does the heavy lifting
      padding: "24px",
    };
  } else {
    return getGlassCard(theme, "soft");
  }
};

/**
 * Chart colors for Glamour theme
 */
export const getChartColors = (theme: "light" | "dark") => {
  if (theme === "light") {
    return {
      primary: "#D4AF37", // Gold
      secondary: "#7E6042", // Brown
      fill: "rgba(212,175,55,0.25)", // Soft gold fill
      axisLabel: "#7E6042", // Brown for axis labels
    };
  } else {
    // Dark mode: Cream-gold chart colors (no white)
    return {
      primary: GLAMOUR_COLORS.gold, // #D4AF37
      secondary: GLAMOUR_COLORS.warmGold, // #C3A878
      fill: "rgba(212,175,55,0.2)",
      axisLabel: GLAMOUR_COLORS.dark.textMuted, // #C8B89A
    };
  }
};

/**
 * Hover state for cards - premium lift with gold glow
 */
export const hoverCard = (theme: "light" | "dark"): React.CSSProperties => {
  return {
    transform: "scale(1.015)",
    transition: "all 0.3s ease",
    boxShadow: theme === "dark"
      ? "0 24px 48px rgba(0,0,0,0.75), 0 0 20px rgba(212,175,55,0.15)"
      : "0 18px 40px rgba(0,0,0,0.15), 0 0 16px rgba(212,175,55,0.12)",
    // backdropFilter removed
  };
};

/**
 * Hover state for buttons - lift with gold border brighten
 */
export const hoverButton = (theme: "light" | "dark"): React.CSSProperties => {
  return {
    transform: "translateY(-2px)",
    transition: "all 0.3s ease",
    borderColor: GLAMOUR_COLORS.gold,
    boxShadow: theme === "dark"
      ? "0 8px 16px rgba(0,0,0,0.4), 0 0 16px rgba(212,175,55,0.25)"
      : "0 12px 28px rgba(0,0,0,0.12), 0 0 12px rgba(212,175,55,0.2)",
  };
};

/**
 * Remove blue colors helper - ensures no blue is used
 */
export const removeBlue = (style: React.CSSProperties): React.CSSProperties => {
  const cleaned = { ...style };

  // Remove any blue-related properties
  if ('color' in cleaned && typeof cleaned.color === 'string' && cleaned.color.includes('blue')) {
    delete cleaned.color;
  }
  if ('borderColor' in cleaned && typeof cleaned.borderColor === 'string' && cleaned.borderColor.includes('blue')) {
    delete cleaned.borderColor;
  }
  if ('backgroundColor' in cleaned && typeof cleaned.backgroundColor === 'string' && cleaned.backgroundColor.includes('blue')) {
    delete cleaned.backgroundColor;
  }

  return cleaned;
};
