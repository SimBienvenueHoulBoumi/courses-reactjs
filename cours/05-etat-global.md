# Cours : État global dans une application React

> Prérequis : hooks React, contextes (`02-contexts.md`). Projets pratiques : `securite-jwt-next` (session utilisateur), `capstone-next` (liste de tâches partagée), `config-profils-next` (thème et préférences).

Quand une information doit être lue par plusieurs composants éloignés dans l'arbre, le prop drilling devient pénible. Ce cours compare les solutions pour gérer un **état global** : Context API, Zustand, et quand utiliser quoi.

---

## 1. Le Context API (rappel)

Le Context API est intégré à React. Il convient pour un état **transversal** qui change rarement : session utilisateur, thème, langue.

```tsx
const ThemeContext = createContext<"light" | "dark">("light");

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <ThemeContext.Provider value={{ theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

**Limite** : tous les consommateurs se re-rendent quand la valeur du Provider change, même ceux qui n'utilisent qu'une partie. Il faut mémoriser la valeur (`useMemo`) et stabiliser les fonctions (`useCallback`).

---

## 2. Zustand : un store léger et performant

**Zustand** est une petite bibliothèque (environ 1 ko) qui crée un store externe à React. Les composants s'abonnent uniquement aux parties du state dont ils ont besoin : pas de re-rendu inutile.

### Installation

```bash
npm install zustand
```

### Créer un store

```tsx
// src/store/useAuthStore.ts
import { create } from "zustand";

interface AuthState {
  user: string | null;
  token: string | null;
  login: (user: string, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
}));
```

### Lire une partie du state (abonnement sélectif)

```tsx
function UserDisplay() {
  const user = useAuthStore((state) => state.user); // seul ce composant se re-rend si `user` change
  return <div>{user ?? "anonyme"}</div>;
}

function LoginButton() {
  const login = useAuthStore((state) => state.login); // fonction stable, pas de re-rendu inutile
  return <button onClick={() => login("alice", "tok123")}>Se connecter</button>;
}
```

### Utiliser hors d'un composant

Puisque le store est'extérieur à React, tu peux l'appeler dans des modules non-React (services, utils) :

```tsx
// src/api/client.ts
import { useAuthStore } from "../store/useAuthStore";

function getToken() {
  // ❌ useAuthStore est un hook, ne l'appelle pas hors d'un composant
  // Utilise plutôt le store directement :
  return useAuthStore.getState().token;
}
```

---

## 3. Comparaison : Context vs Zustand

| Critère | Context API | Zustand |
|---------|-------------|---------|
| Dépendance | Intégré à React | Bibliothèque externe (~1 ko) |
| Re-rendus | Tous les consommateurs se re-rendent si la valeur change | Seul le composant qui s'abonne à une donnée modifiée se re-rend |
| Boilerplate | Plus verbeux (Provider, createContext, useContext) | Minimal |
| Utilisation hors composant | Non (c'est un hook) | Oui (`store.getState()`) |
| DevTools | Non natif | Intégré (`devtools` middleware) |
| Persistance | À gérer soi-même | Middleware `persist` disponible |

---

## 4. Quand utiliser quoi

**Utilise le Context API quand :**
- L'état est transversal et change rarement (thème, langue, préférences d'affichage).
- Tu veux éviter d'ajouter une dépendance.
- L'arbre de composants est peu profond.

**Utilise Zustand quand :**
- L'état change souvent et est lu par beaucoup de composants.
- Tu as besoin d'un accès à l'état hors des composants (services API, utils).
- Tu veux des DevTools et de la persistance facile.
- Tu veux éviter les re-rendus inutiles.

**N'utilise ni l'un ni l'autre quand :**
- L'état est propre à un seul composant → `useState` local.
- L'état est partagé entre parent et enfant direct → props.

---

## 5. Exemple complet avec persistance

```tsx
// src/store/useThemeStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: "light" as "light" | "dark",
      toggleTheme: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
    }),
    {
      name: "theme-storage", // clé localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);
```

---

## 6. Ce que tu dois savoir expliquer

1. Pourquoi un composant abonné à une partie du state Zustand ne se re-rend-il pas quand une autre partie change ?
2. Quel est le principal piège du Context API concernant les performances ?
3. Pourquoi un store Zustand peut-il être utilisé hors d'un composant React ?
4. Donne un exemple d'état qui doit rester dans un `useState` local.
5. Quand le Context API est-il préférable à Zustand ?

---

## 7. Exercices

1. Dans `securite-jwt-next`, remplace le `AuthContext` par un store Zustand qui stocke `user`, `token`, `login` et `logout`. Ajoute la persistance dans `localStorage`.
2. Dans `capstone-next`, crée un store `useTaskStore` qui gère la liste des tâches, l'ajout, la suppression et le filtrage (toutes / actives / terminées).
3. Crée un composant `ThemeToggle` qui lit le thème depuis un store Zustand et affiche un bouton pour basculer light/dark. Vérifie que le choix persiste après rechargement de la page.
