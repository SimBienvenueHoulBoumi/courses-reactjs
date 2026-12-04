# capstone-next

Projet final : un tableau de tâches qui combine tous les concepts du parcours React. Un reducer pur, un hook personnalisé qui relie l'état à l'API, des données dérivées mémorisées, et une frontière `Suspense`.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # 9 tests
npm run format
```

## Architecture

```
lib/boardReducer.ts     logique pure : état + actions → nouvel état (testée sans React)
lib/store.ts            données (en mémoire)
app/api/tasks/...       routes HTTP (GET, POST, PATCH)
hooks/useTaskBoard.ts   relie le reducer à l'API : useReducer + useEffect + useMemo
components/TaskBoard.tsx   interface cliente, ne contient presque pas de logique
components/TaskCount.tsx   composant serveur asynchrone
app/page.tsx            composition : Suspense autour du compteur
```

Séparer la logique (reducer, hook) de l'affichage (composant) rend chaque couche testable seule.

## Concepts clés

### useReducer

- `useState` suffit pour une valeur. Dès que plusieurs valeurs liées changent ensemble, un reducer décrit les transitions en un seul endroit.
- Un **reducer est une fonction pure** : même entrée, même sortie, aucune mutation. `boardReducer` renvoie toujours un nouvel objet.
- Le `default` avec `const unreachable: never = action` fait échouer la compilation si une nouvelle action n'est pas gérée.
- Un reducer se teste sans React : c'est ce que fait `boardReducer.test.ts`.

### Hook personnalisé

- `useTaskBoard` regroupe reducer, effet de chargement et actions. `TaskBoard` n'a plus qu'à afficher.
- Le test du hook utilise `renderHook` et un `fetch` simulé. `waitFor` attend les mises à jour asynchrones.

### useEffect pour charger

- Le chargement initial est un effet de bord : il s'exécute après le rendu, avec un tableau de dépendances vide (une seule fois).
- Le drapeau `active` et le nettoyage évitent de mettre à jour l'état après le démontage.

### useMemo pour les données dérivées

- `visibleTasks` et `remaining` se calculent à partir de l'état. On les mémorise pour ne refiltrer la liste que si les tâches ou le filtre changent.
- Règle : ne pas stocker dans l'état ce qui peut se calculer à partir de l'état. Un état dupliqué finit par se désynchroniser.

### Suspense

- `<Suspense fallback>` affiche un repli pendant qu'un composant serveur asynchrone charge.
- Seul le compteur attend (300 ms) ; le tableau s'affiche immédiatement. Sans `Suspense`, toute la page attendrait.

## Tests

- `boardReducer.test.ts` : chaque action, et la vérification qu'aucune mutation n'a lieu.
- `useTaskBoard.test.tsx` : chargement, filtrage, comptage, bascule avec l'API.
- `api.test.ts` : les routes GET, POST et PATCH, y compris les erreurs 400 et 404.

## Ce que tu dois savoir expliquer

1. Quand choisir `useReducer` plutôt que `useState` ?
2. Pourquoi un reducer doit-il être pur ?
3. Pourquoi `visibleTasks` est-il calculé et non stocké ?
4. Que fait `Suspense` exactement, et pourquoi entoure-t-on seulement le compteur ?
5. Pourquoi séparer le hook du composant ?
