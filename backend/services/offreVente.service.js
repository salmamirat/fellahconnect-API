const { OffreVente, Recolte, Parcelle, Produit, Agriculteur, User } = require("../models");
const { Op } = require("sequelize");

/**
 * Create a new offre de vente
 */
exports.create = async (data) => {
  return await OffreVente.create(data);
};

/**
 * Simple create from the mobile form (produit name + quantite + prix).
 * Finds/creates the farmer profile, a default parcelle and the recolte,
 * so the mobile user does not need to know internal IDs.
 */
exports.createSimple = async (authUser, data) => {
  const quantite = parseFloat(String(data.quantite).replace(",", "."));
  const prixSouhaite = parseFloat(String(data.prixSouhaite).replace(",", "."));
  if (!data.produit || isNaN(quantite) || quantite <= 0 || isNaN(prixSouhaite) || prixSouhaite <= 0) {
    const error = new Error("Produit, quantité et prix sont requis");
    error.statusCode = 400;
    throw error;
  }
  let produit = await Produit.findOne({ where: { nom: { [Op.iLike]: data.produit.trim() } } });
  if (!produit) produit = await Produit.create({ nom: data.produit.trim(), categorie: "Autre", unite: "kg" });

  let agriculteur = await Agriculteur.findOne({ where: { userId: authUser.id } });
  if (!agriculteur) {
    const user = await User.findByPk(authUser.id);
    agriculteur = await Agriculteur.create({
      nom: user ? user.nom : "Agriculteur",
      telephone: "0000000000",
      region: "Beni Mellal-Khenifra",
      userId: authUser.id,
    });
  }
  let parcelle = await Parcelle.findOne({ where: { agriculteurId: agriculteur.id } });
  if (!parcelle) {
    parcelle = await Parcelle.create({ nom: "Parcelle principale", superficie: 1, region: agriculteur.region, agriculteurId: agriculteur.id });
  }
  const recolte = await Recolte.create({
    quantite,
    dateRecolte: new Date().toISOString().slice(0, 10),
    parcelleId: parcelle.id,
    produitId: produit.id,
  });
  return await OffreVente.create({ quantite, prixSouhaite, recolteId: recolte.id });
};

/**
 * Get all offres de vente with their recolte
 */
exports.findAll = async () => {
  return await OffreVente.findAll({
    include: [
      {
        model: Recolte,
        include: [{ model: Parcelle, include: [Agriculteur] }, Produit],
      },
    ],
  });
};

/**
 * Get a single offre de vente by ID with recolte details
 */
exports.findById = async (id) => {
  return await OffreVente.findByPk(id, {
    include: [
      {
        model: Recolte,
        include: [{ model: Parcelle, include: [Agriculteur] }, Produit],
      },
    ],
  });
};

/**
 * Update an offre de vente
 */
exports.update = async (id, data) => {
  const offre = await OffreVente.findByPk(id);
  if (!offre) return null;
  await offre.update(data);
  return offre;
};

/**
 * Delete an offre de vente
 */
exports.remove = async (id) => {
  const offre = await OffreVente.findByPk(id);
  if (!offre) return null;
  await offre.destroy();
  return true;
};
