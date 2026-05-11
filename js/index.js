var meals = [
  {
    difficulty: "Intermediate",
    culture: "Mediterranean",
    title: "French Onion Soup",
    decs: "Rich beef broth with caramelized onions and melted cheese",
    warning: {
      title: "Extended Preparation Time",
      message:
        "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    },

    prepTime: "15 min",
    cookTime: "45 min",
    servings: "4 people",
    rating: "4.7",
    reviews: "203",

    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
    ],
    nutrition: [
      { icon: "fa-fire", color: "orange", label: "Calories", value: "380 Kal" },
      { icon: "fa-dumbbell", color: "blue", label: "Protein", value: "18g" },
      {
        icon: "fa-wheat-awn",
        color: "yellow",
        label: "Carbohydrates",
        value: "36g",
      },
      { icon: "fa-droplet", color: "red", label: "Fat", value: "18g" },
      { icon: "fa-seedling", color: "green", label: "Fiber", value: "4g" },
      { icon: "fa-cube", color: "pink", label: "Sodium", value: "980mg" },
    ],

    chefTips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
    image: "./imgs/photo-1547592166-23ac45744acd.avif",
  },
  {
    difficulty: "Easy",
    culture: "Italian",
    title: "Spaghetti Carbonara",
    decs: "Creamy pasta with eggs, cheese, and crispy bacon",
    warning: {
      title: "Hot Pan Required",
      message: "Make sure the pan is hot enough before adding the pasta.",
    },
    prepTime: "20 min",
    cookTime: "3 hrs",
    servings: "2 people",
    rating: "4.8",
    reviews: "312",
    ingredients: [
      "200g spaghetti",
      "100g bacon",
      "2 eggs",
      "50g parmesan",
      "Black pepper",
    ],
    instructions: [
      "Cook spaghetti until al dente.",
      "Fry bacon until crispy.",
      "Mix eggs and parmesan in a bowl.",
      "Combine pasta with bacon, remove from heat.",
      "Add egg mixture and toss quickly.",
    ],
    nutrition: [
      { icon: "fa-fire", color: "orange", label: "Calories", value: "520 Kal" },
      { icon: "fa-dumbbell", color: "blue", label: "Protein", value: "25g" },
      {
        icon: "fa-wheat-awn",
        color: "yellow",
        label: "Carbohydrates",
        value: "48g",
      },
      { icon: "fa-droplet", color: "red", label: "Fat", value: "22g" },
      { icon: "fa-seedling", color: "green", label: "Fiber", value: "2g" },
      { icon: "fa-cube", color: "pink", label: "Sodium", value: "740mg" },
    ],
    chefTips: [
      "Never add cream - authentic carbonara uses only eggs",
      "Reserve pasta water to adjust consistency",
      "Work quickly when adding egg mixture",
    ],
    image: "./imgs/Spaghetti-Carbonara-V3-1152x1536.jpeg",
  },
  {
    difficulty: "Hard",
    culture: "Japanese",
    title: "Chicken Ramen",
    decs: "Rich and warming Japanese noodle soup with tender chicken",
    warning: {
      title: "Long Cooking Time",
      message:
        "The broth requires at least 3 hours of simmering for best results.",
    },
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    rating: "4.6",
    reviews: "145",
    ingredients: [
      "2 chicken thighs",
      "200g ramen noodles",
      "1 liter chicken broth",
      "2 soft boiled eggs",
      "4 slices chashu pork",
      "Spring onions, chopped",
      "Nori sheets",
      "2 tbsp soy sauce",
      "1 tbsp mirin",
    ],
    instructions: [
      "Simmer chicken thighs in broth for 2 hours until tender.",
      "Remove chicken, shred the meat and set aside.",
      "Season broth with soy sauce and mirin.",
      "Cook ramen noodles according to package instructions.",
      "Assemble bowls with noodles, broth, chicken, egg, pork, spring onions and nori.",
    ],
    nutrition: [
      { icon: "fa-fire", color: "orange", label: "Calories", value: "610 Kal" },
      { icon: "fa-dumbbell", color: "blue", label: "Protein", value: "42g" },
      {
        icon: "fa-wheat-awn",
        color: "yellow",
        label: "Carbohydrates",
        value: "55g",
      },
      { icon: "fa-droplet", color: "red", label: "Fat", value: "20g" },
      { icon: "fa-seedling", color: "green", label: "Fiber", value: "3g" },
      { icon: "fa-cube", color: "pink", label: "Sodium", value: "1200mg" },
    ],
    chefTips: [
      "The longer the broth simmers, the richer the flavor",
      "Soft boiled eggs should be marinated in soy sauce overnight",
      "Add a drizzle of sesame oil before serving",
      "Toast the nori briefly for extra flavor",
    ],
    image: "./imgs/chicken-ramen-recipe-1.jpg",
  },
  {
    difficulty: "Easy",
    culture: "Mexican",
    title: "Chicken Tacos",
    decs: "Crispy tortillas filled with spiced chicken and fresh toppings",
    warning: {
      title: "Spicy Dish",
      message:
        "This recipe contains chili and spices. Adjust heat level to your preference!",
    },

    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    rating: "4.9",
    reviews: "428",
    ingredients: [
      "500g chicken breast",
      "8 small tortillas",
      "1 tsp cumin",
      "1 tsp chili powder",
      "1 tsp garlic powder",
      "1 cup shredded lettuce",
      "1 tomato, diced",
      "Sour cream",
      "Cheddar cheese, grated",
      "Fresh lime juice",
    ],
    instructions: [
      "Season chicken with cumin, chili powder, garlic powder, salt and pepper.",
      "Cook chicken in a hot pan for 6-7 minutes each side until cooked through.",
      "Rest chicken for 5 minutes then slice into strips.",
      "Warm tortillas in a dry pan for 30 seconds each side.",
      "Assemble tacos with chicken, lettuce, tomato, cheese and sour cream.",
    ],
    nutrition: [
      { icon: "fa-fire", color: "orange", label: "Calories", value: "430 Kal" },
      { icon: "fa-dumbbell", color: "blue", label: "Protein", value: "35g" },
      {
        icon: "fa-wheat-awn",
        color: "yellow",
        label: "Carbohydrates",
        value: "40g",
      },
      { icon: "fa-droplet", color: "red", label: "Fat", value: "14g" },
      { icon: "fa-seedling", color: "green", label: "Fiber", value: "5g" },
      { icon: "fa-cube", color: "pink", label: "Sodium", value: "620mg" },
    ],
    chefTips: [
      "Marinate the chicken for at least 30 minutes for deeper flavor",
      "Double up tortillas to prevent them from tearing",
      "Add fresh cilantro for authentic Mexican flavor",
      "A squeeze of lime juice brightens all the flavors",
    ],
    image: "./imgs/kf-easy-chicken-tacos-gwfh-jumbo-v2.webp",
  },
  {
    difficulty: "Intermediate",
    culture: "Indian",
    title: "Butter Chicken",
    decs: "Tender chicken in a rich, creamy tomato-based curry sauce",
    warning: {
      title: "Overnight Marination Recommended",
      message:
        "For best results, marinate the chicken overnight in the fridge.",
    },

    prepTime: "10 min",
    cookTime: "15 min",
    servings: "3 people",
    rating: "4.5",
    reviews: "96",
    ingredients: [
      "700g chicken thighs, cubed",
      "200ml heavy cream",
      "400g canned tomatoes",
      "2 tbsp butter",
      "1 onion, diced",
      "3 garlic cloves, minced",
      "1 tsp garam masala",
      "1 tsp turmeric",
      "1 tsp cumin",
      "Fresh coriander to serve",
      "Basmati rice to serve",
    ],
    instructions: [
      "Marinate chicken in yogurt, turmeric and cumin for at least 2 hours.",
      "Grill or pan-fry chicken until charred on the outside.",
      "Sauté onion and garlic in butter until golden.",
      "Add canned tomatoes and garam masala, simmer for 15 minutes.",
      "Blend the sauce until smooth, return to pan, add cream and chicken, simmer for 10 minutes.",
    ],
    nutrition: [
      { icon: "fa-fire", color: "orange", label: "Calories", value: "580 Kal" },
      { icon: "fa-dumbbell", color: "blue", label: "Protein", value: "38g" },
      {
        icon: "fa-wheat-awn",
        color: "yellow",
        label: "Carbohydrates",
        value: "22g",
      },
      { icon: "fa-droplet", color: "red", label: "Fat", value: "32g" },
      { icon: "fa-seedling", color: "green", label: "Fiber", value: "4g" },
      { icon: "fa-cube", color: "pink", label: "Sodium", value: "860mg" },
    ],
    chefTips: [
      "Overnight marination makes the chicken incredibly tender",
      "Blending the sauce gives it that signature smooth texture",
      "Add a pinch of sugar to balance the acidity of the tomatoes",
      "Serve with warm naan bread for an authentic experience",
    ],
    image: "./imgs/NK_Butter-Ckn_1-1200x664.webp",
  },
  {
    difficulty: "Easy",
    culture: "Greek",
    title: "Greek Salad",
    decs: "Fresh and healthy Mediterranean salad with feta cheese and olives",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: "8 people",
    rating: "4.8",
    reviews: "261",
    ingredients: [
      "2 large tomatoes, chopped",
      "1 cucumber, sliced",
      "1 red onion, thinly sliced",
      "200g feta cheese",
      "100g kalamata olives",
      "2 tbsp olive oil",
      "1 tsp dried oregano",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Chop tomatoes and cucumber into bite-sized pieces.",
      "Slice red onion thinly and add to the bowl.",
      "Add olives and crumble feta cheese on top.",
      "Drizzle with olive oil and sprinkle oregano.",
      "Season with salt and pepper and serve immediately.",
    ],
    nutrition: [
      { icon: "fa-fire", color: "orange", label: "Calories", value: "320 Kal" },
      { icon: "fa-dumbbell", color: "blue", label: "Protein", value: "12g" },
      {
        icon: "fa-wheat-awn",
        color: "yellow",
        label: "Carbohydrates",
        value: "18g",
      },
      { icon: "fa-droplet", color: "red", label: "Fat", value: "22g" },
      { icon: "fa-seedling", color: "green", label: "Fiber", value: "6g" },
      { icon: "fa-cube", color: "pink", label: "Sodium", value: "480mg" },
    ],
    chefTips: [
      "Use ripe tomatoes for the best flavor",
      "Don't mix too much - let the layers show",
      "Add a splash of red wine vinegar for extra tang",
    ],
    image: "./imgs/Authentic-Greek-salad-horiatiki-2.jpg",
  },
  {
    difficulty: "Easy",
    culture: "American",
    title: "Classic Pancakes",
    decs: "Fluffy golden pancakes perfect for a weekend breakfast",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    rating: "4.9",

    ingredients: [
      "2 cups all-purpose flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "1/2 tsp salt",
      "2 eggs",
      "1.5 cups milk",
      "3 tbsp melted butter",
      "1 tsp vanilla extract",
    ],
    instructions: [
      "Mix dry ingredients: flour, sugar, baking powder and salt.",
      "In another bowl whisk eggs, milk, butter and vanilla.",
      "Combine wet and dry ingredients, don't overmix.",
      "Heat a pan over medium heat and lightly grease it.",
      "Pour 1/4 cup batter per pancake, cook until bubbles form then flip.",
    ],
    nutrition: [
      { icon: "fa-fire", color: "orange", label: "Calories", value: "290 Kal" },
      { icon: "fa-dumbbell", color: "blue", label: "Protein", value: "8g" },
      {
        icon: "fa-wheat-awn",
        color: "yellow",
        label: "Carbohydrates",
        value: "42g",
      },
      { icon: "fa-droplet", color: "red", label: "Fat", value: "10g" },
      { icon: "fa-seedling", color: "green", label: "Fiber", value: "1g" },
      { icon: "fa-cube", color: "pink", label: "Sodium", value: "380mg" },
    ],
    chefTips: [
      "Don't overmix the batter - lumps are okay",
      "Let the batter rest for 5 minutes before cooking",
      "Keep cooked pancakes warm in the oven at low heat",
    ],
    image: "./imgs/cake.webp",
  },
];
//////////////////////////////////////////////////////////////////

