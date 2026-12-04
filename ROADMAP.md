# Feuille de route — Spring Boot et React / Next.js

Deux parcours indépendants, à faire dans l'ordre de chaque tableau. Chaque semaine a un objectif, un ou plusieurs projets, et une validation : tu ne passes à la semaine suivante que si tu sais faire la validation **sans documentation**.

| Parcours | Durée | Où se trouve le code |
|---|---|---|
| Spring Boot (Java 21, Gradle) | 8 semaines | dépôt `courses-springboot` |
| React / Next.js (TypeScript, Prisma) | 7 semaines | dépôt `courses-reactjs` |

## Prérequis

- **Spring Boot** : Java 21, Gradle (wrapper inclus dans chaque projet), VS Code ou IntelliJ avec les devcontainers.
- **React / Next.js** : Node 24 et npm, VS Code avec les devcontainers. Les projets Prisma utilisent SQLite (fichier local, rien à installer).
- **Les deux** : Git, et l'habitude de lire un test qui échoue avant de toucher au code.

## Parcours Spring Boot — 8 semaines

| Semaine | Projet | Concepts | Validation |
|---|---|---|---|
| 1 | `ntiers-taskmanagers` | Controller → Service → Repository, JPA, codes HTTP | Écrire de mémoire un `@GetMapping` qui renvoie 404 |
| 2 | `tests-taskmanagers` | Tests unitaires, slices `@DataJpaTest` et `@WebMvcTest`, intégration | Expliquer pourquoi un stub inutile fait échouer Mockito |
| 3 | `exceptions-taskmanagers` | Exceptions métier, `@RestControllerAdvice`, `ProblemDetail` | Écrire un handler qui renvoie un `ProblemDetail` |
| 4 | `clean`, `modular`, `hexagonal` | Architectures : dépendances, ports, adaptateurs | Expliquer pourquoi le domaine d'`hexagonal` n'a aucune annotation Spring |
| 5 | `jpa-relations`, `flyway-migrations` | Relations, `cascade`, `orphanRemoval`, N+1, migrations SQL | Corriger un N+1 ; ajouter une migration sans modifier les précédentes |
| 6 | `securite-jwt` | Spring Security, JWT, rôles, 401 contre 403 | Ajouter une route réservée à ADMIN avec son test de 403 |
| 7 | `config-profils`, `cache-async` | Profils, configuration validée, `@Cacheable`, `@CacheEvict`, `@Async` | Expliquer pourquoi un appel interne ne passe pas par le cache |
| 8 | `capstone-gestion-projets` | Intégration de tout le parcours | Expliquer le rôle de chaque couche et où vit chaque règle de sécurité |

## Parcours React / Next.js — 7 semaines

Lis les cours dans `cours/` avant les projets qui s'y rattachent.

| Semaine | Lecture et projet | Concepts | Validation |
|---|---|---|---|
| 1 | `cours/01-hooks.md` puis `relations-prisma` | Hooks, Prisma, relations, routes API, page serveur | Expliquer pourquoi un composant serveur ne peut pas utiliser `useState` |
| 2 | `migrations-prisma` | Migrations, `useState`, `useEffect`, hook personnalisé | Expliquer pourquoi une migration appliquée ne se modifie jamais |
| 3 | `cours/02-contexts.md` puis `securite-jwt-next` | JWT en cookie httpOnly, rôles, `useContext`, `useMemo`, `useCallback` | Ajouter un contexte de thème avec son hook de garde |
| 4 | `config-profils-next` | `.env*`, `NEXT_PUBLIC_`, validation, `useSyncExternalStore`, `useId` | Expliquer pourquoi un secret ne porte jamais `NEXT_PUBLIC_` |
| 5 | `cache-async-next` | Cache TTL, invalidation, `useOptimistic`, `useTransition` | Expliquer ce que fait `useOptimistic` quand la sauvegarde échoue |
| 6 | `capstone-next` | `useReducer`, hook personnalisé, `useMemo`, `Suspense` | Écrire un reducer pur et le tester sans React |
| 7 | `react-avance-next` | Server Actions, `useActionState`, `useRef`, `memo`, `useDeferredValue`, `use()`, `createPortal`, `error.tsx` | Écrire une Server Action validée côté serveur et expliquer pourquoi `ref.current` ne déclenche pas de rendu |

## Critères de passage

- **Spring Boot** : au moins 14 des 19 cases de l'auto-évaluation du README racine cochées avant la semaine 8.
- **React / Next.js** : au moins 6 des 8 cases cochées avant la semaine 6, et 7 des 8 avant la semaine 7.
- Une semaine n'est validée que si son projet passe ses tests **et** que tu sais refaire un exercice de la semaine sans l'ouvrir.

## Après le parcours

Ce parcours ne couvre pas tout. Les étapes suivantes, dans l'ordre conseillé :

1. **Persistance réelle** : remplacer les dépôts en mémoire par une base PostgreSQL, avec un conteneur de test.
2. **Tests de bout en bout** : Playwright sur une application Next.js.
3. **Déploiement** : construire une image, la lancer dans un pod Kubernetes, lire ses logs et ses métriques.
4. **Observabilité** : Actuator côté Spring, traces et erreurs côté Next.js.
5. **Un projet personnel** : refaire un des projets de zéro, avec un sujet que tu choisis.

## Comment avancer

- Une semaine = un commit par exercice, pour garder une trace de ta progression.
- Quand tu bloques, lis le test qui échoue avant de chercher la solution.
- Refais une semaine entière si tu n'arrives pas à expliquer la validation à voix haute.
