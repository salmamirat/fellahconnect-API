# FellahConnect 🌾

Plateforme qui connecte les agriculteurs marocains aux marchés : produits,
parcelles, récoltes, prix des marchés et offres de vente.

**Projet d'équipe** (team project), développé pendant la formation
Développement Mobile. Application full-stack **online + offline** :
en ligne, le mobile parle à l'API Express / PostgreSQL ; hors ligne
(backend injoignable), il affiche le cache local AsyncStorage.

## Structure

```
fellahconnect-API/
├── backend/    # API REST Node.js / Express
├── mobile/     # Application React Native / Expo Router
└── docker-compose.yml
```

## Lancer le projet (clone-and-run)

### 1. Backend + base de données (Docker)

```bash
git clone https://github.com/salmamirat/fellahconnect-API.git
cd fellahconnect-API
docker compose up --build
```

Cela démarre PostgreSQL + l'API sur `http://localhost:3000`.
Au premier démarrage, les migrations Sequelize sont appliquées et les
seeders de démonstration sont lancés **une seule fois** (base vide
uniquement, voir `backend/scripts/seed-if-empty.js`). Vérifier :
`GET http://localhost:3000/health`.

Comptes de démonstration (seed) : `admin@fellahconnect.ma` / `admin123`
(admin) et `ahmed.bennani@fellahconnect.ma` / `farmer123` (farmer).
Ce sont des comptes de démo locaux : à changer pour tout vrai déploiement.

Variables optionnelles (shell ou fichier `.env` à la racine) :
`DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `OPENAI_API_KEY`.
Les valeurs par défaut de `docker-compose.yml` sont **dev-only**
(clone-and-run local) et doivent être remplacées en production.

### 2. Mobile

```bash
cd mobile
npm install
cp .env.example .env   # choisir l'URL selon l'appareil (voir le fichier)
npm start
```

`EXPO_PUBLIC_API_URL` : émulateur Android `http://10.0.2.2:3000`,
téléphone physique = IP LAN du PC (même Wi-Fi, ex.
`http://192.168.1.10:3000`), iOS simulator / web `http://localhost:3000`.

Sans `.env`, ou si le backend est injoignable, l'application fonctionne
**offline** : données seed/cache AsyncStorage, compte démo local
`demo@fellahconnect.local` / `demo1234`, agent local (règles simples).

### Backend sans Docker

```bash
cd backend
npm install
cp .env.example .env   # remplir DB_*, JWT_SECRET, OPENAI_API_KEY (optionnel)
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all   # une seule fois, base vide
npm run dev
```

## Backend — technologies réellement utilisées

Node.js, Express 5, PostgreSQL, Sequelize (migrations + seeders),
JWT + bcrypt (authentification, rôles admin/farmer), OpenAI function
calling (agent IA), Docker.

Endpoints : `/auth`, `/agriculteurs`, `/parcelles`, `/produits`,
`/marches`, `/recoltes`, `/prix-marches`, `/offres-vente`, `/agent`.
Tous exigent un JWT sauf `/auth/register`, `/auth/login` et `/health`.
L'inscription publique crée **toujours un compte farmer** (le rôle est
forcé côté serveur, jamais admin).

### Agent IA

`POST /agent` (JWT requis) utilise OpenAI function calling si
`OPENAI_API_KEY` est configurée. Sans clé, l'API répond
`503 Agent IA indisponible` et le reste de l'application fonctionne
normalement ; le mobile répond alors avec son agent local.

## Mobile — technologies réellement utilisées

React Native, Expo 54, Expo Router (navigation par fichiers `app/`),
Context API (`lib/store.js`), AsyncStorage, `fetch` (couche API
`lib/api.js`), useState/useEffect/useContext. JavaScript (pas TypeScript).

Écrans : login, register, tabs Produits / Marchés / Prix / Offres /
Agent / Profil. En ligne : login/register réels (JWT stocké dans
AsyncStorage), produits/marchés/prix/offres depuis l'API, ajout
d'offre posté à l'API, agent backend. Hors ligne : seed/cache local,
compte démo local, agent local rule-based (pas un LLM) — essayer
« prix tomates ».
