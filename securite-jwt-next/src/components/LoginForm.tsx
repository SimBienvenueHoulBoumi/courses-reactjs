"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "@/hooks/AuthContext";

export function LoginForm() {
  const { login, user } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // empêche le rechargement de la page par défaut du formulaire
    const ok = await login(username, password);
    setError(ok ? null : "Identifiants invalides");
  }

  if (user)
    return (
      <p>
        Connecté en tant que {user.username} ({user.role})
      </p>
    );

  return (
    <form onSubmit={onSubmit}>
      <label>
        Identifiant <input value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <label>
        Mot de passe{" "}
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit">Se connecter</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
