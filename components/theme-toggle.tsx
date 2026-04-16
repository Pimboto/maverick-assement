"use client";

import { useEffect, useState } from "react";
import { Switch } from "@heroui/react";

/**
 * Dark/Light mode toggle.
 *
 * HeroUI v3 swaps its CSS variables when either the `dark` class or the
 * `data-theme="dark"` attribute is present on an ancestor element. We use the
 * `dark` class because that's what Tailwind CSS v4 looks for by default.
 *
 * Theme flash is prevented by the inline script in `app/layout.tsx`, which
 * applies the persisted class BEFORE React hydrates.
 */
const STORAGE_KEY = "theme";

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle() {
  // Avoid hydration mismatch: render an unselected switch on the server, then
  // sync with the real DOM state on the client.
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(getInitialTheme());
    setMounted(true);
  }, []);

  const handleChange = (isSelected: boolean) => {
    const next: Theme = isSelected ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", isSelected);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors (private mode, disabled storage, etc.).
    }
  };

  return (
    <Switch
      aria-label="Toggle dark mode"
      isSelected={mounted && theme === "dark"}
      onChange={handleChange}
    >
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Content>
        <span className="text-sm">{theme === "dark" ? "Dark" : "Light"} mode</span>
      </Switch.Content>
    </Switch>
  );
}
