import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET, PATCH } from "@/app/api/prices/[sku]/route";

const context = (sku: string) => ({ params: Promise.resolve({ sku }) });

describe("/api/prices/[sku]", () => {
  it("PATCH modifie le prix, puis GET renvoie la nouvelle valeur", async () => {
    await PATCH(
      new NextRequest("http://localhost/api/prices/API-D", {
        method: "PATCH",
        body: JSON.stringify({ price: 42 }),
      }),
      context("API-D"),
    );

    const response = await GET(
      new NextRequest("http://localhost/api/prices/API-D"),
      context("API-D"),
    );
    expect(await response.json()).toEqual({ sku: "API-D", price: 42 });
  });

  it("PATCH refuse un prix négatif avec un ProblemDetail-like 400", async () => {
    const response = await PATCH(
      new NextRequest("http://localhost/api/prices/API-E", {
        method: "PATCH",
        body: JSON.stringify({ price: -1 }),
      }),
      context("API-E"),
    );
    expect(response.status).toBe(400);
  });
});
