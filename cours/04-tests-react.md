# Cours : Tester une application React

> Prérequis : hooks React, composants, contextes. Projets pratiques : `securite-jwt-next` (test du garde-fou du hook `useAuth`), `migrations-prisma` (test du hook `useStockCounter`), `capstone-next` (test du reducer pur).

Tester le front est aussi important que tester le back. Ce cours te montre comment écrire des tests unitaires et d'intégration pour tes composants et hooks React avec **React Testing Library** et **Vitest**.

---

## 1. Installer les outils

```bash
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-vitest
```

Ajoute dans `vite.config.ts` :

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
});
```

Et dans `src/test/setup.ts` :

```ts
import "@testing-library/jest-vitest";
```

---

## 2. Tester un composant avec React Testing Library

RTL teste le composant comme un utilisateur le verrait : on rend le composant, on interagit avec, et on vérifie le DOM.

```tsx
// src/components/Counter.tsx
export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <span data-testid="count">{count}</span>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
    </div>
  );
}
```

```tsx
// src/components/Counter.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Counter } from "./Counter";

describe("Counter", () => {
  it("affiche 0 au départ", () => {
    render(<Counter />);
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });

  it("incrémente quand on clique sur le bouton", () => {
    render(<Counter />);
    const button = screen.getByRole("button", { name: "+" });
    fireEvent.click(button);
    expect(screen.getByTestId("count")).toHaveTextContent("1");
  });
});
```

**Règles d'or RTL :**
- Privilégie `getByRole`, `getByLabelText`, `getByPlaceholderText` (accessibles).
- Évite `data-testid` sauf si rien d'autre ne convient.
- Ne teste pas l'implémentation (état interne), teste le comportement observable.

---

## 3. Tester un hook personnalisé avec renderHook

`renderHook` isole un hook sans rendre de composant :

```tsx
// src/hooks/useCounter.ts
export function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const increment = useCallback(() => setCount((c) => c + 1), []);
  return { count, increment };
}
```

```tsx
import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useCounter } from "./useCounter";

describe("useCounter", () => {
  it("démarre à la valeur initiale", () => {
    const { result } = renderHook(() => useCounter(5));
    expect(result.current.count).toBe(5);
  });

  it("incrémente le compteur", () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(1);
  });
});
```

`act` est nécessaire pour envelopper les appels qui modifient l'état, sinon React émet un warning.

---

## 4. Tester un composant qui utilise un contexte

```tsx
// src/contexts/AuthContext.tsx
export const AuthContext = createContext<{ user: string | null; login: (u: string) => void } | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const login = (u: string) => setUser(u);
  return (
    <AuthContext.Provider value={{ user, login }}>
      {children}
    </AuthContext.Provider>
  );
}
```

Test avec le vrai Provider :

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { AuthProvider, useAuth } from "./AuthContext";

function Display() {
  const { user } = useAuth()!;
  return <div data-testid="user">{user ?? "anonyme"}</div>;
}

it("affiche l'utilisateur après login", () => {
  render(
    <AuthProvider>
      <Display />
    </AuthProvider>
  );
  expect(screen.getByTestId("user")).toHaveTextContent("anonyme");
  // Pour tester le login, il faudrait un bouton dans Display qui appelle login
});
```

Ou avec une valeur fictive pour isoler le composant :

```tsx
render(
  <AuthContext.Provider value={{ user: "alice", login: vi.fn() }}>
    <Display />
  </AuthContext.Provider>
);
expect(screen.getByTestId("user")).toHaveTextContent("alice");
```

---

## 5. Mocker des appels API

Utilise `vi.fn()` et `vi.mock()` pour simuler des requêtes :

```tsx
import { vi } from "vitest";

vi.mock("../api/userApi", () => ({
  fetchUser: vi.fn().mockResolvedValue({ id: 1, name: "Alice" }),
}));
```

Puis attends la résolution avec `await waitFor` :

```tsx
import { waitFor } from "@testing-library/react";

it("affiche l'utilisateur après le chargement", async () => {
  render(<UserProfile />);
  await waitFor(() => {
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });
});
```

---

## 6. Ce que tu dois savoir expliquer

1. Pourquoi tester avec RTL plutôt que de tester l'état interne du composant ?
2. À quoi sert `renderHook` ?
3. Pourquoi faut-il envelopper les appels qui modifient l'état dans `act` ?
4. Quelle différence entre `getByRole` et `getByTestId` ?
5. Comment mocker un appel API dans un test de composant ?

---

## 7. Exercices

1. Dans `migrations-prisma`, écris un test pour le hook `useStockCounter` : vérifie qu'il commence à 0 et qu'il incrémente après un clic.
2. Dans `securite-jwt-next`, écris un test qui vérifie que le hook `useAuth` lance une erreur quand il est utilisé hors du `AuthProvider`.
3. Dans `capstone-next`, écris un test pour le composant qui affiche la liste des tâches : vérifie qu'une tâche ajoutée apparaît dans le DOM.
