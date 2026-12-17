// Online API layer (built-in fetch, no extra dependency).
//
// Online when EXPO_PUBLIC_API_URL is set (see mobile/.env.example) and the
// backend answers. Network errors are thrown with `offline: true` so the
// store can fall back to the local AsyncStorage seed/cache. Real HTTP
// errors (400/401/...) are thrown with `status` and must be shown to the
// user, never masked by the offline fallback.

export const API_URL = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');

export const isOnlineConfigured = () => API_URL.length > 0;

function offlineError() {
  const error = new Error('Backend injoignable (mode offline)');
  error.offline = true;
  return error;
}

async function request(path, { method = 'GET', body, token } = {}) {
  if (!API_URL) throw offlineError();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (e) {
    throw offlineError();
  } finally {
    clearTimeout(timer);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || `Erreur ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return data;
}

// --- Mapping API fields -> existing UI fields (screens stay unchanged) ---
const mapProduit = (p) => ({ id: p.id, nom: p.nom, categorie: p.categorie, unite: p.unite });
const mapMarche = (m) => ({ id: m.id, nom: m.nom, ville: m.ville });
const mapPrix = (p) => ({
  id: p.id,
  produit: p.Produit ? p.Produit.nom : `Produit ${p.produitId}`,
  marche: p.Marche ? p.Marche.ville : `Marché ${p.marcheId}`,
  prix: p.prix,
});
const mapOffre = (o) => ({
  id: o.id,
  produit: o.Recolte && o.Recolte.Produit ? o.Recolte.Produit.nom : 'Produit',
  quantite: `${o.quantite} kg`,
  prixSouhaite: o.prixSouhaite,
  agriculteur:
    o.Recolte && o.Recolte.Parcelle && o.Recolte.Parcelle.Agriculteur
      ? o.Recolte.Parcelle.Agriculteur.nom
      : 'Agriculteur',
});

export const api = {
  // Returns { token, user: { id, nom, email, role } }
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: { email, password } }),

  // Public registration: the server always assigns the farmer role.
  register: (nom, email, password) =>
    request('/auth/register', { method: 'POST', body: { nom, email, password } }),

  async fetchData(token) {
    const [produits, marches, prix, offres] = await Promise.all([
      request('/produits', { token }),
      request('/marches', { token }),
      request('/prix-marches', { token }),
      request('/offres-vente', { token }),
    ]);
    return {
      produits: produits.map(mapProduit),
      marches: marches.map(mapMarche),
      prix: prix.map(mapPrix),
      offres: offres.map(mapOffre),
    };
  },

  addOffre: (token, produit, quantite, prixSouhaite) =>
    request('/offres-vente', {
      method: 'POST',
      token,
      body: { produit, quantite, prixSouhaite },
    }),

  // Returns the agent text answer. Throws status 503 when the backend
  // has no OPENAI_API_KEY; the store then answers locally.
  async agent(token, message) {
    const data = await request('/agent', { method: 'POST', token, body: { message } });
    return data.response;
  },
};
