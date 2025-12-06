"use client";

import { useState } from "react";

export default function Recipes() {
  const [mealPlan, setMealPlan] = useState<string[]>([]);

  const recipes = [
    { id: 1, title: "Chickpea Curry" },
    { id: 2, title: "Chicken Salad" },
    { id: 3, title: "Veggie Pasta" },
  ];

  const addToMealPlan = (recipe: string) => {
    setMealPlan((prev) => [...prev, recipe]);
  };

  return (
    <div>
      <h2>Recipes</h2>

      {recipes.map((recipe) => (
        <div
          key={recipe.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{recipe.title}</h3>
          <button
            onClick={() => addToMealPlan(recipe.title)}
            style={{
              padding: "8px 12px",
              backgroundColor: "#2f855a",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Add to Meal Plan
          </button>
        </div>
      ))}

      <h3>Meal Plan Preview:</h3>
      <ul>
        {mealPlan.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}
