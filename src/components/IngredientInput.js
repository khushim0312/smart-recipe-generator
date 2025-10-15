// src/components/IngredientInput.js

import React, { useState } from 'react';
import { useRecipe } from '../context/RecipeContext';
import '../styles/IngredientInput.css';

const commonIngredients = [
  'tomato', 'onion', 'garlic', 'chicken', 'beef', 'cheese', 'lettuce',
  'carrot', 'potato', 'rice', 'pasta', 'egg', 'bread', 'milk',
  'flour', 'butter', 'olive oil', 'lemon', 'basil', 'salt',
  'pepper', 'broccoli', 'mushroom', 'bacon', 'shrimp', 'salmon'
];

const IngredientInput = () => {
  const [inputValue, setInputValue] = useState('');
  const { availableIngredients, addIngredient, removeIngredient } = useRecipe();

  const handleAddIngredient = (ingredient) => {
    if (ingredient.trim()) {
      addIngredient(ingredient.toLowerCase().trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddIngredient(inputValue);
    }
  };

  return (
    <div className="ingredient-input">
      <h2>Add Ingredients</h2>
      
      <div className="input-group">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type an ingredient..."
          className="text-input"
        />
        <button
          onClick={() => handleAddIngredient(inputValue)}
          className="add-btn"
        >
          Add
        </button>
      </div>

      <div className="common-ingredients">
        <h3>Quick Add:</h3>
        <div className="ingredient-chips">
          {commonIngredients.map((ing, idx) => (
            <button
              key={idx}
              onClick={() => handleAddIngredient(ing)}
              className="ingredient-chip"
              disabled={availableIngredients.includes(ing)}
            >
              {ing}
            </button>
          ))}
        </div>
      </div>

      {availableIngredients.length > 0 && (
        <div className="selected-ingredients">
          <h3>Your Ingredients ({availableIngredients.length}):</h3>
          <div className="ingredient-list">
            {availableIngredients.map((ing, idx) => (
              <div key={idx} className="ingredient-tag">
                {ing}
                <button
                  onClick={() => removeIngredient(ing)}
                  className="remove-btn"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientInput;