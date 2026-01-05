# Structure du Projet MMORPG Backend

## Architecture Globale

```
backendmmo/
├── src/                          # Code source backend
│   ├── auth/                     # Module d'authentification JWT
│   ├── users/                    # Module de gestion des utilisateurs
│   ├── characters/               # Module de gestion des personnages
│   ├── inventory/                # Module de gestion des inventaires
│   ├── items/                    # Module de gestion des items
│   ├── common/                   # Code partagé (guards, decorators, dto)
│   ├── main.ts                   # Point d'entrée de l'application
│   ├── app.module.ts             # Module racine
│   └── seed.ts                   # Script de données de test
│
├── admin-frontend/               # Frontend React d'administration
│   ├── src/
│   │   ├── components/           # Composants réutilisables
│   │   ├── pages/                # Pages de l'application
│   │   ├── services/             # Services API
│   │   ├── types/                # Types TypeScript
│   │   ├── App.tsx               # Composant principal
│   │   └── main.tsx              # Point d'entrée React
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── dist/                         # Code compilé (généré)
├── node_modules/                 # Dépendances (généré)
│
├── .env                          # Variables d'environnement
├── .env.example                  # Exemple de configuration
├── .gitignore
├── docker-compose.yml            # Configuration Docker
├── nest-cli.json                 # Configuration NestJS
├── tsconfig.json                 # Configuration TypeScript
├── package.json                  # Dépendances et scripts
│
├── README.md                     # Documentation principale
├── QUICK_START.md                # Guide de démarrage rapide
├── UNREAL_INTEGRATION.md         # Guide d'intégration Unreal Engine
├── PROJECT_STRUCTURE.md          # Ce fichier
└── postman_collection.json       # Collection Postman pour tester l'API
```

## Modules Backend

### 1. Auth Module (`src/auth/`)

Gestion de l'authentification et autorisation.

**Fichiers** :
- `auth.module.ts` - Configuration du module
- `auth.service.ts` - Logique d'authentification
- `auth.controller.ts` - Endpoints auth
- `strategies/jwt.strategy.ts` - Stratégie JWT Passport
- `dto/login.dto.ts` - DTO de login
- `dto/register.dto.ts` - DTO d'inscription

**Endpoints** :
- `POST /auth/register` - Inscription
- `POST /auth/login` - Connexion
- `GET /auth/profile` - Profil (authentifié)

### 2. Users Module (`src/users/`)

Gestion des comptes utilisateurs.

**Fichiers** :
- `users.module.ts`
- `users.service.ts`
- `users.controller.ts`
- `entities/user.entity.ts` - Entité User
- `dto/create-user.dto.ts`
- `dto/update-user.dto.ts`

**Entité User** :
- id (UUID)
- username (unique)
- email (unique)
- password (hashé)
- role (player/admin/moderator)
- isActive
- lastLogin
- characters[] (relation)

### 3. Characters Module (`src/characters/`)

Gestion des personnages de jeu.

**Fichiers** :
- `characters.module.ts`
- `characters.service.ts`
- `characters.controller.ts`
- `entities/character.entity.ts`
- `dto/create-character.dto.ts`
- `dto/update-character.dto.ts`

**Entité Character** :
- id (UUID)
- name
- level
- class (warrior/mage/archer)
- health/maxHealth
- mana/maxMana
- experience
- gold
- position (JSONB: x,y,z,map)
- stats (JSONB: strength, agility, intelligence, vitality)
- userId (relation)
- inventory (relation)

### 4. Items Module (`src/items/`)

Templates d'items du jeu.

**Fichiers** :
- `items.module.ts`
- `items.service.ts`
- `items.controller.ts`
- `entities/item.entity.ts`

**Entité Item** :
- id (UUID)
- itemId (unique identifier)
- name
- description
- type (weapon/armor/consumable/material/quest)
- rarity (common/uncommon/rare/epic/legendary)
- maxStack
- value (prix en gold)
- level (requis)
- stats (JSONB)
- iconUrl
- modelUrl (référence asset Unreal)
- isTradeable

### 5. Inventory Module (`src/inventory/`)

Gestion des inventaires des personnages.

**Fichiers** :
- `inventory.module.ts`
- `inventory.service.ts`
- `inventory.controller.ts`
- `entities/inventory.entity.ts`
- `entities/inventory-item.entity.ts`
- `dto/add-item.dto.ts`
- `dto/update-inventory-item.dto.ts`

**Entité Inventory** :
- id (UUID)
- characterId (relation)
- maxSlots
- items[] (relation)

