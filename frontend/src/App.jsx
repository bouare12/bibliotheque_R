import { useState, useEffect } from "react";
import LivreForm from "./components/LivreForm";
import LivreList from "./components/LivreList";
import { getLivres, createLivre, updateLivre, deleteLivre } from "./services/api";
import "./App.css";

export default function App() {
  const [livres, setLivres] = useState([]);
  const [livreToEdit, setLivreToEdit] = useState(null);
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);

  const showNotif = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchLivres = async () => {
    try {
      const res = await getLivres();
      setLivres(res.data);
    } catch {
      showNotif("❌ Erreur lors du chargement", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLivres();
  }, []);

  const handleSubmit = async (form) => {
    try {
      if (livreToEdit) {
        await updateLivre(livreToEdit.id, form);
        showNotif("✅ Livre modifié avec succès !");
        setLivreToEdit(null);
      } else {
        await createLivre(form);
        showNotif("✅ Livre ajouté avec succès !");
      }
      fetchLivres();
    } catch {
      showNotif("❌ Une erreur est survenue", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce livre ?")) return;
    try {
      await deleteLivre(id);
      showNotif("✅ Livre supprimé !");
      fetchLivres();
    } catch {
      showNotif("❌ Erreur lors de la suppression", "error");
    }
  };

  return (
    <div className="app">
      {/* HEADER */}
      <header className="app-header">
        <div className="header-content">
          <h1>📚 Bibliothèque</h1>
          <p>Gérez votre collection de livres</p>
        </div>
        <div className="stats">
          <div className="stat">
            <span className="stat-number">{livres.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-number">{livres.filter((l) => l.disponible).length}</span>
            <span className="stat-label">Disponibles</span>
          </div>
        </div>
      </header>

      {/* NOTIFICATION */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <main className="app-main">
        {/* FORMULAIRE */}
        <LivreForm
          onSubmit={handleSubmit}
          livreToEdit={livreToEdit}
          onCancel={() => setLivreToEdit(null)}
        />

        {/* RECHERCHE */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Rechercher par titre ou auteur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="result-count">{livres.length} livre(s)</span>
        </div>

        {/* LISTE */}
        {loading ? (
          <div className="loading">⏳ Chargement...</div>
        ) : (
          <LivreList
            livres={livres}
            onEdit={setLivreToEdit}
            onDelete={handleDelete}
            search={search}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>📚 Bibliothèque App — Formation Testing Applicatif</p>
      </footer>
    </div>
  );
}
