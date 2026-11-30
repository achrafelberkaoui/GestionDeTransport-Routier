# FleetTrackPRO – API Contract

## 1. Présentation

FleetTrackPRO expose deux versions de son API REST :

- API V1 : `/api/v1`
- API V2 : `/api/v2`

Les données sont échangées au format JSON, sauf pour les ressources PDF et les documents téléchargés.

## 2. Authentification et autorisations

L'authentification utilise un JWT transmis dans un cookie HTTP.

Le cookie est configuré avec les propriétés de sécurité définies par le Backend.

Rôles disponibles :
- `admin` : accès aux opérations d'administration.
- `driver` : accès aux fonctionnalités réservées aux chauffeurs.

Les routes protégées nécessitent une authentification.
Les routes avec autorisation de rôle nécessitent également le rôle indiqué.

## 3. API V1

Base URL : `/api/v1`

### 3.1 Authentification – `/auth`

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Inscription |
| POST | `/auth/login` | Public | Connexion |
| GET | `/auth/me` | Authentifié | Récupérer la session utilisateur |
| POST | `/auth/logout` | Public | Déconnexion |

Les routes register et login utilisent une limitation spécifique des tentatives.

### 3.2 Utilisateurs – `/users`

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| GET | `/users` | Admin | Liste des utilisateurs |
| POST | `/users` | Admin | Créer un utilisateur |
| PATCH | `/users/:id` | Admin | Modifier un utilisateur |
| DELETE | `/users/:id` | Admin | Supprimer un utilisateur |

### 3.3 Camions – `/camions`

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | `/camions` | Admin | Créer un camion |
| GET | `/camions` | Admin | Lister les camions |
| GET | `/camions/:id` | Admin | Consulter un camion |
| PUT | `/camions/:id` | Admin | Modifier un camion |
| DELETE | `/camions/:id` | Admin | Supprimer un camion |

### 3.4 Remorques – `/remorques`

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | `/remorques` | Admin | Créer une remorque |
| GET | `/remorques` | Admin | Lister les remorques |
| GET | `/remorques/:id` | Admin | Consulter une remorque |
| PUT | `/remorques/:id` | Admin | Modifier une remorque |
| DELETE | `/remorques/:id` | Admin | Supprimer une remorque |

### 3.5 Pneus – `/pneus`

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | `/pneus` | Admin | Créer un pneu |
| GET | `/pneus` | Admin | Lister les pneus |
| GET | `/pneus/:id` | Admin | Consulter un pneu |
| PUT | `/pneus/:id` | Admin | Modifier un pneu |
| DELETE | `/pneus/:id` | Admin | Supprimer un pneu |

### 3.6 Trajets – `/trajets`

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | `/trajets` | Admin | Créer un trajet |
| GET | `/trajets` | Admin | Lister les trajets |
| GET | `/trajets/mes-trajets` | Driver | Consulter ses trajets |
| GET | `/trajets/:id` | Admin, Driver | Consulter un trajet |
| PUT | `/trajets/:id` | Admin, Driver | Modifier un trajet |
| PUT | `/trajets/:id/terminer` | Admin, Driver | Terminer un trajet |
| GET | `/trajets/:id/pdf` | Admin, Driver | Télécharger le PDF du trajet |

### 3.7 Maintenances – `/maintenances`

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | `/maintenances` | Admin | Créer une maintenance |
| GET | `/maintenances/camion/:camionId` | Admin | Consulter les maintenances d'un camion |
| POST | `/maintenances/camion/:camionId/verifier` | Admin | Vérifier les maintenances d'un camion |

## 4. API V2

Base URL : `/api/v2`

Les routes V2 utilisent également une limitation de débit globale configurée dans l'application.

### 4.1 Analytics – `/analytics`

Toutes les routes nécessitent le rôle `admin`.

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| GET | `/analytics/drivers/eco-performance` | Admin | Performance écologique des chauffeurs |
| GET | `/analytics/tires/health-matrix` | Admin | Matrice de santé des pneus |
| GET | `/analytics/trips/financial-esg` | Admin | Indicateurs financiers et énergétiques |
| GET | `/analytics/fleet/utilization-trends` | Admin | Tendances d'utilisation de la flotte |

### 4.2 Ordres de mission – `/trajets`

Toutes les routes nécessitent le rôle `admin`.

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | `/trajets/:id/ordre-mission` | Admin | Générer un ordre de mission |
| GET | `/trajets/:id/ordre-mission/telecharger` | Admin | Télécharger un ordre de mission |

## 5. Validation des données

Les routes utilisant le middleware `validate` vérifient les données entrantes à l'aide de schémas DTO.

Les schémas sont organisés dans le dossier `src/dto`.

Pour connaître les champs obligatoires et les règles de validation, consulter les DTO correspondants.

## 6. Structure du projet

- `src/routes/V1` : routes de l'API V1.
- `src/routes/V2` : routes de l'API V2.
- `src/controllers` : contrôleurs.
- `src/services` : logique métier.
- `src/models` : modèles MongoDB.
- `src/middleware` : authentification, autorisation et validation.
- `src/dto` : schémas de validation.
- `src/config` : configuration de l'application.
- `tests` : tests automatisés.

## 7. Tests

Lancer les tests Backend :

```bash
npm test
```

Lancer les tests avec couverture :

```bash
npm run test:coverage
```

