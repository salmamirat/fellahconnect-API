# FellahConnect 🌾

Plateforme qui connecte les agriculteurs marocains aux marchés : produits,
parcelles, récoltes, prix des marchés et offres de vente.

## Structure

```
fellahconnect-API/
├── backend/    # API REST Node.js / Express
├── mobile/     # Application React Native / Expo Router
└── docker-compose.yml
```

## Backend — technologies réellement utilisées

Node.js, Express 5, PostgreSQL, Sequelize (migrations + seeders),
JWT + bcrypt (authentification, rôles admin/farmer), OpenAI function calling
(agent IA), Docker.

Endpoints : `/auth`, `/agriculteurs`, `/parcelles`, `/produits`, `/marches`,
`/recoltes`, `/prix-marches`, `/offres-vente`, `/agent`.

### Lancer le backend

```bash
cd backend
npm install
cp .env.example .env   # remplir DB_*, JWT_SECRET, OPENAI_API_KEY
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
npm run dev
```

Ou avec Docker depuis la racine : `docker compose up --build`

## Mobile — technologies réellement utilisées

React Native, Expo 54, Expo Router (navigation par fichiers `app/`),
AsyncStorage, useState/useEffect. JavaScript (pas TypeScript).

Écrans : login, register, tabs Produits / Marchés / Prix / Offres / Agent.
Données de démonstration locales (offline) : les produits, marchés et prix
s'affichent automatiquement ; les offres ajoutées sont sauvegardées sur le
téléphone. L'agent mobile est local (règles simples, pas un LLM) —
essayer « prix tomates ». Compte démo : demo@fellahconnect.local / demo1234.

> Le mobile n'est pas encore connecté à l'API backend (pas d'hébergement) :
> c'est une démo offline. L'intégration Axios + React Query est prévue
> quand le backend sera hébergé.

### Lancer le mobile

```bash
cd mobile
npm install
npx expo start
```
