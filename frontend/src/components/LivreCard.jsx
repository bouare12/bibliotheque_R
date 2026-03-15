export default function LivreCard({ livre, onEdit, onDelete }) {
  return (
    <div className={`livre-card ${livre.disponible ? "disponible" : "indisponible"}`}>
      <div className="card-header">
        <span className="genre-badge">{livre.genre || "Non classé"}</span>
        <span className={`status-badge ${livre.disponible ? "green" : "red"}`}>
          {livre.disponible ? "✅ Disponible" : "❌ Indisponible"}
        </span>
      </div>
      <div className="card-body">
        <h3 className="livre-titre">{livre.titre}</h3>
        <p className="livre-auteur">✍️ {livre.auteur}</p>
        {livre.annee && <p className="livre-annee">📅 {livre.annee}</p>}
      </div>
      <div className="card-footer">
        <button className="btn btn-edit" onClick={() => onEdit(livre)}>
          ✏️ Modifier
        </button>
        <button className="btn btn-delete" onClick={() => onDelete(livre.id)}>
          🗑️ Supprimer
        </button>
      </div>
    </div>
  );
}
