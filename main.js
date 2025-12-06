const recipes = [
  {
    title: "Margherita Pizza",
    subtitle: "Classic Italian pizza with fresh mozzarella and basil",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    image:
      "https://images.pexels.com/photos/1435907/pexels-photo-1435907.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "1 pizza dough ball (about 250–300g)",
      "1/2 cup crushed tomatoes or pizza sauce",
      "200g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt and freshly ground black pepper",
      "Pinch of dried oregano (optional)",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for about 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F). If using a stone, preheat it as well.",
      "Mix crushed tomatoes with olive oil, salt, pepper, and oregano for the sauce.",
      "Stretch or roll out dough on a lightly floured surface to desired thickness.",
      "Spread a thin layer of tomato sauce, then add mozzarella slices evenly on top.",
      "Bake until crust is golden and cheese is bubbling (8–12 minutes, depending on oven).",
      "Top with fresh basil leaves and a drizzle of olive oil before serving.",
    ],
    nutrition: {
      Calories: "580 kcal",
      Protein: "24 g",
      Carbohydrates: "68 g",
      Fat: "22 g",
      Fiber: "4 g",
      Sodium: "920 mg",
    },
    tips: [
      "Use a pizza stone or steel for a crispier crust.",
      "Do not overload with toppings—less is more for a classic Margherita.",
      "Let the dough rest properly to develop flavor and texture.",
      "Add basil after baking to keep it vibrant and fresh.",
    ],
  },
  {
    title: "Mediterranean Quinoa Bowl",
    subtitle: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    level: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviews: 156,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    image:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "1 cup cooked quinoa",
      "1 cup cherry tomatoes, halved",
      "1/2 cucumber, diced",
      "1/2 cup corn kernels",
      "1/2 cup cooked chickpeas",
      "1/2 avocado, sliced",
      "Handful of leafy greens",
      "2 tablespoons tahini dressing",
    ],
    instructions: [
      "Cook quinoa according to package instructions and let cool slightly.",
      "Prepare vegetables: slice tomatoes, dice cucumber, and rinse corn and chickpeas.",
      "Arrange quinoa in a bowl and top with vegetables, chickpeas, corn, avocado, and greens.",
      "Drizzle with tahini dressing before serving.",
    ],
    nutrition: {
      Calories: "520 kcal",
      Protein: "18 g",
      Carbohydrates: "62 g",
      Fat: "20 g",
      Fiber: "11 g",
      Sodium: "430 mg",
    },
    tips: [
      "Rinse quinoa well to remove any bitterness before cooking.",
      "Let quinoa cool before adding fresh ingredients to keep them crisp.",
      "Make extra tahini dressing—it keeps well in the fridge.",
      "Add grilled chicken or extra chickpeas for more protein.",
    ],
  },
  {
    title: "Veggie Buddha Bowl",
    subtitle:
      "Colorful bowl loaded with roasted veggies, grains, and a creamy sauce",
    level: "Easy",
    cuisine: "Fusion",
    rating: 4.8,
    reviews: 364,
    prepTime: 25,
    cookTime: 25,
    servings: 2,
    image:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "1 cup cooked quinoa or brown rice",
      "1 sweet potato, cubed",
      "1 cup broccoli florets",
      "1 cup chickpeas, drained and rinsed",
      "1 avocado, sliced",
      "2 tablespoons olive oil",
      "Salt, pepper, and smoked paprika to taste",
      "Tahini or yogurt sauce for drizzling",
    ],
    instructions: [
      "Preheat oven to 200°C (390°F).",
      "Toss sweet potato, broccoli, and chickpeas with olive oil, salt, pepper, and paprika.",
      "Spread on a baking tray and roast for 20–25 minutes, turning once.",
      "Add cooked quinoa to serving bowls.",
      "Top with roasted vegetables and avocado slices.",
      "Drizzle with tahini or yogurt sauce and serve warm.",
    ],
    nutrition: {
      Calories: "450 kcal",
      Protein: "15 g",
      Carbohydrates: "60 g",
      Fat: "16 g",
      Fiber: "10 g",
      Sodium: "360 mg",
    },
    tips: [
      "Roast extra veggies and store them for quick lunches during the week.",
      "Mix different grains like farro or couscous for more texture.",
      "Add nuts or seeds for crunch and extra healthy fats.",
    ],
  },
  {
    title: "Spaghetti Carbonara",
    subtitle:
      "Creamy Italian pasta made with eggs, cheese, pancetta, and black pepper",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 783,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "200g spaghetti",
      "100g pancetta or guanciale, diced",
      "2 large eggs",
      "1/2 cup grated Parmesan cheese",
      "1/4 cup grated Pecorino Romano (optional)",
      "Freshly ground black pepper",
      "Salt (for pasta water)",
    ],
    instructions: [
      "Cook spaghetti in salted boiling water until al dente.",
      "In a pan, cook pancetta until crispy, then turn off the heat.",
      "In a bowl, whisk eggs, Parmesan, Pecorino, and a generous amount of black pepper.",
      "Reserve 1/4 cup of pasta water, then drain spaghetti.",
      "Add hot spaghetti to the pan with pancetta and toss.",
      "Quickly pour the egg-cheese mixture over the pasta, mixing continuously to avoid scrambling.",
      "Add pasta water gradually until a creamy sauce forms.",
      "Serve immediately with extra cheese and pepper.",
    ],
    nutrition: {
      Calories: "640 kcal",
      Protein: "28 g",
      Carbohydrates: "72 g",
      Fat: "26 g",
      Fiber: "3 g",
      Sodium: "780 mg",
    },
    tips: [
      "Remove the pan from heat before adding the egg mixture to prevent curdling.",
      "Use freshly cracked black pepper—it adds authentic Carbonara flavor.",
      "Guanciale gives the best taste, but pancetta works too.",
      "Do not add cream; the authentic recipe is creamy from eggs and cheese alone.",
    ],
  },
  {
    title: "Lemon Herb Roasted Chicken",
    subtitle: "Juicy oven-roasted chicken with garlic, herbs, and fresh lemon",
    level: "Easy",
    cuisine: "Mediterranean",
    rating: 4.7,
    reviews: 623,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    image:
      "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "1 whole chicken (1.2–1.5 kg)",
      "3 tablespoons olive oil",
      "1 lemon, sliced",
      "4 garlic cloves, minced",
      "1 tablespoon fresh rosemary, chopped",
      "1 tablespoon thyme leaves",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Preheat oven to 200°C (390°F).",
      "Rub chicken with olive oil, herbs, garlic, salt, and pepper.",
      "Place lemon slices inside the cavity and on top of the skin.",
      "Roast for 55–65 minutes until golden and juices run clear.",
      "Let rest for 10 minutes before carving.",
    ],
    nutrition: {
      Calories: "480 kcal per serving",
      Protein: "42 g",
      Carbohydrates: "3 g",
      Fat: "32 g",
      Fiber: "1 g",
      Sodium: "680 mg",
    },
    tips: [
      "Resting the chicken prevents juices from running out.",
      "For crispy skin, pat chicken dry before seasoning.",
      "Add vegetables under the chicken to roast in the drippings.",
    ],
  },
  {
    title: "Chocolate Lava Cake",
    subtitle: "Rich molten chocolate cake with a gooey center",
    level: "Intermediate",
    cuisine: "French",
    rating: 4.9,
    reviews: 892,
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    image:
      "https://images.pexels.com/photos/410999/pexels-photo-410999.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "100g dark chocolate",
      "70g butter",
      "2 eggs",
      "1/4 cup sugar",
      "2 tablespoons flour",
      "Pinch of salt",
    ],
    instructions: [
      "Preheat oven to 220°C (425°F) and butter two ramekins.",
      "Melt chocolate and butter together until smooth.",
      "Whisk eggs and sugar until pale and thick.",
      "Fold in flour and salt, then the melted chocolate.",
      "Pour into ramekins and bake 10–12 minutes.",
      "Serve immediately with ice cream or berries.",
    ],
    nutrition: {
      Calories: "420 kcal per cake",
      Protein: "6 g",
      Carbohydrates: "38 g",
      Fat: "28 g",
      Fiber: "3 g",
      Sodium: "90 mg",
    },
    tips: [
      "Do not overbake — the center should stay molten.",
      "Freeze the batter for 5 minutes before baking to enhance the lava effect.",
      "Use high-quality chocolate for the best flavor.",
    ],
  },
  {
    title: "Chicken Alfredo Pasta",
    subtitle: "Rich and creamy pasta with grilled chicken and Parmesan sauce",
    level: "Easy",
    cuisine: "Italian-American",
    rating: 4.7,
    reviews: 654,
    prepTime: 20,
    cookTime: 25,
    servings: 2,
    image:
      "https://images.pexels.com/photos/8500/food-dinner-pasta-spaghetti-8500.jpg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "200g fettuccine pasta",
      "1 chicken breast, sliced",
      "1 cup heavy cream",
      "1/2 cup grated Parmesan cheese",
      "2 tablespoons butter",
      "2 garlic cloves, minced",
      "Salt and pepper to taste",
      "Fresh parsley, chopped (optional)",
    ],
    instructions: [
      "Season chicken with salt and pepper, then pan-sear until golden and cooked through.",
      "Cook fettuccine in salted boiling water until al dente.",
      "In a pan, melt butter and sauté garlic until fragrant.",
      "Stir in heavy cream and simmer for 2–3 minutes.",
      "Add Parmesan cheese and whisk until smooth.",
      "Mix drained pasta into the sauce and toss well.",
      "Add chicken slices and garnish with parsley before serving.",
    ],
    nutrition: {
      Calories: "820 kcal",
      Protein: "41 g",
      Carbohydrates: "65 g",
      Fat: "45 g",
      Fiber: "3 g",
      Sodium: "740 mg",
    },
    tips: [
      "Do not boil the sauce—keep it on low heat to avoid splitting.",
      "Add pasta water to adjust sauce thickness.",
      "Use freshly grated Parmesan for best texture and flavor.",
      "Try substituting chicken with shrimp for variation.",
    ],
  },
  {
    title: "Caesar Salad",
    subtitle:
      "Crisp romaine lettuce with creamy Caesar dressing and crunchy croutons",
    level: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 430,
    prepTime: 15,
    cookTime: 5,
    servings: 2,
    image:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ingredients: [
      "1 large romaine lettuce, chopped",
      "1/2 cup croutons",
      "1/4 cup grated Parmesan cheese",
      "2 tablespoons olive oil",
      "1 garlic clove, minced",
      "1 teaspoon Dijon mustard",
      "1 tablespoon lemon juice",
      "2 tablespoons mayonnaise",
      "Salt and freshly ground black pepper",
    ],
    instructions: [
      "Whisk together mayonnaise, garlic, mustard, lemon juice, and olive oil to create dressing.",
      "Season dressing with salt and pepper.",
      "In a large bowl, toss lettuce with dressing.",
      "Add Parmesan and croutons on top.",
      "Serve immediately to maintain crunchiness.",
    ],
    nutrition: {
      Calories: "310 kcal",
      Protein: "8 g",
      Carbohydrates: "14 g",
      Fat: "24 g",
      Fiber: "3 g",
      Sodium: "490 mg",
    },
    tips: [
      "Add grilled chicken to turn it into a full meal.",
      "Use homemade croutons for extra flavor.",
      "Add anchovies if you prefer true classic Caesar dressing.",
      "Serve chilled for maximum freshness.",
    ],
  },
];

