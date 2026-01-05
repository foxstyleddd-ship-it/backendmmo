# Quick Start Guide

Guide de démarrage rapide pour le backend MMORPG.

## Démarrage rapide avec Docker (Recommandé)

### 1. Démarrer PostgreSQL avec Docker

```bash
docker-compose up -d
```

Cela va démarrer :
- PostgreSQL sur le port 5432
- PgAdmin sur http://localhost:5050 (admin@mmorpg.com / admin)

### 2. Installer les dépendances

```bash
npm install
```

### 3. Créer les données de test

```bash
npm run seed
```

### 4. Démarrer le backend

```bash
npm run start:dev
```

Backend disponible sur : http://localhost:3000
Documentation API : http://localhost:3000/api/docs

### 5. Démarrer le frontend admin

```bash
cd admin-frontend
npm install
npm run dev
```

Frontend admin disponible sur : http://localhost:3001

## Comptes de test

Après avoir exécuté `npm run seed`, vous aurez :

**Admin**
- Username: `admin`
- Password: `admin123`

**Player**
- Username: `testplayer`
- Password: `player123`

## Données de test créées

- 2 utilisateurs (admin + testplayer)
- 2 personnages (DragonSlayer + MysticMage)
- 6 items de template (épées, armure, potions)

## Tester l'API

### 1. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testplayer","password":"player123"}'
```

Vous recevrez un `access_token`.

### 2. Utiliser le token

```bash
curl http://localhost:3000/auth/profile \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

### 3. Créer un personnage

```bash
curl -X POST http://localhost:3000/characters \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -d '{
    "name": "WarriorKing",
    "class": "warrior",
    "userId": "USER_ID_FROM_LOGIN"
  }'
```

## Arrêter les services

```bash
# Arrêter le backend
Ctrl+C

# Arrêter le frontend
Ctrl+C dans le terminal admin-frontend

# Arrêter Docker
docker-compose down
```

## Troubleshooting

### Port 5432 déjà utilisé

Si PostgreSQL est déjà installé localement :

**Option 1** : Arrêtez votre PostgreSQL local
```bash
sudo service postgresql stop
```

**Option 2** : Modifiez le port dans `docker-compose.yml`
```yaml
ports:
  - "5433:5432"  # Utiliser le port 5433
```

Puis dans `.env` :
```env
DB_PORT=5433
```

### Erreur de connexion à la base de données

1. Vérifiez que Docker est démarré
2. Vérifiez que PostgreSQL tourne : `docker ps`
3. Vérifiez les credentials dans `.env`

### Le frontend ne se connecte pas au backend

1. Vérifiez que le backend tourne sur http://localhost:3000
2. Vérifiez la console du navigateur pour les erreurs CORS
3. Vérifiez le fichier `admin-frontend/vite.config.ts`

## Prochaines étapes

- Consultez le [README.md](README.md) pour la documentation complète
- Explorez la documentation Swagger : http://localhost:3000/api/docs
- Testez les endpoints avec Postman ou curl
- Intégrez avec Unreal Engine (voir README.md)
