export const BRAND_CONFIG = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "GlowBar Salon",
  shortName: process.env.NEXT_PUBLIC_BRAND_SHORT_NAME || "GlowBar",
  tagline: process.env.NEXT_PUBLIC_BRAND_TAGLINE || "Enterprise Workspace",
  logo: process.env.NEXT_PUBLIC_BRAND_LOGO || "/images/logo/logo.svg",
  logoAlt: process.env.NEXT_PUBLIC_BRAND_LOGO_ALT || "/images/logo/logo-icon.svg",
};

export const getBrandLogo = (variant: "primary" | "alt" = "primary") =>
  variant === "primary" ? BRAND_CONFIG.logo : BRAND_CONFIG.logoAlt;
















