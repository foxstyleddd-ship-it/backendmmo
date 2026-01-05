# MMORPG Backend API

Backend complet pour MMORPG développé avec NestJS et TypeScript, optimisé pour Unreal Engine 5.7.

## Technologies Utilisées

### Backend
- **NestJS** - Framework Node.js progressif
- **TypeScript** - Langage typé pour JavaScript
- **PostgreSQL** - Base de données relationnelle
- **TypeORM** - ORM pour TypeScript
- **JWT** - Authentification sécurisée
- **Swagger** - Documentation API automatique
- **Bcrypt** - Hashage des mots de passe

### Frontend Admin
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage fort
- **Vite** - Build tool moderne
- **React Router** - Navigation
- **Axios** - Client HTTP

## Fonctionnalités

### APIs Backend
- **Authentification JWT** : Système de connexion/inscription sécurisé
- **Gestion des Utilisateurs** : CRUD complet pour les comptes joueurs
- **Gestion des Personnages** : Création et gestion des personnages de jeu
- **Système d'Inventaire** : Gestion complète des inventaires par personnage
- **Gestion des Items** : Templates d'items avec stats, rareté, etc.
- **Documentation Swagger** : API docs interactives

### Frontend Admin
- **Dashboard** : Vue d'ensemble du système
- **Gestion Utilisateurs** : Liste, modification, suppression
- **Gestion Personnages** : Vue complète des personnages
- **Gestion Items** : Templates d'items du jeu

## Installation

### Prérequis
- Node.js 18+ installé
- PostgreSQL 12+ installé et démarré
- npm ou yarn

### 1. Installation des dépendances Backend

```bash
npm install
```

### 2. Configuration de la base de données

Créez une base de données PostgreSQL :

```bash
# Connectez-vous à PostgreSQL
psql -U postgres

# Créez la base de données
CREATE DATABASE mmorpg_db;

# Créez un utilisateur
CREATE USER mmorpg_user WITH PASSWORD 'your_password';

# Donnez les privilèges
GRANT ALL PRIVILEGES ON DATABASE mmorpg_db TO mmorpg_user;
```

### 3. Configuration des variables d'environnement

Copiez le fichier `.env.example` en `.env` :

```bash
cp .env.example .env
```

Éditez le fichier `.env` avec vos paramètres :

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=mmorpg_user
DB_PASSWORD=your_password
DB_DATABASE=mmorpg_db

# JWT Configuration
JWT_SECRET=changez_ce_secret_en_production
JWT_EXPIRATION=24h

# Application Configuration
PORT=3000
NODE_ENV=development
```

### 4. Installation du Frontend Admin

```bash
cd admin-frontend
npm install
cd ..
```

## Démarrage

### Démarrer le Backend

```bash
# Mode développement avec hot-reload
npm run start:dev

# Mode production
npm run build
npm run start:prod
```

Le backend sera accessible sur `http://localhost:3000`

### Démarrer le Frontend Admin

```bash
cd admin-frontend
npm run dev
```

Le frontend sera accessible sur `http://localhost:3001`

## Documentation API

Une fois le backend démarré, accédez à la documentation Swagger :

**URL** : `http://localhost:3000/api/docs`

## Endpoints API Principaux

### Authentication
- `POST /auth/register` - Inscription d'un nouvel utilisateur
- `POST /auth/login` - Connexion utilisateur
- `GET /auth/profile` - Profil utilisateur (nécessite JWT)

### Users
- `GET /users` - Liste tous les utilisateurs
- `GET /users/:id` - Obtenir un utilisateur
- `POST /users` - Créer un utilisateur
- `PATCH /users/:id` - Mettre à jour un utilisateur
- `DELETE /users/:id` - Supprimer un utilisateur

### Characters
- `GET /characters` - Liste tous les personnages
- `GET /characters?userId=xxx` - Personnages d'un utilisateur
- `GET /characters/:id` - Obtenir un personnage
- `POST /characters` - Créer un personnage
- `PATCH /characters/:id` - Mettre à jour un personnage
- `PATCH /characters/:id/position` - Mettre à jour la position
- `DELETE /characters/:id` - Supprimer un personnage

