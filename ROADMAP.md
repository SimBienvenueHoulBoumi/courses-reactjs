# Feuille de route — React / Next.js

Parcours en treize semaines, à faire dans l'ordre. Chaque semaine a un objectif, un ou plusieurs cours, un ou plusieurs projets pratiques, et une validation : tu ne passes à la semaine suivante que si tu sais faire la validation **sans documentation**.

| Parcours | Durée | Où se trouve le code |
|----------|-------|----------------------|
| React / Next.js (TypeScript, Prisma) | 13 semaines | dépôt `courses-reactjs` |

## Prérequis

- **React / Next.js** : Node 24 et npm, VS Code avec les devcontainers. Les projets Prisma utilisent SQLite (fichier local, rien à installer).
- **TypeScript** : bases (voir cours `03-typescript-react.md`).
- **Les deux** : Git, et l'habitude de lire un test qui échoue avant de toucher au code.

## Parcours React / Next.js — 13 semaines

| Semaine | Cours | Concepts | Projet pratique | Validation |
|---------|-------|----------|-----------------|------------|
| 1 | `cours/01-hooks.md` | Règles des hooks, `useState`, `useEffect`, `useMemo`/`useCallback`, `useReducer`, hooks personnalisés, hooks React 19 | `relations-prisma` | Expliquer pourquoi un composant serveur ne peut pas utiliser `useState` |
| 2 | `cours/02-contexts.md` | Context API, prop drilling, `createContext`, `Provider`, hook de garde, re-rendus | `securite-jwt-next` | Ajouter un contexte de thème avec son hook de garde, sans passer par des props |
| 3 | `cours/03-typescript-react.md` | Typer les props, événements, génériques, discriminated unions, utility types | `config-profils-next` | Créer un type `AuthState` modélisant `idle` / `authenticated` / `error` avec une discriminated union |
| 4 | `cours/04-tests-react.md` | React Testing Library, Vitest, `renderHook`, mocks, tests de composants et de contexte | `migrations-prisma` | Écrire un test qui vérifie que `useAuth` lance une erreur hors du `AuthProvider` |
| 5 | `cours/05-etat-global.md` | Context API vs Zustand, abonnement sélectif, persistance, quand utiliser quoi | `cache-async-next` | Remplacer `AuthContext` par un store Zustand avec persistance `localStorage` |
| 6 | `cours/06-formulaires.md` | React Hook Form + Zod, validation, champs dynamiques, erreurs serveur | `capstone-next` | Créer un formulaire de login avec email requis + format email, mot de passe requis + 8 caractères minimum |
| 7 | `cours/07-data-fetching.md` | `useEffect` vs TanStack Query vs SWR, cache, dédoublonnage, retry, invalidation, mutations | `react-avance-next` | Remplacer un `useEffect` de chargement par `useQuery`, et invalider le cache après une mutation |
| 8 | `cours/08-server-client-components.md` | Server vs Client Components, `"use client"`, pattern children, contexte côté client | `capstone-next` | Expliquer pourquoi un composant serveur ne peut pas utiliser `useState` ; isoler l'interactivité dans des Client Components |
| 9 | `cours/09-nextjs-avance.md` | Server Actions, Route Handlers, Middleware, ISR/SSG, revalidation | `securite-jwt-next` | Créer une Middleware qui protège les routes `/dashboard` ; créer une Server Action de suppression avec invalidation de cache |
| 10 | `cours/10-deploiement.md` | Variables d'environnement, `.env.production`, Vercel, Docker, Kubernetes | (aucun projet dédié) | Créer un `.env.example`, déployer sur Vercel ou builder une image Docker |
| 11 | `cours/11-accessibilite.md` | HTML sémantique, focus clavier, labels, ARIA, contrastes, tests manuels | `securite-jwt-next` | Naviguer au clavier dans l'application ; associer un label à chaque champ de formulaire |
| 12 | `cours/12-performance.md` | Images Next.js, `next/font`, Core Web Vitals (LCP, INP, CLS), Suspense, `React.memo`, virtualisation | `capstone-next` | Remplacer les `` par `<Image>` ; configurer `next/font` ; mesurer le LCP avec Lighthouse |
| 13 | `cours/13-ecosysteme-ui.md` | Tailwind CSS, shadcn/ui, design system, composants réutilisables | `capstone-next` | Initialiser Tailwind ; ajouter le composant `Button` de shadcn/ui ; créer un `TaskCard` réutilisable |

## Critères de passage

- **React / Next.js** : au moins 15 des 20 cases de l'auto-évaluation du README cochées avant la semaine 13.
- Une semaine n'est validée que si son projet passe ses tests **et** que tu sais refaire un exercice de la semaine sans l'ouvrir.

## Comment avancer

- Une semaine = un commit par exercice, pour garder une trace de ta progression.
- Quand tu bloques, lis le test qui échoue avant de chercher la solution.
- Refais une semaine entière si tu n'arrives pas à expliquer la validation à voix haute.

## Après le parcours

Ce parcours ne couvre pas tout. Les étapes suivantes, dans l'ordre conseillé :

1. **Tests de bout en bout** : Playwright sur une application Next.js.
2. **Persistance réelle** : remplacer les données en mémoire par une base PostgreSQL, avec un conteneur de test.
3. **Déploiement** : construire une image, la lancer dans un pod Kubernetes, lire ses logs et ses métriques.
4. **Observabilité** : traces et erreurs côté Next.js.
5. **Un projet personnel** : refaire un des projets de zéro, avec un sujet que tu choisis.
