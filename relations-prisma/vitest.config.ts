import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "node",
    // Une seule base de test, partagée : les fichiers de test s'exécutent l'un après l'autre.
    fileParallelism: false,
    env: { DATABASE_URL: "file:./test.db" },
  },
});
