import { NextResponse } from "next/server";
import { getPrice, setPrice } from "@/lib/prices";

type Context = { params: Promise<{ sku: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { sku } = await params;
  return NextResponse.json({ sku, price: await getPrice(sku) });
}

export async function PATCH(request: Request, { params }: Context) {
  const { sku } = await params;
  const body = (await request.json()) as { price?: number };
  try {
    setPrice(sku, Number(body.price));
    return NextResponse.json({ sku, price: body.price });
  } catch (error) {
    return NextResponse.json({ detail: (error as Error).message }, { status: 400 });
  }
}
