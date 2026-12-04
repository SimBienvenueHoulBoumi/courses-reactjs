import { SignJWT, jwtVerify } from "jose";

/** Rôle figé dans le jeton : le serveur ne fait pas confiance à ce que le navigateur prétend. */
export type Role = "ADMIN" | "USER";
export type Session = { username: string; role: Role };

// En production : une vraie variable d'environnement d'au moins 32 caractères.
const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "dev-only-secret-change-me-0123456789abcdef",
);
export const SESSION_COOKIE = "session";

/**
 * JWT signé (HS256). Le contenu n'est PAS chiffré : il est lisible par n'importe qui,
 * mais impossible à modifier sans la clé secrète.
 */
export async function signSession(session: Session, ttlSeconds = 3600): Promise<string> {
  return new SignJWT({ role: session.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.username)
    .setIssuedAt()
    .setExpirationTime(`${ttlSeconds}s`)
    .sign(SECRET);
}

/** Renvoie la session si le jeton est valide (signature et date d'expiration), sinon null. */
export async function verifySession(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, SECRET, { algorithms: ["HS256"] });
    const role = payload.role;
    if (typeof payload.sub !== "string" || (role !== "ADMIN" && role !== "USER")) return null;
    return { username: payload.sub, role };
  } catch {
    return null;
  }
}
