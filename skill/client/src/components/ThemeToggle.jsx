import { useEffect, useState } from "react";

const STORAGE_KEY = "skill-market-theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEY) || "light");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" title="Toggle theme">
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}

