// src/utils/imageRecognition.js

import * as mobilenet from '@tensorflow-models/mobilenet';
import * as tf from '@tensorflow/tfjs';

let model = null;

// Load the MobileNet model
export const loadModel = async () => {
  if (!model) {
    model = await mobilenet.load();
  }
  return model;
};

// Common food ingredients mapping
const ingredientMapping = {
  // Vegetables
  'bell pepper': 'bell pepper',
  'broccoli': 'broccoli',
  'carrot': 'carrot',
  'mushroom': 'mushroom',
  'cucumber': 'cucumber',
  'butternut squash': 'potato',
  'acorn squash': 'potato',
  'zucchini': 'bell pepper',
  'cauliflower': 'broccoli',
  'cabbage': 'lettuce',
  'head cabbage': 'lettuce',
  
  // Fruits
  'banana': 'banana',
  'lemon': 'lemon',
  'orange': 'orange',
  'granny smith': 'apple',
  'strawberry': 'berry',
  
  // Proteins
  'chicken': 'chicken',
  'steak': 'beef',
  'salmon': 'salmon',
  'tuna': 'fish',
  
  // Dairy
  'cheddar': 'cheese',
  'mozzarella': 'cheese',
  'milk': 'milk',
  
  // Grains
  'bagel': 'bread',
  'pretzel': 'bread',
  'french loaf': 'bread',
  
  // Other
  'spaghetti': 'pasta',
  'carbonara': 'pasta',
  'pizza': 'pizza',
  'burrito': 'tortilla',
  'guacamole': 'avocado',
  'coffee': 'coffee',
  'espresso': 'coffee'
};

// Classify image and extract ingredients
export const classifyImage = async (imageElement) => {
  try {
    if (!model) {
      await loadModel();
    }

    const predictions = await model.classify(imageElement);
    
    // Extract potential ingredients from predictions
    const detectedIngredients = [];
    
    predictions.forEach(prediction => {
      const className = prediction.className.toLowerCase();
      
      // Check if prediction matches our ingredient mapping
      for (const [key, value] of Object.entries(ingredientMapping)) {
        if (className.includes(key)) {
          if (!detectedIngredients.includes(value)) {
            detectedIngredients.push(value);
          }
        }
      }
    });

    return {
      success: true,
      ingredients: detectedIngredients,
      predictions: predictions.slice(0, 3) // Top 3 predictions for debugging
    };
  } catch (error) {
    console.error('Error classifying image:', error);
    return {
      success: false,
      error: 'Failed to analyze image',
      ingredients: []
    };
  }
};

// Preload model on app start
export const initializeModel = async () => {
  try {
    await loadModel();
    return true;
  } catch (error) {
    console.error('Error loading model:', error);
    return false;
  }
};