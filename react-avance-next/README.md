# react-avance-next

Les points de React et Next.js qui manquaient aux six premiers projets : Server Actions, `useActionState`, `useRef`, `memo`, `useDeferredValue`, `use()`, `createPortal`, `error.tsx` et `loading.tsx`.

## Lancer

```bash
npm install       # ou npm ci
npm run dev       # http://localhost:3000
npm test          # 12 tests
npm run build
npm run format
```

## Concepts clés

### Server Actions et useActionState

- Une Server Action est une fonction `async` marquée `"use server"`. Next l'exécute sur le serveur quand un formulaire l'appelle : pas de route API à écrire.
- `useActionState(action, initial)` renvoie `[état, formAction, enCours]`. L'action reçoit l'état précédent et les `FormData`.
- La validation est faite **dans l'action**, côté serveur. Une validation côté client seule ne protège rien.
- Test : l'action est une fonction ordinaire, donc on la teste directement (`tests/notesAction.test.ts`).

### useRef

- Donne accès à un élément du DOM (`ref={inputRef}`), ou garde une valeur qui ne doit pas déclencher de rendu.
- Modifier `ref.current` ne provoque **pas** de rendu. C'est la différence essentielle avec `useState`.
- Ici : donner le focus au champ au montage (`SearchBox`) et après une erreur de validation (`NoteForm`).

### memo

- `memo(Composant)` : le composant ne se re-rend que si ses props changent (comparaison superficielle).
- Utile pour une ligne de liste coûteuse. Inutile si le composant est léger : la comparaison a aussi un coût.

### useDeferredValue

- Sépare la valeur **urgente** (ce que l'utilisateur tape) de la valeur **différable** (ce qui se calcule à partir d'elle).
- React affiche d'abord le champ à jour, puis la liste filtrée quand le calcul est terminé. Le test attend le résultat avec `waitFor`.
- Différence avec `useTransition` : `useDeferredValue` reçoit une valeur, `useTransition` enveloppe une mise à jour d'état.

### use()

- `use(promesse)` lit le résultat d'une promesse dans un composant. Si elle n'est pas prête, le composant **suspend** : le `Suspense` le plus proche affiche son fallback.
- La promesse est créée sur le serveur, transmise à un composant client, et lue avec `use`. `await` ne fonctionne pas dans un composant client.
- Test : `act` est nécessaire pour laisser React reprendre le rendu après la résolution. Sans lui, le composant reste bloqué sur le fallback.

### createPortal

- Rend un élément dans un autre nœud du DOM (ici `document.body`), tout en gardant la logique du composant d'origine.
- Évite les problèmes de `overflow: hidden` et de `z-index` des parents.
- Le listener `keydown` est ajouté dans un effet et retiré au nettoyage : sans cela, chaque ouverture en ajoute un.

### error.tsx et loading.tsx

- `loading.tsx` : Next enveloppe la page du segment dans un `Suspense` automatique et affiche ce composant pendant le chargement.
- `error.tsx` : error boundary du segment. Il doit être un composant client. Il reçoit `reset()` pour relancer le rendu.
- Ne jamais afficher le message technique de l'erreur à l'utilisateur (`tests/errorBoundary.test.tsx`).
- `export const dynamic = "force-dynamic"` sur `/broken` : sans cela, Next tente de pré-rendre la page pendant le build, et l'erreur fait échouer le build.

## Tests

| Fichier                   | Vérifie                                                  |
| ------------------------- | -------------------------------------------------------- |
| `notesAction.test.ts`     | validation et stockage de la Server Action               |
| `searchBox.test.tsx`      | focus au montage et après effacement (`useRef`)          |
| `filterableList.test.tsx` | filtrage différé (`useDeferredValue`, `memo`)            |
| `quoteView.test.tsx`      | fallback puis contenu (`use`, `Suspense`)                |
| `modal.test.tsx`          | rendu dans `body` (`createPortal`), fermeture avec Échap |
| `errorBoundary.test.tsx`  | message générique et `reset()`                           |

## Ce que tu dois savoir expliquer

1. Pourquoi la validation d'une Server Action doit-elle être refaite côté serveur ?
2. Quelle différence entre modifier `ref.current` et appeler `setState` ?
3. Quand `memo` est-il inutile ?
4. Quelle différence entre `useDeferredValue` et `useTransition` ?
5. Que fait `use()` quand la promesse n'est pas encore résolue ?
6. Pourquoi une modale utilise-t-elle `createPortal` ?
7. Pourquoi `error.tsx` doit-il être un composant client ?
