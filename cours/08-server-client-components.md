# Cours : Server Components vs Client Components (Next.js App Router)

> Prérequis : Next.js App Router, bases de React, hooks. Projets pratiques : `securite-jwt-next` (AuthProvider dans layout.tsx), `cache-async-next` (cache côté client), `config-profils-next` (variables d'environnement côté serveur et client).

Next.js App Router introduit une distinction fondamentale : les **Server Components** (par défaut) et les **Client Components** (`"use client"`). Ce cours explique quand utiliser chacun et comment ils interagissent.

---

## 1. Server Component (composant serveur)

Par défaut, tout composant dans le dossier `app/` est un Server Component. Il s'exécute sur le serveur, jamais envoyé au navigateur.

```tsx
// app/users/page.tsx — Server Component
import { getUsers } from "@/lib/api";

export default async function UsersPage() {
  // Récupération directe côté serveur, pas de état de chargement côté client
  const users = await getUsers();

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Caractéristiques :**
- Pas de bundle JavaScript envoyé au client pour ce composant.
- Peut appeler directement des bases de données, des systèmes de fichiers, des APIs internes.
- Pas de `useState`, `useEffect`, d'événements ou de contexte React.
- Peut être `async` et `await` des promesses directement.

---

## 2. Client Component (`"use client"`)

Un composant marqué `"use client"` s'exécute dans le navigateur. Il peut utiliser tous les hooks React.

```tsx
// app/components/Counter.tsx — Client Component
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      Clics : {count}
    </button>
  );
}
```

**Caractéristiques :**
- Le code est inclus dans le bundle JavaScript envoyé au client.
- Peut utiliser `useState`, `useEffect`, `useContext`, événements, etc.
- Doit être utilisé pour l'interactivité (boutons, formulaires, etc.).

---

## 3. Règle d'or : utiliser le bon composant au bon endroit

| Caractéristique | Server Component | Client Component |
|-----------------|-----------------|------------------|
| Accès base de données / fichier | ✅ Oui | ❌ Non |
| `useState`, `useEffect` | ❌ Non | ✅ Oui |
| Événements (`onClick`, etc.) | ❌ Non | ✅ Oui |
| Contexte React | ❌ Non | ✅ Oui |
| Bundle JS envoyé au client | ❌ Non | ✅ Oui |
| `async` / `await` direct | ✅ Oui | ✅ Oui (dans un useEffect) |

**Stratégie recommandée :**
- Faire le maximum en Server Components (récupération de données, rendu initial).
- Isoler l'interactivité dans des Client Components le plus bas possible dans l'arbre.
- Passer des données du serveur au client via des props.

```tsx
// app/page.tsx — Server Component
import { ClientCounter } from "@/components/Counter";
import { getStats } from "@/lib/api";

export default async function Page() {
  const stats = await getStats(); // côté serveur

  return (
    <div>
      <h1>Stats : {stats.total}</h1>
      {/* Le Client Component reçoit des données, mais gère son propre état */}
      <ClientCounter initialValue={stats.total} />
    </div>
  );
}
```

---

## 4. Règles d'interaction entre les deux

### Un Client Component dans un Server Component

C'est autorisé. Le Client Component est "enfouis" dans le rendu serveur :

```tsx
// Server Component
export default function Page() {
  return <ClientComponent />;
}
```

Le Server Component rend le HTML initial, puis le Client Component s'hydrate côté client.

### Un Server Component dans un Client Component

C'est **impossible** directement. Un Client Component ne peut pas importer un Server Component. Pour contourner, utilise le pattern **children props** :

```tsx
// ❌ Interdit dans un Client Component
import { ServerComponent } from "@/components/ServerComponent"; // erreur

// ✅ Autorisé : le Server Component est passé comme children
export function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="wrapper">
      {children}
    </div>
  );
}

// Dans la page (Server Component)
export default function Page() {
  return (
    <ClientWrapper>
      <ServerComponent /> {/* rendu côté serveur, injecté dans le client */}
    </ClientWrapper>
  );
}
```

---

## 5. Le Contexte et les Server Components

Un composant serveur **ne peut pas** appeler `useContext`. Le contexte est une notion côté client.

Si tu as besoin d'un contexte (authentification, thème), le Provider doit être un Client Component placé dans `layout.tsx` :

```tsx
// app/layout.tsx
import { AuthProvider } from "@/components/AuthProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
```

Tous les composants sous ce layout peuvent alors utiliser `useAuth()`, même les Server Components qui reçoivent des données en props (mais pas les Server Components eux-mêmes qui appellent le hook).

---

## 6. Ce que tu dois savoir expliquer

1. Quelle est la différence fondamentale entre un Server Component et un Client Component ?
2. Pourquoi un Server Component ne peut-il pas utiliser `useState` ?
3. Peut-on importer un Server Component dans un Client Component ? Pourquoi ?
4. Comment passer des données d'un Server Component à un Client Component ?
5. Où placer un `AuthProvider` dans une application Next.js App Router ?

---

## 7. Exercices

1. Dans `securite-jwt-next`, identifie quels composants doivent être `"use client"` (ceux qui utilisent `useAuth`) et lesquels peuvent rester Server Components (ceux qui affichent des données lues depuis une API serveur).
2. Crée un composant `ProductList` (Server Component) qui récupère une liste de produits depuis une API, et un composant `AddToCartButton` (Client Component) qui gère l'ajout au panier via un contexte.
3. Dans `capstone-next`, déplace autant de logique que possible vers des Server Components, en ne gardant en Client Component que les boutons et formulaires interactifs.
