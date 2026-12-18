// I did some research and decided to use this format because it is easy to understand, I tried downloading pictures to add but i don't know why it wasn't working so I just used links to pictures instead. I also tried to make the recipes as realistic as possible, but I am not a chef so they may not be perfect. 
const recipes = [{
    id: 1,
    name: "Classic Spaghetti",
    image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0",
    servings: 4,
    prepTime: 15,
    cookTime: 20,
    difficulty: "Easy",

    ingredients: [
    { quantity: 400, unit: "g", name: "spaghetti" },
    { quantity: 500, unit: "g", name: "tomato sauce" },
    { quantity: 2, unit: "cloves", name: "garlic" },
    { quantity: 2, unit: "tbsp", name: "olive oil" },
    { quantity: 1, unit: "tsp", name: "Italian seasoning" },
    { quantity: 1, unit: "kg", name: "meat" },
    { quantity: 1, unit: "tsp", name: "parsley" },
    { quantity: 1, unit: "tsp", name: "salt" },
    { quantity: 1, unit: "tsp", name: "black pepper" },
    { quantity: 0.5, unit: "tsp", name: "red pepper flakes" },
    { quantity: 1, unit: "tbsp", name: "Worcestershire sauce" },
    { quantity: 2, unit: "tbsp", name: "tomato paste" },
    { quantity: 1, unit: "cup", name: "water" }],

    instructions: [
" Brown the meat and onion: Heat a large skillet over medium heat. Add the ground beef (or beef and sausage mix) and chopped onion. Cook until the meat is browned and the onion is soft, then drain excess grease.",
" Build the sauce: Stir in the garlic, Italian seasoning, garlic powder, parsley, salt, pepper, red pepper flakes, Worcestershire sauce, tomato sauce, and tomato paste.",
" Simmer: Pour in 1 cup of water and stir until smooth. Bring to a gentle boil, then lower the heat and simmer uncovered for about 20–30 minutes, stirring occasionally until thickened.",
" Boil the spaghetti: While the sauce simmers, boil spaghetti in a large pot of salted water until al dente, following the package time. Drain well.",
" Toss and serve: Toss the hot spaghetti with the meat sauce (or spoon sauce over the top). Stir in fresh basil if using, and top with Parmesan cheese",]},
{
    id: 2,
    name: "Chicken Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
    servings: 2,
    prepTime: 15,
    cookTime: 15,
    difficulty: "Easy",

    ingredients: [
    { quantity: 2, unit: "pieces", name: "chicken breast" },
    { quantity: 4, unit: "cups", name: "mixed greens" },
    { quantity: 1, unit: "piece", name: "cucumber" },
    { quantity: 2, unit: "tbsp", name: "olive oil" },
    { quantity: 1, unit: "tbsp", name: "seasonings" },
    { quantity: 1, unit: "tbsp", name: "mayonnaise" },
    { quantity: 3, unit: "tbsp", name: "dressing" },
    ],

    instructions: [
" Cook and cool the chicken: Poach, simmer, roast, or use pre-cooked chicken. Let it cool completely so it doesn't melt or thin out the dressing.",
" Chop or shred: Cut into bite-sized cubes or shred with forks/by hand depending on the texture you want.",
" Mix the dressing: Whisk mayonnaise (or yogurt/sour cream) with mustard, a splash of lemon juice or vinegar if desired, herbs, salt, and pepper.",
 " Fold everything together: Gently stir the chicken, celery, onions, and any optional mix-ins into the dressing until evenly coated"]},
{
    id: 3,
    name: "Pancakes",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93",
    servings: 4,
    prepTime: 10,
    cookTime: 15,
    difficulty: "Easy",

    ingredients: [
    { quantity: 2, unit: "cups", name: "flour" },
    { quantity: 2, unit: "tbsp", name: "sugar" },
    { quantity: 1, unit: "cup", name: "milk" },
    { quantity: 2, unit: "pieces", name: "eggs" },
    { quantity: 1, unit: "tbsp", name: "baking powder" },
    { quantity: 1, unit: "tsp", name: "salt" },
    { quantity: 2, unit: "tbsp", name: "butter" },
    { quantity: 1, unit: "tsp", name: "vanilla extract" },
    { quantity: 1, unit: "cup", name: "blueberries" },
    { quantity: 2, unit: "branches", name: "banana" },],

instructions: [
" Mix dry ingredients: Whisk the flour, sugar, baking powder, and salt together in a large bowl.",
" Add wet ingredients: Pour in the milk, egg, and melted butter. Stir gently until just combined—a few lumps are good.",
" Rest the batter: Let the batter sit for about 10 minutes so the flour hydrates and bubbles form.",
" Heat the pan: Warm a skillet or griddle over medium heat and lightly grease with butter or oil.",
" Cook: Scoop about 1/4 cup of batter per pancake. Cook for 2–3 minutes until bubbles form on top and the edges look set.",
" Flip and finish: Flip and cook for another 1–2 minutes until golden brown. Serve warm with syrup, butter, or fruit"]}];
