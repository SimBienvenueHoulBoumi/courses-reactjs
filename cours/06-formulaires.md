# Cours : Formulaires dans une application React

> Prérequis : hooks React, TypeScript (`03-typescript-react.md`), état global optionnel (`05-etat-global.md`). Projets pratiques : `securite-jwt-next` (formulaire de login), `capstone-next` (formulaire de création de tâche), `config-profils-next` (formulaire de profil utilisateur).

Gérer un formulaire "à la main" avec `useState` pour chaque champ devient vite pénible : validation, état de saisie, erreurs, envoi, réinitialisation. Ce cours te montre comment utiliser **React Hook Form** avec **Zod** pour la validation.

---

## 1. Pourquoi une bibliothèque de formulaire ?

Gérer un formulaire à la main :

```tsx
// ❌ Pénible à la main
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [errors, setErrors] = useState({});
```

Il faut gérer : la valeur de chaque champ, les erreurs de validation, l'état de chargement à la soumission, le reset après succès, le focus sur le champ en erreur, etc.

React Hook Form centralise tout cela et utilise des **refs non contrôlées** pour éviter les re-rendus à chaque frappe.

---

## 2. Installation

```bash
npm install react-hook-form zod @hookform/resolvers
```

---

## 3. Exemple de base avec React Hook Form + Zod

```tsx
// src/components/LoginForm.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// 1. Définir le schéma de validation avec Zod
const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "Le mot de passe doit faire au moins 8 caractères"),
});

type LoginForm = z.infer<typeof loginSchema>;

export function LoginForm({ onSubmit }: { onSubmit: (data: LoginForm) => void }) {
  // 2. Initialiser le hook avec le résolveur Zod
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // 3. Gérer la soumission
  const onValidSubmit = (data: LoginForm) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onValidSubmit)}>
      <div>
        <label>Email</label>
        <input {...register("email")} type="email" />
        {errors.email && <span className="error">{errors.email.message}</span>}
      </div>

      <div>
        <label>Mot de passe</label>
        <input {...register("password")} type="password" />
        {errors.password && <span className="error">{errors.password.message}</span>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
```

**Points clés :**
- `register("email")` relie l'input au formulaire (ref non contrôlée).
- `zodResolver` fait le lien entre le schéma Zod et RHF : validation au rendu, après soumission, ou à chaque changement selon l'option `mode`.
- `formState.errors` contient les erreurs de validation.
- `isSubmitting` permet de désactiver le bouton pendant l'envoi.

---

## 4. Modes de validation

L'option `mode` de `useForm` définit quand valider :

| Mode | Quand valider |
|------|--------------|
| `"onSubmit"` (défaut) | À la soumission uniquement |
| `"onBlur"` | Quand un champ perd le focus |
| `"onChange"` | À chaque frappe |
| `"onTouched"` | Quand le champ a été touché puis modifié |

```tsx
useForm<LoginForm>({
  resolver: zodResolver(loginSchema),
  mode: "onBlur", // valide quand l'utilisateur quitte un champ
});
```

---

## 5. Champs de tableau et champs dynamiques

Pour des listes de champs (ex: plusieurs adresses, tags) :

```tsx
const {
  fields,
  append,
  remove,
} = useFieldArray({
  control,
  name: "addresses",
});

{fields.map((address, index) => (
  <div key={address.id}>
    <input {...register(`addresses.${index}.street`)} />
    <button type="button" onClick={() => remove(index)}>Supprimer</button>
  </div>
))}
<button type="button" onClick={() => append({ street: "" })}>Ajouter une adresse</button>
```

---

## 6. Intégration avec un appel API

```tsx
const onValidSubmit = async (data: LoginForm) => {
  try {
    await api.login(data);
    router.push("/dashboard");
  } catch (err) {
    // Afficher une erreur serveur dans le formulaire
    setError("root", { message: "Identifiants incorrects" });
  }
};
```

`setError` vient de `formState` ou peut être appelé via `useFormContext` dans un composant enfant.

---

## 7. Ce que tu dois savoir expliquer

1. Pourquoi React Hook Form utilise-t-il des refs plutôt que du `useState` pour chaque champ ?
2. Quel est le rôle de Zod dans ce contexte ?
3. Quelle différence entre `register` et `watch` ?
4. Comment afficher une erreur serveur (venue de l'API) dans un champ du formulaire ?
5. Quand choisir le mode `"onBlur"` plutôt que `"onSubmit"` ?

---

## 8. Exercices

1. Dans `securite-jwt-next`, crée un formulaire de login avec RHF + Zod : email requis + format email, mot de passe requis + 8 caractères minimum. Affiche les erreurs sous chaque champ.
2. Dans `capstone-next`, crée un formulaire de création de tâche avec : titre (requis, 3-100 caractères), description (optionnel), priorité (`basse` | `moyenne` | `haute`).
3. Dans `config-profils-next`, crée un formulaire de modification de profil avec validation : nom non vide, email valide, âge entre 13 et 120.
