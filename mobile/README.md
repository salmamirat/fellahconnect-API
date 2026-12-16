# FellahConnect — Mobile (Expo Router)

Application mobile React Native / Expo Router qui connecte les agriculteurs
marocains aux marchés : produits, marchés, prix, offres de vente et agent local.

## Navigation (Expo Router, file-based)

```
app/
  _layout.js        Root layout + auth guard (redirect login / tabs)
  index.js          Entry route (loading, then redirect)
  login.js          /login
  register.js       /register
  (tabs)/
    _layout.js      Bottom tabs + header (logout)
    produits.js     /(tabs)/produits
    marches.js      /(tabs)/marches
    prix.js         /(tabs)/prix
    offres.js       /(tabs)/offres  (Ajouter une offre)
    agent.js        /(tabs)/agent   (local rule-based agent)
lib/
  store.js          Context: auth, seed data, AsyncStorage, agent answers
  ui.js             Shared styles + card list
```

## Offline / local

- No backend needed: data lives in AsyncStorage on the phone
  (`fc_data`, `fc_users`, `fc_session`).
- Produits / Marchés / Prix / Offres start from demo seed data (`lib/store.js`)
  and appear automatically for every account.
- Offres added in the app persist on the device.
- The Agent is a local rule-based assistant (not an LLM): try "prix tomates".
- Local demo accounts only: password saved in AsyncStorage on this phone
  (no backend). In a real app, hashing is done on the server (bcrypt).

## Demo account

- Email: `demo@fellahconnect.local`
- Password: `demo1234`

## Run

```bash
npm install
npx expo start
```
