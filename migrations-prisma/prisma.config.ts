import { defineConfig } from "prisma/config";

// Configuration de la CLI Prisma : emplacement du schéma et des migrations.
// Les migrations sont des fichiers SQL versionnés, rejoués dans l'ordre.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env.DATABASE_URL ?? "file:./dev.db" },
});
