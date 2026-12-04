# Cours : les hooks React

> Prérequis : composants, props, JSX. Projets pratiques : `../migrations-prisma` (useState, useEffect), `../capstone-next` (useReducer, hook personnalisé), `../cache-async-next` (useOptimistic, useTransition).

Un hook est une fonction dont le nom commence par `use`. Elle permet à un composant fonctionnel de garder un état, de réagir au cycle de vie, ou de partager de la logique.

## 1. Les règles des hooks

1. **Appeler les hooks au premier niveau** : jamais dans un `if`, une boucle, ni après un `return` conditionnel.
2. **Les appeler seulement depuis un composant ou un autre hook**, pas depuis une fonction ordinaire.

Pourquoi ? React associe chaque état à **son ordre d'appel**. Si l'ordre change d'un rendu à l'autre, les valeurs se mélangent.

```tsx
// ❌ Interdit : le nombre d'appels change selon la condition
if (isLoggedIn) {
  const [name, setName] = useState("");
}

// ✅ La condition va à l'intérieur, pas autour du hook
const [name, setName] = useState("");
if (!isLoggedIn) return null;
```

## 2. useState : garder une valeur entre les rendus

```tsx
const [count, setCount] = useState(0);
```

- Modifier l'état déclenche un nouveau rendu.
- Quand la nouvelle valeur dépend de l'ancienne, utiliser la **forme fonctionnelle** : `setCount((c) => c + 1)`. Deux clics rapides donnent alors bien +2.
- L'état n'est mis à jour qu'au rendu suivant : après `setCount(count + 1)`, `count` vaut encore l'ancienne valeur dans le code en cours.

## 3. useEffect : synchroniser avec l'extérieur

```tsx
useEffect(() => {
  document.title = `${name} : ${count}`;
}, [name, count]);
```

- L'effet s'exécute **après** le rendu. Le tableau de dépendances dit quand le relancer.
- `[]` : une seule fois, au montage.
- Sans tableau : après chaque rendu (rarement souhaitable).
- La fonction retournée est le **nettoyage** : elle s'exécute avant le prochain effet et au démontage. Typique : annuler une requête, retirer un écouteur, arrêter un minuteur.

```tsx
useEffect(() => {
  let active = true;
  fetch("/api/me").then((r) => r.json()).then((me) => active && setUser(me));
  return () => { active = false; }; // évite une mise à jour après démontage
}, []);
```

**Erreur fréquente** : utiliser `useEffect` pour calculer une valeur à partir de l'état. Ce calcul se fait pendant le rendu, ou avec `useMemo`.

## 4. useMemo et useCallback : mémoriser

- `useMemo(() => calcul, [deps])` : mémorise une **valeur**, recalculée seulement si une dépendance change.
- `useCallback(fn, [deps])` : mémorise une **fonction**, pour garder son identité entre les rendus.

```tsx
const visible = useMemo(() => tasks.filter((t) => t.done === wantDone), [tasks, wantDone]);
const increment = useCallback(() => setCount((c) => c + 1), []);
```

À utiliser quand le calcul est coûteux, ou quand la valeur/fonction est passée à un enfant mémorisé ou à une dépendance d'effet. **Pas partout** : mémoriser a un coût, et un calcul trivial n'en vaut pas la peine.

## 5. useReducer : plusieurs transitions liées

Quand l'état a plusieurs champs qui changent ensemble, un reducer centralise les transitions :

```tsx
type Action = { type: "toggled"; id: number } | { type: "filterChanged"; filter: Filter };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "toggled": return { ...state, tasks: /* ... */ };
    case "filterChanged": return { ...state, filter: action.filter };
  }
}

const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: "toggled", id: 1 });
```

Un reducer est une **fonction pure** : il ne modifie jamais l'état, il renvoie un nouvel objet. C'est pour cela qu'il se teste sans React (`capstone-next/tests/boardReducer.test.ts`).

## 6. useContext : lire un contexte

Voir le cours `02-contexts.md`. En bref : `useContext(MyContext)` lit la valeur fournie par le Provider le plus proche.

## 7. Hooks personnalisés

Un hook personnalisé extrait une logique réutilisable. Exemples : `useStockCounter` (`migrations-prisma`), `useTaskBoard` (`capstone-next`).

Bonnes pratiques :
- retourner un objet ou un tuple qui décrit clairement l'API (`{ count, increment }`) ;
- tester le hook seul avec `renderHook` ;
- laisser le composant ne gérer que l'affichage.

## 8. Hooks récents (React 19)

- **`useOptimistic`** : affiche une valeur attendue avant la réponse du serveur, puis revient à la valeur réelle à la fin de la transition (`cache-async-next`).
- **`useTransition`** : marque une mise à jour comme non urgente, avec un état `isPending` ; accepte une fonction asynchrone.
- **`useId`** : identifiant stable pour relier `label` et `input` (`config-profils-next`).
- **`useSyncExternalStore`** : lire une source externe (localStorage, un store) sans incohérence (`config-profils-next`).

## 9. Exercices

1. Dans `migrations-prisma`, ajoute un bouton « Réinitialiser » qui remet le compteur à sa valeur initiale. Quelle valeur faut-il garder pour cela ?
2. Dans `capstone-next`, ajoute une action `"deleted"` au reducer. Que signale TypeScript si tu oublies le cas dans le `switch` ?
3. Dans `cache-async-next`, retire l'appel à `startTransition` et observe ce qui change pour `isPending`.

## Ce que tu dois savoir expliquer

1. Pourquoi les hooks doivent-ils être appelés dans le même ordre à chaque rendu ?
2. Quelle différence entre `useEffect` et un calcul pendant le rendu ?
3. Dans quels cas `useMemo` ne sert-il à rien ?
4. Pourquoi un reducer doit-il être pur ?
5. Quand écrire un hook personnalisé plutôt que de répéter la logique ?
