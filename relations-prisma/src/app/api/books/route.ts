import { NextResponse } from "next/server";
import { createBook, listBooks } from "@/lib/books";

/** GET /api/books?page=0&size=10 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const page = Number(params.get("page") ?? 0);
  const size = Number(params.get("size") ?? 10);
  return NextResponse.json(await listBooks(page, size));
}

export async function POST(request: Request) {
  const body = (await request.json()) as { title?: string; authorId?: number };
  try {
    const book = await createBook(body.title ?? "", Number(body.authorId));
    return NextResponse.json(book, { status: 201 });
  } catch (error) {
    return NextResponse.json({ detail: (error as Error).message }, { status: 400 });
  }
}
