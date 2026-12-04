import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";
import { POST as login } from "@/app/api/auth/login/route";
import { GET as listTasks, POST as createTask } from "@/app/api/tasks/route";

async function loginAs(username: string, password: string): Promise<string | undefined> {
  const response = await login(
    new NextRequest("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  );
  return response.cookies.get(SESSION_COOKIE)?.value;
}

function withCookie(url: string, method: string, token?: string, body?: unknown): NextRequest {
  return new NextRequest(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { cookie: `${SESSION_COOKIE}=${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

describe("POST /api/auth/login", () => {
  it("pose un cookie httpOnly avec le bon mot de passe", async () => {
    const response = await login(
      new NextRequest("http://localhost/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username: "admin", password: "admin-pass" }),
      }),
    );
    const cookie = response.cookies.get(SESSION_COOKIE);
    expect(response.status).toBe(200);
    expect(cookie?.value).toBeTruthy();
    expect(cookie?.httpOnly).toBe(true);
  });

  it("refuse un mauvais mot de passe sans poser de cookie", async () => {
    const response = await login(
      new NextRequest("http://localhost/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username: "admin", password: "faux" }),
      }),
    );
    expect(response.status).toBe(401);
    expect(response.cookies.get(SESSION_COOKIE)).toBeUndefined();
  });
});

describe("GET /api/tasks", () => {
  it("401 sans session", async () => {
    const response = await listTasks(withCookie("http://localhost/api/tasks", "GET"));
    expect(response.status).toBe(401);
  });

  it("200 pour un utilisateur connecté, même simple USER", async () => {
    const token = await loginAs("user", "user-pass");
    const response = await listTasks(withCookie("http://localhost/api/tasks", "GET", token));
    expect(response.status).toBe(200);
  });
});

describe("POST /api/tasks : autorisation par rôle", () => {
  it("401 sans session (on ne sait pas qui c'est)", async () => {
    const response = await createTask(
      withCookie("http://localhost/api/tasks", "POST", undefined, { title: "X" }),
    );
    expect(response.status).toBe(401);
  });

  it("403 pour un USER connecté (on sait qui c'est, mais le rôle ne suffit pas)", async () => {
    const token = await loginAs("user", "user-pass");
    const response = await createTask(
      withCookie("http://localhost/api/tasks", "POST", token, { title: "X" }),
    );
    expect(response.status).toBe(403);
  });

  it("201 pour un ADMIN", async () => {
    const token = await loginAs("admin", "admin-pass");
    const response = await createTask(
      withCookie("http://localhost/api/tasks", "POST", token, { title: "Nouvelle" }),
    );
    expect(response.status).toBe(201);
  });
});
