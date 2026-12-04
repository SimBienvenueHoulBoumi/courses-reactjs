import { describe, expect, it } from "vitest";
import { loadConfig } from "@/lib/config";

describe("loadConfig", () => {
  it("lit les valeurs fournies et applique les défauts", () => {
    const config = loadConfig({ APP_NAME: "Test" });
    expect(config).toEqual({ appName: "Test", logLevel: "info", maxItemsPerPage: 20 });
  });

  it("échoue au démarrage si une variable obligatoire manque", () => {
    expect(() => loadConfig({})).toThrow("APP_NAME est obligatoire");
  });

  it("refuse un niveau de log inconnu", () => {
    expect(() => loadConfig({ APP_NAME: "x", LOG_LEVEL: "verbose" })).toThrow("LOG_LEVEL invalide");
  });

  it("refuse une pagination hors bornes ou non entière", () => {
    expect(() => loadConfig({ APP_NAME: "x", MAX_ITEMS_PER_PAGE: "0" })).toThrow();
    expect(() => loadConfig({ APP_NAME: "x", MAX_ITEMS_PER_PAGE: "2.5" })).toThrow();
  });
});
