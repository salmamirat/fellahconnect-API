# FellahConnect Mobile

Offline React Native / Expo mobile demo for FellahConnect, connecting farmers with markets, products, prices and sale offers.

## About this mobile version

- Added in December 2026 as a mobile front-end demo for the FellahConnect team project.
- The original FellahConnect API in this repository was built as a team project.
- This mobile version works fully offline: accounts and demo data are stored on the device with AsyncStorage, passwords are hashed with SHA-256 (expo-crypto), and no backend or API key is required.
- The in-app agent answers from the local demo data (prices, products, markets, offers). It is rule-based, not an LLM.

## Screens

- Local login / registration
- Products
- Markets
- Prices
- Sale offers, including adding a new offer (product, quantity, desired price) stored on the device
- Local agent

## Demo account

- Email: `demo@fellahconnect.local`
- Password: `demo1234`

## Run locally

```bash
cd mobile
npm install
npx expo start
```

Data lives only on the device. Uninstalling the app or clearing its data removes local accounts and demo data.
