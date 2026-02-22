/**
 * ThemeContext.jsx
 * ─────────────────
 * Global theme state for the LMS application.
 *
 * Behaviour:
 *  1. On first load, reads from localStorage ('lms-theme').
 *  2. If no stored preference, falls back to OS/system preference.
 *  3. Applies 'dark' class to <html> for Tailwind's dark: variant.
 *  4. Persists the chosen theme to localStorage on every change.
 *
 * Exports:
 *  - ThemeProvider  – wrap your app root with this
 *  - useTheme       – hook to read { theme, toggleTheme } anywhere
 */

import React, { createContext, useContext, useState, useEffect } from "react";

/* ── Context with safe defaults ── */
const ThemeContext = createContext({
    theme: "dark",
    toggleTheme: () => { },
});

/* ── Provider ── */
export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        /* Priority 1: previously saved preference */
        const stored = localStorage.getItem("lms-theme");
        if (stored === "light" || stored === "dark") return stored;

        /* Priority 2: OS preference */
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    });

    /* ── Apply / remove 'dark' class on <html> ── */
    useEffect(() => {
        const root = document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        /* Persist to localStorage */
        localStorage.setItem("lms-theme", theme);
    }, [theme]);

    const toggleTheme = () =>
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

/* ── Consumer hook ── */
export const useTheme = () => useContext(ThemeContext);
