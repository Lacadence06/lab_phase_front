# TaskFlow — Frontend

Application de gestion de tâches (Vite + React) connectée à l'API TaskFlow.

## 🌐 Liens

- **Backend (Render)** : https://todolist-backend-nxhe.onrender.com/api
- **Frontend (Vercel)** : à déployer

## 🛠️ Stack

Vite · React 19 · React Router DOM v6 · Axios · lucide-react

## ⚡ Développement local

```bash
npm install
npm run dev          # http://localhost:5173
```

L'app pointe automatiquement sur le backend Render (voir la résolution d'URL ci-dessous).

## 📦 Build production

```bash
npm run build        # génère dist/
npm run preview      # prévisualise le build
```

## 🔌 Configuration de l'URL d'API

L'URL du backend est résolue dans `src/services/api.js` selon cet ordre de priorité :

1. **`VITE_API_URL`** (variable d'environnement Vercel ou fichier `.env.production`) → priorité absolue
2. **Domaine déployé** (tout sauf `localhost`) → fallback automatique sur Render
3. **localhost** (dev) → `/api` relatif via le proxy Vite

👉 **Résultat** : même sans configurer de variable d'environnement sur Vercel, l'app fonctionnera (fallback Render intégré).

## 🚀 Déploiement sur Vercel

### Création du projet

1. Sur https://vercel.com → **Add New… → Project**
2. Importer le repo GitHub **`lab_phase_front`**
3. Vercel détecte automatiquement la config grâce à `vercel.json` :
   - Framework : **Vite**
   - Build Command : `npm run build`
   - Output Directory : `dist`
   - Install Command : `npm install`
4. **Root Directory** : laisser **vide** (le `package.json` est à la racine du repo)
5. Cliquer **Deploy**

### Variable d'environnement (optionnelle)

Le fichier `.env.production` est déjà versionné avec la bonne URL. Mais tu peux aussi définir dans **Settings → Environment Variables** :

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://todolist-backend-nxhe.onrender.com/api` |

### Routing SPA

Le `vercel.json` contient les `rewrites` nécessaires pour que les routes React (ex: `/dashboard`, `/tasks/:id`) fonctionnent au rechargement de page (pas de 404).

## 📁 Structure

```
src/
├── components/   # common, dashboard, tasks
├── context/      # AuthContext + AuthProvider
├── hooks/        # useAuth, useTasks
├── layouts/      # MainLayout
├── pages/        # auth/, Dashboard, TaskDetails, TaskCreate, TaskEdit, NotFound
├── routes/       # AppRoutes
├── services/     # api, auth.service, task.service
└── utils/        # format
```
