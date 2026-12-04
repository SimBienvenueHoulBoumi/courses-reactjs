"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CurrentUser = { username: string; role: "ADMIN" | "USER" };

type AuthState = {
  user: CurrentUser | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
};

// Contexte : évite de faire passer `user` et `login` à travers chaque composant intermédiaire
// (le « prop drilling »). Valeur par défaut undefined pour détecter un oubli de Provider.
const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Au chargement, on demande au serveur qui est connecté (le cookie part tout seul).
  useEffect(() => {
    let active = true;
    fetch("/api/me")
      .then((res) => (res.ok ? (res.json() as Promise<CurrentUser>) : null))
      .then((me) => active && setUser(me))
      .finally(() => active && setLoading(false));
    // Nettoyage : si le composant disparaît avant la réponse, on ignore le résultat.
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) return false;
    setUser((await res.json()) as CurrentUser);
    return true;
  }, []);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }, []);

  // useMemo : l'objet de contexte ne change que si ses valeurs changent, pas à chaque rendu.
  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Hook personnalisé : lit le contexte et signale une utilisation hors du Provider. */
export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth doit être utilisé à l'intérieur de <AuthProvider>");
  return context;
}
