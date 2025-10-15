// src/components/RecipeDetail.js

import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useRecipe } from '../context/RecipeContext';
import { adjustServings, getSubstitutions } from '../utils/recipeMatching';
import '../styles/RecipeDetail.css';

const RecipeDetail = () => {
  const { id } = useParams();
  const { allRecipes, favoriteRecipes, toggleFavorite, ratings, rateRecipe } = useRecipe();
  const baseRecipe = allRecipes.find(r => String(r.id) === String(id));
  const [servings, setServings] = useState(baseRecipe ? baseRecipe.servings : 1);

  const isFavorite = baseRecipe ? favoriteRecipes.includes(baseRecipe.id) : false;
  const userRating = baseRecipe ? (ratings[baseRecipe.id] || 0) : 0;

  const adjusted = useMemo(() => {
    if (!baseRecipe) return null;
    if (servings === baseRecipe.servings) return baseRecipe;
    return adjustServings(baseRecipe, servings);
  }, [baseRecipe, servings]);

  if (!baseRecipe) {
    return (
      <div className="container">
        <p>Recipe not found.</p>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    );
  }

  const substitutions = (ingredient) => getSubstitutions(baseRecipe, ingredient);

  return (
    <div className="container">
      <div className="recipe-detail">
        <div className="detail-hero">
          <img src={baseRecipe.imageUrl} alt={baseRecipe.name} className="detail-image" />
          <div className="detail-hero-info">
            <h1 className="detail-title">{baseRecipe.name}</h1>
            <div className="detail-meta">
              <span>{baseRecipe.cuisine}</span>
              <span>{baseRecipe.difficulty}</span>
              <span>⏱️ {baseRecipe.cookingTime} min</span>
            </div>
            <div className="detail-actions">
              <button className={`favorite-toggle ${isFavorite ? 'active' : ''}`} onClick={() => toggleFavorite(baseRecipe.id)}>
                {isFavorite ? '❤️ Favorited' : '🤍 Add to Favorites'}
              </button>
              <div className="rating">
                <span>Rate:</span>
                {[1,2,3,4,5].map(star => (
                  <button key={star} className={`star ${star <= userRating ? 'active' : ''}`} onClick={() => rateRecipe(baseRecipe.id, star)}>⭐</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="detail-grid">
          <section className="detail-section">
            <h2>Ingredients</h2>
            <div className="servings">
              <label>Servings</label>
              <input type="number" min="1" value={servings} onChange={(e) => setServings(Math.max(1, Number(e.target.value) || 1))} />
            </div>
            <ul className="ingredient-list">
              {baseRecipe.ingredients.map((ing, idx) => (
                <li key={idx}>
                  <span className="ingredient-name">{ing}</span>
                  {substitutions(ing).length > 0 && (
                    <span className="subs">Try: {substitutions(ing).join(', ')}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2>Steps</h2>
            <ol className="steps">
              {baseRecipe.steps.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ol>
          </section>

          <section className="detail-section">
            <h2>Nutritional Info</h2>
            <div className="nutrition">
              <div className="nut-card"><span>Calories</span><strong>{adjusted.nutritionalInfo.calories}</strong></div>
              <div className="nut-card"><span>Protein</span><strong>{adjusted.nutritionalInfo.protein} g</strong></div>
              <div className="nut-card"><span>Carbs</span><strong>{adjusted.nutritionalInfo.carbs} g</strong></div>
              <div className="nut-card"><span>Fat</span><strong>{adjusted.nutritionalInfo.fat} g</strong></div>
            </div>
          </section>
        </div>

        <div className="back-link">
          <Link to="/" className="btn">← Back</Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;

