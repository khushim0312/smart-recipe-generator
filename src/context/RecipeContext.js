// src/context/RecipeContext.js

import React, { createContext, useState, useContext, useEffect } from 'react';
import { recipesDatabase } from '../data/recipesData';
import { matchRecipes } from '../utils/recipeMatching';

const RecipeContext = createContext();

export const useRecipe = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipe must be used within RecipeProvider');
  }
  return context;
};

export const RecipeProvider = ({ children }) => {
  const [availableIngredients, setAvailableIngredients] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState(recipesDatabase);
  const [filters, setFilters] = useState({
    dietary: [],
    difficulty: '',
    maxCookingTime: null,
    cuisine: ''
  });
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [ratings, setRatings] = useState({});

  // Load favorites and ratings from memory on mount
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
    const savedRatings = JSON.parse(localStorage.getItem('recipeRatings') || '{}');
    setFavoriteRecipes(savedFavorites);
    setRatings(savedRatings);
  }, []);

  // Update filtered recipes when ingredients or filters change
  useEffect(() => {
    const matched = matchRecipes(recipesDatabase, availableIngredients, filters);
    setFilteredRecipes(matched);
  }, [availableIngredients, filters]);

  const addIngredient = (ingredient) => {
    if (!availableIngredients.includes(ingredient)) {
      setAvailableIngredients([...availableIngredients, ingredient]);
    }
  };

  const removeIngredient = (ingredient) => {
    setAvailableIngredients(availableIngredients.filter(ing => ing !== ingredient));
  };

  const updateFilters = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  const toggleFavorite = (recipeId) => {
    let updatedFavorites;
    if (favoriteRecipes.includes(recipeId)) {
      updatedFavorites = favoriteRecipes.filter(id => id !== recipeId);
    } else {
      updatedFavorites = [...favoriteRecipes, recipeId];
    }
    setFavoriteRecipes(updatedFavorites);
    localStorage.setItem('favoriteRecipes', JSON.stringify(updatedFavorites));
  };

  const rateRecipe = (recipeId, rating) => {
    const updatedRatings = { ...ratings, [recipeId]: rating };
    setRatings(updatedRatings);
    localStorage.setItem('recipeRatings', JSON.stringify(updatedRatings));
  };

  const getRecommendations = () => {
    // Get recipes based on high ratings
    const highRatedRecipes = Object.entries(ratings)
      .filter(([_, rating]) => rating >= 4)
      .map(([id, _]) => parseInt(id));

    if (highRatedRecipes.length === 0) return [];

    // Find similar recipes (same cuisine or dietary restrictions)
    const ratedRecipeObjects = recipesDatabase.filter(r => 
      highRatedRecipes.includes(r.id)
    );

    const recommendations = recipesDatabase.filter(recipe => {
      if (highRatedRecipes.includes(recipe.id)) return false;
      
      return ratedRecipeObjects.some(rated => 
        rated.cuisine === recipe.cuisine ||
        rated.dietaryRestrictions.some(diet => 
          recipe.dietaryRestrictions.includes(diet)
        )
      );
    });

    return recommendations.slice(0, 5);
  };

  const value = {
    availableIngredients,
    filteredRecipes,
    filters,
    favoriteRecipes,
    ratings,
    addIngredient,
    removeIngredient,
    updateFilters,
    toggleFavorite,
    rateRecipe,
    getRecommendations,
    allRecipes: recipesDatabase
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};