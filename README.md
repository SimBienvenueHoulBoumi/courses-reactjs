# courses-reactjs

Parcours React et Next.js (App Router) en treize semaines, avec TypeScript, Prisma et des tests Vitest. Chaque projet a son `.devcontainer`, ses tests et un README qui explique les concepts clés.

Feuille de route semaine par semaine : `ROADMAP.md`.

## Projets

| Projet | Concepts principaux | Tests |
|---|---|---|
| `relations-prisma` | relations Prisma, routes API, page serveur | 5 |
| `migrations-prisma` | migrations, `useState`, `useEffect`, hook personnalisé | 8 |
| `securite-jwt-next` | JWT en cookie httpOnly, rôles, `useContext`, `useMemo` | 14 |
| `config-profils-next` | `.env*`, `NEXT_PUBLIC_`, validation, `useSyncExternalStore`, `useId` | 7 |
| `cache-async-next` | cache TTL, invalidation, `useOptimistic`, `useTransition` | 9 |
| `capstone-next` | `useReducer`, hook personnalisé, `useMemo`, `Suspense` | 9 |
| `react-avance-next` | Server Actions, `useActionState`, `useRef`, `memo`, `useDeferredValue`, `use()`, `createPortal`, gestion d'erreur | 12 |

## Cours

| Cours | Concepts |
|-------|----------|
| `cours/01-hooks.md` | règles des hooks, `useState`, `useEffect`, `useMemo`/`useCallback`, `useReducer`, hooks personnalisés, hooks React 19 |
| `cours/02-contexts.md` | prop drilling, `createContext`, `Provider`, hook de garde, re-rendus |
| `cours/03-typescript-react.md` | typer les props, événements, génériques, discriminated unions, utility types |
| `cours/04-tests-react.md` | React Testing Library, Vitest, `renderHook`, mocks, tests de composants et de contexte |
| `cours/05-etat-global.md` | Context API vs Zustand, abonnement sélectif, persistance, quand utiliser quoi |
| `cours/06-formulaires.md` | React Hook Form + Zod, validation, champs dynamiques, erreurs serveur |
| `cours/07-data-fetching.md` | `useEffect` vs TanStack Query vs SWR, cache, dédoublonnage, retry, invalidation, mutations |
| `cours/08-server-client-components.md` | Server Components vs Client Components, `"use client"`, pattern children |
| `cours/09-nextjs-avance.md` | Server Actions, Route Handlers, Middleware, ISR/SSG, revalidation |
| `cours/10-deploiement.md` | variables d'environnement, `.env.production`, Vercel, Docker, Kubernetes |
| `cours/11-accessibilite.md` | HTML sémantique, focus clavier, labels, ARIA, contrastes, tests manuels |
| `cours/12-performance.md` | images Next.js, `next/font`, Core Web Vitals (LCP, INP, CLS), Suspense, `React.memo`, virtualisation |
| `cours/13-ecosysteme-ui.md` | Tailwind CSS, shadcn/ui, design system, composants réutilisables |

## Ordre conseillé

