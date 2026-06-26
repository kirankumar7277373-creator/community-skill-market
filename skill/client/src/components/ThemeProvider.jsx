import { useEffect, useMemo } from "react";

const STORAGE_KEY = "skill-market-theme";

export default function ThemeProvider({ children }) {
  const theme = useMemo(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;

    // Prefer system theme when nothing is saved
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    return prefersDark ? "dark" : "light";
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return children;
}

