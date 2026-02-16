/* =========================
   Recipe Data Array
========================= */

const recipes = [
  {
    id: 1,
    title: "Garlic Butter Pasta",
    time: 20,
    difficulty: "easy",
    description: "A simple and flavorful pasta tossed in garlic butter sauce.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Classic Chicken Curry",
    time: 45,
    difficulty: "medium",
    description: "A rich and aromatic chicken curry simmered with spices.",
    category: "curry"
  },
  {
    id: 3,
    title: "Beef Wellington",
    time: 90,
    difficulty: "hard",
    description: "Tender beef wrapped in pastry and baked to perfection.",
    category: "main course"
  },
  {
    id: 4,
    title: "Caesar Salad",
    time: 15,
    difficulty: "easy",
    description: "Crisp romaine lettuce with creamy Caesar dressing.",
    category: "salad"
  },
  {
    id: 5,
    title: "Vegetable Stir Fry",
    time: 25,
    difficulty: "easy",
    description: "Colorful vegetables sautéed in a savory soy-based sauce.",
    category: "vegetarian"
  },
  {
    id: 6,
    title: "Margherita Pizza",
    time: 60,
    difficulty: "medium",
    description: "Classic pizza topped with fresh tomatoes, mozzarella, and basil.",
    category: "pizza"
  },
  {
    id: 7,
    title: "Chocolate Soufflé",
    time: 75,
    difficulty: "hard",
    description: "A light and airy dessert with rich chocolate flavor.",
    category: "dessert"
  },
  {
    id: 8,
    title: "Thai Green Curry",
    time: 65,
    difficulty: "medium",
    description: "A spicy and creamy curry made with coconut milk and herbs.",
    category: "curry"
  }
];


/* =========================
   DOM Selection
========================= */

// Select the recipe container from the DOM
const recipeContainer = document.querySelector("#recipe-container");


/* =========================
   Create Recipe Card Function
========================= */

// Function to generate a single recipe card (returns HTML string)
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};


/* =========================
   Render Recipes Function
========================= */

// Function to render an array of recipes to the DOM
const renderRecipes = (recipesArray) => {
  // Convert each recipe object into HTML
  const recipesHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  // Insert combined HTML into the container
  recipeContainer.innerHTML = recipesHTML;
};


/* =========================
   Initialize App
========================= */

// Render all recipes when the page loads
renderRecipes(recipes);
