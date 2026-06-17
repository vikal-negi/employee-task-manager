"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
// Force recompile: OTP-only login flow enabled
import Link from "next/link";
import { useSearchParams } from "next/navigation";


import AuthService, { LoginCredentials } from "@/services/AuthService";
import PerformanceMonitor from "@/components/common/PerformanceMonitor";

/*
  FINAL: GLAMOUR UNISEX SALON — Double-panel editorial login
  Theme: Black + Gold (Royal Salon)
  Replaceable backgrounds:
    LEFT_BG  -> /images/signin/glamour-left.png
    RIGHT_BG -> /images/signin/glamour-right.png
*/

const RIGHT_BG = "/images/signin/glamour-right.png";
const playfair = { className: "" };
const inter = { style: { fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" } };

const MailIcon = ({ color = "#9b8d7a" }: { color?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M3 6.5A2.5 2.5 0 015.5 4h13A2.5 2.5 0 0121 6.5v11a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 17.5v-11z" stroke={color} strokeWidth="1.6" />
    <path d="M4 7l8 6 8-6" stroke={color} strokeWidth="1.6" />
  </svg>
);

const LockIcon = ({ color = "#9b8d7a" }: { color?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="10" width="14" height="10" rx="2" stroke={color} strokeWidth="1.6" />
    <path d="M9 10V7a3 3 0 016 0v3" stroke={color} strokeWidth="1.6" />
  </svg>
);

const GOLD = "#D4AF37";
const SOFT_GOLD = "#F5E6BE";

interface ValidationErrors {
  email?: string;
  general?: string;
}

export default function GlamourFinalLogin() {
  const searchParams = useSearchParams();
  const authService = AuthService.getInstance();

  // Theme: default dark for editorial; user can toggle
  // Start with default to avoid hydration mismatch, then sync from localStorage
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Read from localStorage after mount
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved as "dark" | "light");
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  // Form & Auth
  const [formData, setFormData] = useState<LoginCredentials>({ identifier: "", device_type: "Web" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    const isLoggingOut = sessionStorage.getItem("isLoggingOut") === "true";
    if (isLoggingOut) {
      sessionStorage.removeItem("isLoggingOut");
      setFormData((prev) => (prev.identifier ? prev : { identifier: "", device_type: "Web" }));
      setErrors({});
    }
  }, []);

  const isValidEmail = useCallback((email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), []);

  const validateForm = useCallback(() => {
    const newErrors: ValidationErrors = {};
    if (!formData.identifier.trim()) newErrors.email = "Email is required";
    else if (!isValidEmail(formData.identifier.trim())) newErrors.email = "Please enter a valid email address";

    // Password skipped as we are now OTP based
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isValidEmail]);

  const handleInputChange = useCallback((field: keyof LoginCredentials, value: string) => {
    setFormData((p) => ({ ...p, [field]: value }));
    if (errors[field as keyof ValidationErrors]) setErrors((p) => ({ ...p, [field]: undefined }));
  }, [errors]);

  const handleRequestOtp = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setErrors({});
    try {
      await authService.loginWithOtpRequest(formData.identifier.trim());
      setOtpStep(true);
      setOtpSent(true);
    } catch (err) {
      setErrors({ general: err instanceof Error ? err.message : "Failed to send OTP. Please try again." });
    } finally {
      setLoading(false);
    }
  }, [formData, authService, validateForm]);

  const handleVerifyOtp = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length < 6) {
      setErrors({ general: "Please enter a valid 6-digit OTP" });
      return;
    }
    setLoading(true);
    setErrors({});
    try {
      await authService.verifyOtpLogin(formData.identifier.trim(), otp, formData.device_type);
      await new Promise((r) => setTimeout(r, 120));
      const fromParam = searchParams?.get("from");
      let redirectTo = "/dashboard";
      if (fromParam && fromParam !== "/admin" && fromParam !== "/signin") redirectTo = fromParam;
      window.location.href = redirectTo;
    } catch (err) {
      setErrors({ general: err instanceof Error ? err.message : "OTP verification failed. Please try again." });
    } finally {
      setLoading(false);
    }
  }, [formData, otp, authService, searchParams]);

  // Content for right panel
  const featureCards = useMemo(() => [
    { icon: "✂️", title: "Signature Haircuts & Grooming", desc: "Tailored cuts, precision fades and classic barbering by master stylists." },
    { icon: "🛁", title: "Luxury Wash & Head Spa", desc: "Aromatherapy shampoos, steam therapy and restorative head spa rituals." },
    { icon: "⭐", title: "VIP Memberships", desc: "Priority bookings, personalized profiles and curated grooming packages." },
  ], []);

  // theme helpers - use mounted state to ensure consistent initial render
  // During SSR and initial client render, always use "dark" to match server
  const effectiveTheme = mounted ? theme : "dark";
  const isDark = effectiveTheme === "dark";
  // Updated dark mode colors - premium luxury creamy-gold aesthetic
  const pageBg = isDark
    ? "linear-gradient(165deg, #0C0C0E, #161518), radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%), radial-gradient(ellipse at 0% 100%, rgba(212,175,55,0.03) 0%, transparent 50%), radial-gradient(ellipse at 100% 50%, rgba(20,16,12,0.25) 0%, transparent 40%)"
    : "#F5EDE0";
  const overlayDark = "linear-gradient(135deg, rgba(12,12,14,0.72) 0%, rgba(16,16,20,0.55) 50%, rgba(22,18,16,0.35) 100%)";
  const overlayLight = "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(253,245,234,0.16) 45%, rgba(73,47,27,0.28) 100%)";
  const overlayBlendMode = isDark ? "normal" : "multiply";
  const heroTextShadow = isDark ? "0 25px 60px rgba(0,0,0,0.85)" : "0 18px 30px rgba(0,0,0,0.22)";
  const bodyTextShadow = isDark ? "0 15px 40px rgba(0,0,0,0.75)" : "0 10px 20px rgba(0,0,0,0.15)";
  // Updated to use new cream-gold typography (no white)
  const headingColor = isDark ? "#F5E6BE" : GOLD; // Cream gold instead of white
  const bodyColor = isDark ? "#C8B89A" : "#7e6042"; // Warm cream instead of soft gold
  const subAccentColor = isDark ? "#C3A878" : "#bf9b63"; // Warm gold
  const heroHeadingColor = isDark ? headingColor : "#1f140c";
  const heroBodyColor = isDark ? bodyColor : "#45342a";
  const heroAccentColor = isDark ? "#C3A878" : "#8c5b2a";
  // Updated glass panel - luxury glass black
  const glassPanelStyle: React.CSSProperties = isDark
    ? {
      background: "rgba(18,18,20,0.65)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgba(255,255,255,0.05)",
      boxShadow: "0 18px 40px rgba(0,0,0,0.65), 0 0 12px rgba(212,175,55,0.08)",
      backdropFilter: "blur(20px)",
    }
    : {
      background: "linear-gradient(145deg, rgba(255,255,255,0.65), rgba(255,255,255,0.35))",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgba(255,255,255,0.45)",
      boxShadow: "0 25px 60px rgba(86,71,58,0.25)",
      backdropFilter: "blur(24px)",
    };
  // Updated input style - glass black
  const inputStyle: React.CSSProperties = {
    background: isDark ? "rgba(18,18,20,0.65)" : "rgba(255,255,255,0.94)",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(200,180,150,0.18)",
    color: isDark ? "#C8B89A" : "#111827", // Warm cream text
    boxShadow: isDark ? "0 18px 40px rgba(0,0,0,0.65), 0 0 12px rgba(212,175,55,0.08)" : "0 14px 38px rgba(20,20,20,0.18)",
  };

  return (
    <>
      <PerformanceMonitor />
      <div
        className="relative overflow-hidden"
        style={{ minHeight: "100vh", background: pageBg, fontFamily: inter.style.fontFamily }}
        suppressHydrationWarning
      >
        {/* top-right toggle */}
        <div style={{ position: "absolute", right: 20, top: 16, zIndex: 80 }}>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
            style={{
              background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)",
              border: `1px solid ${isDark ? "rgba(212,175,55,0.18)" : "rgba(212,175,55,0.14)"}`,
              color: isDark ? "#E7D9B6" : "#6b5f4a", // Warm cream button text
              backdropFilter: "blur(6px)",
            }}
            suppressHydrationWarning
          >
            <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 99, background: isDark ? "#C3A878" : GOLD }} />
            <span suppressHydrationWarning>{isDark ? "Dark" : "Light"}</span>
          </button>
        </div>

        {/* two-column editorial layout */}
        <div className="min-h-screen flex flex-col lg:flex-row">
          {/* LEFT: login content */}
          <div className="lg:w-1/2 w-full relative flex items-center justify-center px-6 lg:px-16 order-2 lg:order-1" style={{ minHeight: 720 }}>
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: isDark
                  ? "linear-gradient(145deg,#0b0b0d 0%, #1a1a1f 45%, #1f1913 100%)"
                  : "linear-gradient(145deg,#f9f5ee 0%, #f4e7d4 45%, #f0d7b9 100%)",
              }}
            />
            <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "url('/noise.png')", mixBlendMode: "soft-light" }} />

            <div className="relative z-20 w-full max-w-lg py-12">
              <div style={{ ...glassPanelStyle, borderRadius: 32, padding: "40px 44px" }}>
                <div className="mb-9">
                  <div style={{ fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase", color: subAccentColor }}>
                    GLAMOUR UNISEX SALON
                  </div>
                  <h1 className={playfair.className} style={{ color: headingColor, fontSize: 36, marginTop: 10, textShadow: heroTextShadow }}>
                    WELCOME BACK
                  </h1>
                  <p style={{ color: bodyColor, fontSize: 16, marginTop: 12, maxWidth: 360, lineHeight: 1.6, textShadow: bodyTextShadow }}>
                    {/*Access appointments, client records & the GLAMOUR team dashboard.*/}
                    Please login to continue.
                  </p>
                  <div style={{ fontSize: 12, color: subAccentColor, marginTop: 12, letterSpacing: "0.3em", textShadow: bodyTextShadow }}>
                    Elegance • Style • Perfection
                  </div>
                </div>
                <form onSubmit={otpStep ? handleVerifyOtp : handleRequestOtp} className="space-y-5">
                  {errors.general && <div style={{ background: "rgba(120,40,40,0.18)", color: "#FFD6D6", padding: 8, borderRadius: 8 }}>{errors.general}</div>}
                  {otpSent && !errors.general && <div style={{ background: "rgba(40,120,40,0.18)", color: "#D6FFD6", padding: 8, borderRadius: 8 }}>OTP sent to your email!</div>}

                  <div>
                    <label className="block text-[11px] mb-3 tracking-[0.3em]" style={{ color: isDark ? "#E8DCB0" : "#7b5f3f" }}>EMAIL ADDRESS</label>
                    <div style={{ position: "relative" }}>
                      <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)" }}>
                        <MailIcon color={isDark ? "#d8c6a5" : "#ba9b6d"} />
                      </span>
                      <input
                        type="email"
                        required
                        disabled={otpStep}
                        value={formData.identifier}
                        onChange={(e) => handleInputChange("identifier", e.target.value)}
                        placeholder="name@glamour.com"
                        className="w-full focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                        style={{ ...inputStyle, padding: "14px 18px 14px 50px", borderRadius: 999, opacity: otpStep ? 0.6 : 1 }}
                      />
                    </div>
                    {errors.email && <div className="mt-1 text-xs" style={{ color: "#FFB9B9" }}>{errors.email}</div>}
                  </div>

                  {otpStep && (
                    <div>
                      <label className="block text-[11px] mb-3 tracking-[0.3em]" style={{ color: isDark ? "#E8DCB0" : "#7b5f3f" }}>ONE-TIME PASSWORD (OTP)</label>
                      <div style={{ position: "relative" }}>
                        <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)" }}>
                          <LockIcon color={isDark ? "#d8c6a5" : "#ba9b6d"} />
                        </span>
                        <input
                          type="text"
                          maxLength={6}
                          required
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                          placeholder="000000"
                          className="w-full focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                          style={{ ...inputStyle, padding: "14px 18px 14px 50px", borderRadius: 999, letterSpacing: "0.5em", fontWeight: "bold" }}
                        />
                      </div>
                    </div>
                  )}

                  {!otpStep && (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
                      <label className="flex items-center gap-2" style={{ color: isDark ? "#D2C5A3" : "#6B5F4A" }}>
                        <input type="checkbox" className="h-4 w-4" style={{ accentColor: GOLD }} />
                        <span style={{ fontSize: 13 }}>Remember me</span>
                      </label>
                    </div>
                  )}

                  {otpStep && (
                    <div className="flex justify-between items-center text-xs">
                      <button type="button" onClick={() => { setOtpStep(false); setOtpSent(false); }} style={{ color: isDark ? SOFT_GOLD : GOLD, background: "none", border: "none", textDecoration: "underline" }}>
                        Change Email
                      </button>
                      <button type="button" onClick={handleRequestOtp} disabled={loading} style={{ color: isDark ? SOFT_GOLD : GOLD, background: "none", border: "none", textDecoration: "underline" }}>
                        Resend OTP
                      </button>
                    </div>
                  )}

                  <button type="submit" disabled={loading} className="w-full py-3 rounded-full text-sm font-semibold tracking-[0.2em]"
                    style={{
                      background: `linear-gradient(135deg, ${GOLD}, #B58E22)`,
                      color: "#050505",
                      boxShadow: isDark ? "0 18px 40px rgba(0,0,0,0.7)" : "0 8px 24px rgba(0,0,0,0.08)",
                      marginTop: 20
                    }}>
                    {loading ? (otpStep ? "Verifying..." : "Sending...") : (otpStep ? "Verify & Login" : "Send Login OTP")}
                  </button>
                </form>

                <div className="mt-10 text-sm" style={{ color: isDark ? "#D2C5A3" : "#8b7550" }}>
                  New branch with GLAMOUR?
                  <Link href="/demo" style={{ color: isDark ? SOFT_GOLD : GOLD, textDecoration: "underline", marginLeft: 6 }}>Request a Demo</Link>
                </div>
                <div className="mt-3 text-[11px]" style={{ color: isDark ? "#D0C2A0" : "#7a6f58", letterSpacing: "0.25em" }}>
                  Secured by SSL • GDPR Compliant
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: brand / experience panel */}
          <div className="lg:w-1/2 w-full relative flex items-center justify-center px-6 lg:px-12 order-1 lg:order-2" style={{ minHeight: 720 }}>
            <div
              aria-hidden
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${RIGHT_BG}")`,
                filter: isDark ? "saturate(0.7) contrast(0.98) brightness(1.05)" : "saturate(0.85) contrast(0.95) brightness(1.1)",
                transform: "translateZ(0)",
              }}
            />
            <div className="absolute inset-0" style={{ background: isDark ? overlayDark : overlayLight, mixBlendMode: overlayBlendMode }} />

            <div className="relative z-20 max-w-lg text-center px-6">
              <div style={{ ...glassPanelStyle, borderRadius: 36, padding: "32px 38px" }}>
                <div style={{ fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase", color: heroAccentColor, marginBottom: 8 }}>
                  GLAMOUR UNISEX SALON
                </div>

                <h2 className={playfair.className} style={{ color: heroHeadingColor, fontSize: 42, lineHeight: 1.02, fontWeight: 700, marginBottom: 12, textShadow: heroTextShadow }}>
                  Crafted for Those Who Seek Perfection
                </h2>

                <p style={{ color: heroBodyColor, fontSize: 15, marginBottom: 18, textShadow: bodyTextShadow }}>
                  Step inside GLAMOUR — where master stylists, rich interiors and curated treatments combine to craft a grooming experience unlike any other.
                </p>

                <ul className="mt-8 space-y-5 text-left max-w-md mx-auto">
                  {featureCards.map((c, idx) => (
                    <li key={idx} style={{ color: heroBodyColor, fontSize: 15, lineHeight: 1.6, textShadow: bodyTextShadow }}>
                      <span style={{ color: heroAccentColor, marginRight: 12 }}>{c.icon}</span>
                      <span style={{ fontWeight: 700, color: heroHeadingColor }}>{c.title}</span>
                      <span style={{ display: "block", marginTop: 4 }}>{c.desc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button
                    onClick={() => (window.location.href = "/services")}
                    className="px-6 py-2 rounded-md font-semibold"
                    style={{
                      background: "transparent",
                      color: isDark ? SOFT_GOLD : GOLD,
                      border: `1px solid rgba(212,175,55,0.16)`,
                      boxShadow: isDark ? "0 12px 30px rgba(0,0,0,0.6)" : "0 8px 20px rgba(8,8,10,0.04)"
                    }}
                  >
                    Explore Services
                  </button>
                </div>

                <div className="mt-12 text-[12px]" style={{ color: heroBodyColor }}>
                  Trusted by premium salons & grooming brands
                  <div className="mt-4 flex flex-wrap justify-center gap-6">
                    <span style={{ color: heroHeadingColor }}>SSL Secured</span>
                    <span style={{ color: heroHeadingColor }}>GDPR Compliant</span>
                    <span style={{ color: heroHeadingColor }}>SOC 2 Certified</span>
                  </div>
                  <div className="mt-3 text-[11px]" style={{ color: heroBodyColor }}>
                    Powered by{" "}
                    <a href="https://converiqo.ai" target="_blank" rel="noreferrer" style={{ color: heroHeadingColor, textDecoration: "underline" }}>
                      converiqo.ai
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> {/* end two-panel */}
      </div > {/* page */}
    </>
  );
}
