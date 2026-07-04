/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

const recipesGrid = document.getElementById("recipes-grid");
const categoriesGrid = document.getElementById("categories-grid");
const recipesCount = document.getElementById("recipes-count");

let meals = [];
let currentMeals = [];

async function getMeals() {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s=",
  );

  const data = await response.json();

  meals = data.meals.slice(0, 25);

  currentMeals = meals;

  displayMeals(currentMeals);
}
getMeals();

function displayMeals(arr) {
  recipesGrid.innerHTML = "";

  recipesCount.innerHTML = `Showing ${arr.length} recipes`;

  arr.forEach((meal) => {
    recipesGrid.innerHTML += `

        <div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
             data-id="${meal.idMeal}">

            <div class="relative h-48 overflow-hidden">

                <img
                    src="${meal.strMealThumb}"
                    class="w-full h-full object-cover">

                <div class="absolute bottom-3 left-3 flex gap-2">

                    <span class="px-2 py-1 bg-white rounded-full">

                        ${meal.strCategory}

                    </span>

                    <span class="px-2 py-1 bg-emerald-500 text-white rounded-full">

                        ${meal.strArea}

                    </span>

                </div>

            </div>

            <div class="p-4">

                <h3 class="font-bold">

                    ${meal.strMeal}

                </h3>

            </div>

        </div>

        `;
  });
}

async function getCategories() {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php",
  );

  const data = await response.json();

  displayCategories(data.categories);
}

getCategories();

function displayCategories(categories) {
  categoriesGrid.innerHTML = "";

  categories.forEach((category) => {
    categoriesGrid.innerHTML += `

        <div
            class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 cursor-pointer"
            data-category="${category.strCategory}">

            <h3>

                ${category.strCategory}

            </h3>

        </div>

        `;
  });
}

categoriesGrid.addEventListener("click", function (e) {
  const card = e.target.closest(".category-card");

  if (!card) return;

  const category = card.dataset.category;

  const filtered = meals.filter((meal) => {
    return meal.strCategory === category;
  });

  displayMeals(filtered);
});

document.querySelectorAll("[data-area]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const area = btn.dataset.area;

    const filtered = meals.filter((meal) => {
      return meal.strArea === area;
    });

    displayMeals(filtered);
  });
});

displayMeals(meals);

recipesGrid.addEventListener("click", function (e) {
  const card = e.target.closest(".recipe-card");

  if (!card) return;

  const id = card.dataset.mealId;

  localStorage.setItem("mealId", id);

  location.href = "meal-details.html";
});

const mealId = localStorage.getItem("mealId");

getMealDetails(mealId);

async function getMealDetails(id) {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
  );

  const data = await response.json();

  displayMeal(data.meals[0]);
}

const heroImage = document.querySelector("#meal-details img");

const heroTitle = document.querySelector("#meal-details h1");

const heroCategory = document.querySelector("#meal-details .bg-emerald-500");

const heroArea = document.querySelector("#meal-details .bg-blue-500");

const heroTags = document.querySelector("#meal-details .bg-purple-500");

const ingredientsContainer = document.querySelector(
  ".grid.grid-cols-1.md\\:grid-cols-2.gap-3",
);

const instructionsContainer = document.querySelector(".space-y-4");

const iframe = document.querySelector("iframe");

function displayMeal(meal) {
  heroImage.src = meal.strMealThumb;

  heroTitle.innerHTML = meal.strMeal;

  heroCategory.innerHTML = meal.strCategory;

  heroArea.innerHTML = meal.strArea;

  heroTags.innerHTML = meal.strTags || "Recipe";

  displayIngredients(meal);

  displayInstructions(meal);

  displayVideo(meal);

  displayNutrition();
}

function displayIngredients(meal) {
  ingredientsContainer.innerHTML = "";

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];

    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim() != "") {
      ingredientsContainer.innerHTML += `

            <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">

                <input type="checkbox">

                <span>

                    <strong>${measure}</strong>

                    ${ingredient}

                </span>

            </div>

            `;
    }
  }
}

