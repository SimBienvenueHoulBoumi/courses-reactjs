import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const KEY = "theme";
const listeners = new Set<() => void>();

/**
 * useSyncExternalStore : relie React à une source qu'il ne contrôle pas (ici localStorage).
 * - getSnapshot : lit la valeur actuelle (doit renvoyer une valeur stable, un string ici) ;
 * - subscribe : s'abonne aux changements, et renvoie la fonction de désabonnement ;
 * - getServerSnapshot : valeur utilisée pendant le rendu serveur, où localStorage n'existe pas.
 */
function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Theme {
  return window.localStorage.getItem(KEY) === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export function setTheme(theme: Theme) {
  window.localStorage.setItem(KEY, theme);
  listeners.forEach((notify) => notify()); // prévient React dans le même onglet
}

export function useTheme(): [Theme, (theme: Theme) => void] {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return [theme, setTheme];
}
