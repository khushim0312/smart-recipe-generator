// src/components/FilterPanel.js

import React from 'react';
import { useRecipe } from '../context/RecipeContext';
import '../styles/FilterPanel.css';

const FilterPanel = () => {
  const { filters, updateFilters } = useRecipe();

  const handleDietaryChange = (diet) => {
    const newDietary = filters.dietary.includes(diet)
      ? filters.dietary.filter(d => d !== diet)
      : [...filters.dietary, diet];
    updateFilters({ dietary: newDietary });
  };

  return (
    <div className="filter-panel">
      <h2>Filters</h2>

      <div className="filter-section">
        <h3>Dietary Restrictions</h3>
        <div className="checkbox-group">
          {['vegetarian', 'vegan', 'gluten-free'].map(diet => (
            <label key={diet} className="checkbox-label">
              <input
                type="checkbox"
                checked={filters.dietary.includes(diet)}
                onChange={() => handleDietaryChange(diet)}
              />
              {diet.charAt(0).toUpperCase() + diet.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Difficulty</h3>
        <select
          value={filters.difficulty}
          onChange={(e) => updateFilters({ difficulty: e.target.value })}
          className="select-input"
        >
          <option value="">All Levels</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="filter-section">
        <h3>Max Cooking Time</h3>
        <select
          value={filters.maxCookingTime || ''}
          onChange={(e) => updateFilters({ 
            maxCookingTime: e.target.value ? parseInt(e.target.value) : null 
          })}
          className="select-input"
        >
          <option value="">Any Duration</option>
          <option value="15">15 minutes</option>
          <option value="30">30 minutes</option>
          <option value="45">45 minutes</option>
          <option value="60">1 hour</option>
        </select>
      </div>

      <div className="filter-section">
        <h3>Cuisine</h3>
        <select
          value={filters.cuisine}
          onChange={(e) => updateFilters({ cuisine: e.target.value })}
          className="select-input"
        >
          <option value="">All Cuisines</option>
          <option value="Italian">Italian</option>
          <option value="Asian">Asian</option>
          <option value="Mexican">Mexican</option>
          <option value="American">American</option>
          <option value="Mediterranean">Mediterranean</option>
          <option value="Indian">Indian</option>
          <option value="Thai">Thai</option>
          <option value="Japanese">Japanese</option>
          <option value="Healthy">Healthy</option>
        </select>
      </div>

      <button
        onClick={() => updateFilters({
          dietary: [],
          difficulty: '',
          maxCookingTime: null,
          cuisine: ''
        })}
        className="clear-filters-btn"
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default FilterPanel;