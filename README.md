# FleetTrackPRO – Fleet Management Platform

Application web de gestion de flotte de transport routier développée dans le cadre de la formation Développement Web à YouCode Maroc.

Le projet permet de gérer les ressources d'une flotte, les chauffeurs, les trajets, les opérations de maintenance et les indicateurs de performance.

## Présentation

FleetTrackPRO est composé de deux parties :

- **Backend :** API REST développée avec Node.js, Express et MongoDB.
- **Frontend :** interface web développée avec React et Vite.

L'API est organisée en deux versions : V1 pour la gestion opérationnelle de la flotte et V2 pour les fonctionnalités analytiques et les ordres de mission.

## Fonctionnalités

### Gestion de la flotte
- Gestion des camions, remorques et pneus.
- Gestion des utilisateurs et des chauffeurs.
- Création, planification et suivi des trajets.
- Affectation des ressources disponibles.
- Suivi du kilométrage et de la consommation de carburant.

### Maintenance
- Suivi de l'usure des pneus.
- Gestion des opérations de maintenance.
- Vérification des alertes de maintenance.

### Analyse et documents
- Analyse des performances écologiques des chauffeurs.
- Matrice de santé des pneus.
- Analyse financière et ESG des trajets.
- Suivi des tendances d'utilisation de la flotte.
- Génération de rapports PDF.
- Génération et téléchargement des ordres de mission.
- Stockage des documents avec un service compatible S3/MinIO.

### Sécurité
- Authentification avec JWT et cookies.
- Gestion des rôles administrateur et chauffeur.
- Validation des données avec Joi.
- Protection des routes et limitation des requêtes.

## Technologies utilisées

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Joi
- PDFKit
- AWS SDK S3
- Vitest

### Frontend
- React 19
- Vite
- React Router
- JavaScript
- Vitest
- React Testing Library
- MSW
- Oxlint

## Prérequis

- Node.js et npm
- MongoDB
- Git
- Un service compatible S3/MinIO pour le stockage des documents, si cette fonctionnalité est utilisée.

## Installation

### 1. Cloner le dépôt

```bash
git clone --recurse-submodules https://github.com/achrafelberkaoui/Gestion-de-Flotte-de-Transport-Routier.git

cd Gestion-de-Flotte-de-Transport-Routier
```

Si le dépôt a été cloné sans les sous-modules :

```bash
git submodule update --init --recursive
```

### 2. Installer les dépendances du backend

Depuis la racine du projet :

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du backend :

```env
PORT=3000
NODE_ENV=development

MONGODB_URI=mongodb://127.0.0.1:27017/fleet_management

JWT_SECRET=remplacer_par_un_secret_long_et_aleatoire

S3_REGION=us-east-1
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY=votre_access_key
S3_SECRET_KEY=votre_secret_key
S3_BUCKET=fleettrack-documents
```

Adapter les paramètres selon votre environnement MongoDB et votre service S3/MinIO.

**Important :** ne jamais publier le fichier `.env` ou partager les véritables identifiants et secrets.

### 4. Installer les dépendances du frontend

```bash
cd frontend
npm install
```

## Démarrage du projet

### Backend

Depuis la racine du projet :

```bash
npm start
```

L'API démarre sur le port `3000` par défaut.

### Frontend

Depuis le dossier `frontend`, ouvrir un autre terminal et exécuter :

```bash
npm run dev
```

Vite affiche l'adresse locale permettant d'accéder à l'application dans le navigateur.

## API REST

L'application expose deux versions de l'API :

### API V1 – `/api/v1`

| Ressource | Préfixe |
|---|---|
| Authentification | `/api/v1/auth` |
| Utilisateurs | `/api/v1/users` |
| Camions | `/api/v1/camions` |
| Remorques | `/api/v1/remorques` |
| Pneus | `/api/v1/pneus` |
| Trajets | `/api/v1/trajets` |
| Maintenances | `/api/v1/maintenances` |

### API V2 – `/api/v2`

| Ressource | Préfixe |
|---|---|
| Analytics | `/api/v2/analytics` |
| Ordres de mission | `/api/v2/trajets` |

Les accès aux endpoints dépendent de l'authentification et des autorisations associées aux rôles.

## Architecture du backend

- **Routes :** définissent les endpoints HTTP.
- **Controllers :** gèrent les requêtes et les réponses.
- **Services :** regroupent les règles métier.
- **Models :** définissent les schémas MongoDB avec Mongoose.
- **DTOs :** valident les données entrantes avec Joi.
- **Middleware :** gèrent l'authentification, les rôles et la validation.
- **Tests :** regroupent les tests automatisés.

## Tests et qualité du code

### Backend

Exécuter les tests :

```bash
npm test
```

Mode surveillance :

```bash
npm run test:watch
```

Rapport de couverture :

```bash
npm run test:coverage
```

### Frontend

Exécuter les tests :

```bash
npm test
```

Vérifier le code :

```bash
npm run lint
```

Construire le frontend :

```bash
npm run build
```

## Documentation

Consulter le fichier [API_CONTRACT.md](docs/API_CONTRACT.md) pour découvrir les endpoints, les méthodes HTTP et les autorisations de l'API.

## Auteur

Projet pédagogique de gestion de flotte de transport routier réalisé dans le cadre de la formation Développement Web à YouCode Maroc — 2026/2027.