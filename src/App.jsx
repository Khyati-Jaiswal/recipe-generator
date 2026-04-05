import { useState } from "react";
import "./App.css";
export default function App() {
  const [ingredients, setIngredients] = useState(['Tomato', 'Onion']);
  const [input, setInput] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleAdd() {
    if (input.trim() === "") return;
    if (ingredients.includes(input.trim())) return;
    setIngredients(prev => [...prev, input]);
    setInput("");
  }

  function handleDelete(indexToDelete) {
    setIngredients(prev => prev.filter((_, index) => index !== indexToDelete));
  }

  function generateFakeRecipe(ingredients) {
    const dishes = ["Stir Fry", "Curry", "Pasta", "Soup", "Masala Mix"];
    const randomDish = dishes[Math.floor(Math.random() * dishes.length)];

    return {
      title: `${randomDish} Recipe`,
      ingredients: ingredients,
      steps: [
        "Chop all ingredients",
        "Heat oil in a pan",
        "Add ingredients and sauté for 5–7 mins",
        "Add spices (salt, pepper, chili, etc.)",
        "Cook until everything is soft and flavorful",
        "Serve hot and enjoy!"
      ],
      tip: "Add butter or cheese for extra taste"
    };
}

  async function generateRecipe() {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
    const fakeRecipe = generateFakeRecipe(ingredients);
    setRecipe(fakeRecipe);
    setLoading(false);

    document.querySelector(".recipe-box")?.scrollIntoView({
      behavior: "smooth"
    });
    }, 1200); // simulates API delay
  }

  return (
    <div className="container">
      <h1>Recipe Generator</h1>

      <div className="input-group"> 
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="eg. tofu" onKeyDown={(e) => e.key === "Enter" && handleAdd()}/>
        <button onClick={handleAdd}>Add Ingredient</button>
      </div>

      <ul className="ingredients-list">
        {ingredients.map((item, index) => (
          <li key={index} className="ingredient-item">
            {item}
            <button onClick={() => handleDelete(index)}>❌</button>
          </li>
        ))}
      </ul>

      {ingredients.length > 2 ? <button className="generate-btn" onClick={generateRecipe} disabled={loading}>{loading ? "Generating ..." : "Generate Recipe"}</button> : <p className="hint">Add more ingredients to generate a recipe!</p>}
      {recipe && (
        <div className="recipe-box">
        <h3>{recipe.title}</h3>

        <h4>🧾 Ingredients</h4>
        <ul>
          {recipe.ingredients.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <h4>👩‍🍳 Steps</h4>
        <ol>
          {recipe.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <p className="tip">✨ {recipe.tip}</p>
      </div>
      )}
    </div>
  );
}