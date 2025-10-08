import React from "react";

export default function RecipeCard({ recipe, onView }) {
  return (
    <div className="recipe-card">
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <h3>{recipe.strMeal}</h3>
      <p>{recipe.strCategory}</p>
      <button className="view-btn" onClick={onView}>
        View Recipe
      </button>
    </div>
  );
}
