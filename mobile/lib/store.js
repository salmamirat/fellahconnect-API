import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api, isOnlineConfigured } from './api';

// Demo seed data: offline fallback / cache shown when the backend is
// unreachable. Online, the same screens show real API data instead.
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

// Offline fallback only: local password saved as-is in AsyncStorage on
// this phone. Online, auth is real: bcrypt + JWT on the server, and the
// JWT is kept in AsyncStorage (fc_session).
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
      if (s) {
        const session = JSON.parse(s);
        setUser(session);
        if (session.token) refreshData(session.token);
      }
      setReady(true);
    })();
  }, []);

  async function save(d) {
    setData(d);
    await AsyncStorage.setItem('fc_data', JSON.stringify(d));
  }

  // Online: replace seed/cache with real API data (same UI shape).
  // Offline/unreachable: keep the local seed/cache silently.
  async function refreshData(token) {
    if (!isOnlineConfigured() || !token) return false;
    try {
      const fresh = await api.fetchData(token);
      await save(fresh);
      return true;
    } catch (e) {
      return false;
    }
  }

  async function login(email, pass) {
    // Online first: real backend JWT auth.
    if (isOnlineConfigured()) {
      try {
        const { token, user: apiUser } = await api.login(email, pass);
        const session = { name: apiUser.nom, email: apiUser.email, token };
        setUser(session);
        await AsyncStorage.setItem('fc_session', JSON.stringify(session));
        refreshData(token);
        return;
      } catch (e) {
        if (!e.offline) return Alert.alert('Login incorrect');
        // backend unreachable -> local offline fallback below
      }
    }
    const users = JSON.parse((await AsyncStorage.getItem('fc_users')) || '[]');
    const u = users.find((x) => x.email === email && x.pass === pass);
    if (!u) return Alert.alert('Login incorrect');
    const session = { name: u.name, email: u.email };
    setUser(session);
    await AsyncStorage.setItem('fc_session', JSON.stringify(session));
  }

  async function register(name, email, pass) {
    // Online first: server creates a farmer account (role forced server-side).
    if (isOnlineConfigured()) {
      try {
        await api.register(name || 'Agriculteur', email, pass);
        return true; // no auto-login: user confirms by logging in
      } catch (e) {
        if (!e.offline) {
          Alert.alert('Inscription', 'Un compte existe déjà avec cet email.', [{ text: 'OK' }]);
          return false;
        }
        // backend unreachable -> local offline fallback below
      }
    }
    const users = JSON.parse((await AsyncStorage.getItem('fc_users')) || '[]');
    if (users.find((x) => x.email === email)) return Alert.alert('Inscription', 'Un compte existe déjà avec cet email sur cet appareil.', [{ text: 'OK' }]);
    const u = { name: name || 'Agriculteur', email, pass };
    users.push(u);
    await AsyncStorage.setItem('fc_users', JSON.stringify(users));
    return true; // no auto-login: user confirms by logging in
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
    // Online first: post to the API, then refresh from the server.
    if (isOnlineConfigured() && user?.token) {
      try {
        await api.addOffre(user.token, produit.trim(), quantite.trim(), prix);
        await refreshData(user.token);
        Alert.alert('Offre ajoutée ✅');
        return true;
      } catch (e) {
        if (!e.offline) {
          Alert.alert('Offre', e.message || "Impossible d'ajouter l'offre");
          return false;
        }
        // backend unreachable -> local offline fallback below
      }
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

  // Online: backend OpenAI function-calling agent. Offline or agent
  // unavailable (no OPENAI_API_KEY): local rule-based answer.
  async function agentAsk(q) {
    if (isOnlineConfigured() && user?.token) {
      try {
        return await api.agent(user.token, q);
      } catch (e) {
        // fall through to the local answer
      }
    }
    return agentAnswer(q);
  }

  return (
    <Ctx.Provider value={{ user, data, ready, login, register, logout, addOffre, agentAnswer, agentAsk }}>
      {children}
    </Ctx.Provider>
  );
}
