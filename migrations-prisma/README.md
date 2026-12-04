# migrations-prisma

Projet Next.js (App Router) avec Prisma. Objectif : faire évoluer un schéma de base de données sans casser les données existantes, et comprendre les hooks React.

## Lancer

```bash
npm install
npx prisma migrate deploy   # applique les migrations à dev.db
npm run dev                 # http://localhost:3000/products
npm test                    # réapplique les migrations sur test.db puis lance Vitest
```

Dans le devcontainer, ces étapes sont faites automatiquement.

## Concepts clés

### Migrations

- Une migration = un dossier SQL horodaté dans `prisma/migrations/`. Elles s'appliquent dans l'ordre de leur nom.
- **Ne modifie jamais une migration déjà appliquée** : crée-en une nouvelle. Sinon, les bases déjà migrées divergent du code.
- `prisma migrate dev --name xxx` : crée la migration à partir du changement de schéma (développement).
- `prisma migrate deploy` : applique les migrations existantes, sans rien générer (production, CI).
- Ici : `init` crée la table `Product`, `add_stock` ajoute `stock Int @default(0)`. Le `@default` permet d'ajouter une colonne `NOT NULL` à une table qui contient déjà des lignes.
- Piège rencontré : deux migrations créées dans la même seconde reçoivent le même horodatage et s'appliquent dans le mauvais ordre. Vérifie toujours l'ordre des dossiers.

### Hooks React

- `useState` : garde une valeur entre deux rendus. `setCount((c) => c + 1)` utilise la forme fonctionnelle, sûre quand plusieurs mises à jour s'enchaînent.
- `useCallback` : garde la même fonction entre les rendus (utile pour un enfant mémorisé ou une dépendance d'effet).
- `useEffect` : synchronise le composant avec un système extérieur (ici `document.title`). Le tableau de dépendances dit quand relancer l'effet ; la fonction retournée sert au nettoyage.
- **Règles des hooks** : appelés au premier niveau d'un composant ou d'un hook, jamais dans un `if`, une boucle ou après un `return`. React identifie les états par leur ordre d'appel.
- **Hook personnalisé** : fonction dont le nom commence par `use`, qui réutilise de la logique d'état. `useStockCounter` est testé sans aucune interface avec `renderHook`.

### Composants serveur et client

- Par défaut, un composant est **serveur** : il peut lire la base, il n'a ni état ni hooks d'interaction.
- `"use client"` en tête de fichier fait un composant **client** : il peut utiliser `useState`, `useEffect` et les événements. `StockCounter` est client, `page.tsx` reste serveur.
- Limite volontaire de `StockCounter` : le compteur n'est pas enregistré en base. Le cours suivant (actions serveur) le fera.

### Incrément atomique

`restock` utilise `{ increment: n }` : Prisma écrit `stock = stock + n` en une seule requête SQL. Lire la valeur, l'ajouter puis réécrire perdrait des mises à jour lors de demandes simultanées.

## Tests

- `tests/migrations.test.ts` : vérifie que la colonne `stock` existe avec sa valeur par défaut (lecture de `PRAGMA table_info`), et les règles métier.
- `tests/useStockCounter.test.tsx` : teste le hook seul, puis le composant et son effet (environnement `jsdom`, en tête de fichier).

## Ce que tu dois savoir expliquer

1. Pourquoi une migration déjà appliquée ne se modifie pas ?
2. Quelle est la différence entre `migrate dev` et `migrate deploy` ?
3. Pourquoi `useState` ne peut pas être appelé après un `return` conditionnel ?
4. Quand utiliser un hook personnalisé plutôt qu'un composant ?
5. Pourquoi `StockCounter` a-t-il besoin de `"use client"` ?
