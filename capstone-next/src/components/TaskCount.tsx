import { listTasks } from "@/lib/store";

/** Composant serveur asynchrone : Suspense affiche le fallback pendant son chargement. */
export default async function TaskCount() {
  await new Promise((resolve) => setTimeout(resolve, 300)); // latence simulée
  return <p>Total en base : {listTasks().length}</p>;
}
