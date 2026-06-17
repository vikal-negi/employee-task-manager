'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { twMerge } from 'tailwind-merge';

type LandingTheme = 'light' | 'dark';

type LandingThemeContextValue = {
  theme: LandingTheme;
  setTheme: (theme: LandingTheme) => void;
  toggleTheme: () => void;
};

const LandingThemeContext = createContext<LandingThemeContextValue | null>(null);
const STORAGE_KEY = 'converiqo-landing-theme';

export const useLandingTheme = () => {
  const context = useContext(LandingThemeContext);
  if (!context) {
    throw new Error('useLandingTheme must be used within a LandingThemeProvider');
  }
  return context;
};

export function LandingThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<LandingTheme>('light');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem(STORAGE_KEY) as LandingTheme | null;
      if (storedTheme === 'dark' || storedTheme === 'light') {
        setTheme(storedTheme);
      }
    } catch {
      // ignore storage read errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (isHydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // ignore storage write errors
      }
    }
  }, [isHydrated, theme]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    }),
    [theme],
  );

  return (
    <LandingThemeContext.Provider value={value}>
      <div
        className={twMerge(
          'transition-colors duration-300 ease-out',
          theme === 'dark'
            ? 'dark' // Dark mode class for Tailwind
            : '',
        )}
        style={
          theme === 'dark'
            ? {
                background: `linear-gradient(165deg, #0C0C0E, #161518),
                  radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%),
                  radial-gradient(ellipse at 0% 100%, rgba(212,175,55,0.03) 0%, transparent 50%),
                  radial-gradient(ellipse at 100% 50%, rgba(20,16,12,0.25) 0%, transparent 40%)`,
                color: '#F5E6BE', // Cream gold text
                minHeight: '100vh',
              }
            : {
                background: '#FFFFFF',
                color: '#1A1A1A',
                minHeight: '100vh',
              }
        }
      >
        {children}
      </div>
    </LandingThemeContext.Provider>
  );
}