### Items
- `GET /items` - Liste tous les templates d'items
- `GET /items/:id` - Obtenir un item
- `GET /items/itemId/:itemId` - Obtenir par itemId
- `POST /items` - Créer un template d'item
- `PATCH /items/:id` - Mettre à jour un item
- `DELETE /items/:id` - Supprimer un item

### Inventory
- `GET /inventory/character/:characterId` - Inventaire d'un personnage
- `POST /inventory/character/:characterId/items` - Ajouter un item
- `GET /inventory/character/:characterId/items/:itemId` - Obtenir un item
- `PATCH /inventory/character/:characterId/items/:itemId` - Mettre à jour un item
- `DELETE /inventory/character/:characterId/items/:itemId` - Retirer un item

## Intégration avec Unreal Engine 5.7

### 1. Installation du plugin HTTP dans Unreal

Dans votre projet Unreal, activez le plugin `HTTP` et `Json`.

### 2. Exemple de requête dans Unreal (Blueprint)

Pour vous connecter :

```cpp
// C++ Example
#include "HttpModule.h"
#include "Interfaces/IHttpResponse.h"
#include "Json.h"

void UMyGameInstance::LoginUser(FString Username, FString Password)
{
    TSharedRef<IHttpRequest> Request = FHttpModule::Get().CreateRequest();
    Request->SetURL("http://localhost:3000/auth/login");
    Request->SetVerb("POST");
    Request->SetHeader("Content-Type", "application/json");

    TSharedPtr<FJsonObject> JsonObject = MakeShareable(new FJsonObject);
    JsonObject->SetStringField("username", Username);
    JsonObject->SetStringField("password", Password);

    FString JsonString;
    TSharedRef<TJsonWriter<>> Writer = TJsonWriterFactory<>::Create(&JsonString);
    FJsonSerializer::Serialize(JsonObject.ToSharedRef(), Writer);

    Request->SetContentAsString(JsonString);
    Request->OnProcessRequestComplete().BindUObject(this, &UMyGameInstance::OnLoginResponse);
    Request->ProcessRequest();
}

void UMyGameInstance::OnLoginResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bWasSuccessful)
{
    if (bWasSuccessful && Response.IsValid())
    {
        TSharedPtr<FJsonObject> JsonObject;
        TSharedRef<TJsonReader<>> Reader = TJsonReaderFactory<>::Create(Response->GetContentAsString());

        if (FJsonSerializer::Deserialize(Reader, JsonObject))
        {
            FString Token = JsonObject->GetStringField("access_token");
            // Sauvegardez le token pour les futures requêtes
        }
    }
}
```

### 3. Requêtes authentifiées

Pour les requêtes nécessitant l'authentification, ajoutez le header :

```cpp
Request->SetHeader("Authorization", "Bearer " + YourSavedToken);
```

## Structure de la Base de Données

### Tables principales

- **users** : Comptes utilisateurs
- **characters** : Personnages de jeu
- **items** : Templates d'items
- **inventories** : Inventaires des personnages
- **inventory_items** : Items dans les inventaires

### Relations

- Un **User** peut avoir plusieurs **Characters**
- Un **Character** a un seul **Inventory**
- Un **Inventory** contient plusieurs **InventoryItems**
- Chaque **InventoryItem** référence un **Item** (template)

## Développement

### Compilation TypeScript

```bash
npm run build
```

### Mode Watch

```bash
npm run start:dev
```

### Linting

```bash
npm run lint
```

## Production

### 1. Build du Backend

```bash
npm run build
```

### 2. Build du Frontend

```bash
cd admin-frontend
npm run build
```

Les fichiers compilés seront dans `admin-frontend/dist`

### 3. Variables d'environnement Production

Modifiez `.env` :

```env
NODE_ENV=production
DB_HOST=your_production_host
JWT_SECRET=strong_random_secret_key
```

### 4. Démarrage Production

```bash
npm run start:prod
```

## Sécurité

- Les mots de passe sont hashés avec bcrypt (10 rounds)
- Authentification JWT avec expiration configurable
- Validation des données avec class-validator
- CORS configuré pour Unreal Engine
- Variables sensibles dans .env (non versionné)

## Support

Pour toute question ou problème :
- Consultez la documentation Swagger : `http://localhost:3000/api/docs`
- Vérifiez les logs du serveur
- Assurez-vous que PostgreSQL est démarré

## License

ISC