function displayInstructions(meal) {
  instructionsContainer.innerHTML = "";

  const steps = meal.strInstructions.split(".");

  steps.forEach((step, index) => {
    if (step.trim() == "") return;

    instructionsContainer.innerHTML += `

        <div class="flex gap-4 p-4">

            <div
                class="w-10 h-10 rounded-full bg-emerald-600
                text-white flex justify-center items-center">

                ${index + 1}

            </div>

            <p>${step}</p>

        </div>

        `;
  });
}

function displayVideo(meal) {
  const video = meal.strYoutube.replace("watch?v=", "embed/");

  iframe.src = video;
}

function displayNutrition() {
  document.querySelector("#hero-calories").innerHTML = "485 cal/serving";

  document.querySelector("#nutrition-facts-container").innerHTML = `

        <!-- Calories -->
        <div class="text-center py-4 mb-4 bg-emerald-50 rounded-xl">
            <p>Calories</p>
            <h2 class="text-4xl font-bold">485</h2>
        </div>

        <div class="space-y-4">

            <div class="flex justify-between">
                <span>Protein</span>
                <strong>42g</strong>
            </div>

            <div class="flex justify-between">
                <span>Carbs</span>
                <strong>52g</strong>
            </div>

            <div class="flex justify-between">
                <span>Fat</span>
                <strong>8g</strong>
            </div>

            <div class="flex justify-between">
                <span>Fiber</span>
                <strong>4g</strong>
            </div>

            <div class="flex justify-between">
                <span>Sugar</span>
                <strong>12g</strong>
            </div>

        </div>

    `;
}

const logMealBtn = document.getElementById("log-meal-btn");

logMealBtn.addEventListener("click", () => {
  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

  const meal = {
    id: currentMeal.idMeal,
    name: currentMeal.strMeal,
    image: currentMeal.strMealThumb,
    calories: 485,
    protein: 42,
    carbs: 52,
    fat: 8,
  };

  foodLog.push(meal);

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  Swal.fire({
    icon: "success",
    title: "Meal Added",
    text: "Meal added to Food Log",
  });
});

const loggedItemsList = document.getElementById("logged-items-list");

const clearBtn = document.getElementById("clear-foodlog");

const loggedCount = document.querySelector("#foodlog-today-section h4");

const progressCards = document.querySelectorAll(".h-2\\.5");

let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

displayFoodLog();

function displayFoodLog() {
  if (foodLog.length === 0) {
    loggedItemsList.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
                <p class="font-medium">No meals logged today</p>
                <p class="text-sm">Add meals from the Meals page</p>
            </div>
        `;

    clearBtn.style.display = "none";

    updateSummary();

    return;
  }

  clearBtn.style.display = "block";

  loggedItemsList.innerHTML = "";

  foodLog.forEach((meal, index) => {
    loggedItemsList.innerHTML += `

        <div class="flex items-center justify-between bg-gray-50 rounded-xl p-3">

            <div class="flex gap-3">

                <img
                    src="${meal.image}"
                    class="w-16 h-16 rounded-lg object-cover">

                <div>

                    <h3 class="font-semibold">${meal.name}</h3>

                    <p class="text-sm text-gray-500">

                        ${meal.calories} kcal

                    </p>

                </div>

            </div>

            <button
                onclick="deleteMeal(${index})"
                class="text-red-500">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;
  });

  loggedCount.innerHTML = `Logged Items (${foodLog.length})`;

  updateSummary();
}

function deleteMeal(index) {
  foodLog.splice(index, 1);

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  displayFoodLog();
}

clearBtn.addEventListener("click", () => {
  localStorage.removeItem("foodLog");

  foodLog = [];

  displayFoodLog();
});

function updateSummary() {
  let calories = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;

  foodLog.forEach((meal) => {
    calories += meal.calories;

    protein += meal.protein;

    carbs += meal.carbs;

    fat += meal.fat;
  });

  updateProgress(0, calories, 2000);
  updateProgress(1, protein, 50);
  updateProgress(2, carbs, 250);
  updateProgress(3, fat, 65);
}

