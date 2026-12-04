export type AppConfig = {
  appName: string;
  logLevel: "debug" | "info" | "warn" | "error";
  maxItemsPerPage: number;
};

/**
 * Lit et valide la configuration au démarrage (échec rapide).
 * Une variable absente ou mal formée doit faire échouer le démarrage, pas une requête en production.
 * On reçoit l'environnement en paramètre : la fonction est testable sans toucher à process.env.
 */
export function loadConfig(env: Record<string, string | undefined>): AppConfig {
  const appName = env.APP_NAME;
  if (!appName) throw new Error("APP_NAME est obligatoire");

  const logLevel = env.LOG_LEVEL ?? "info";
  if (!["debug", "info", "warn", "error"].includes(logLevel)) {
    throw new Error(`LOG_LEVEL invalide : ${logLevel}`);
  }

  const maxItemsPerPage = Number(env.MAX_ITEMS_PER_PAGE ?? 20);
  if (!Number.isInteger(maxItemsPerPage) || maxItemsPerPage < 1 || maxItemsPerPage > 100) {
    throw new Error("MAX_ITEMS_PER_PAGE doit être un entier entre 1 et 100");
  }

  return { appName, logLevel: logLevel as AppConfig["logLevel"], maxItemsPerPage };
}
