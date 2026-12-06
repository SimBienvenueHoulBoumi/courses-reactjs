# Cours : Performance dans une application React / Next.js

> Prérequis : Server vs Client Components (`08-server-client-components.md`), data fetching (`07-data-fetching.md`). Projets pratiques : `cache-async-next` (cache et invalidation), `capstone-next` (liste de tâches), `config-profils-next` (variables d'environnement).

Une application rapide améliore l'expérience utilisateur et le référencement (SEO). Ce cours aborde les leviers de performance : images, polices, Core Web Vitals, Suspense, et memoization.

---

## 1. Les Core Web Vitals

Google mesure l'expérience utilisateur avec trois indicateurs principaux :

| Métrique | Ce qu'elle mesure | Cible |
|----------|------------------|-------|
| **LCP** (Largest Contentful Paint) | Temps d'affichage du plus grand élément visible | < 2,5 s |
| **INP** (Interaction to Next Paint) | Réactivité aux interactions utilisateur | < 200 ms |
| **CLS** (Cumulative Layout Shift) | Stabilité visuelle (éléments qui bougent) | < 0,1 |

---

## 2. Optimiser les images avec Next.js

Utilise le composant `<Image>` de Next.js au lieu de `<img>` standard. Il optimise automatiquement :
- Le format (WebP, AVIF) selon le navigateur.
- La taille (resize selon l'appareil).
- Le chargement différé (lazy loading) par défaut.
- La priorité pour l'image principale (`priority`).

```tsx
import Image from "next/image";

// ✅ Image optimisée
<Image
  src="/produit.jpg"
  alt="Description du produit"
  width={800}
  height={600}
  priority // image principale (LCP)
/>
```

**Règles :**
- Toujours indiquer `width` et `height` (évite les CLS).
- Utiliser `priority` uniquement pour l'image au-dessus de la ligne de flottaison (LCP).
- Ne jamais utiliser `priority` sur toutes les images (sinon plus de bénéfice).

---

## 3. Optimiser les polices avec `next/font`

Next.js propose `next/font/google` et `next/font/local` pour charger les polices sans déplacement de mise en page (pas de CLS dû au chargement de la police).

```tsx
// app/layout.tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

La police est auto-hébergée (téléchargée au build et servie depuis ton domaine), évitant une requête externe vers Google Fonts.

---

## 4. Suspense et chargement différé

`Suspense` permet d'afficher une interface de chargement pendant qu'un composant attend des données ou un code dynamique.

```tsx
import { Suspense } from "react";

export default function Page() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<div>Chargement des statistiques…</div>}>
        <SlowStats />
      </Suspense>
    </div>
  );
}
```

### Chargement différé d'un composant lourd

```tsx
const HeavyChart = dynamic(() => import("../components/HeavyChart"), {
  loading: () => <div>Chargement du graphique…</div>,
  ssr: false, // ne pas rendre côté serveur si le composant utilise window/localStorage
});
```

Utilise `dynamic()` avec `ssr: false` pour les composants qui dépendent du navigateur (cartes, bibliothèques de visualisation).

---

## 5. Mémoisation côté composant

Évite les re-rendus inutiles avec `React.memo` pour les composants purs :

```tsx
const UserItem = React.memo(({ user }: { user: User }) => {
  return <li>{user.name}</li>;
});
```

`React.memo` fait une comparaison superficielle des props. Si elles n'ont pas changé, le composant ne se re-render pas.

Combine avec `useCallback` et `useMemo` côté parent pour que les props soient stables :

```tsx
const handleClick = useCallback((id: number) => { /* ... */ }, []);
const visibleItems = useMemo(() => items.filter(i => i.active), [items]);
```

**Attention** : la mémoisation a un coût. Ne l'utilise que quand le rendu est coûteux ou que le composant est rendu souvent avec les mêmes props.

---

## 6. Optimiser les listes longues

Pour des centaines de lignes, ne rends pas tout d'un coup. Utilise :
- La pagination (côté serveur).
- Le défilement infini.
- La fenêtre de rendu (windowing) avec des librairies comme `react-window` ou `@tanstack/react-virtual`.

```tsx
// Exemple avec tanstack/react-virtual
import { useVirtualizer } from "@tanstack/react-virtual";

const parentRef = useRef<HTMLDivElement>(null);
const rowVirtualizer = useVirtualizer({
  count: items.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 35,
});

return (
  <div ref={parentRef} style={{ height: 400, overflow: "auto" }}>
    <div style={{ height: rowVirtualizer.getTotalSize() }}>
      {rowVirtualizer.getVirtualItems().map((virtualRow) => (
        <div
          key={virtualRow.key}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: virtualRow.size,
            transform: `translateY(${virtualRow.start}px)`,
          }}
        >
          {items[virtualRow.index].name}
        </div>
      ))}
    </div>
  </div>
);
```

---

## 7. Ce que tu dois savoir expliquer

1. Pourquoi le composant `<Image>` de Next.js est-il préférable à `<img>` ?
2. Quel est l'avantage de `next/font` par rapport à une balise `<link>` vers Google Fonts ?
3. À quoi sert `Suspense` dans une application Next.js ?
4. Quelle différence entre `React.memo` et `useMemo` ?
5. Quand utiliser le rendu côté serveur (Server Component) pour la performance ?

---

## 7. Exercices

1. Dans `capstone-next`, remplace les balises `<img>` par `<Image>` de Next.js avec `width`, `height` et `priority` sur l'image principale.
2. Configure `next/font/google` avec une police de ton choix dans `layout.tsx`.
3. Enveloppe un composant lourd (liste de 500 éléments) dans un `Suspense` avec un fallback de chargement.
4. Mesure ton LCP avec Lighthouse (Chrome DevTools) et identifie l'élément qui le ralentit.
