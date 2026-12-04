import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";
import { addTask, listTasks } from "@/lib/tasks";

/**
 * Deux niveaux de contrôle, dans cet ordre :
 * - 401 : pas de session valide (on ne sait pas qui c'est) ;
 * - 403 : session valide mais rôle insuffisant (on sait qui c'est, et c'est refusé).
 */
export async function GET(request: NextRequest) {
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json({ detail: "Non connecté" }, { status: 401 });
  return NextResponse.json(listTasks());
}

export async function POST(request: NextRequest) {
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json({ detail: "Non connecté" }, { status: 401 });
  if (session.role !== "ADMIN") {
    return NextResponse.json({ detail: "Réservé aux administrateurs" }, { status: 403 });
  }
  const body = (await request.json()) as { title?: string };
  try {
    return NextResponse.json(addTask(body.title ?? ""), { status: 201 });
  } catch (error) {
    return NextResponse.json({ detail: (error as Error).message }, { status: 400 });
  }
}
