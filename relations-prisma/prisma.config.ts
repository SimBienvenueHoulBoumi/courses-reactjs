import { defineConfig } from "prisma/config";

// Configuration de la CLI Prisma (migrations, génération). Le client de l'application
// reçoit son URL à l'exécution, dans src/lib/db.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env.DATABASE_URL ?? "file:./dev.db" },
});
