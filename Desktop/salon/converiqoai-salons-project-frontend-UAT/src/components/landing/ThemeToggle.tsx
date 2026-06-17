'use client';

import { useLandingTheme } from './LandingThemeProvider';

export function ThemeToggle() {
  const { theme, setTheme } = useLandingTheme();

  const handleClick = (newTheme: 'light' | 'dark') => {
    if (newTheme !== theme) {
      setTheme(newTheme);
    }
  };

  return (
    <div className="inline-flex items-center rounded-full border border-black/10 bg-white/60 text-xs font-semibold text-gray-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-gray-100">
      <button
        type="button"
        onClick={() => handleClick('light')}
        className={`flex items-center gap-1 rounded-full px-3 py-1 transition-all duration-300 ${
          theme === 'light'
            ? 'bg-gradient-to-r from-[#FFF8FC] to-[#FFE8EF] text-[#1A1A1A] shadow-[0_8px_20px_rgba(212,175,55,0.25)]'
            : 'text-gray-500'
        }`}
      >
        <span aria-hidden>🌞</span> Light
      </button>
      <span className="px-2 text-gray-400 dark:text-gray-500">|</span>
      <button
        type="button"
        onClick={() => handleClick('dark')}
        className={`flex items-center gap-1 rounded-full px-3 py-1 transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-[#0F0E11] to-[#1A1A1C] text-[#F5E6BE] shadow-[0_8px_24px_rgba(212,175,55,0.25)] border border-[rgba(212,175,55,0.18)]'
            : 'text-gray-500'
        }`}
      >
        <span aria-hidden>🌙</span> Dark
      </button>
    </div>
  );
}

