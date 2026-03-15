const db = require("../config/db");

// GET tous les livres
const getAllLivres = (req, res) => {
  const sql = "SELECT * FROM livres ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Erreur serveur", error: err });
    res.json(results);
  });
};

// GET un livre par ID
const getLivreById = (req, res) => {
  const sql = "SELECT * FROM livres WHERE id = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Erreur serveur", error: err });
    if (results.length === 0) return res.status(404).json({ message: "Livre non trouvé" });
    res.json(results[0]);
  });
};

// POST créer un livre
const createLivre = (req, res) => {
  const { titre, auteur, genre, annee, disponible } = req.body;
  if (!titre || !auteur) {
    return res.status(400).json({ message: "Titre et auteur sont obligatoires" });
  }
  const sql = "INSERT INTO livres (titre, auteur, genre, annee, disponible) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [titre, auteur, genre, annee, disponible ?? true], (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur serveur", error: err });
    res.status(201).json({ message: "✅ Livre ajouté avec succès", id: result.insertId });
  });
};

// PUT modifier un livre
const updateLivre = (req, res) => {
  const { titre, auteur, genre, annee, disponible } = req.body;
  const sql = "UPDATE livres SET titre=?, auteur=?, genre=?, annee=?, disponible=? WHERE id=?";
  db.query(sql, [titre, auteur, genre, annee, disponible, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur serveur", error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Livre non trouvé" });
    res.json({ message: "✅ Livre modifié avec succès" });
  });
};

// DELETE supprimer un livre
const deleteLivre = (req, res) => {
  const sql = "DELETE FROM livres WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur serveur", error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Livre non trouvé" });
    res.json({ message: "✅ Livre supprimé avec succès" });
  });
};

module.exports = { getAllLivres, getLivreById, createLivre, updateLivre, deleteLivre };
