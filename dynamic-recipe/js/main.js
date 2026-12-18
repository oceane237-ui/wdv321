// I did alot of research and I won't lie, but i used some pictures to help understand how to do the recipe.innerHTML using the dollar sign which was a little complicated for me but i think i managed. 
// I looked at alot of websites to help me implement my ideas and see how they implemented theirs too.
const recipesContainer = document.getElementById("recipes-container");
function getAllRecipes() {
    const savedRecipes = JSON.parse(localStorage.getItem("savedRecipes")) || [];
    return [...recipes, ...savedRecipes];
}
function displayRecipes() {
    recipesContainer.innerHTML = "";
    const allRecipes = getAllRecipes();
    const recipeTemplate = document.getElementById("recipe-template");
    allRecipes.forEach(function(recipe) {
        const recipeCard = recipeTemplate.content.cloneNode(true);
        const image = recipeCard.querySelector(".recipe-image");
        const name = recipeCard.querySelector(".recipe-name");
        const prep = recipeCard.querySelector(".recipe-prep");
        const cook = recipeCard.querySelector(".recipe-cook");
        const difficulty = recipeCard.querySelector(".recipe-difficulty");
        const button = recipeCard.querySelector(".view-recipe");
        image.src = recipe.image;
        image.alt = recipe.name;
        name.textContent = recipe.name;
        prep.textContent = "Preparation: " + recipe.prepTime + " minutes";
        cook.textContent = "Cooking: " + recipe.cookTime + " minutes";
        difficulty.textContent = "Difficulty: " + recipe.difficulty;
        button.addEventListener("click", function() {
            selectRecipe(recipe.id);
        });
        recipesContainer.appendChild(recipeCard);
    });
}
function selectRecipe(recipeId) {
    const selectedRecipe = getAllRecipes().find(function(recipe) {
        return recipe.id === recipeId;
    });
    if (!selectedRecipe) {
        return;
    }
    const recipeDetails = document.getElementById("recipe-details");
    const recipeTemplate = document.getElementById("recipe-details-template");
    recipeDetails.innerHTML = "";
    const recipeContent = recipeTemplate.content.cloneNode(true);
    console.log(recipeContent.querySelector(".selected-recipe"));
    const name = recipeContent.querySelector(".detail-name");
    const image = recipeContent.querySelector(".detail-image");
    const servings = recipeContent.querySelector(".detail-servings");
    const decreaseButton = recipeContent.querySelector(".decrease-servings");
    const increaseButton = recipeContent.querySelector(".increase-servings");
    let currentServings = selectedRecipe.servings;
    const prep = recipeContent.querySelector(".detail-prep");
    const cook = recipeContent.querySelector(".detail-cook");
    const difficulty = recipeContent.querySelector(".detail-difficulty");

    const ingredientsList = recipeContent.querySelector(".ingredients-list");
    const instructionsList = recipeContent.querySelector(".instructions-list");

    const ingredientsButton = recipeContent.querySelector(".ingredients-toggle");
    const instructionsButton = recipeContent.querySelector(".instructions-toggle");

function updateIngredients() {
    servings.textContent = currentServings;
    ingredientsList.innerHTML = "";
    selectedRecipe.ingredients.forEach(function(item) {
        const ingredient = document.createElement("li");
        const adjustedQuantity =
            (item.quantity / selectedRecipe.servings) * currentServings;
        ingredient.textContent =
            adjustedQuantity + " " + item.unit + " " + item.name;
        ingredientsList.appendChild(ingredient);
    });
    selectedRecipe.instructions.forEach(function(step) {
    const instruction = document.createElement("li");
    instruction.textContent = step;
    instructionsList.appendChild(instruction);
});
}
decreaseButton.addEventListener("click", function() {
    if (currentServings > 1) {
        currentServings--;
        updateIngredients();
    }
});
increaseButton.addEventListener("click", function() {
    currentServings++;
    updateIngredients();
});
updateIngredients();
    name.textContent = selectedRecipe.name;
    image.src = selectedRecipe.image;
    image.alt = selectedRecipe.name;
    image.style.width = "100%";
    image.style.maxWidth = "400px";
    prep.textContent = "Preparation: " + selectedRecipe.prepTime + " minutes";
    cook.textContent = "Cooking: " + selectedRecipe.cookTime + " minutes";
    difficulty.textContent = "Difficulty: " + selectedRecipe.difficulty;
    selectedRecipe.ingredients.forEach(function(item) {
        const ingredient = document.createElement("li");
        ingredient.textContent =
            item.quantity + " " + item.unit + " " + item.name;
        ingredientsList.appendChild(ingredient);
    });
    ingredientsList.style.display = "none";
    instructionsList.style.display = "none";
    ingredientsButton.addEventListener("click", function() {
        toggleSection(ingredientsList);
    });
    instructionsButton.addEventListener("click", function() {
        toggleSection(instructionsList);
    });
    recipeDetails.appendChild(recipeContent);
}
function toggleSection(section) {
    if (section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
}
displayRecipes();

