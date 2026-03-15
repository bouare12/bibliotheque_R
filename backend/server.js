const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const livreRoutes = require("./routes/livreRoutes");
const { createTable } = require("./models/livreModel");

// Middlewares
app.use(cors());
app.use(express.json());

// Création automatique de la table au démarrage
createTable();

// Routes
app.use("/api/livres", livreRoutes);

// Route de test
app.get("/", (req, res) => {
  res.json({ message: "🚀 API Bibliothèque opérationnelle !" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
