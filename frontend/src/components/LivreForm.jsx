import { useState, useEffect } from "react";

const initialState = {
  titre: "",
  auteur: "",
  genre: "",
  annee: "",
  disponible: true,
};

export default function LivreForm({ onSubmit, livreToEdit, onCancel }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (livreToEdit) {
      setForm(livreToEdit);
    } else {
      setForm(initialState);
    }
  }, [livreToEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialState);
  };

  return (
    <div className="form-container">
      <h2>{livreToEdit ? "✏️ Modifier le livre" : "➕ Ajouter un livre"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Titre *</label>
            <input
              type="text"
              name="titre"
              value={form.titre}
              onChange={handleChange}
              placeholder="Titre du livre"
              required
            />
          </div>
          <div className="form-group">
            <label>Auteur *</label>
            <input
              type="text"
              name="auteur"
              value={form.auteur}
              onChange={handleChange}
              placeholder="Nom de l'auteur"
              required
            />
          </div>
          <div className="form-group">
            <label>Genre</label>
            <select name="genre" value={form.genre} onChange={handleChange}>
              <option value="">-- Sélectionner --</option>
              <option value="Roman">Roman</option>
              <option value="Science-Fiction">Science-Fiction</option>
              <option value="Policier">Policier</option>
              <option value="Biographie">Biographie</option>
              <option value="Histoire">Histoire</option>
              <option value="Informatique">Informatique</option>
              <option value="Autre">Autre</option>
            </select>
          </div>
          <div className="form-group">
            <label>Année</label>
            <input
              type="number"
              name="annee"
              value={form.annee}
              onChange={handleChange}
              placeholder="Ex: 2023"
              min="1000"
              max="2099"
            />
          </div>
        </div>
        <div className="form-check">
          <input
            type="checkbox"
            name="disponible"
            id="disponible"
            checked={form.disponible}
            onChange={handleChange}
          />
          <label htmlFor="disponible">Disponible</label>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {livreToEdit ? "💾 Enregistrer" : "➕ Ajouter"}
          </button>
          {livreToEdit && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              ❌ Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