const $ = (id) => document.getElementById(id);

const recipeImage = $("recipeImage");
const recipeRating = $("recipeRating");
const recipeReviews = $("recipeReviews");
const prepTimeEl = $("prepTime");
const cookTimeEl = $("cookTime");
const servingsEl = $("servings");
const recipeTitle = $("recipeTitle");
const recipeSubtitle = $("recipeSubtitle");
const chipLevel = $("chipLevel");
const chipCuisine = $("chipCuisine");
const extendedTimeAlert = $("extendedTimeAlert");
const extendedTimeText = $("extendedTimeText");
const ingredientsList = $("ingredientsList");
const instructionsList = $("instructionsList");
const nutritionContent = $("nutritionContent");
const tipsList = $("tipsList");
const randomRecipeBtn = $("randomRecipeBtn");

let currentIndex = 0;

const nutritionMeta = {
  Calories: { icon: "bi-fire", cls: "nutrition-calories" },
  Protein: { icon: "bi-capsule", cls: "nutrition-protein" },
  Carbohydrates: { icon: "bi-clipboard-data", cls: "nutrition-carbs" },
  Fat: { icon: "bi-droplet-half", cls: "nutrition-fat" },
  Fiber: { icon: "bi-tree", cls: "nutrition-fiber" },
  Sodium: { icon: "bi-box", cls: "nutrition-sodium" },
};

