# securite-jwt-next

Authentification et autorisation dans Next.js : jeton JWT dans un cookie httpOnly, contrôle par rôle côté serveur, et état d'authentification partagé dans React avec un contexte.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # 14 tests : jetons, routes API, contexte React
npm run format     # Prettier
```

Comptes de démonstration : `admin` / `admin-pass` (ADMIN) et `user` / `user-pass` (USER).

## Concepts clés

### Hooks React

- **`useContext`** : lit la valeur fournie par un `Provider` sans la passer en props à chaque niveau (« prop drilling »). `AuthProvider` est placé dans `layout.tsx`, donc tout l'arbre y accède.
- **Hook personnalisé `useAuth`** : encapsule `useContext` et lève une erreur claire si le composant est utilisé hors du Provider. Le test « lève une erreur hors du Provider » le vérifie.
- **`useEffect` avec nettoyage** : au chargement, `AuthProvider` interroge `/api/me`. Le drapeau `active` évite de mettre à jour l'état après le démontage du composant.
- **`useCallback` et `useMemo`** : `login`, `logout` et la valeur du contexte gardent la même identité entre les rendus. Sans cela, chaque consommateur du contexte se re-rendrait à chaque rendu du Provider.
- **`useState`** : formulaire de connexion et liste des tâches.
- **Effet conditionnel** : `TaskPanel` ne charge les tâches que lorsque `user` existe. Le tableau de dépendances `[user]` relance l'effet à la connexion.

### Authentification et autorisation

- **Authentification** = savoir qui fait la requête (le jeton est valide). **Autorisation** = savoir si cette personne a le droit (le rôle convient).
- **401** : pas de session valide. **403** : session valide, rôle insuffisant. Ne pas confondre les deux.
- **JWT signé (HS256)** : le contenu est lisible (base64), mais la signature empêche toute modification sans la clé secrète. Le test « jeton modifié » réécrit le rôle en ADMIN et vérifie le rejet.
- **Expiration** : `exp` limite la durée d'un jeton volé. Le test « jeton expiré » le vérifie.
- **Cookie httpOnly** : le JavaScript du navigateur ne peut pas lire le jeton, ce qui limite le vol par XSS. `sameSite: lax` réduit le CSRF.
- **Le rôle vient du serveur** : l'interface masque le formulaire d'ajout pour un USER, mais c'est la route `POST /api/tasks` qui refuse. Masquer un bouton n'est jamais une sécurité.
- **Mots de passe** : hachés avec bcrypt, comparés avec `bcrypt.compare`. Le code compare même si l'utilisateur n'existe pas, pour ne pas révéler les identifiants valides par le temps de réponse.

### Route Handlers

- `app/api/**/route.ts` exporte des fonctions `GET`, `POST`… qui reçoivent une `NextRequest` et renvoient une `NextResponse`.
- Les tests appellent directement ces fonctions avec une requête construite à la main : pas besoin de serveur.

## Ce que tu dois savoir expliquer

1. Quelle différence entre un 401 et un 403 ?
2. Pourquoi un JWT n'est-il pas chiffré, et pourquoi reste-t-il fiable ?
3. Pourquoi `httpOnly` protège-t-il contre le vol du jeton ?
4. Pourquoi l'autorisation doit-elle être vérifiée dans la route et pas seulement dans l'interface ?
5. À quoi sert un `Context` et quand préférer les props ?
6. Pourquoi `useCallback` et `useMemo` sont-ils utiles pour un contexte ?
