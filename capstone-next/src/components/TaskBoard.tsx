"use client";

import { useState, type FormEvent } from "react";
import { useTaskBoard } from "@/hooks/useTaskBoard";

export function TaskBoard() {
  const board = useTaskBoard();
  const [title, setTitle] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (await board.add(title)) setTitle("");
  }

  return (
    <section>
      <p>{board.remaining} tâche(s) restante(s)</p>
      <nav>
        {(["all", "todo", "done"] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={board.filter === f}
            onClick={() => board.setFilter(f)}
          >
            {f === "all" ? "Toutes" : f === "todo" ? "À faire" : "Faites"}
          </button>
        ))}
      </nav>
      <ul>
        {board.visibleTasks.map((task) => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => board.toggle(task.id)} />{" "}
              {task.title}
            </label>
          </li>
        ))}
      </ul>
      <form onSubmit={onSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Nouvelle tâche"
        />
        <button type="submit">Ajouter</button>
      </form>
    </section>
  );
}
