import { Suspense } from "react";
import { TaskBoard } from "@/components/TaskBoard";
import TaskCount from "@/components/TaskCount";

export default function Home() {
  return (
    <main>
      <h1>Tableau de tâches</h1>
      {/* Suspense : seul le compteur attend ; le reste de la page s'affiche tout de suite. */}
      <Suspense fallback={<p>Calcul du total…</p>}>
        <TaskCount />
      </Suspense>
      <TaskBoard />
    </main>
  );
}
