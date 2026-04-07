# BlockBlast - Fullstack App 🧩

Une plateforme complète intégrant un backend, un frontend et un serveur Nginx, le tout orchestré par Docker.

## 🚀 Lancement

Le projet est entièrement orchestré par [Docker Compose](https://docs.docker.com/compose/).

```bash
docker-compose up --build
```
Cette commande va :
- Construire et lancer le **Backend** (Node.js).
- Construire et lancer le **Frontend** (Nginx servant l'index.html).
- Gérer la communication interne entre les conteneurs.

## 🏗️ Structure

- **frontend/** : Contient les fichiers HTML/JS de l'interface utilisateur.
- **backend/** : Serveur Node.js gérant la logique métier et les API.
- **nginx/** : Configuration du serveur web et certificats SSL (autogénérés).

---
*Note : Assure-toi d'avoir Docker et Docker Compose installés.*
