import { useEffect, useState } from "react";

function initialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch {}
  return "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
  };

  return (
    <button type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark mode" className="theme-toggle" onClick={toggle}>
      <span aria-hidden="true">☀</span><i aria-hidden="true" /><span aria-hidden="true">☾</span>
    </button>
  );
}
