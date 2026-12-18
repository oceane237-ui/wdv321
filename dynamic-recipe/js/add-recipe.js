// This wasn't that difficult for me to do, I just had to look at the other files. I also looked at some websites to help me with name too. I am very bad at giving programming names you know
console.log("ADD RECIPE JS LOADED");
const ingredientsContainer = document.getElementById("ingredients-container");
const instructionsContainer = document.getElementById("instructions-container");
const recipeForm = document.getElementById("recipe-form");
const formError = document.getElementById("form-error");
const addIngredientButton = document.getElementById("add_ingredient");
const addInstructionButton = document.getElementById("add_instruction");

addIngredientButton.addEventListener("click", function() {
    const ingredientDiv = document.createElement("div");
    ingredientDiv.classList.add("ingredient-input");
    const quantity = document.createElement("input");
    quantity.type = "number";
    quantity.placeholder = "Quantity";
    quantity.step = "0.1";
    quantity.min = "0.1";
    quantity.required = true;
    const unit = document.createElement("input");
    unit.type = "text";
    unit.placeholder = "Unit (cups, tbsp, etc.)";
    const name = document.createElement("input");
    name.type = "text";
    name.placeholder = "Ingredient name";
    name.required = true;
    ingredientDiv.append(quantity, unit, name);
    ingredientsContainer.appendChild(ingredientDiv);
});
addInstructionButton.addEventListener("click", function() {
    const instructionDiv = document.createElement("div");
    instructionDiv.classList.add("instruction-input");

    const textarea = document.createElement("textarea");
    textarea.placeholder = "Enter Your Cooking Instruction";
    textarea.required = true;

    instructionDiv.appendChild(textarea);
    instructionsContainer.appendChild(instructionDiv);
});
recipeForm.addEventListener("submit", function(event) {
    console.log("SUBMIT EVENT WORKING");
    event.preventDefault();
       if (!recipeForm.checkValidity()) {
    formError.textContent = "Please complete all required fields before saving.";
    recipeForm.reportValidity();
    return;
}
formError.textContent = "";
    const ingredients = [];
    const ingredientInputs =
        ingredientsContainer.querySelectorAll(".ingredient-input");
    ingredientInputs.forEach(function(item) {
        const inputs = item.querySelectorAll("input");
        ingredients.push({
            quantity: Number(inputs[0].value),
            unit: inputs[1].value.trim(),
            name: inputs[2].value.trim()
        });
    });
    const instructions = [];
    const instructionInputs =
        instructionsContainer.querySelectorAll("textarea");
    instructionInputs.forEach(function(item) {
        instructions.push(item.value.trim());
    });
    const newRecipe = {
        id: Date.now(),
        name: document.getElementById("recipe-name").value.trim(),
        image: document.getElementById("recipe-image").value,
        servings: Number(document.getElementById("servings").value),
        prepTime: Number(document.getElementById("prep-time").value),
        cookTime: Number(document.getElementById("cook-time").value),
        difficulty: document.getElementById("difficulty").value,
        ingredients: ingredients,
        instructions: instructions
    };
    const savedRecipes =
        JSON.parse(localStorage.getItem("savedRecipes")) || [];
    savedRecipes.push(newRecipe);
    localStorage.setItem("savedRecipes", JSON.stringify(savedRecipes));
    alert("Your recipe was saved successfully!");
    window.location.href = "index.html";
}); 

    