function loadRecipe(index) {
  const r = recipes[index];

  recipeImage.src = r.image;
  recipeImage.alt = r.title;

  recipeRating.textContent = r.rating.toFixed(1);
  recipeReviews.textContent = `(${r.reviews} reviews)`;
  prepTimeEl.textContent = `${r.prepTime} min`;
  cookTimeEl.textContent = `${r.cookTime} min`;
  servingsEl.textContent = `${r.servings} people`;

  recipeTitle.textContent = r.title;
  recipeSubtitle.textContent = r.subtitle;
  chipLevel.textContent = r.level;
  chipCuisine.textContent = r.cuisine;

  const total = r.prepTime + r.cookTime;
  if (total > 45) {
    extendedTimeAlert.style.display = "flex";
    extendedTimeText.textContent =
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!";
  } else {
    extendedTimeAlert.style.display = "none";
  }

  ingredientsList.innerHTML = "";
  r.ingredients.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = "step-item";
    li.innerHTML = `<span class="step-badge">${
      idx + 1
    }</span><span class="step-text">${item}</span>`;
    ingredientsList.appendChild(li);
  });

  instructionsList.innerHTML = "";
  r.instructions.forEach((step, idx) => {
    const li = document.createElement("li");
    li.className = "step-item";
    li.innerHTML = `<span class="step-badge">${
      idx + 1
    }</span><span class="step-text">${step}</span>`;
    instructionsList.appendChild(li);
  });

  nutritionContent.innerHTML = "";
  Object.entries(r.nutrition).forEach(([key, value]) => {
    const meta = nutritionMeta[key] || {
      icon: "bi-circle",
      cls: "nutrition-calories",
    };
    const col = document.createElement("div");
    col.className = "col-sm-6";
    col.innerHTML = `
      <div class="nutrition-card">
        <div class="nutrition-icon ${meta.cls}">
          <i class="bi ${meta.icon}"></i>
        </div>
        <div>
          <div class="nutrition-label">${key}</div>
          <div class="nutrition-value">${value}</div>
        </div>
      </div>
    `;
    nutritionContent.appendChild(col);
  });

  tipsList.innerHTML = "";
  (r.tips || []).forEach((tip) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="tips-bullet"><i class="bi bi-check-circle-fill"></i></span><span class="step-text">${tip}</span>`;
    tipsList.appendChild(li);
  });
}

randomRecipeBtn.addEventListener("click", () => {
  let newIndex = currentIndex;
  if (recipes.length > 1) {
    while (newIndex === currentIndex) {
      newIndex = Math.floor(Math.random() * recipes.length);
    }
  }
  currentIndex = newIndex;
  loadRecipe(currentIndex);
});

document.addEventListener("DOMContentLoaded", () => {
  loadRecipe(currentIndex);
});
