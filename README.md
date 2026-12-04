# courses-reactjs

Parcours React et Next.js (App Router) en sept projets, avec TypeScript, Prisma et des tests Vitest. Chaque projet a son `.devcontainer`, ses tests et un README qui explique les concepts clés.

Feuille de route semaine par semaine : `ROADMAP.md`.

## Projets

| Projet | Concepts principaux | Tests |
|---|---|---|
| `relations-prisma` | relations Prisma, routes API, page serveur | 5 |
| `migrations-prisma` | migrations, `useState`, `useEffect`, hook personnalisé | 8 |
| `securite-jwt-next` | JWT en cookie httpOnly, rôles, `useContext`, `useMemo` | 14 |
| `config-profils-next` | `.env*`, `NEXT_PUBLIC_`, `useSyncExternalStore`, `useId` | 7 |
| `cache-async-next` | cache TTL, invalidation, `useOptimistic`, `useTransition` | 9 |
| `capstone-next` | `useReducer`, hook personnalisé, `useMemo`, `Suspense` | 9 |
| `react-avance-next` | Server Actions, `useActionState`, `useRef`, `memo`, `useDeferredValue`, `use()`, `createPortal`, gestion d'erreur | 12 |

## Cours

- `cours/01-hooks.md` : règles des hooks, `useState`, `useEffect`, `useMemo`/`useCallback`, `useReducer`, hooks personnalisés, hooks React 19.
- `cours/02-contexts.md` : prop drilling, `createContext`, `Provider`, hook de garde, re-rendus.

**Ordre conseillé** : `01-hooks.md`, `migrations-prisma`, `02-contexts.md`, `securite-jwt-next`, puis les autres projets.

## Lancer un projet

```bash
cd migrations-prisma
npm install            # génère aussi le client Prisma (postinstall)
npm test
npm run dev
```

Les projets Prisma utilisent SQLite dans un fichier local (`dev.db`, ignoré par Git). Lance `npx prisma migrate deploy` avant `npm run dev` si la base n'existe pas encore.

## Règles

- Aucun secret dans un fichier versionné. Les valeurs `dev-only-…` sont réservées au développement.
- Jamais de secret avec le préfixe `NEXT_PUBLIC_`.
