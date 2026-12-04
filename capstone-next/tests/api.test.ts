import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET, POST } from "@/app/api/tasks/route";
import { PATCH } from "@/app/api/tasks/[id]/route";

describe("/api/tasks", () => {
  it("POST ajoute une tâche non terminée, GET la retrouve", async () => {
    const created = await POST(
      new NextRequest("http://localhost/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title: "Nouvelle" }),
      }),
    );
    expect(created.status).toBe(201);

    const list = await (await GET()).json();
    expect(list.map((t: { title: string }) => t.title)).toContain("Nouvelle");
  });

  it("POST refuse un titre vide", async () => {
    const response = await POST(
      new NextRequest("http://localhost/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title: " " }),
      }),
    );
    expect(response.status).toBe(400);
  });

  it("PATCH bascule l'état, 404 si la tâche n'existe pas", async () => {
    const toggled = await PATCH(
      new NextRequest("http://localhost/api/tasks/1", { method: "PATCH" }),
      {
        params: Promise.resolve({ id: "1" }),
      },
    );
    expect((await toggled.json()).done).toBe(true);

    const missing = await PATCH(
      new NextRequest("http://localhost/api/tasks/999", { method: "PATCH" }),
      {
        params: Promise.resolve({ id: "999" }),
      },
    );
    expect(missing.status).toBe(404);
  });
});
