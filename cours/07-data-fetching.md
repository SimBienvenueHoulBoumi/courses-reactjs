# Cours : Récupération de données (data fetching) dans React

> Prérequis : hooks React, `useEffect`, TypeScript (`03-typescript-react.md`), état global (`05-etat-global.md`). Projets pratiques : `migrations-prisma` (liste d'entités), `cache-async-next` (cache et invalidation), `securite-jwt-next` (récupération du profil utilisateur).

Récupérer des données depuis une API est une tâche centrale. Ce cours compare l'approche "à la main" avec `useEffect` et les bibliothèques spécialisées (**TanStack Query** et **SWR**).

---

## 1. L'approche "à la main" avec useEffect

```tsx
function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const data = await api.fetchUser(userId);
        if (active) setUser(data);
      } catch (err) {
        if (active) setError("Impossible de charger l'utilisateur");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; }; // nettoyage : ignore la réponse si le composant est démonté
  }, [userId]);

  if (loading) return <div>Chargement…</div>;
  if (error) return <div>{error}</div>;
  return <div>{user.name}</div>;
}
```

**Problèmes de cette approche :**
- Pas de cache : rechargement à chaque remontage du composant.
- Pas de dédoublonnage : deux composants qui demandent la même donnée lancent deux requêtes.
- Pas de retry automatique en cas d'échec réseau.
- Gestion manuelle du loading, de l'erreur et du nettoyage au démontage.

---

## 2. TanStack Query (React Query)

La bibliothèque la plus populaire pour le data fetching côté client. Elle gère cache, dedup, retry, invalidation et synchronisation.

### Installation

```bash
npm install @tanstack/react-query
```

### Configuration

```tsx
// src/App.tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* ton application */}
    </QueryClientProvider>
  );
}
```

### Utilisation dans un composant

```tsx
import { useQuery } from "@tanstack/react-query";

function UserProfile({ userId }: { userId: string }) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => api.fetchUser(userId),
    staleTime: 5 * 60 * 1000, // 5 minutes avant de considérer les données comme périmées
    retry: 2, // retry automatique en cas d'échec
  });

  if (isLoading) return <div>Chargement…</div>;
  if (error) return <div>Erreur : {error.message}</div>;

  return <div>{data!.name}</div>;
}
```

**Avantages :**
- `queryKey` permet le cache et le dedup automatique.
- `staleTime` contrôle quand les données sont considérées comme périmées.
- `refetch()` permet de forcer un rafraîchissement.
- Les données sont partagées entre tous les composants qui utilisent la même `queryKey`.

---

## 3. Mutations avec TanStack Query

Pour créer, modifier ou supprimer des données :

```tsx
import { useMutation, useQueryClient } from "@tanstack/react-query";

function UpdateUser() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: { name: string }) => api.updateUser(data),
    onSuccess: () => {
      // Invalider le cache pour forcer un refetch des données utilisateur
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate({ name: "Nouveau nom" });
      }}
    >
      {mutation.isPending ? <div>Enregistrement…</div> : <button type="submit">Enregistrer</button>}
    </form>
  );
}
```

`invalidateQueries` dit à TanStack Query que les données associés à cette clé sont périmées : les prochains rendus déclencheront un refetch en arrière-plan.

---

## 4. SWR (alternative)

**SWR** (Stale-While-Revalidate) est une alternative plus légère de Vercel :

```tsx
import useSWR from "swr";

function UserProfile({ userId }: { userId: string }) {
  const { data, error, isLoading } = useSWR(`/api/users/${userId}`, fetcher);

  if (isLoading) return <div>Chargement…</div>;
  if (error) return <div>Erreur de chargement</div>;
  return <div>{data?.name}</div>;
}
```

SWR est plus minimaliste que TanStack Query mais couvre les mêmes besoins de base (cache, dedup, revalidation).

---

## 5. Quand utiliser quoi

| Approche | Quand l'utiliser |
|----------|-----------------|
| `useEffect` à la main | Cas très simples, une seule requête, pas de cache nécessaire |
| TanStack Query | Applications avec beaucoup de requêtes, cache, retry, invalidation, synchronisation |
| SWR | Besoin léger, simplicité, projet Next.js/Vercel |
| Server Components (Next.js) | Données récupérées côté serveur, pas de état de chargement côté client |

---

## 6. Ce que tu dois savoir expliquer

1. Pourquoi `useEffect` seul est insuffisant pour une application avec beaucoup de requêtes API ?
2. À quoi sert `queryKey` dans TanStack Query ?
3. Quelle différence entre `staleTime` et `cacheTime` ?
4. Pourquoi utiliser `invalidateQueries` après une mutation ?
5. Quelle différence fondamentale entre TanStack Query et SWR ?

---

## 7. Exercices

1. Dans `migrations-prisma`, remplace le `useEffect` qui charge la liste des entités par `useQuery` de TanStack Query.
2. Dans `securite-jwt-next`, crée une mutation pour la mise à jour du profil utilisateur et invalide le cache du profil après succès.
3. Dans `cache-async-next`, compare le comportement avec et sans `staleTime` : observe quand une nouvelle requête est déclenchée en revenant sur une page déjà visitée.