/*
var image = "";
for (var i = 0; i < meals.length; i++) {
  image += `
     <img
              src="${meals[i].image}"
              class="w-100 h-100 object-fit-cover d-block"
              alt=""
             
            />
    `;
}

document.getElementById("image").innerHTML = image;

////////////////////////////////////////////////////////////////////
var heading = "";
for (var i = 0; i < meals.length; i++) {
  heading += `
    <div class="d-flex gap-2">
                  <span class="text-green bg-green px-3 py-1 rounded-pill"
                    >${meals[i].difficulty}</span
                  >
                  <span class="text-blue bg-blue px-3 py-1 rounded-pill"
                    >${meals[i].culture}</span
                  >
                </div>
                <h2 class="fw-bold h3 py-3">${meals[i].title}</h2>
                <p class="text-muted fs-5">
                 ${meals[i].decs}
                </p>
    `;
}

document.getElementById("heading").innerHTML = heading;
////////////////////////////////////////////////////////////////////////

var worning = "";
for (var i = 0; i < meals.length; i++) {
  if (meals[i].warning) {
    worning += `
    
    <div>
                <i
                  class="fa-solid fa-triangle-exclamation fs-4"
                  style="color: rgb(247, 25, 1)"
                ></i>
              </div>
              <div>
                <p class="mb-0 h5 mb-1 text-red">${meals[i].warning.title}</p>
                <p class="mb-0 text-danger">
                 ${meals[i].warning.message}
                </p>
              </div>
    
    `;
  }
}

document.getElementById("worning").innerHTML = worning;

///////////////////////////////////////////////////////////////////////

var ingredients = "";

for (var i = 0; i < meals.length; i++) {
  for (var j = 0; j < meals[i].ingredients.length; j++) {
    ingredients += `
       <li class="d-flex gap-3 mb-2">
                        <div
                          class="bg-icon w-25px h-25px rounded-circle d-flex align-items-center justify-content-center text-white"
                        >
                          ${j + 1}
                        </div>
                        <span class="text-muted fs-5 mb-2"
                          >${meals[i].ingredients[j]}</span
                        >
                      </li>
    
      `;
  }
}

document.getElementById("ingredients").innerHTML = ingredients;

//////////////////////////////////////////////////////////////////////////////////////////

var instructions = "";

for (var i = 0; i < meals.length; i++) {
  for (var j = 0; j < meals[i].instructions.length; j++) {
    instructions += `
       
     <li class="d-flex gap-3 mb-4 align-items-center">
                      <div
                        class="w-50px h-50px bg-icon rounded-4 d-flex justify-content-center align-items-center text-white fw-bold align-self-start flex-shrink-0 flex-grow-0 "
                      >
                        ${j + 1}
                      </div>
                      <p class="mb-0">
                       ${meals[i].instructions[j]}
                      </p>
                    </li>


      `;
  }
}

document.getElementById("instructions").innerHTML = instructions;

//////////////////////////////////////////////////////////////////////////////////////

var nutrition = "";

for (var i = 0; i < meals.length; i++) {
  for (var j = 0; j < meals[i].nutrition.length; j++) {
    nutrition += `
        
         <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-gray p-4 rounded-3 align-items-center"
                      >
                        <div class="d-flex gap-2 align-items-center">
                          <div
                            class="w-40px h-40px rounded-2 bg-${meals[i].nutrition[j].color} d-flex justify-content-center align-items-center"
                          >
                            <i class="fa-solid ${meals[i].nutrition[j].icon} text-${meals[i].nutrition[j].color}"></i>
                          </div>
                          <span>${meals[i].nutrition[j].label}</span>
                        </div>
                        <span class="fw-bold h5 mb-0">${meals[i].nutrition[j].value} </span>
                      </div>
                    </div>
        `;
  }
}

document.getElementById("nutrition").innerHTML = nutrition;

////////////////////////////////////////////////////////////////////

var tips = "";

for (var i = 0; i < meals.length; i++) {
  for (var j = 0; j < meals[i].chefTips.length; j++) {
    tips += `
        
          <div
                    class="d-flex align-items-baseline gap-2 bg-yellow-light p-4 rounded-4 border-orange mb-3"
                  >
                    <i
                      class="fa-solid fa-circle-check text-yellow-dark fs-5"
                    ></i>
                    <p class="text-muted mb-0">
                     ${meals[i].chefTips[j]}
                    </p>
                  </div>
        `;
  }
}

document.getElementById("tips").innerHTML = tips;


*/
////////////////////////////////////////////////////////////////////
var currentIndex = 0;

