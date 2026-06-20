// ============================================================
// COMPONENT: ThemeToggle
// Animasyonlu dark/light mode geçiş butonu
// ============================================================

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        relative w-14 h-7 rounded-full
        bg-slate-200 dark:bg-indigo-600
        transition-colors duration-300 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
        dark:focus:ring-offset-slate-800
      "
      aria-label={isDark ? "Aydınlık moda geç" : "Karanlık moda geç"}
      title={isDark ? "Aydınlık mod" : "Karanlık mod"}
    >
      {/* Slider knob */}
      <span
        className="
          absolute top-0.5 left-0.5
          w-6 h-6 rounded-full
          bg-white shadow-md
          flex items-center justify-center
          transition-transform duration-300 ease-in-out
          dark:translate-x-7
        "
      >
        {/* İkon geçiş animasyonu */}
        <Sun
          size={12}
          className="
            absolute text-amber-500
            transition-all duration-300
            dark:opacity-0 dark:rotate-90 dark:scale-50
            opacity-100 rotate-0 scale-100
          "
        />
        <Moon
          size={12}
          className="
            absolute text-indigo-200
            transition-all duration-300
            opacity-0 -rotate-90 scale-50
            dark:opacity-100 dark:rotate-0 dark:scale-100
          "
        />
      </span>
    </button>
  );
}

export default ThemeToggle;
