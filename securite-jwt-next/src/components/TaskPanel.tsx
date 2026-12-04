"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/AuthContext";

type Task = { id: number; title: string };

/** Affiche les tâches, et le formulaire d'ajout seulement pour un administrateur. */
export function TaskPanel() {
  const { user, loading } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Recharge la liste dès qu'un utilisateur se connecte. Sans utilisateur, on ne fait pas l'appel.
  useEffect(() => {
    if (!user) return;
    fetch("/api/tasks")
      .then((res) => (res.ok ? (res.json() as Promise<Task[]>) : []))
      .then(setTasks);
  }, [user]);

  if (loading) return <p>Chargement…</p>;
  if (!user) return <p>Connectez-vous pour voir les tâches.</p>;

  async function add(event: React.FormEvent) {
    event.preventDefault();
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      const body = (await res.json()) as { detail: string };
      setError(body.detail);
      return;
    }
    const created = (await res.json()) as Task;
    setTasks((current) => [...current, created]);
    setTitle("");
    setError(null);
  }

  return (
    <section>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
      {user.role === "ADMIN" && (
        <form onSubmit={add}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Nouvelle tâche"
          />
          <button type="submit">Ajouter</button>
        </form>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
