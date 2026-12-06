# Cours : TypeScript pour React

> Prérequis : bases de TypeScript (types, interfaces, génériques). Projets pratiques : `securite-jwt-next` (types d'authentification), `config-profils-next` (`@ConfigurationProperties` côté Spring, mais pareil pour la validation côté front), `capstone-next` (types de tâches).

TypeScript est le standard pour écrire des applications React robustes. Ce cours te montre comment typer proprement les composants, les props, les événements et les hooks personnalisés.

---

## 1. Typer les props d'un composant

Utilise une interface ou un type alias pour les props. Évite `any`.

```tsx
// ❌ À éviter
function BadComponent(props: any) { ... }

// ✅ Interface pour les props
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;        // optionnel
  variant?: "primary" | "secondary"; // union de littéraux
}

function Button({ label, onClick, disabled = false, variant = "primary" }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled} className={`btn btn-${variant}`}>
      {label}
    </button>
  );
}
```

**Règle** : déclare toujours le type des props. Si un composant reçoit des enfants, ajoute `children?: React.ReactNode`.

---

## 2. Typer les événements React

Les événements React ont des types spécifiques dans `@types/react` :

```tsx
import { ChangeEvent, FormEvent, KeyboardEvent, MouseEvent } from "react";

function handleChange(e: ChangeEvent<HTMLInputElement>) {
  console.log(e.target.value);
}

function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  console.log("formulaire soumis");
}

function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
  if (e.key === "Enter") { /* ... */ }
}

function handleClick(e: MouseEvent<HTMLButtonElement>) {
  console.log(e.clientX, e.clientY);
}
```

**Astuce** : utilise `e.currentTarget` pour l'élément qui reçoit l'écouteur, `e.target` pour l'élément qui a déclenché l'événement.

---

## 3. Génériques pour les composants et hooks

Un composant ou un hook peut être générique pour être réutilisable avec différents types :

```tsx
// Composant générique : une liste typée
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Utilisation
<List items={["a", "b"]} renderItem={(s) => <span>{s.toUpperCase()}</span>} />
<List items={[{ id: 1 }, { id: 2 }]} renderItem={(o) => <span>{o.id}</span>} />
```

Pour un hook personnalisé :

```tsx
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

// Utilisation typée
const [theme, setTheme] = useLocalStorage<string>("theme", "light");
const [count, setCount] = useLocalStorage<number>("count", 0);
```

---

## 4. Discriminated unions (somme de types)

Pour modéliser des états qui varient selon un "tag" commun :

```tsx
type ApiState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function ApiRenderer<T>({ state }: { state: ApiState<T> }) {
  switch (state.status) {
    case "idle":
      return <div>Prêt</div>;
    case "loading":
      return <div>Chargement…</div>;
    case "success":
      return <div>Données : {JSON.stringify(state.data)}</div>;
    case "error":
      return <div style={{ color: "red" }}>Erreur : {state.error}</div>;
  }
}
```

TypeScript sait, dans chaque branche du `switch`, quelles propriétés existent sur `state`.

---

## 5. Utility types utiles

| Utility type | Rôle | Exemple |
|-------------|------|---------|
| `Partial<T>` | Toutes les propriétés deviennent optionnelles | `Partial<User>` pour une mise à jour partielle |
| `Required<T>` | Toutes les propriétés deviennent obligatoires | |
| `Pick<T, K>` | Garde seulement certaines clés | `Pick<User, "id" | "email">` |
| `Omit<T, K>` | Enlève certaines clés | `Omit<User, "password">` pour l'affichage |
| `Record<K, V>` | Objet avec clés de type K et valeurs de type V | `Record<string, string>` |
| `NonNullable<T>` | Enlève `null` et `undefined` | `NonNullable<string>` |

```tsx
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type UserUpdate = Partial<Pick<User, "name" | "email">>;
type UserPublic = Omit<User, "password">;
```

---

## 6. Typer les refs et les portails

```tsx
// Ref vers un élément DOM
const inputRef = useRef<HTMLInputElement>(null);

// Ref vers une valeur mutable (ne déclenche pas de rendu)
const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
```

---

## 7. Ce que tu dois savoir expliquer

1. Pourquoi éviter `any` dans les props d'un composant React ?
2. Quelle différence entre `interface` et `type` pour typer des props ?
3. Comment typer un événement de formulaire (`onSubmit`) ?
4. À quoi sert un composant générique ? Donne un exemple.
5. Quand utiliser une discriminated union plutôt qu'un simple `if` ?

---

## 8. Exercices

1. Dans `securite-jwt-next`, crée un type `AuthState` qui modélise les trois états : `idle`, `authenticated`, `error`. Utilise une discriminated union.
2. Crée un composant générique `AsyncButton<T>` qui prend une fonction asynchrone en prop et gère les états `idle` / `loading` / `success` / `error`.
3. Dans `capstone-next`, ajoute `Omit<Task, "id">` comme type pour le formulaire de création d'une tâche (l'id est généré par le serveur).
