# Cours : les Contexts React

> Prérequis : `useState`, `useEffect`, props. Projet pratique : `../securite-jwt-next` (`src/hooks/AuthContext.tsx`).

## 1. Le problème : le « prop drilling »

Une information utilisée loin dans l'arbre (l'utilisateur connecté, le thème, la langue) doit passer par chaque composant intermédiaire, même ceux qui ne s'en servent pas :

```tsx
<App user={user}>
  <Layout user={user}>
    <Sidebar user={user}>
      <UserMenu user={user} />   // seul composant qui l'utilise vraiment
```

Chaque intermédiaire doit déclarer et transmettre `user`. Un renommage ou un ajout devient pénible, et le code se remplit de props inutiles.

Un **contexte** permet à un composant de lire une valeur directement, sans passer par les parents.

## 2. Les trois pièces

```tsx
// 1. Créer le contexte, avec une valeur par défaut
const ThemeContext = createContext<Theme | undefined>(undefined);

// 2. Fournir la valeur à un sous-arbre
<ThemeContext.Provider value={theme}>
  {children}
</ThemeContext.Provider>

// 3. Lire la valeur, de n'importe quel descendant
const theme = useContext(ThemeContext);
```

- `createContext` définit la forme du contexte.
- `Provider` fournit la valeur. Tous les descendants qui appellent `useContext` la reçoivent.
- `useContext` lit la valeur la plus proche dans l'arbre.

## 3. Un hook personnalisé comme porte d'entrée

Au lieu d'exporter le contexte, on exporte un hook qui le lit et vérifie qu'un Provider existe :

```tsx
export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth doit être utilisé à l'intérieur de <AuthProvider>");
  return context;
}
```

Avantages :
- l'appelant n'a pas besoin de connaître le contexte ;
- une erreur de montage (oubli du Provider) est signalée tout de suite, pas par un `undefined` plus loin ;
- on peut changer l'implémentation interne sans toucher aux composants.

## 4. Où placer le Provider

Le Provider garde un état, donc il est dans un composant client. Dans l'App Router, on le place dans `layout.tsx` :

```tsx
// app/layout.tsx (serveur)
<body><AuthProvider>{children}</AuthProvider></body>
```

Tout l'arbre sous le layout peut alors appeler `useAuth()`. Un composant serveur ne peut pas appeler `useContext` : seuls les composants client le peuvent.

## 5. Le piège des re-rendus

Quand la valeur fournie change, **tous** les consommateurs se re-rendent, même ceux qui n'utilisent qu'une partie de la valeur.

**a) Mémoriser la valeur avec `useMemo`** : si `user` et `loading` n'ont pas changé, l'objet ne change pas, donc pas de re-rendu inutile.

```tsx
const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout]);
```

**b) Stabiliser les fonctions avec `useCallback`** : sans cela, `login` est une nouvelle fonction à chaque rendu, et `useMemo` ne sert à rien.

```tsx
const login = useCallback(async (u: string, p: string) => { /* ... */ }, []);
```

**c) Découper les contextes** : un contexte qui contient à la fois un état qui change souvent et des fonctions stables force tout le monde à se re-rendre. On sépare souvent en deux : un contexte « données » et un contexte « actions ».

## 6. Quand ne pas utiliser de contexte

- **Données qui changent très souvent** (position de la souris, saisie à chaque frappe) : chaque changement re-rend tous les consommateurs. Préférer un état local, ou un store avec abonnement sélectif.
- **Données serveur** (liste de produits, résultat d'une requête) : les Server Components et `fetch` sont plus simples. Un contexte n'est pas un cache.
- **Une seule dépendance directe** : passer une prop suffit. Ne pas créer de contexte « au cas où ».

Règle pratique : un contexte sert à partager un état **transversal** (session, thème, langue, préférences), lu par beaucoup de composants et qui change rarement.

## 7. Tester un composant qui utilise un contexte

```tsx
// a) Envelopper le composant dans le Provider réel
const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;
renderHook(() => useAuth(), { wrapper });

// b) Fournir une valeur fictive, pour isoler le composant
render(
  <AuthContext.Provider value={{ user: null, loading: false, login, logout }}>
    <LoginForm />
  </AuthContext.Provider>,
);
```

Le test « lève une erreur hors du Provider » de `securite-jwt-next` vérifie le garde-fou du hook.

## 8. Exercice

Dans `securite-jwt-next` :

1. Ajoute un contexte `ThemeContext` avec `theme` et `toggleTheme`, fourni dans `layout.tsx`.
2. Écris un hook `useTheme` avec le garde-fou.
3. Vérifie avec un test que `toggleTheme` fait passer `light` à `dark`, sans passer par des props.
4. Décide : ce contexte doit-il être découpé en deux ? Justifie.

## Ce que tu dois savoir expliquer

1. Quel problème résout un contexte, et quel problème il ne résout pas ?
2. Pourquoi le hook de contexte vérifie-t-il la présence du Provider ?
3. Pourquoi un composant serveur ne peut-il pas lire un contexte ?
4. Pourquoi un `useMemo` sur la valeur du Provider ne suffit-il pas si les fonctions changent à chaque rendu ?
5. Donne deux cas où un contexte est une mauvaise idée.
