# Cours : Accessibilité (a11y) dans une application React / Next.js

> Prérequis : composants React, formulaires (`06-formulaires.md`), composants serveur et client (`08-server-client-components.md`). Projets pratiques : tous les projets avec formulaires et boutons.

L'accessibilité (a11y) signifie que ton application doit être utilisable par tout le monde, y compris les personnes qui naviguent au clavier, utilisent un lecteur d'écran, ou ont des déficiences visuelles. Ce n'est pas une option, c'est une obligation légale et éthique.

---

## 1. Les bases du HTML sémantique

Utilise les balises HTML pour leur signification, pas seulement pour leur apparence.

```tsx
// ❌ Mauvaise pratique
<div onClick={handleSubmit}>Envoyer</div>

// ✅ Bonne pratique
<button type="submit" onClick={handleSubmit}>Envoyer</button>
```

| Élément à éviter | Élément à utiliser |
|-----------------|-------------------|
| `<div>` avec `onClick` | `<button>` |
| `<span>` pour un titre | `<h1>`, `<h2>`, etc. |
| `<div>` pour une liste | `<ul>`, `<ol>`, `<li>` |
| `<div>` pour une navigation | `<nav>` |
| `<div>` pour une zone principale | `<main>` |

Les balises sémantiques sont comprises nativement par les lecteurs d'écran.

---

## 2. Gérer le focus au clavier

Un utilisateur au clavier navigue avec la touche `Tab`. Chaque élément interactif doit pouvoir recevoir le focus.

```tsx
// ✅ Le bouton reçoit le focus naturellement
<button>Cliquer</button>

// ❌ Un div n'est pas focusable par défaut
<div onClick={handler}>Cliquer</div>
```

Si tu crées un composant personnalisé (modale, menu déroulant), assure-toi que :
- Le focus entre dans le composant quand il s'ouvre.
- Le focus revient à l'élément déclencheur quand il se ferme.
- La touche `Échap` ferme le composant (pour les modales).

```tsx
// Exemple : gestion du focus dans une modale
function Modal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousElement.current = document.activeElement as HTMLElement;
      modalRef.current?.focus();
    } else {
      previousElement.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div ref={modalRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <h2 id="modal-title">Titre de la modale</h2>
      <button onClick={onClose}>Fermer</button>
    </div>
  );
}
```

---

## 3. Labels et champs de formulaire

Chaque champ de formulaire doit avoir un label associé.

```tsx
// ❌ Mauvaise pratique
<input type="email" placeholder="Email" />

// ✅ Bonne pratique
<label htmlFor="email-input">Email</label>
<input id="email-input" type="email" />
```

Ou avec `aria-label` si tu ne peux pas utiliser de `<label>` visible :

```tsx
<input aria-label="Rechercher" type="search" />
```

---

## 4. ARIA : quand le HTML natif ne suffit pas

ARIA (Accessible Rich Internet Applications) complète le HTML quand un composant n'a pas d'équivalent natif.

```tsx
// Bouton qui ouvre/ferme un menu
<button
  aria-expanded={isOpen}
  aria-controls="menu-list"
  onClick={toggle}
>
  Menu
</button>

<ul id="menu-list" hidden={!isOpen}>
  <li><a href="/accueil">Accueil</a></li>
</ul>
```

Attributs ARIA courants :
- `aria-label` : libellé pour un élément sans texte visible.
- `aria-labelledby` : référence un autre élément qui sert de libellé.
- `aria-describedby` : référence une description supplémentaire.
- `aria-expanded` : indique si un élément est déplié (menu, accordéon).
- `aria-hidden="true"` : cache un élément aux lecteurs d'écran (décoration pure).
- `aria-live="polite"` : annonce une mise à jour dynamique (ex: alerte, compteur).

**Règle d'or** : si un élément HTML natif fait déjà le travail, n'utilise pas ARIA.

---

## 5. Couleurs et contrastes

Assure-toi que le contraste texte/fond respecte les normes WCAG :
- **4.5:1** pour le texte normal.
- **3:1** pour le texte gros (18px+ ou 14px+ gras).

N'utilise pas seulement la couleur pour transmettre une information (ex: un champ en rouge pour indiquer une erreur). Ajoute une icône ou un texte.

```tsx
// ❌ Mauvaise : seule la couleur indique l'erreur
<input style={{ borderColor: "red" }} />

// ✅ Bonne : couleur + icône + texte
<div role="alert" aria-live="polite">
  <span role="img" aria-label="erreur">⚠️</span>
  Cet email est déjà utilisé.
</div>
<input aria-invalid="true" aria-describedby="email-error" />
<span id="email-error">Cet email est déjà utilisé.</span>
```

---

## 6. Tester l'accessibilité

### Outils automatiques
- **axe DevTools** (extension navigateur) : détecte les erreurs d'accessibilité courantes.
- **Lighthouse** (intégré à Chrome DevTools) : note d'accessibilité.
- **eslint-plugin-jsx-a11y** : détecte les problèmes dans le code JSX (ex: `<img>` sans `alt`).

### Tests manuels
- Navigue uniquement au clavier (Tab, Entrée, Espace, Échap).
- Utilise un lecteur d'écran (NVDA, VoiceOver, NVDA).
- Vérifie le contraste avec un outil en ligne (WebAIM Contrast Checker).

---

## 7. Ce que tu dois savoir expliquer

1. Pourquoi un `<div>` avec `onClick` n'est pas accessible ?
2. Quel attribut HTML assure le lien entre un label et un input ?
3. À quoi sert `aria-live="polite"` ?
4. Comment gérer le focus lors de l'ouverture et de la fermeture d'une modale ?
5. Pourquoi ne faut-il pas utiliser seulement la couleur pour indiquer une erreur ?

---

## 7. Exercices

1. Dans `securite-jwt-next`, vérifie que le formulaire de login a des labels associés à chaque champ, et que le bouton de soumission est accessible au clavier.
2. Ajoute `aria-label` aux boutons d'icône (ex: bouton supprimer avec icône poubelle) dans `capstone-next`.
3. Installe `eslint-plugin-jsx-a11y` et corrige tous les avertissements d'accessibilité dans un de tes projets Next.js.
4. Navigue dans ton application uniquement au clavier et note les endroits où le focus est perdu ou bloqué.
