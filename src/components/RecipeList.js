// src/components/RecipeList.js

import React from 'react';
import RecipeCard from './RecipeCard';
import { useRecipe } from '../context/RecipeContext';
import '../styles/RecipeList.css';

const RecipeList = () => {
  const { filteredRecipes, availableIngredients, filters } = useRecipe();
  const hasQuery =
    (availableIngredients && availableIngredients.length > 0) ||
    (filters && (
      (filters.dietary && filters.dietary.length > 0) ||
      !!filters.difficulty ||
      !!filters.maxCookingTime ||
      !!filters.cuisine
    ));

  return (
    <div className="recipe-list-section">
      <div className="recipe-list-header">
        <h2>
          {hasQuery
            ? `Found ${filteredRecipes.length} Recipes`
            : 'Search to see matching recipes'}
        </h2>
      </div>

      {!hasQuery ? (
        <div className="no-recipes">
          <p>Add ingredients, upload a photo, or apply filters to view recipes.</p>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="no-recipes">
          <p>No recipes found matching your criteria.</p>
          <p>Try adjusting your filters or adding different ingredients.</p>
        </div>
      ) : (
        <div className="recipe-grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecipeList;