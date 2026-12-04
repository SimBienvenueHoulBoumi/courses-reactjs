# cache-async-next

Cache mémoire avec durée de vie, invalidation après écriture, et mise à jour optimiste côté interface avec `useOptimistic` et `useTransition`.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000/prices/ABC-1
npm test           # 9 tests
npm run format
```

## Concepts clés

### Cache et invalidation

- Un cache évite de recalculer ou de redemander une donnée coûteuse. Ici, `getPrice` n'appelle le fournisseur (simulé, 50 ms) que si la valeur est absente ou expirée.
- **Durée de vie (TTL)** : une entrée expire. L'expiration est vérifiée à la lecture (« paresseuse »).
- **Invalidation** : après une écriture, on supprime l'entrée (`setPrice` → `cache.delete`). Sinon, les lecteurs voient l'ancienne valeur jusqu'à expiration.
- L'horloge est injectable (`now`), ce qui permet de tester l'expiration sans attendre.
- Un piège classique : un cache en mémoire est propre à chaque processus. En production avec plusieurs instances, il faut un cache partagé (Redis) ou un cache de Next avec invalidation par étiquette.

### useOptimistic

- Affiche tout de suite la valeur attendue, avant la réponse du serveur.
- Quand la transition se termine, React revient **automatiquement** à la valeur réelle (`price`). Si la sauvegarde échoue, pas besoin de restaurer l'ancienne valeur à la main : `PriceEditor` ne met `price` à jour qu'en cas de succès.
- Le test « revient à l'ancien prix si la sauvegarde échoue » le vérifie.

### useTransition

- `startTransition` marque une mise à jour comme non urgente. Une fonction **asynchrone** est acceptée : `isPending` reste vrai jusqu'à la fin de la promesse.
- Les `setState` appelés dans la transition sont sûrs à côté de `useOptimistic`, et le bouton est désactivé pendant l'envoi (`disabled={isPending}`).

### Composant serveur qui alimente un client

- `page.tsx` est un composant serveur : il lit le prix via le cache, puis le passe en prop à `PriceEditor`, qui est client.
- Les props passées d'un serveur à un client doivent être sérialisables (nombres, chaînes, objets simples), pas des fonctions.

### Route dynamique

- En Next 16, `params` est une **promesse** : `const { sku } = await params`.

## Tests

- `ttlCache.test.ts` : expiration avec une horloge simulée.
- `prices.test.ts` : le fournisseur n'est appelé qu'une fois pour deux lectures ; `setPrice` invalide le cache.
- `api.test.ts` : PATCH puis GET, validation.
- `PriceEditor.test.tsx` : mise à jour optimiste confirmée, puis retour à l'ancienne valeur en cas d'erreur.

## Ce que tu dois savoir expliquer

1. Pourquoi invalider le cache après une écriture ?
2. Pourquoi un cache en mémoire pose-t-il problème avec plusieurs instances ?
3. Que fait `useOptimistic` quand la transition se termine ?
4. Quel rôle joue `isPending` ?
5. Pourquoi un composant serveur ne peut-il pas passer une fonction à un composant client ?
