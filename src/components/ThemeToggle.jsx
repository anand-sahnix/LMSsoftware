/**
 * ThemeToggle Component
 * ──────────────────────
 * A small animated button that switches between dark ☀️ and light 🌙 mode.
 * Reads and writes through ThemeContext — no props needed.
 *
 * Usage:
 *   <ThemeToggle />
 *   <ThemeToggle className="extra-classes" />
 */

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = ({ className = "" }) => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light Mode" : "Dark Mode"}
            className={`
        relative w-9 h-9 flex items-center justify-center rounded-xl
        border transition-all duration-300 cursor-pointer overflow-hidden group
        ${isDark
                    ? "bg-slate-700/60 border-slate-600/50 text-amber-300 hover:bg-amber-500/15 hover:border-amber-400/40 hover:text-amber-400"
                    : "bg-slate-100 border-slate-200 text-indigo-500 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600"
                }
        ${className}
      `}
        >
            {/* Sun icon – visible in dark mode (switch to light) */}
            <span
                className={`absolute transition-all duration-300 ${isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
                    }`}
            >
                <Sun size={15} />
            </span>

            {/* Moon icon – visible in light mode (switch to dark) */}
            <span
                className={`absolute transition-all duration-300 ${isDark ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
                    }`}
            >
                <Moon size={15} />
            </span>
        </button>
    );
};

export default ThemeToggle;
