"use client";

import { useId } from "react";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const [theme, setTheme] = useTheme();
  // useId : identifiant stable, identique côté serveur et client, pour relier label et champ.
  const id = useId();

  return (
    <label htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={theme === "dark"}
        onChange={(event) => setTheme(event.target.checked ? "dark" : "light")}
      />{" "}
      Mode sombre
    </label>
  );
}
