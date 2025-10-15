// src/utils/recipeMatching.js

// Match recipes based on available ingredients
export const matchRecipes = (recipes, availableIngredients, filters = {}) => {
  if (!availableIngredients || availableIngredients.length === 0) {
    return applyFilters(recipes, filters);
  }

  const matchedRecipes = recipes.map(recipe => {
    const recipeIngredients = recipe.ingredients.map(ing => ing.toLowerCase());
    const availableIngs = availableIngredients.map(ing => ing.toLowerCase());
    
    // Calculate match percentage
    const matchedCount = recipeIngredients.filter(ing => 
      availableIngs.some(available => ing.includes(available) || available.includes(ing))
    ).length;
    
    const matchPercentage = (matchedCount / recipeIngredients.length) * 100;
    
    return {
      ...recipe,
      matchPercentage: Math.round(matchPercentage),
      matchedIngredients: matchedCount,
      totalIngredients: recipeIngredients.length
    };
  });

  // Sort by match percentage
  const sortedRecipes = matchedRecipes
    .filter(recipe => recipe.matchPercentage > 0)
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  return applyFilters(sortedRecipes, filters);
};

// Apply filters to recipes
export const applyFilters = (recipes, filters) => {
  let filteredRecipes = [...recipes];

  // Filter by dietary restrictions
  if (filters.dietary && filters.dietary.length > 0) {
    filteredRecipes = filteredRecipes.filter(recipe =>
      filters.dietary.every(diet => recipe.dietaryRestrictions.includes(diet))
    );
  }

  // Filter by difficulty
  if (filters.difficulty) {
    filteredRecipes = filteredRecipes.filter(
      recipe => recipe.difficulty === filters.difficulty
    );
  }

  // Filter by cooking time
  if (filters.maxCookingTime) {
    filteredRecipes = filteredRecipes.filter(
      recipe => recipe.cookingTime <= filters.maxCookingTime
    );
  }

  // Filter by cuisine
  if (filters.cuisine) {
    filteredRecipes = filteredRecipes.filter(
      recipe => recipe.cuisine === filters.cuisine
    );
  }

  return filteredRecipes;
};

// Adjust recipe servings
export const adjustServings = (recipe, newServings) => {
  const ratio = newServings / recipe.servings;
  
  return {
    ...recipe,
    servings: newServings,
    nutritionalInfo: {
      calories: Math.round(recipe.nutritionalInfo.calories * ratio),
      protein: Math.round(recipe.nutritionalInfo.protein * ratio),
      carbs: Math.round(recipe.nutritionalInfo.carbs * ratio),
      fat: Math.round(recipe.nutritionalInfo.fat * ratio)
    }
  };
};

// Get substitution suggestions
export const getSubstitutions = (recipe, unavailableIngredient) => {
  return recipe.substitutions[unavailableIngredient] || [];
};