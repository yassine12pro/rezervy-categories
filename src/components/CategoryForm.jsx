import React, { useState } from "react";

function CategoryForm({
  onAddCategory,
  onUpdateCategory,
  editingCategory,
  setEditingCategory,
}) {
  // Initialisation avec tous les champs requis par l'API
  const [formData, setFormData] = useState(() => ({
    name: editingCategory?.name || "",
    slug: editingCategory?.slug || "",
    description: editingCategory?.description || "",
    display_order: editingCategory?.display_order || 0,
    icon: null, // Pour l'upload de fichier
  }));

  // Pour afficher l'image actuelle si on est en mode édition
  const [previewImage, setPreviewImage] = useState(
    editingCategory?.icon || null
  );

  // Réinitialiser le formulaire quand editingCategory change
  React.useEffect(() => {
    if (editingCategory) {
      setFormData({
        name: editingCategory.name || "",
        slug: editingCategory.slug || "",
        description: editingCategory.description || "",
        display_order: editingCategory.display_order || 0,
        icon: null, // Réinitialiser le fichier à null
      });
      setPreviewImage(editingCategory.icon || null);
    } else {
      // Si editingCategory devient null, réinitialiser le formulaire
      setFormData({
        name: "",
        slug: "",
        description: "",
        display_order: 0,
        icon: null,
      });
      setPreviewImage(null);
    }
  }, [editingCategory]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Convertir display_order en nombre si nécessaire
    const processedValue =
      name === "display_order" ? parseInt(value) || 0 : value;

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));
  };

  // Gérer l'upload de fichier
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Vérifier le type de fichier
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      if (!validTypes.includes(file.type)) {
        alert("Format de fichier non supporté. Utilisez JPEG, PNG ou WebP.");
        e.target.value = ""; // Réinitialiser l'input
        return;
      }

      // Vérifier la taille du fichier (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Le fichier est trop volumineux. Maximum 5MB.");
        e.target.value = "";
        return;
      }

      setFormData((prev) => ({
        ...prev,
        icon: file,
      }));

      // Créer une preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (editingCategory) {
    onUpdateCategory(editingCategory.id, {
      name: formData.name,
      slug: formData.slug,
      description: formData.description,
      display_order: formData.display_order,
    });
    return;
  }

  const submitData = new FormData();
  submitData.append("name", formData.name);
  submitData.append("slug", formData.slug);
  submitData.append("description", formData.description);
  submitData.append("display_order", formData.display_order);

  if (formData.icon) {
    submitData.append("icon", formData.icon);
  }

  onAddCategory(submitData);

  setFormData({
    name: "",
    slug: "",
    description: "",
    display_order: 0,
    icon: null,
  });
  setPreviewImage(null);
};


  const handleCancel = () => {
    setEditingCategory(null);
    setPreviewImage(null);
  };

  const removeImage = () => {
    setFormData((prev) => ({
      ...prev,
      icon: null,
    }));
    setPreviewImage(null);

    // Réinitialiser l'input file
    const fileInput = document.getElementById("icon");
    if (fileInput) {
      fileInput.value = "";
    }
  };

  return (
    <div className="category-form">
      <h2>
        {editingCategory
          ? "Modifier une catégorie"
          : "Ajouter une nouvelle catégorie"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nom *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nom de la catégorie"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="slug">Slug *</label>
          <input
            type="text"
            id="slug"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            placeholder="slug-de-la-categorie"
            required
          />
          <small className="form-hint">
            Identifiant URL (utilisez des lettres minuscules, chiffres et
            tirets)
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description de la catégorie"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="icon">Icône (Image)</label>
          <input
            type="file"
            id="icon"
            name="icon"
            onChange={handleFileChange}
            accept=".jpg,.jpeg,.png,.webp"
          />
          <small className="form-hint">
            Formats acceptés: JPG, PNG, WebP (max 5MB)
          </small>

          {/* Afficher la preview */}
          {previewImage && (
            <div className="image-preview">
              <img
                src={previewImage}
                alt="Preview"
                style={{
                  maxWidth: "100px",
                  maxHeight: "100px",
                  marginTop: "10px",
                  borderRadius: "4px",
                }}
              />
              <button
                type="button"
                onClick={removeImage}
                className="btn-remove-image"
                style={{
                  marginLeft: "10px",
                  padding: "5px 10px",
                  background: "#ff6b6b",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Supprimer
              </button>
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="display_order">Ordre d'affichage</label>
          <input
            type="number"
            id="display_order"
            name="display_order"
            value={formData.display_order}
            onChange={handleChange}
            placeholder="0"
            min="0"
          />
          <small className="form-hint">
            Plus le nombre est petit, plus la catégorie apparaît haut
          </small>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingCategory ? "Modifier" : "Ajouter"}
          </button>

          {editingCategory && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default CategoryForm;
