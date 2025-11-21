# Agent Stack - WebUI

Interface Web moderne pour interagir avec le backend FastAPI Agent Stack.

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 16+ et npm
- Backend FastAPI en cours d'exécution sur `http://localhost:8000`

### Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:8080`

## 📁 Structure du Projet

```
src/
├── components/           # Composants réutilisables
│   ├── Layout.tsx       # Layout principal avec sidebar
│   ├── LoadingSpinner.tsx
│   ├── StatCard.tsx
│   └── StatusBadge.tsx
├── pages/               # Pages de l'application
│   ├── Dashboard.tsx    # Vue d'ensemble système
│   ├── Vision.tsx       # Analyse de documents
│   ├── Code.tsx         # Génération de code
│   ├── Memory.tsx       # Gestion mémoire (RAG)
│   ├── Jobs.tsx         # Gestion des jobs
│   └── Logs.tsx         # Visualisation des logs
├── lib/
│   └── api.ts          # Fonctions API
├── config/
│   └── api.ts          # Configuration et types
└── index.css           # Design system
```

## 🎨 Fonctionnalités

### Dashboard
- Vue d'ensemble de l'état du système (Qdrant, Ollama, Scheduler)
- Statistiques en temps réel
- Raccourcis vers les fonctionnalités principales

### Vision
- Upload et analyse d'images (JPG, PNG)
- Upload et analyse de PDFs
- Instructions personnalisées pour l'analyse
- Résultats stockés automatiquement en mémoire

### Code
- Génération de code avec prompt
- Contexte additionnel optionnel
- Résultats structurés : Plan / Patches / Commandes
- Copie facile des patches et commandes

### Mémoire
- Ajout de textes avec métadonnées
- Recherche vectorielle (RAG)
- Visualisation des résultats avec scores de similarité

### Jobs
- Création de nouveaux jobs
- Suivi en temps réel des jobs actifs
- Détails complets : temps restant, checkpoints, dates

### Logs
- Consultation de l'historique des événements
- Filtrage par type de log
- Rafraîchissement manuel

## 🔧 Configuration

### URL de l'API Backend

L'URL du backend est configurée dans `src/config/api.ts` :

```typescript
export const API_BASE_URL = "http://localhost:8000";
```

Modifiez cette valeur si votre backend tourne sur un autre port ou une autre adresse.

## 🎨 Design System

Le design system est défini dans `src/index.css` avec :
- Variables CSS HSL pour toutes les couleurs
- Thème sombre moderne
- Variables sémantiques (primary, secondary, muted, etc.)
- Couleurs de statut (success, warning, error, info)

Toutes les couleurs sont configurées en HSL et utilisables via les classes Tailwind :
- `bg-primary`, `text-primary-foreground`
- `bg-card`, `text-card-foreground`
- `bg-success`, `bg-warning`, `bg-error`, `bg-info`

## 📝 Commentaires dans le Code

**Tous les fichiers sont entièrement commentés en français** :
- Chaque ligne de code importante a un commentaire explicatif
- Les fonctions sont documentées avec leurs paramètres
- Les types TypeScript sont expliqués
- Facilite la compréhension et le merge avec le backend

## 🔄 Intégration avec le Backend

Cette WebUI est conçue pour être facilement intégrée dans le projet backend :

1. Copier le dossier `webui/` à la racine du projet backend
2. Les endpoints API sont déjà configurés selon l'API FastAPI
3. Le frontend peut être servi par FastAPI via `staticfiles` si nécessaire

## 🛠️ Commandes Disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Preview du build
npm run preview

# Linting
npm run lint
```

## 📦 Technologies Utilisées

- **React 18** avec TypeScript
- **Vite** pour le bundling rapide
- **Tailwind CSS** pour le styling
- **shadcn/ui** pour les composants UI
- **React Router** pour la navigation
- **Lucide React** pour les icônes
- **Sonner** pour les notifications toast

## 🌐 Endpoints API Utilisés

- `GET /health` - État du système
- `POST /vision/analyze` - Analyse de documents
- `POST /code/generate` - Génération de code
- `POST /memory/upsert` - Ajout en mémoire
- `POST /memory/search` - Recherche vectorielle
- `POST /jobs/start` - Création de job
- `GET /jobs` - Liste des jobs
- `GET /jobs/{job_id}` - Détails d'un job
- `GET /logs` - Logs du système

## 📄 License

Ce projet est partie intégrante du backend Agent Stack.
