# Full Stack Project

Ce projet est une application full-stack permettant de gérer des objets avec authentification.

## Installation du Projet

### Cloner le Projet

```bash
# Cloner ce dépôt
git clone https://github.com/cisse410/nodejs-api.git node-full
cd node-full

# Cloner le frontend depuis OpenClassrooms
git clone https://github.com/OpenClassrooms-Student-Center/go-fullstack-v3-fr.git frontend
```

## Structure du Projet

- `backend/` : API REST Node.js avec Express et MongoDB
- `frontend/` : Application Angular (fork du projet OpenClassrooms)

## Frontend

Le frontend est un fork du projet OpenClassrooms suivant :
[go-fullstack-v3-fr](https://github.com/OpenClassrooms-Student-Center/go-fullstack-v3-fr.git)

### Installation

```bash
cd frontend
npm install
```

### Démarrage de l'Application

```bash
cd frontend
ng serve
```

L'application sera accessible sur `http://localhost:4200`

## Backend

### Technologies Utilisées
- Node.js
- Express
- MongoDB
- Mongoose
- dotenv (pour la gestion des variables d'environnement)

### Installation

```bash
cd backend
npm install
```

### Configuration

Créez un fichier `.env` dans le dossier `backend/` avec les informations suivantes :
```
MONGODB_URI=votre_uri_mongodb
```

### Démarrage du Serveur

```bash
cd backend
node server.js
```

Le serveur démarrera sur `http://localhost:3000`

## Fonctionnalités

- Authentification utilisateur
- Création, lecture, modification et suppression d'objets
- Upload d'images

## Crédits

La partie frontend de ce projet est basée sur le code du cours "Passez au Full Stack avec Node.js, Express et MongoDB" d'OpenClassrooms, disponible sur [ce dépôt](https://github.com/OpenClassrooms-Student-Center/go-fullstack-v3-fr.git).

## Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

La partie frontend, étant un fork du projet OpenClassrooms, est soumise à la licence originale du projet OpenClassrooms.
