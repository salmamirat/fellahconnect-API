const { validateBody } = require("../middlewares/validation.middleware");

// Two accepted shapes: classic { quantite, prixSouhaite, recolteId }
// or mobile simple form { produit, quantite, prixSouhaite }.
const validateCreateOffreVente = (req, res, next) => {
  const fields = req.body && req.body.produit
    ? ["produit", "quantite", "prixSouhaite"]
    : ["quantite", "prixSouhaite", "recolteId"];
  return validateBody(fields)(req, res, next);
};
const validateUpdateOffreVente = validateBody(["quantite", "prixSouhaite"]);

module.exports = { validateCreateOffreVente, validateUpdateOffreVente };
