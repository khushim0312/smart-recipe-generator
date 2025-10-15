// src/components/RecipeCard.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useRecipe } from '../context/RecipeContext';
import '../styles/RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const { favoriteRecipes, toggleFavorite, ratings, rateRecipe } = useRecipe();
  const isFavorite = favoriteRecipes.includes(recipe.id);
  const userRating = ratings[recipe.id] || 0;

  const handleRating = (rating) => {
    rateRecipe(recipe.id, rating);
  };

  return (
    <div className="recipe-card">
      <div className="recipe-image">
        <img
          src={recipe.imageUrl}
          alt={recipe.name}
          crossOrigin="anonymous"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Recipe';
          }}
        />
        {recipe.matchPercentage !== undefined && (
          <div className="match-badge">
            {recipe.matchPercentage}% Match
          </div>
        )}
      </div>

      <div className="recipe-content">
        <div className="recipe-header">
          <h3>{recipe.name}</h3>
          <button
            onClick={() => toggleFavorite(recipe.id)}
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="recipe-meta">
          <span className="cuisine">{recipe.cuisine}</span>
          <span className="difficulty">{recipe.difficulty}</span>
          <span className="time">⏱️ {recipe.cookingTime} min</span>
        </div>

        <div className="recipe-info">
          <p><strong>Servings:</strong> {recipe.servings}</p>
          <p><strong>Calories:</strong> {recipe.nutritionalInfo.calories} kcal</p>
        </div>

        {recipe.dietaryRestrictions.length > 0 && (
          <div className="dietary-tags">
            {recipe.dietaryRestrictions.map((diet, idx) => (
              <span key={idx} className="diet-tag">{diet}</span>
            ))}
          </div>
        )}

        <div className="rating-section">
          <span>Rate: </span>
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              onClick={() => handleRating(star)}
              className={`star-btn ${star <= userRating ? 'active' : ''}`}
            >
              ⭐
            </button>
          ))}
        </div>

        <Link to={`/recipe/${recipe.id}`} className="view-recipe-btn">
          View Recipe
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;