| Semaine | Cours | Projet pratique | Validation |
|---------|-------|-----------------|------------|
| 1 | `cours/01-hooks.md` | `relations-prisma` | Expliquer pourquoi un composant serveur ne peut pas utiliser `useState` |
| 2 | `cours/02-contexts.md` | `securite-jwt-next` | Ajouter un contexte de thème avec son hook de garde |
| 3 | `cours/03-typescript-react.md` | `config-profils-next` | Créer un type `AuthState` modélisant `idle` / `authenticated` / `error` avec une discriminated union |
| 4 | `cours/04-tests-react.md` | `migrations-prisma` | Écrire un test qui vérifie que `useAuth` lance une erreur hors du `AuthProvider` |
| 5 | `cours/05-etat-global.md` | `cache-async-next` | Remplacer `AuthContext` par un store Zustand avec persistance `localStorage` |
| 6 | `cours/06-formulaires.md` | `capstone-next` | Créer un formulaire de login avec email requis + format email, mot de passe requis + 8 caractères minimum |
| 7 | `cours/07-data-fetching.md` | `react-avance-next` | Remplacer un `useEffect` de chargement par `useQuery`, et invalider le cache après une mutation |
| 8 | `cours/08-server-client-components.md` | `capstone-next` | Expliquer pourquoi un composant serveur ne peut pas utiliser `useState` ; isoler l'interactivité dans des Client Components |
| 9 | `cours/09-nextjs-avance.md` | `securite-jwt-next` | Créer une Middleware qui protège les routes `/dashboard` ; créer une Server Action de suppression avec invalidation de cache |
| 10 | `cours/10-deploiement.md` | (aucun projet dédié) | Créer un `.env.example`, déployer sur Vercel ou builder une image Docker |
| 11 | `cours/11-accessibilite.md` | `securite-jwt-next` | Naviguer au clavier dans l'application ; associer un label à chaque champ de formulaire |
| 12 | `cours/12-performance.md` | `capstone-next` | Remplacer les `` par `<Image>` ; configurer `next/font` ; mesurer le LCP avec Lighthouse |
| 13 | `cours/13-ecosysteme-ui.md` | `capstone-next` | Initialiser Tailwind ; ajouter le composant `Button` de shadcn/ui ; créer un `TaskCard` réutilisable |

## Méthode pour apprendre « de tête »

1. **Lire puis fermer.** Lis un cours, ferme-le, réécris les concepts clés de mémoire. Compare ensuite.
2. **Une page blanche par semaine.** Recrée un projet complet sans copier-coller. Chronomètre-toi.
3. **Provoquer les erreurs.** Casse volontairement un test ou un rendu et explique le message d'erreur avant de le corriger.
4. **Expliquer à voix haute.** Si tu ne peux pas expliquer un choix (pourquoi `useMemo`, pourquoi un Client Component, pourquoi Zod), tu ne le maîtrises pas encore.
5. **Un commit par exercice.** Ton historique Git devient ton journal de progression.

## Auto-évaluation

Coche ce que tu sais faire **sans documentation**.

### React
- [ ] Créer un composant avec `useState`, `useEffect`, `useReducer`
- [ ] Respecter les règles des hooks et expliquer pourquoi
- [ ] Écrire un hook personnalisé et le tester avec `renderHook`
- [ ] Choisir entre `useState` et `useReducer`, et écrire un reducer pur
- [ ] Créer un contexte avec son Provider et son hook de garde
- [ ] Expliquer le piège des re-rendus dans un contexte et comment l'éviter
- [ ] Créer un composant générique typé avec TypeScript
- [ ] Expliquer la différence entre `interface` et `type`

### Tests
- [ ] Écrire un test de composant avec React Testing Library
- [ ] Tester un hook personnalisé avec `renderHook`
- [ ] Mocker un appel API dans un test de composant
- [ ] Expliquer la différence entre `getByRole` et `getByTestId`

### État global et formulaires
- [ ] Créer un store Zustand avec abonnement sélectif
- [ ] Expliquer quand préférer Zustand au Context API
- [ ] Valider un formulaire avec React Hook Form + Zod
- [ ] Afficher une erreur serveur dans un champ de formulaire

### Données serveur et Next.js
- [ ] Récupérer des données avec `useQuery` (TanStack Query)
- [ ] Invalider un cache après une mutation
- [ ] Différencier un Server Component et un Client Component
- [ ] Expliquer pourquoi un composant serveur ne peut pas utiliser `useState`
- [ ] Créer une Server Action et une Route Handler
- [ ] Protéger une route avec un Middleware

### Déploiement, accessibilité, performance
- [ ] Configurer les variables d'environnement (serveur vs `NEXT_PUBLIC_*`)
- [ ] Déployer sur Vercel ou avec Docker
- [ ] Naviguer au clavier dans ton application et vérifier le focus
- [ ] Associer un label à chaque champ de formulaire
- [ ] Utiliser `<Image>` de Next.js et `next/font` pour optimiser le LCP
- [ ] Utiliser Tailwind CSS et shadcn/ui pour construire une interface cohérente

Si tu as moins de 15 cases cochées après la semaine 8, refais la semaine où tu bloques.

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
