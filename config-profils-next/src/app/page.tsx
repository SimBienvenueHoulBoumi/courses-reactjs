import { ThemeToggle } from "@/components/ThemeToggle";
import { publicConfig } from "@/lib/publicConfig";

export default function Home() {
  return (
    <main>
      <h1>{publicConfig.appName}</h1>
      <ThemeToggle />
    </main>
  );
}
