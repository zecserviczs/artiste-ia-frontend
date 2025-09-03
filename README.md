# ArtistAI - Frontend Angular

## Description

ArtistAI est une application web moderne développée avec Angular 17 qui permet aux managers de décrocher des contrats publicitaires juteux pour leurs artistes en présentant leur audience sur les réseaux sociaux aux différentes marques. L'application propose également des fonctionnalités d'IA pour générer des paroles de chansons et des recommandations de top tunes.

## Fonctionnalités Principales

### 🎯 Dashboard
- Vue d'ensemble des performances des artistes
- Statistiques en temps réel (revenus, campagnes, engagement)
- Activité récente et notifications
- Actions rapides pour une navigation optimale

### 👥 Gestion des Artistes
- Profils complets des artistes avec métriques sociales
- Suivi de l'engagement et des revenus
- Gestion des réseaux sociaux (Instagram, TikTok, YouTube, Spotify)
- Tableau de bord détaillé par artiste

### 🏢 Marques Partenaires
- Base de données des marques partenaires
- Gestion des budgets et campagnes
- Suivi des contacts et négociations
- Catégorisation par industrie et secteur

### 📢 Campagnes Publicitaires
- Création et gestion des campagnes
- Suivi de la progression en temps réel
- Types de campagnes : Social, Musique, Événement, Collaboration
- Métriques de performance et ROI

### 🤖 IA & Recommandations
- **Générateur de Paroles IA** : Création automatique de paroles selon le genre et l'ambiance
- **Recommandations de Marques** : IA qui identifie les marques compatibles
- **Top Tunes** : Suggestions basées sur les tendances actuelles
- **Analyse Prédictive** : Prédictions de performance et opportunités

### 📊 Analytics & Insights
- Tableaux de bord détaillés
- Métriques de performance par artiste et genre
- Analyse des campagnes et ROI
- Insights IA pour l'optimisation

## Architecture Technique

### Frontend
- **Framework** : Angular 17 (Standalone Components)
- **UI Library** : Angular Material 17
- **Styling** : SCSS avec design system personnalisé
- **Charts** : Chart.js avec ng2-charts
- **Internationalisation** : ngx-translate (FR/EN)
- **Notifications** : ngx-toastr
- **Loading** : ngx-spinner

### Design System
- **Couleurs** : Palette dégradée moderne (bleu/violet, rose/rouge, vert/cyan)
- **Typography** : Roboto avec hiérarchie claire
- **Composants** : Cards, Tables, Chips, Progress Bars
- **Animations** : Transitions fluides et micro-interactions
- **Responsive** : Mobile-first design

### Architecture Serverless (AWS)
- **API Gateway** : Point d'entrée des API
- **Lambda Functions** : Logique métier serverless
- **DynamoDB** : Base de données NoSQL
- **S3** : Stockage des assets et fichiers
- **CloudFront** : CDN pour la performance
- **Cognito** : Authentification et autorisation

## Installation et Démarrage

### Prérequis
- Node.js 18+ 
- npm 9+
- Angular CLI 17

### Installation
```bash
# Cloner le repository
git clone <repository-url>
cd frontend

# Installer les dépendances
npm install

# Démarrer l'application en mode développement
npm start

# Ou avec proxy pour le backend
npm run start:dev
```

### Scripts Disponibles
- `npm start` : Démarre l'app avec proxy configuré
- `npm run start:dev` : Mode développement avec proxy
- `npm run start:prod` : Mode production avec proxy
- `npm run build` : Build de développement
- `npm run build:prod` : Build de production
- `npm test` : Lance les tests unitaires
- `npm run lint` : Vérification du code

## Structure du Projet

```
frontend/
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── dashboard/          # Tableau de bord principal
│   │   │   ├── artists/            # Gestion des artistes
│   │   │   ├── brands/             # Marques partenaires
│   │   │   ├── campaigns/          # Campagnes publicitaires
│   │   │   ├── ai-recommendations/ # IA et recommandations
│   │   │   └── analytics/          # Analytics et insights
│   │   ├── app.component.*         # Composant principal
│   │   ├── app.config.ts           # Configuration de l'app
│   │   └── app.routes.ts           # Routes de l'application
│   ├── assets/
│   │   └── i18n/                   # Fichiers de traduction
│   │       ├── fr.json             # Traductions françaises
│   │       └── en.json             # Traductions anglaises
│   ├── styles.scss                 # Styles globaux
│   └── main.ts                     # Point d'entrée
├── proxy.conf.json                 # Configuration proxy pour le backend
└── package.json                    # Dépendances et scripts
```

## Fonctionnalités IA

### Générateur de Paroles
- Analyse du style musical de l'artiste
- Génération selon le genre et l'ambiance
- Thèmes personnalisables
- Export et partage des créations

### Recommandations de Marques
- Analyse de compatibilité artiste-marque
- Scoring de confiance IA
- Priorisation des opportunités
- Historique des recommandations

### Top Tunes
- Analyse des tendances en temps réel
- Recommandations basées sur le profil artiste
- Intégration Spotify/Apple Music
- Métriques de popularité

## Intégration Backend

### API Endpoints
- `/api/artists` : Gestion des artistes
- `/api/brands` : Gestion des marques
- `/api/campaigns` : Gestion des campagnes
- `/api/ai/recommendations` : Recommandations IA
- `/api/ai/lyrics` : Génération de paroles
- `/api/analytics` : Données analytiques

### Configuration Proxy
Le fichier `proxy.conf.json` configure le proxy pour éviter les problèmes CORS :
- Backend local : `http://localhost:8080`
- AWS API Gateway : `https://your-api-gateway-url.amazonaws.com`

## Déploiement

### Build de Production
```bash
npm run build:prod
```

### Déploiement AWS
1. Build de production
2. Upload vers S3
3. Configuration CloudFront
4. Déploiement automatique via CI/CD

## Contribution

### Standards de Code
- TypeScript strict mode
- ESLint + Prettier
- Angular Style Guide
- Tests unitaires avec Jasmine

### Workflow
1. Fork du repository
2. Création d'une branche feature
3. Développement avec tests
4. Pull Request avec description détaillée

## Support

Pour toute question ou problème :
- Issues GitHub
- Documentation technique
- Support technique dédié

## Licence

Propriétaire - Tous droits réservés

---

**ArtistAI** - Révolutionner la gestion de carrière artistique avec l'IA 🎵✨