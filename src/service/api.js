// Avec proxy Vite - plus besoin de l'URL complète
const API_BASE_URL = ''; // Vide car le proxy gère la redirection

// Helper pour extraire les données de la réponse API
const extractData = (response) => {
  if (response && response.success && response.data !== undefined) {
    return response.data;
  }
  return response;
};

export const categoryAPI = {
  // Récupérer toutes les catégories
  async getAllCategories() {
    try {
      const response = await fetch(`/api/categories`, {
        headers: {
          'Accept': 'application/json',
        }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erreur ${response.status}: ${errorText}`);
      }
      
      const data = await response.json();
      return extractData(data);
      
    } catch (error) {
      console.error('Erreur fetch:', error);
      throw error;
    }
  },
  
  // Ajouter une catégorie (avec FormData pour les fichiers)
  async addCategory(formData) {
    try {
      // Note: Ne pas mettre Content-Type pour FormData, le navigateur le fera automatiquement
      const response = await fetch(`/api/categories`, {
        method: 'POST',
        body: formData // FormData directement
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erreur ${response.status}: ${errorText}`);
      }
      
      const data = await response.json();
      return data;
      
    } catch (error) {
      console.error('Erreur fetch:', error);
      throw error;
    }
  },
  
  // Modifier une catégorie (avec FormData pour les fichiers)
 
  async updateCategory(id, categoryData) {
  try {
    const response = await fetch(`/api/categories/${id}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erreur ${response.status}: ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur fetch:', error);
    throw error;
  }
},


  
  // Supprimer une catégorie
  async deleteCategory(id) {
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
        }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erreur ${response.status}: ${errorText}`);
      }
      
      try {
        const data = await response.json();
        return data;
      } catch {
        return { success: true, message: 'Supprimé avec succès' };
      }
      
    } catch (error) {
      console.error('Erreur fetch:', error);
      throw error;
    }
  }
};