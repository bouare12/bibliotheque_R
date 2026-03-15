const db = require("../config/db");

const createTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS livres (
      id INT AUTO_INCREMENT PRIMARY KEY,
      titre VARCHAR(255) NOT NULL,
      auteur VARCHAR(255) NOT NULL,
      genre VARCHAR(100),
      annee INT,
      disponible BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.query(sql, (err) => {
    if (err) {
      console.error("❌ Erreur création table :", err.message);
    } else {
      console.log("✅ Table 'livres' prête !");
    }
  });
};

module.exports = { createTable };
