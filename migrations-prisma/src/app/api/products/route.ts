import { NextResponse } from "next/server";
import { createProduct, listProducts } from "@/lib/products";

export async function GET() {
  return NextResponse.json(await listProducts());
}

export async function POST(request: Request) {
  const body = (await request.json()) as { name?: string; price?: number };
  try {
    const product = await createProduct(body.name ?? "", Number(body.price));
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json({ detail: (error as Error).message }, { status: 400 });
  }
}