function updateProgress(index, value, max) {
  const card = document.querySelectorAll("#foodlog-today-section .rounded-xl")[
    index
  ];

  const text = card.querySelector(".text-sm.text-gray-500");

  const bar = card.querySelector(".h-2\\.5 div");

  text.innerHTML = `${value} / ${max}`;

  let percent = (value / max) * 100;

  if (percent > 100) {
    percent = 100;
  }

  bar.style.width = percent + "%";
}

const today = new Date();

document.getElementById("foodlog-date").innerHTML = today.toLocaleDateString(
  "en-US",
  {
    weekday: "long",

    month: "short",

    day: "numeric",
  },
);

const productSearchInput = document.getElementById("product-search-input");

const barcodeInput = document.getElementById("barcode-input");

const searchProductBtn = document.getElementById("search-product-btn");

const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");

const productsGrid = document.getElementById("products-grid");

const productsCount = document.getElementById("products-count");

searchProductBtn.addEventListener("click", () => {
  searchProducts(productSearchInput.value);
});

async function searchProducts(name) {
  if (name == "") return;

  const response = await fetch(
    `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${name}&search_simple=1&action=process&json=1&page_size=20`,
  );

  const data = await response.json();

  displayProducts(data.products);
}

lookupBarcodeBtn.addEventListener("click", () => {
  searchBarcode(barcodeInput.value);
});

async function searchBarcode(barcode) {
  if (barcode == "") return;

  const response = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${barcode}`,
  );

  const data = await response.json();

  if (data.product) {
    displayProducts([data.product]);
  }
}

function displayProducts(products) {
  productsGrid.innerHTML = "";

  productsCount.innerHTML = `${products.length} Products`;

  products.forEach((product) => {
    productsGrid.innerHTML += `

        <div
        class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg cursor-pointer"
        onclick="addProduct('${product.code}')">

            <div class="h-40">

                <img
                src="${product.image_front_url || "./images/no-image.png"}"
                class="w-full h-full object-contain">

            </div>

            <div class="p-4">

                <p class="text-xs text-emerald-600">

                    ${product.brands || "Unknown Brand"}

                </p>

                <h3 class="font-bold">

                    ${product.product_name || "Unknown Product"}

                </h3>

                <div class="grid grid-cols-4 gap-2 mt-3">

                    <div>

                        <p class="font-bold">

                            ${product.nutriments.proteins_100g || 0}g

                        </p>

                        <small>Protein</small>

                    </div>

                    <div>

                        <p class="font-bold">

                            ${product.nutriments.carbohydrates_100g || 0}g

                        </p>

                        <small>Carbs</small>

                    </div>

                    <div>

                        <p class="font-bold">

                            ${product.nutriments.fat_100g || 0}g

                        </p>

                        <small>Fat</small>

                    </div>

                    <div>

                        <p class="font-bold">

                            ${product.nutriments.energy - kcal_100g || 0}

                        </p>

                        <small>Kcal</small>

                    </div>

                </div>

            </div>

        </div>

        `;
  });
}

async function addProduct(barcode) {
  const response = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${barcode}`,
  );

  const data = await response.json();

  const product = data.product;

  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

  foodLog.push({
    id: barcode,

    type: "product",

    name: product.product_name,

    image: product.image_front_url,

    calories: product.nutriments["energy-kcal_100g"] || 0,

    protein: product.nutriments.proteins_100g || 0,

    carbs: product.nutriments.carbohydrates_100g || 0,

    fat: product.nutriments.fat_100g || 0,
  });

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  Swal.fire({
    icon: "success",

    title: "Added",

    text: "Product added to Food Log",
  });
}

const filters = document.querySelectorAll(".nutri-score-filter");

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const grade = btn.dataset.grade;

    filterNutri(grade);
  });
});

function filterNutri(grade) {
  const cards = document.querySelectorAll(".product-card");

  cards.forEach((card) => {
    if (grade == "") {
      card.style.display = "block";

      return;
    }

    if (card.dataset.grade == grade) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
