import type { Task } from "./boardReducer";

// Stockage en mémoire pour l'exercice. Une vraie application utiliserait la base de données.
const tasks: Task[] = [
  { id: 1, title: "Relire le cours sur les hooks", done: false },
  { id: 2, title: "Lancer les tests", done: true },
];

export function listTasks(): Task[] {
  return tasks.map((t) => ({ ...t }));
}

export function addTask(title: string): Task {
  if (!title.trim()) throw new Error("Le titre est obligatoire");
  const task = { id: Math.max(0, ...tasks.map((t) => t.id)) + 1, title, done: false };
  tasks.push(task);
  return { ...task };
}

export function toggleTask(id: number): Task {
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new Error(`Tâche introuvable : ${id}`);
  task.done = !task.done;
  return { ...task };
}
