# config-profils-next

Configuration par environnement dans Next.js : fichiers `.env*`, validation au démarrage, séparation client/serveur, et un hook React qui lit une source externe.

## Lancer

```bash
npm install
npm run dev        # charge .env, .env.development
npm run build && npm start   # charge .env, .env.production
npm test           # 7 tests
npm run format
```

## Concepts clés

### Fichiers d'environnement

- Next charge `.env` puis le fichier du mode : `.env.development` pour `dev`, `.env.production` pour `build` / `start`. Une variable du fichier spécifique surcharge celle de `.env`.
- `.env.local` et `.env*.local` contiennent les valeurs privées de chaque développeur. Ils ne se commitent jamais (c'est pourquoi `.env.example` existe).
- **Aucun secret dans un fichier commité.** Les secrets de production arrivent par l'environnement du serveur ou du gestionnaire de secrets.

### Préfixe NEXT*PUBLIC*

- Une variable `NEXT_PUBLIC_*` est copiée **dans le JavaScript envoyé au navigateur** au moment du build.
- Les autres variables restent sur le serveur. `publicConfig.ts` ne lit que `NEXT_PUBLIC_APP_NAME`.
- Piège : `process.env.NEXT_PUBLIC_X` doit être écrit en toutes lettres pour que Next puisse le remplacer. Un `process.env[nom]` dynamique ne fonctionne pas côté client.

### Validation au démarrage

- `loadConfig(env)` vérifie chaque variable et lance une erreur claire si l'une manque ou est mal formée. L'application échoue **au démarrage**, pas au premier utilisateur.
- L'environnement est passé en paramètre : la fonction se teste sans modifier `process.env`.

### useSyncExternalStore

- Relie React à une source qu'il ne contrôle pas : `localStorage`, `matchMedia`, un store externe.
- Trois fonctions : `subscribe` (s'abonner, renvoyer le désabonnement), `getSnapshot` (lire la valeur courante), `getServerSnapshot` (valeur pendant le rendu serveur, où `localStorage` n'existe pas).
- **`getSnapshot` doit renvoyer une valeur stable** (un string ou un objet mis en cache) : sinon React croit qu'elle change à chaque rendu et boucle.
- Pourquoi pas `useState` + `useEffect` ? Parce qu'on évite un premier rendu avec la mauvaise valeur et les désynchronisations entre onglets.

### useId

- Génère un identifiant stable, identique côté serveur et client, pour relier un `<label>` à son champ. Ne pas l'utiliser comme clé de liste.

## Tests

- `tests/config.test.ts` : valeurs par défaut, variable manquante, valeur hors bornes.
- `tests/useTheme.test.tsx` : le hook seul, puis le composant. Node 26 fournit une `localStorage` expérimentale qui masque celle de jsdom ; les tests la remplacent par une version en mémoire.

## Ce que tu dois savoir expliquer

1. Pourquoi un secret ne doit-il jamais porter le préfixe `NEXT_PUBLIC_` ?
2. Quelle est la différence entre `.env` et `.env.local` ?
3. Pourquoi valider la configuration au démarrage plutôt qu'à l'usage ?
4. Pourquoi `getSnapshot` doit-il renvoyer une valeur stable ?
5. À quoi sert `getServerSnapshot` ?