function displayMeal(index) {
  document.getElementById("image").innerHTML = `
     <div class="position-relative h-100 ">
              <img
              src="${meals[index].image}"
              class="w-100 h-100 object-fit-cover d-block "
              alt=""
             
            />

              <div
                class="badge bg-white px-4 py-3 rounded-pill position-absolute z-3 d-flex align-items-center justify-content-center gap-2 "
              >
                <i
                  class="fa-solid fa-star fs-5"
                  style="color: rgb(255, 212, 59)"
                ></i>
                <span class="text-black h5 mb-0">${meals[index].rating}</span>
                <span class="text-muted h6 mb-0">(${meals[index].reviews} reviews)</span>
              </div>

               <div class="info d-flex gap-3 bg-white px-2 py-3 position-absolute justify-content-around rounded-4">
                <div class="d-flex flex-column  align-items-center ">
                  <i class="fa-solid fa-clock text-orange fs-3"></i>
                  <span class="text-muted fs-14px">Prep Time</span>
                  <span class="fw-bold">${meals[index].prepTime}</span>
                </div>

                <div class="d-flex flex-column align-items-center ">
                 <i class="fa-solid fa-fire-burner text-red-light fs-2"></i>
                  <span class="text-muted fs-14px">Cook Time</span>
                  <span class="fw-bold">${meals[index].cookTime}</span>
                </div>

                <div class="d-flex flex-column align-items-center">
                 <i class="fa-solid fa-users text-blue fs-3"></i>
                  <span class="text-muted fs-14px">Servings</span>
                  <span class="fw-bold">${meals[index].servings}</span>
                </div>

              </div>
        
            </div>
    `;

  ////////////////////////////////////////////////////////////////////////
  document.getElementById("heading").innerHTML = `<div class="d-flex gap-2">
                  <span class="text-green bg-green px-3 py-1 rounded-pill"
                    >${meals[index].difficulty}</span
                  >
                  <span class="text-blue bg-blue px-3 py-1 rounded-pill"
                    >${meals[index].culture}</span
                  >
                </div>
                <h2 class="fw-bold h3 py-2 mb-0">${meals[index].title}</h2>
                <p class="text-muted fs-fa-xs ">
                 ${meals[index].decs}
                </p>`;
  ///////////////////////////////////////////////////////////////
  if (meals[index].warning) {
    document.getElementById("worning").className =
      "d-flex align-items-center gap-3 bg-red p-3 rounded-3 border-start border-5 border-danger";
    document.getElementById("worning").innerHTML = `
    <div>
      <i class="fa-solid fa-triangle-exclamation fs-4" style="color: rgb(247, 25, 1)"></i>
    </div>
    <div>
      <p class="mb-0 h6 mb-1 text-red">${meals[index].warning.title}</p>
      <p class="mb-0 text-danger fa-s lh-sm">${meals[index].warning.message}</p>
    </div>`;
  } else {
    document.getElementById("worning").className = "";
    document.getElementById("worning").innerHTML = "";
  }
  /////////////////////////////////////////////////////////////
  var ingredients = "";

  for (var j = 0; j < meals[index].ingredients.length; j++) {
    ingredients += `
       <li class="d-flex gap-3 mb-2">
                        <div
                          class="bg-icon w-25px h-25px rounded-circle d-flex align-items-center justify-content-center text-white"
                        >
                          ${j + 1}
                        </div>
                        <span class="text-muted  mb-1"
                          >${meals[index].ingredients[j]}</span
                        >
                      </li>
    
      `;
  }

  document.getElementById("ingredients").innerHTML = ingredients;

  //////////////////////////////////////////////////////////////////////////
  var instructions = "";

  for (var j = 0; j < meals[index].instructions.length; j++) {
    instructions += `
       
     <li class="d-flex gap-3 mb-4 align-items-center">
                      <div
                        class="w-50px h-50px bg-icon rounded-4 d-flex justify-content-center align-items-center text-white fw-bold align-self-start flex-shrink-0 flex-grow-0 "
                      >
                        ${j + 1}
                      </div>
                      <p class="mb-0">
                       ${meals[index].instructions[j]}
                      </p>
                    </li>


      `;
  }
  document.getElementById("instructions").innerHTML = instructions;

  ////////////////////////////////////////////////////////////////////////////

  var nutrition = "";

  for (var j = 0; j < meals[index].nutrition.length; j++) {
    nutrition += `
        
         <div class="col-md-6">
                      <div
                        class="d-flex justify-content-between bg-gray p-3 rounded-4 align-items-center"
                      >
                        <div class="d-flex gap-2 align-items-center">
                          <div
                            class="w-40px h-40px rounded-2 bg-${meals[index].nutrition[j].color} d-flex justify-content-center align-items-center"
                          >
                            <i class="fa-solid ${meals[index].nutrition[j].icon} text-${meals[index].nutrition[j].color}"></i>
                          </div>
                          <span>${meals[index].nutrition[j].label}</span>
                        </div>
                        <span class="fw-bold h5 mb-0">${meals[index].nutrition[j].value} </span>
                      </div>
                    </div>
        `;
  }

  document.getElementById("nutrition").innerHTML = nutrition;

  ///////////////////////////////////////////////////////////////////////////////////

  var tips = "";

  for (var j = 0; j < meals[index].chefTips.length; j++) {
    tips += `
        
          <div
                    class="d-flex align-items-baseline gap-2 bg-yellow-light p-4 rounded-4 border-orange mb-3 "
                  >
                    <i
                      class="fa-solid fa-circle-check text-yellow-dark fs-5"
                    ></i>
                    <p class="text-muted mb-0 lh-sm fs-xs">
                     ${meals[index].chefTips[j]}
                    </p>
                  </div>
        `;
  }
  document.getElementById("tips").innerHTML = tips;
}

displayMeal(0);

document.getElementById("anotherRecipe").onclick = function () {
  currentIndex++;
  if (currentIndex >= meals.length) {
    currentIndex = 0;
  }
  displayMeal(currentIndex);
};
