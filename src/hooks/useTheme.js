
import { useCallback, useEffect, useState } from "react";

const KEY = "portfolio-theme";

const themes = [
  "light",
  "dark",
  "purple",
  "ocean",
  "forest",
  "sunset",
  "rose",
];

function getInitial() {
  try {
    const saved = localStorage.getItem(KEY);
    if (themes.includes(saved)) return saved;
  } catch {
    // Ignore storage errors
  }

  return "light";
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitial);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const changeTheme = useCallback((newTheme) => {
    if (themes.includes(newTheme)) {
      setTheme(newTheme);
    }
  }, []);

  return { theme, changeTheme, themes };
}
