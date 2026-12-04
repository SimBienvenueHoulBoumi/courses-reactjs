import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, signSession } from "@/lib/session";
import { authenticate } from "@/lib/users";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { username?: string; password?: string };
  const user = await authenticate(body.username ?? "", body.password ?? "");
  if (!user) return NextResponse.json({ detail: "Identifiants invalides" }, { status: 401 });

  const response = NextResponse.json({ username: user.username, role: user.role });
  response.cookies.set(SESSION_COOKIE, await signSession(user), {
    httpOnly: true, // le JavaScript du navigateur ne peut pas lire le jeton (protection XSS)
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 3600,
  });
  return response;
}
