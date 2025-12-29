import React from "react";

function CategoryList({ categories, onEditCategory, onDeleteCategory }) {
  // Vérifier si categories existe et est un tableau
  if (!categories || !Array.isArray(categories)) {
    return (
      <div className="category-list empty">
        <p>Erreur de chargement des catégories ou format invalide</p>
        <small>Données reçues: {typeof categories}</small>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="category-list empty">
        <p>Aucune catégorie disponible. Ajoutez-en une !</p>
      </div>
    );
  }

  return (
    <div className="category-list">
      <h2>Liste des catégories ({categories.length})</h2>

      <div className="categories-grid">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <div className="category-header">
              <div>
                <h3>{category.name}</h3>
                <small className="category-slug">/{category.slug}</small>
              </div>
              <div className="category-actions">
                <button
                  className="btn-edit"
                  onClick={() => onEditCategory(category)}
                  title="Modifier"
                >
                  ✏️
                </button>
                <button
                  className="btn-delete"
                  onClick={() => onDeleteCategory(category.id)}
                  title="Supprimer"
                >
                  🗑️
                </button>
              </div>
            </div>

            {category.description && (
              <p className="category-description">{category.description}</p>
            )}

            <div className="category-meta">
              <div>
                <span>ID: {category.id}</span>
                <span>Ordre: {category.display_order || 0}</span>
              </div>
              {category.created_at && (
                <span>
                  Créé le: {new Date(category.created_at).toLocaleDateString()}
                </span>
              )}
            </div>

            {/* Afficher seulement le chemin de l'icône */}
            {category.icon && (
              <div className="category-icon-info">
                <div style={{
                  width: "50px",
                  height: "50px",
                  backgroundColor: "#f0f0f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "4px",
                  border: "1px solid #ddd"
                }}>
                  <span style={{ fontSize: "10px", textAlign: "center" }}>
                    ICÔNE
                  </span>
                </div>
                <small style={{
                  display: "block",
                  marginTop: "5px",
                  color: "#666",
                  fontSize: "0.8em",
                  wordBreak: "break-all"
                }}>
                  {category.icon}
                </small>
                
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryList;