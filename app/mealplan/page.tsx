"use client";

import { useState } from "react";

export default function MealPlan() {
  const [meals, setMeals] = useState([
    "Chickpea Curry",
    "Chicken Salad",
    "Veggie Pasta",
  ]);

  const removeMeal = (meal: string) => {
    setMeals(meals.filter((m) => m !== meal));
  };

  return (
    <div>
      <h2>Your Meal Plan</h2>

      <ul>
        {meals.map((meal, i) => (
          <li key={i} style={{ marginBottom: "8px" }}>
            {meal}{" "}
            <button
              onClick={() => removeMeal(meal)}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
