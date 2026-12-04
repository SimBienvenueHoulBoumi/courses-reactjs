"use client";

import { useEffect, useMemo, useReducer } from "react";
import { boardReducer, initialBoardState, type Task } from "@/lib/boardReducer";

/**
 * Hook personnalisé : relie le reducer (logique pure) à l'API (effets).
 * - useReducer : l'état et ses transitions sont dans boardReducer, testé à part ;
 * - useEffect : charge les tâches au montage ;
 * - useMemo : recalcule la liste visible seulement si les tâches ou le filtre changent.
 */
export function useTaskBoard() {
  const [state, dispatch] = useReducer(boardReducer, initialBoardState);

  useEffect(() => {
    let active = true;
    fetch("/api/tasks")
      .then((res) => res.json() as Promise<Task[]>)
      .then((tasks) => {
        if (active) dispatch({ type: "loaded", tasks });
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleTasks = useMemo(() => {
    if (state.filter === "all") return state.tasks;
    const wantDone = state.filter === "done";
    return state.tasks.filter((t) => t.done === wantDone);
  }, [state.tasks, state.filter]);

  const remaining = useMemo(() => state.tasks.filter((t) => !t.done).length, [state.tasks]);

  async function add(title: string) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (res.ok) dispatch({ type: "added", task: (await res.json()) as Task });
    return res.ok;
  }

  async function toggle(id: number) {
    const res = await fetch(`/api/tasks/${id}`, { method: "PATCH" });
    if (res.ok) dispatch({ type: "toggled", id });
  }

  return {
    visibleTasks,
    remaining,
    filter: state.filter,
    setFilter: (filter: "all" | "todo" | "done") => dispatch({ type: "filterChanged", filter }),
    add,
    toggle,
  };
}
