# Cours : Déployer une application Next.js

> Prérequis : Next.js App Router, variables d'environnement (`08-server-client-components.md`). Projets pratiques : tous les projets Next.js du parcours (`securite-jwt-next`, `cache-async-next`, `config-profils-next`, `capstone-next`).

Déployer signifie rendre l'application accessible sur Internet. Ce cours présente les deux approches principales : **Vercel** (natif pour Next.js) et **Docker** (autonome).

---

## 1. Préparer l'application pour la production

### Variables d'environnement

Crée un fichier `.env.production` avec les valeurs de production :

```bash
# .env.production
NEXT_PUBLIC_API_URL=https://api.monapp.com
DATABASE_URL=postgresql://user:pass@db.prod:5432/mydb
```

**Règle** : jamais de secrets dans `.env.production` versionné. Les secrets (clés API, mots de passe DB) doivent être configurés dans l'interface du fournisseur d'hébergement, pas dans le code.

- `NEXT_PUBLIC_*` : accessible côté client et serveur.
- Sans préfixe : accessible uniquement côté serveur.

### Build de production

```bash
npm run build
```

Vérifie qu'il n'y a pas d'erreur. Next.js génère un dossier `.next/` optimisé pour la production.

---

## 2. Déployer sur Vercel (recommandé pour Next.js)

Vercel est l'éditeur de Next.js. L'intégration est la plus fluide.

### Étapes

1. Pousse ton code sur GitHub.
2. Va sur vercel.com, ajoute un "New Project", importe ton dépôt GitHub.
3. Configure les variables d'environnement dans l'interface Vercel (onglet Settings → Environment Variables).
4. Déploie.

Vercel détecte automatiquement Next.js et configure :
- Le build (`next build`).
- Le démarrage (`next start`).
- Les prévisualisations pour chaque Pull Request.
- Les fonctions serverless pour les Route Handlers et Server Actions.

### Variables d'environnement sur Vercel

Dans l'interface Vercel, ajoute tes variables sans préfixe `NEXT_PUBLIC_` pour les secrets côté serveur. Elles seront injectées au moment du build et à l'exécution.

---

## 3. Déployer avec Docker (autonome)

Si tu ne veux pas utiliser Vercel, tu peux builder une image Docker et la déployer n'importe où (Kubernetes, VPS, etc.).

### Dockerfile (exemple)

```dockerfile
# 1. Build de l'application
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2. Image de production légère
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000

CMD ["node_modules/.bin/next", "start"]
```

### `.dockerignore`

```
node_modules
.next
.git
.env
.env.local
.env.development
```

### Commandes

```bash
docker build -t monapp-nextjs .
docker run -p 3000:3000 --env-file .env.production monapp-nextjs
```

### Déploiement sur Kubernetes

Si tu utilises Kubernetes, crée un Deployment et un Service :

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: monapp-nextjs
spec:
  replicas: 2
  selector:
    matchLabels:
      app: monapp-nextjs
  template:
    metadata:
      labels:
        app: monapp-nextjs
    spec:
      containers:
      - name: monapp-nextjs
        image: monapp-nextjs:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: database-url
```

---

## 4. Ce que tu dois savoir expliquer

1. Quelle différence entre une variable `NEXT_PUBLIC_*` et une variable sans préfixe ?
2. Pourquoi ne faut-il jamais versionner un fichier `.env` contenant des secrets ?
3. Quel est l'avantage de Vercel pour Next.js par rapport à Docker ?
4. Quelle commande lance l'application Next.js en mode production ?
5. Que contient le dossier `.next/` après un `npm run build` ?

---

## 7. Exercices

1. Crée un fichier `.env.example` à la racine de ton projet Next.js avec toutes les variables nécessaires (sans les valeurs réelles).
2. Configure une variable d'environnement sur la plateforme de ton choix et vérifie qu'elle est bien lue côté serveur.
3. (Optionnel) Écris un Dockerfile pour ton projet et lance-le localement avec `docker run`.
