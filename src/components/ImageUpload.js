// src/components/ImageUpload.js

import React, { useState, useRef } from 'react';
import { classifyImage } from '../utils/imageRecognition';
import { useRecipe } from '../context/RecipeContext';
import LoadingSpinner from './LoadingSpinner';

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const imageRef = useRef(null);
  const { addIngredient } = useRecipe();

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
        setResults(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setResults(null);

    try {
      const result = await classifyImage(imageRef.current);
      setResults(result);

      if (result.success && result.ingredients.length > 0) {
        result.ingredients.forEach(ing => addIngredient(ing));
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      setResults({
        success: false,
        error: 'Failed to analyze image. Please try again.'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="image-upload">
      <h2>Upload Ingredient Photo</h2>
      <div className="upload-container">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="file-input"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="upload-label">
          Choose Image
        </label>

        {selectedImage && (
          <div className="image-preview">
            <img
              ref={imageRef}
              src={selectedImage}
              alt="Selected ingredient"
              crossOrigin="anonymous"
            />
            <button
              onClick={analyzeImage}
              disabled={isAnalyzing}
              className="analyze-btn"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Image'}
            </button>
          </div>
        )}

        {isAnalyzing && <LoadingSpinner message="Analyzing image..." />}

        {results && (
          <div className={`results ${results.success ? 'success' : 'error'}`}>
            {results.success ? (
              <>
                <h3>Detected Ingredients:</h3>
                {results.ingredients.length > 0 ? (
                  <ul>
                    {results.ingredients.map((ing, idx) => (
                      <li key={idx}>{ing}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No recognizable ingredients found. Try a clearer image.</p>
                )}
              </>
            ) : (
              <p className="error-message">{results.error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;