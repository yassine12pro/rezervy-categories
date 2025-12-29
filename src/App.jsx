import React, { useState, useEffect } from 'react';
import CategoryList from './components/CategoryList';
import CategoryForm from './components/CategoryForm';
import { categoryAPI } from './service/api';
import './App.css';

function App() {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await categoryAPI.getAllCategories();
      
      // L'API retourne: {"success":true,"message":"...","data":[...]}
      // On doit extraire la propriété "data"
      if (response && response.success && Array.isArray(response.data)) {
        setCategories(response.data);
        console.log('Catégories chargées:', response.data);
      } else if (Array.isArray(response)) {
        // Fallback: si la réponse est directement un tableau
        setCategories(response);
      } else {
        console.error('Format de réponse inattendu:', response);
        setCategories([]);
      }
      
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des catégories');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (categoryData) => {
    try {
      const response = await categoryAPI.addCategory(categoryData);
      
      if (response && response.success) {
        fetchCategories(); // Recharger la liste
        alert(response.message || 'Catégorie ajoutée avec succès!');
      } else {
        alert('Erreur lors de l\'ajout: ' + (response?.message || 'Réponse invalide'));
      }
    } catch (err) {
      alert('Erreur lors de l\'ajout: ' + (err.message || 'Erreur inconnue'));
      console.error(err);
    }
  };

  const handleUpdateCategory = async (id, categoryData) => {
    try {
      const response = await categoryAPI.updateCategory(id, categoryData);
      
      if (response && response.success) {
        fetchCategories(); // Recharger la liste
        setEditingCategory(null);
        alert(response.message || 'Catégorie modifiée avec succès!');
      } else {
        alert('Erreur lors de la modification: ' + (response?.message || 'Réponse invalide'));
      }
    } catch (err) {
      alert('Erreur lors de la modification');
      console.error(err);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie?')) {
      try {
        const response = await categoryAPI.deleteCategory(id);
        
        if (response && response.success) {
          fetchCategories(); // Recharger la liste
          alert(response.message || 'Catégorie supprimée avec succès!');
        } else {
          alert('Erreur lors de la suppression: ' + (response?.message || 'Réponse invalide'));
        }
      } catch (err) {
        alert('Erreur lors de la suppression');
        console.error(err);
      }
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📁 Gestion des Catégories - Reservy</h1>
      </header>
      
      <main className="app-main">
        <div className="container">
          <CategoryForm 
            onAddCategory={handleAddCategory}
            onUpdateCategory={handleUpdateCategory}
            editingCategory={editingCategory}
            setEditingCategory={setEditingCategory}
          />
          
          {loading ? (
            <div className="loading">Chargement des catégories...</div>
          ) : error ? (
            <div className="error">
              <p>{error}</p>
              <button onClick={fetchCategories} className="btn btn-secondary">
                Réessayer
              </button>
            </div>
          ) : (
            <CategoryList 
              categories={categories}
              onEditCategory={handleEditCategory}
              onDeleteCategory={handleDeleteCategory}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;