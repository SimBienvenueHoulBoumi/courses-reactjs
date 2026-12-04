import bcrypt from "bcryptjs";
import type { Role } from "./session";

/** Utilisateurs en mémoire pour l'exercice. Les mots de passe sont hachés, jamais en clair. */
type StoredUser = { username: string; passwordHash: string; role: Role };

const users: StoredUser[] = [
  { username: "admin", passwordHash: bcrypt.hashSync("admin-pass", 10), role: "ADMIN" },
  { username: "user", passwordHash: bcrypt.hashSync("user-pass", 10), role: "USER" },
];

/** Renvoie l'utilisateur si le mot de passe correspond, sinon null (même coût dans les deux cas). */
export async function authenticate(username: string, password: string) {
  const user = users.find((u) => u.username === username);
  const ok = await bcrypt.compare(
    password,
    user?.passwordHash ?? "$2a$10$invalidinvalidinvalidinvalidinvalidinvalidinv",
  );
  return user && ok ? { username: user.username, role: user.role } : null;
}
