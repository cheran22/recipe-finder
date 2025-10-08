import React, { useState, useEffect } from "react";
import SearchBar from "./components/Searchbar";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    fetchRecipes("chicken");
  }, []);

  const fetchRecipes = async (query) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      setLoading(false);
      setSelectedRecipe(null);
    }
  };

  const handleViewRecipe = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleBack = () => {
    setSelectedRecipe(null);
  };

  // Generate ingredients list
  const getIngredients = (recipe) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients.push(`${ingredient} - ${measure}`);
      }
    }
    return ingredients;
  };

  return (
    <div className="app">
      <h1 className="title"> Recipe Finder</h1>
      <SearchBar onSearch={fetchRecipes} />
      {loading && <p className="loading">Loading recipes...</p>}

      {!loading && !selectedRecipe && (
        <div className="recipe-list">
          {recipes.length > 0 ? (
            recipes.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                onView={() => handleViewRecipe(recipe)}
              />
            ))
          ) : (
            <p className="no-results">No recipes found. Try searching!</p>
          )}
        </div>
      )}

      {!loading && selectedRecipe && (
        <div className="recipe-detail">
          <button className="back-btn" onClick={handleBack}>
            ← Back
          </button>
          <img
            src={selectedRecipe.strMealThumb}
            alt={selectedRecipe.strMeal}
            className="detail-img"
          />
          <h2>{selectedRecipe.strMeal}</h2>
          <p className="category">{selectedRecipe.strCategory}</p>

          <h3>Ingredients:</h3>
          <ul className="ingredients">
            {getIngredients(selectedRecipe).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h3>Instructions:</h3>
          <p className="instructions">{selectedRecipe.strInstructions}</p>
        </div>
      )}
    </div>
  );
}
