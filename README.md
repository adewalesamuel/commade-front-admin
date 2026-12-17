# Application de Réservation – Commade Front Admin

> Une application de gestion de réservations built with React, TypeScript et Vite.

---

## Description du projet

**Commade Front Admin** est l'interface administrateur de l'application **Commade**, une plateforme de réservation en ligne. Ce projet fournit les fonctionnalités nécessaires pour gérer les utilisateurs, les réservations, les créneaux horaires et les paramètres du système via une interface administrateur React.

L'application permet :
- La visualisation et la gestion des réservations (liste, création, édition, suppression)
- La gestion des créneaux horaires (slots)
- Des formulaires interactifs avec validation

---

## Framework

- **React** 19 (avec React DOM)
- **TypeScript** pour le typage statique
- **Vite** 8 comme bundler et serveur de développement
- **React Router** pour la navigation
- **Bibliothèques UI** :
  - `react-icons` pour les icônes
  - `react-toastify` pour les notifications
  - `chart.js` + `react-chartjs-2` pour les graphiques
- **Outils de développement** :
  - ESLint avec plugins React
  - TypeScript configuré pour le mode strict

---

## Installation

1. **Cloner le dépôt**

   ```bash
   git clone https://github.com/adewalesamuel/commade-front-admin.git
   cd commade-front-admin
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**

   Copier le fichier d'exemple et ajuster les valeurs :

   ```bash
   cp .env.exemple .env
   ```

   Le fichier `.env` attend les variables suivantes (exemple dans `.env.exemple`) :

   ```
   VITE_APP_HOST_URL=http://localhost:8000
   ```

4. **Lancer le mode développement**

   ```bash
   npm run dev
   ```

   L'application sera accessible à l'adresse `http://localhost:5173` (port par défaut de Vite).

5. **Build de production**

   ```bash
   npm run build
   ```

   Les fichiers générés seront placés dans le dossier `dist/`.

---

## Structure des dossiers et architecture

Voici un aperçu de l'organisation du code source (`src/`) :

```
src/
├── App.tsx               # Point d'entrée de l'application React
├── main.tsx              # Render racine (ReactDOM.createRoot)
├── index.css             # Styles globaux
├── router.ts             # Configuration de React Router
├── types.ts              # Types globaux partagés
├── layouts/              # Mises en page (layout) de l'application
│   ├── AuthLayout.tsx    # Layout pour les pages d'authentification
│   └── MainLayout.tsx    # Layout principal (header, sidebar, content)
├── components/           # Composants UI réutilisables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Sidebar.tsx
│   ├── Container.tsx
│   ├── Loader.tsx
│   ├── Spinner.tsx
│   ├── Modal.tsx
│   ├── ErrorMessages.tsx
│   ├── Pagination.tsx
│   ├── Table.tsx / TableUI.tsx
│   └── Chart.tsx
├── hooks/                # Hooks personnalisés
├── constants/           # Valeurs constantes utilisées partout
├── interfaces.ts         # Déclarations d'interfaces TypeScript globales
├── modules/              # Features organisées par module (feature-sliced architecture)
│   ├── auth/           # Module d'authentification
│   ├── admin/          # Module admin / gestion utilisateurs
│   ├── booking/        # Module réservation (CRUD, formulaires, service)
│   ├── home/           # Page d'accueil du tableau de bord
│   ├── not-found/      # Page 404 personnalisée
│   └── slot/           # Gestion des créneaux horaires
├── services/            # Services d'API (appels backend)
├── libs/                # Utilitaires et helpers divers
├── utils/               # Fonctions utilitaires pures
├── assets/              # Images, polices, fichiers statiques
└── public/              # Fichiers publics accessibles racine
```

### Logique par module (feature-sliced)

Chaque module (`auth`, `booking`, `admin`, `slot`, etc.) suit une structure cohérente regroupant :
- **Views** : composants de page complets (formulaires, listes, détails)
- **Entities** : types et interfaces spécifiques au domaine
- **API** : services de communication avec le backend
- **Hooks** : logique métier réutilisable

Cette organisation facilite la maintenance, le découpage des responsabilités et l'ajout de nouvelles fonctionnalités sans impacter le reste du codebase.

---

## Disponibilité des scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Lancer le serveur de développement Vite avec HMR |
| `npm run build` | Build production pour le déploiement |
| `npm run lint` | Lancer ESLint pour la qualité du code |
| `npm run preview` | Prévisualiser le build localement |

---

## Technologies clés

- **React 19** + **TypeScript**
- **Vite 8** (plugin React SWC)
- **React Router DOM**
- **ESLint** + `eslint-plugin-react-hooks` / `react-refresh`
- **Chart.js** pour la visualisation de données
- **React Toastify** pour les notifications
- **React Icons** pour les icônes SVG