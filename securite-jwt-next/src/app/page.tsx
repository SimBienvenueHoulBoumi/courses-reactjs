import { LoginForm } from "@/components/LoginForm";
import { TaskPanel } from "@/components/TaskPanel";

export default function Home() {
  return (
    <main>
      <h1>Tâches sécurisées</h1>
      <LoginForm />
      <TaskPanel />
    </main>
  );
}
