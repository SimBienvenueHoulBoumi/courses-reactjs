import { NextResponse } from "next/server";
import { createAuthor } from "@/lib/books";

export async function POST(request: Request) {
  const body = (await request.json()) as { name?: string };
  try {
    const author = await createAuthor(body.name ?? "");
    return NextResponse.json(author, { status: 201 });
  } catch (error) {
    return NextResponse.json({ detail: (error as Error).message }, { status: 400 });
  }
}
