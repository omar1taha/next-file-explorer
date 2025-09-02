'use client';

import { useEffect, useState } from 'react';

export function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('dark-mode');
    if (stored === 'true') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else if (stored === 'false') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
      if (prefersDark) document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
    }
  }, []);

  function toggleDarkMode() {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('dark-mode', 'false');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('dark-mode', 'true');
      setIsDark(true);
    }
  }

  return (
    <button
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
      className="
        flex items-center justify-center gap-2
        w-full
        py-2 px-4
        rounded-full
        bg-gray-200 text-gray-800
        dark:bg-gray-700 dark:text-gray-100
        shadow-md
        hover:bg-gray-300 dark:hover:bg-gray-600
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
        transition-colors duration-300
        select-none
      "
      type="button"
    >
      {isDark ? (
        <>
          <span className="text-yellow-400 text-xl">☀️</span>
          <span className="font-medium">Light Mode</span>
        </>
      ) : (
        <>
          <span className="text-gray-700 text-xl">🌙</span>
          <span className="font-medium">Dark Mode</span>
        </>
      )}
    </button>
  );
}