**Entité InventoryItem** :
- id (UUID)
- inventoryId (relation)
- itemId (relation vers Item)
- quantity
- slotPosition
- isEquipped
- customData (JSONB: durabilité, enchantements, etc.)

### 6. Common (`src/common/`)

Code partagé entre modules.

**Guards** :
- `jwt-auth.guard.ts` - Protection des routes

**Decorators** :
- `current-user.decorator.ts` - Récupérer l'utilisateur connecté

## Frontend Admin

### Pages

1. **Dashboard** (`pages/Dashboard.tsx`)
   - Vue d'ensemble
   - Liens rapides
   - Statistiques

2. **Users** (`pages/Users.tsx`)
   - Liste des utilisateurs
   - Actions CRUD

3. **Characters** (`pages/Characters.tsx`)
   - Liste des personnages
   - Détails et stats

4. **Items** (`pages/Items.tsx`)
   - Templates d'items
   - Gestion des items

### Services

**API Service** (`services/api.ts`) :
- Client Axios configuré
- Intercepteurs pour JWT
- APIs typées pour tous les endpoints

## Base de Données PostgreSQL

### Tables

1. **users**
   - Stocke les comptes utilisateurs
   - Relation 1:N avec characters

2. **characters**
   - Stocke les personnages
   - Relation 1:1 avec inventories
   - Relation N:1 avec users

3. **items**
   - Templates d'items (données statiques)
   - Référencés par inventory_items

4. **inventories**
   - Un par personnage
   - Relation 1:N avec inventory_items

5. **inventory_items**
   - Instances d'items dans les inventaires
   - Relation N:1 avec inventories
   - Relation N:1 avec items

## Scripts NPM

### Backend

```bash
npm run build          # Compiler TypeScript
npm run start         # Démarrer (prod)
npm run start:dev     # Démarrer en mode dev avec watch
npm run start:debug   # Démarrer avec debugger
npm run seed          # Remplir la DB avec des données de test
```

### Frontend

```bash
cd admin-frontend
npm run dev          # Serveur de dev Vite
npm run build        # Build pour production
npm run preview      # Preview du build
```

## Docker Services

**PostgreSQL** :
- Port: 5432
- Database: mmorpg_db
- User: mmorpg_user

**PgAdmin** :
- Port: 5050
- Email: admin@mmorpg.com
- Password: admin

## Variables d'Environnement

Configurables via `.env` :

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=mmorpg_user
DB_PASSWORD=***
DB_DATABASE=mmorpg_db

# JWT
JWT_SECRET=***
JWT_EXPIRATION=24h

# App
PORT=3000
NODE_ENV=development|production
```

## Sécurité

1. **Passwords** : Hashés avec bcrypt (10 rounds)
2. **JWT** : Tokens avec expiration configurable
3. **Validation** : class-validator sur tous les DTOs
4. **CORS** : Configuré pour Unreal Engine
5. **Environment** : Secrets dans .env (non versionné)

## APIs Principales

### Authentication
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/profile`

### Users
- `GET /users`
- `GET /users/:id`
- `POST /users`
- `PATCH /users/:id`
- `DELETE /users/:id`

### Characters
- `GET /characters`
- `GET /characters?userId=xxx`
- `POST /characters`
- `PATCH /characters/:id`
- `PATCH /characters/:id/position`
- `DELETE /characters/:id`

### Items
- `GET /items`
- `POST /items`
- `GET /items/:id`
- `PATCH /items/:id`
- `DELETE /items/:id`

### Inventory
- `GET /inventory/character/:characterId`
- `POST /inventory/character/:characterId/items`
- `PATCH /inventory/character/:characterId/items/:itemId`
- `DELETE /inventory/character/:characterId/items/:itemId`

## Documentation

- **Swagger** : http://localhost:3000/api/docs
- **README** : Documentation complète
- **QUICK_START** : Guide de démarrage rapide
- **UNREAL_INTEGRATION** : Intégration avec Unreal Engine 5.7
- **Postman Collection** : Tests API

## Données de Test

Après `npm run seed` :

**Utilisateurs** :
- admin / admin123 (role: admin)
- testplayer / player123 (role: player)

**Personnages** :
- DragonSlayer (warrior, level 10)
- MysticMage (mage, level 8)

**Items** : 6 templates créés (épées, armure, potions)

## Technologies Clés

**Backend** :
- NestJS 11
- TypeScript 5
- PostgreSQL 15
- TypeORM 0.3
- JWT
- Bcrypt
- Swagger

**Frontend** :
- React 18
- TypeScript 5
- Vite 5
- Axios
- React Router 6

**DevOps** :
- Docker
- Docker Compose
- Git
