import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RecipeProvider, useRecipe } from './context/RecipeContext';
import Header from './components/Header';
import IngredientInput from './components/IngredientInput';
import FilterPanel from './components/FilterPanel';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import RecipeCard from './components/RecipeCard';
import ImageUpload from './components/ImageUpload';
import LoadingSpinner from './components/LoadingSpinner';
import { initializeModel } from './utils/imageRecognition';
import './styles/App.css';

const HomePage = () => {
  return (
    <div className="container">
      <div className="grid three">
        <div className="panel"><ImageUpload /></div>
        <div className="panel"><IngredientInput /></div>
        <div className="panel"><FilterPanel /></div>
      </div>
      <div className="section">
        <RecipeList />
      </div>
    </div>
  );
};

const FavoritesPage = () => {
  const { favoriteRecipes, allRecipes } = useRecipe();
  const favorites = allRecipes.filter(r => favoriteRecipes.includes(r.id));
  return (
    <div className="container">
      <h2>❤️ Favorites ({favorites.length})</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="recipe-grid">
          {favorites.map(r => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </div>
  );
};

const RecommendationsPage = () => {
  const { getRecommendations } = useRecipe();
  const recs = getRecommendations();
  return (
    <div className="container">
      <h2>✨ Recommended For You ({recs.length})</h2>
      {recs.length === 0 ? (
        <p>Rate some recipes to get recommendations.</p>
      ) : (
        <div className="recipe-grid">
          {recs.map(r => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </div>
  );
};

const AppShell = () => {
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    initializeModel().then(() => {
      if (mounted) setModelReady(true);
    }).catch(() => setModelReady(true));
    return () => { mounted = false; };
  }, []);

  return (
    <BrowserRouter>
      <Header />
      {!modelReady && (
        <div className="container">
          <LoadingSpinner message="Loading AI model..." />
        </div>
      )}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

function App() {
  return (
    <RecipeProvider>
      <AppShell />
    </RecipeProvider>
  );
}

export default App;
