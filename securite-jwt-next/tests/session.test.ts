import { describe, expect, it } from "vitest";
import { signSession, verifySession } from "@/lib/session";

describe("jeton JWT", () => {
  it("un jeton signé est relu avec le même utilisateur et le même rôle", async () => {
    const token = await signSession({ username: "admin", role: "ADMIN" });
    expect(await verifySession(token)).toEqual({ username: "admin", role: "ADMIN" });
  });

  it("un jeton modifié est rejeté (la signature ne correspond plus)", async () => {
    const token = await signSession({ username: "user", role: "USER" });
    const [header, payload, signature] = token.split(".");
    // On réécrit le rôle dans la charge utile, sans la clé : la vérification doit échouer.
    const forged = Buffer.from(
      JSON.stringify({ sub: "user", role: "ADMIN", iat: 1, exp: 9999999999 }),
    ).toString("base64url");
    expect(await verifySession(`${header}.${forged}.${signature}`)).toBeNull();
  });

  it("un jeton expiré est rejeté", async () => {
    const token = await signSession({ username: "user", role: "USER" }, -10);
    expect(await verifySession(token)).toBeNull();
  });

  it("l'absence de jeton donne null", async () => {
    expect(await verifySession(undefined)).toBeNull();
  });
});
