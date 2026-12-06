# Cours : Écosystème UI (Tailwind CSS, shadcn/ui, composants)

> Prérequis : CSS de base, composants React, accessibilité (`11-accessibilite.md`). Projets pratiques : tous les projets Next.js du parcours.

Construire une interface moderne et cohérente demande du CSS et des composants réutilisables. Ce cours présente **Tailwind CSS** (CSS utilitaire) et **shadcn/ui** (bibliothèque de composants accessible), deux standards de l'écosystème React/Next.js actuel.

---

## 1. Tailwind CSS : CSS utilitaire

Tailwind fournit des classes utilitaires pour styliser directement dans le JSX, sans écrire de fichiers CSS séparés.

```tsx
// ✅ Avec Tailwind
<button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
  Enregistrer
</button>
```

| Fonction | Classe Tailwind |
|----------|-----------------|
| Couleur de fond | `bg-blue-600`, `bg-gray-100` |
| Couleur du texte | `text-white`, `text-gray-900` |
| Espacement intérieur | `px-4` (padding horizontal 1rem), `py-2` (vertical 0.5rem) |
| Arrondi | `rounded`, `rounded-full` |
| Espacement extérieur | `m-4`, `mx-auto` |
| Flexbox | `flex`, `flex-col`, `items-center`, `justify-between` |
| Grille | `grid`, `grid-cols-3`, `gap-4` |
| Responsive | `sm:`, `md:`, `lg:` (ex: `md:flex lg:grid-cols-2`) |
| États | `hover:`, `focus:`, `disabled:`, `active:` |

### Configuration dans Next.js

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Puis configure `tailwind.config.ts` et ajoute les directives dans ton CSS global :

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 2. shadcn/ui : composants accessibles et copiables

**shadcn/ui** n'est pas une bibliothèque classique à installer via npm. C'est une collection de composants (Radix UI + Tailwind) que tu copies dans ton propre projet. Tu possèdes le code et peux le modifier.

### Installation

```bash
npx shadcn-ui@latest init
```

Puis ajoute les composants dont tu as besoin :

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add input
npx shadcn-ui@latest add form
```

### Utilisation

```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  return (
    <form className="space-y-4">
      <Input label="Email" type="email" placeholder="email@example.com" />
      <Input label="Mot de passe" type="password" />
      <Button type="submit">Se connecter</Button>
    </form>
  );
}
```

**Avantages :**
- Composants accessibles par défaut (basés sur Radix UI primitives).
- Entièrement personnalisable (c'est ton code).
- Pas de runtime lourd (pas de bibliothèque JS supplémentaire au-delà de Radix).
- Design cohérent et moderne.

---

## 3. Créer tes propres composants réutilisables

Même avec shadcn/ui, tu auras besoin de composants spécifiques à ton domaine. Crée un dossier `components/ui/` et `components/`.

```tsx
// components/UserCard.tsx
import Image from "next/image";

interface UserCardProps {
  user: { id: number; name: string; avatar?: string };
  onSelect: (id: number) => void;
}

export function UserCard({ user, onSelect }: UserCardProps) {
  return (
    <div className="border rounded p-4 hover:shadow-md cursor-pointer transition-shadow" onClick={() => onSelect(user.id)}>
      {user.avatar ? <Image src={user.avatar} alt={user.name} width={40} height={40} className="rounded-full" /> : <div className="w-10 h-10 rounded-full bg-gray-200" />}
      <h3 className="font-semibold">{user.name}</h3>
    </div>
  );
}
```

---

## 4. Thème et design system

Définis tes couleurs, espacements et rayonnements dans `tailwind.config.ts` pour une cohérence globale :

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f9ff",
          500: "#3b82f6",
          600: "#2563eb",
          900: "#1e3a8a",
        },
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};
export default config;
```

Puis utilise `bg-brand-600`, `text-brand-900`, etc.

---

## 5. Ce que tu dois savoir expliquer

1. Quelle différence entre Tailwind CSS et une bibliothèque de composants classique (Material-UI, Bootstrap) ?
2. Pourquoi shadcn/ui est-il installé par copie plutôt que par dépendance npm ?
3. Quel est le rôle de Radix UI dans shadcn/ui ?
4. Comment personnaliser le thème dans Tailwind ?
5. Pourquoi ne pas écrire du CSS en ligne (`style={{}}`) dans un projet Tailwind ?

---

## 7. Exercices

1. Initialise Tailwind CSS dans un de tes projets Next.js (`securite-jwt-next` ou `capstone-next`).
2. Ajoute le composant `Button` de shadcn/ui et utilise-le pour remplacer tous les boutons `<button>` natifs du projet.
3. Crée un composant `TaskCard` réutilisable qui affiche une tâche avec son titre, sa priorité (colorée) et un bouton de suppression.
4. Définis une palette de couleurs personnalisée dans `tailwind.config.ts` et utilise-la dans ton application.
