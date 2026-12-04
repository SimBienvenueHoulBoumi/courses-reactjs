export type Task = { id: number; title: string };

// Stockage en mémoire : suffisant pour se concentrer sur l'autorisation.
const tasks: Task[] = [{ id: 1, title: "Lire la doc de jose" }];

export function listTasks(): Task[] {
  return [...tasks];
}

export function addTask(title: string): Task {
  if (!title.trim()) throw new Error("Le titre est obligatoire");
  const task = { id: tasks.length + 1, title };
  tasks.push(task);
  return task;
}
