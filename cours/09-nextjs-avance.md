# Cours : Next.js avancé (App Router)

> Prérequis : Server vs Client Components (`08-server-client-components.md`), data fetching (`07-data-fetching.md`). Projets pratiques : `securite-jwt-next` (protection de routes), `cache-async-next` (revalidation), `config-profils-next` (variables d'environnement).

Ce cours approfondit Next.js App Router avec les fonctionnalités avancées : Server Actions, Middleware, Route Handlers, et les stratégies de rendu (ISR/SSG).

---

## 1. Server Actions

Une Server Action est une fonction asynchrone exécutée sur le serveur, appelable directement depuis un Client Component. Elle évite de créer une route API dédiée pour des mutations simples.

### Définition

```tsx
// app/actions/createTask.ts — doit être dans un fichier avec "use server" en haut
"use server";

import { revalidatePath } from "next/cache";

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;

  // Appel base de données ou API interne
  await db.task.create({ data: { title } });

  // Invalider le cache de la page des tâches pour forcer un refresh
  revalidatePath("/tasks");
}
```

### Utilisation dans un Client Component

```tsx
// app/components/AddTask.tsx
"use client";

import { createTask } from "@/app/actions/createTask";

export function AddTask() {
  return (
    <form action={createTask}>
      <input name="title" type="text" placeholder="Nouvelle tâche" />
      <button type="submit">Ajouter</button>
    </form>
  );
}
```

**Avantages :**
- Pas besoin de créer un endpoint API (`/api/tasks`) pour une mutation simple.
- Intégré avec le cache Next.js (`revalidatePath`, `revalidateTag`).
- Gère automatiquement le formulaire et son état de chargement (`useFormStatus`).

### Avec `useFormStatus`

```tsx
"use client";

import { useFormStatus } from "react-dom";
import { createTask } from "@/app/actions/createTask";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Enregistrement…" : "Ajouter"}</button>;
}

export function AddTask() {
  return (
    <form action={createTask}>
      <input name="title" />
      <SubmitButton />
    </form>
  );
}
```

---

## 2. Route Handlers (API routes)

Quand tu as besoin d'un vrai endpoint HTTP (ex: webhook, API externe, upload de fichier), crée un fichier `route.ts` dans un dossier de `app/`.

```tsx
// app/api/tasks/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const tasks = await db.task.findMany();
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();
  const task = await db.task.create({ data: body });
  return NextResponse.json(task, { status: 201 });
}
```

Les méthodes HTTP supportées : `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`.

---

## 3. Middleware

Le Middleware s'exécute avant qu'une requête n'atteigne une route. Il permet de faire de l'authentification, de la redirection, de la réécriture d'URL.

```tsx
// middleware.ts (à la racine du projet, à côté de app/)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const isAuthPage = request.nextUrl.pathname.startsWith("/login");
  const isProtected = request.nextUrl.pathname.startsWith("/dashboard");

  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
```

**Attention** : le Middleware s'exécute sur le serveur (Edge Runtime ou Node.js selon la config). Il n'a pas accès aux APIs du navigateur (`window`, `localStorage`).

---

## 4. Stratégies de rendu : ISR et SSG

### SSG (Static Site Generation)

Par défaut, une page qui ne contient pas de `async` avec des données dynamiques est générée au build. C'est le SSG : le HTML est pré-rendu une fois et servie depuis un CDN.

### ISR (Incremental Static Regeneration)

Permet de mettre à jour des pages statiques après le build, sans redéployer toute l'application.

```tsx
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await db.post.findMany();
  return posts.map((post) => ({ slug: post.slug }));
}

export const revalidate = 60; // régénère toutes les 60 secondes au maximum
```

Ou revalidation à la demande depuis une Server Action :

```tsx
"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function updatePost(formData: FormData) {
  await db.post.update({ ... });
  revalidatePath("/blog");
  // ou revalidateTag("posts");
}
```

Et dans la page, associe un tag :

```tsx
export async function Page() {
  const posts = await db.post.findMany(), { next: { tags: ["posts"] } });
  // ...
}
```

---

## 5. Ce que tu dois savoir expliquer

1. Quelle est la différence entre une Server Action et une Route Handler ?
2. Où doit se trouver la directive `"use server"` pour qu'une fonction soit une Server Action ?
3. À quoi sert `revalidatePath` après une Server Action ?
4. Quel est le rôle du Middleware dans Next.js ?
5. Quelle différence entre SSG et ISR ?

---

## 7. Exercices

1. Dans `securite-jwt-next`, crée une Middleware qui protège les routes commençant par `/dashboard` et redirige vers `/login` si aucun token n'est présent.
2. Dans `capstone-next`, crée une Server Action `deleteTask` qui supprime une tâche et invalide le cache de la liste des tâches.
3. Crée une Route Handler `POST /api/webhook` qui reçoit un JSON et le loggue côté serveur.
