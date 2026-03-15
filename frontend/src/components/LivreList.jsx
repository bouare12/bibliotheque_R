import LivreCard from "./LivreCard";

export default function LivreList({ livres, onEdit, onDelete, search }) {
  const filtered = livres.filter(
    (l) =>
      l.titre.toLowerCase().includes(search.toLowerCase()) ||
      l.auteur.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Aucun livre trouvé</p>
      </div>
    );
  }

  return (
    <div className="livres-grid">
      {filtered.map((livre) => (
        <LivreCard
          key={livre.id}
          livre={livre}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
