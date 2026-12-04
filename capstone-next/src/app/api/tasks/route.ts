import { NextResponse } from "next/server";
import { addTask, listTasks } from "@/lib/store";

export function GET() {
  return NextResponse.json(listTasks());
}

export async function POST(request: Request) {
  const body = (await request.json()) as { title?: string };
  try {
    return NextResponse.json(addTask(body.title ?? ""), { status: 201 });
  } catch (error) {
    return NextResponse.json({ detail: (error as Error).message }, { status: 400 });
  }
}
