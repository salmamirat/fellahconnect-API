import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Demo seed data: shown automatically for every account (offline, local only).
export const SEED = {
  produits: [
    { id: 1, nom: 'Tomates', categorie: 'Légumes', unite: 'kg' },
    { id: 2, nom: 'Olives', categorie: 'Fruits', unite: 'kg' },
    { id: 3, nom: 'Blé', categorie: 'Céréales', unite: 'quintal' },
    { id: 4, nom: 'Oranges', categorie: 'Fruits', unite: 'kg' },
  ],
  marches: [
    { id: 1, nom: 'Marché de Béni Mellal', ville: 'Béni Mellal' },
    { id: 2, nom: 'Souk Fkih Ben Salah', ville: 'Fkih Ben Salah' },
    { id: 3, nom: 'Marché de gros Casablanca', ville: 'Casablanca' },
  ],
  prix: [
    { id: 1, produit: 'Tomates', marche: 'Béni Mellal', prix: 6 },
    { id: 2, produit: 'Tomates', marche: 'Casablanca', prix: 8 },
    { id: 3, produit: 'Olives', marche: 'Fkih Ben Salah', prix: 12 },
    { id: 4, produit: 'Oranges', marche: 'Béni Mellal', prix: 7 },
  ],
  offres: [
    { id: 1, produit: 'Tomates', quantite: '500 kg', prixSouhaite: 6, agriculteur: 'Demo' },
    { id: 2, produit: 'Olives', quantite: '200 kg', prixSouhaite: 12, agriculteur: 'Demo' },
  ],
};

export const DEMO_EMAIL = 'demo@fellahconnect.local';
export const DEMO_PASS = 'demo1234';

// Local demo only: password saved as-is in AsyncStorage on this phone
// (no backend, no extra library). Real app: hash on the server (bcrypt).
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [user, setUser] = useState(null);
  const [data, setData] = useState(SEED);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const d = await AsyncStorage.getItem('fc_data');
      if (!d) await AsyncStorage.setItem('fc_data', JSON.stringify(SEED));
      else setData(JSON.parse(d));

      const users = JSON.parse((await AsyncStorage.getItem('fc_users')) || '[]');
      const demo = users.find((u) => u.email === DEMO_EMAIL);
      if (!demo) users.push({ name: 'Demo', email: DEMO_EMAIL, pass: DEMO_PASS });
      else demo.pass = DEMO_PASS; // old versions stored a hash; reset demo
      await AsyncStorage.setItem('fc_users', JSON.stringify(users));

      const s = await AsyncStorage.getItem('fc_session');
      if (s) setUser(JSON.parse(s));
      setReady(true);
    })();
  }, []);

  async function save(d) {
    setData(d);
    await AsyncStorage.setItem('fc_data', JSON.stringify(d));
  }

  async function login(email, pass) {
    const users = JSON.parse((await AsyncStorage.getItem('fc_users')) || '[]');
    const u = users.find((x) => x.email === email && x.pass === pass);
    if (!u) return Alert.alert('Login incorrect');
    const session = { name: u.name, email: u.email };
    setUser(session);
    await AsyncStorage.setItem('fc_session', JSON.stringify(session));
  }

  async function register(name, email, pass) {
    const users = JSON.parse((await AsyncStorage.getItem('fc_users')) || '[]');
    if (users.find((x) => x.email === email)) return Alert.alert('Email déjà utilisé');
    const u = { name: name || 'Agriculteur', email, pass };
    users.push(u);
    await AsyncStorage.setItem('fc_users', JSON.stringify(users));
    const session = { name: u.name, email: u.email };
    setUser(session);
    await AsyncStorage.setItem('fc_session', JSON.stringify(session));
  }

  async function logout() {
    setUser(null);
    await AsyncStorage.removeItem('fc_session');
  }

  async function addOffre(produit, quantite, prixText) {
    const prix = parseFloat(String(prixText).replace(',', '.'));
    if (!produit.trim() || !quantite.trim() || isNaN(prix) || prix <= 0) {
      Alert.alert('Remplis produit, quantité et prix');
      return false;
    }
    const offre = {
      id: Date.now(),
      produit: produit.trim(),
      quantite: quantite.trim(),
      prixSouhaite: prix,
      agriculteur: user?.name || 'Demo',
    };
    await save({ ...data, offres: [offre, ...data.offres] });
    Alert.alert('Offre ajoutée ✅');
    return true;
  }

  // Local rule-based agent (not an LLM): answers from the local data only.
  function agentAnswer(q) {
    const t = q.toLowerCase();
    const p = data.prix.find((x) => t.includes(x.produit.toLowerCase()));
    if (p) return `${p.produit} : ${p.prix} DH/kg à ${p.marche}.`;
    if (t.includes('march')) return 'Marchés : ' + data.marches.map((m) => m.nom).join(', ');
    if (t.includes('produit')) return 'Produits : ' + data.produits.map((m) => m.nom).join(', ');
    if (t.includes('offre'))
      return 'Offres : ' + data.offres.map((o) => `${o.produit} ${o.quantite} à ${o.prixSouhaite} DH`).join(' ; ');
    return "Je peux t'aider sur les prix, produits et marchés (mode local).";
  }

  return (
    <Ctx.Provider value={{ user, data, ready, login, register, logout, addOffre, agentAnswer }}>
      {children}
    </Ctx.Provider>
  );
}
