import { NextResponse } from "next/server";
import { toggleTask } from "@/lib/store";

export async function PATCH(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    return NextResponse.json(toggleTask(Number(id)));
  } catch (error) {
    return NextResponse.json({ detail: (error as Error).message }, { status: 404 });
  }
}
