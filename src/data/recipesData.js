// src/data/recipesData.js

export const recipesDatabase = [
  {
    id: 1,
    name: "Classic Margherita Pizza",
    cuisine: "Italian",
    difficulty: "Medium",
    cookingTime: 30,
    servings: 4,
    ingredients: [
      "flour", "tomato", "cheese", "basil", "olive oil", "yeast", "salt"
    ],
    substitutions: {
      "flour": ["whole wheat flour", "gluten-free flour"],
      "cheese": ["vegan cheese", "nutritional yeast"]
    },
    steps: [
      "Prepare pizza dough with flour, yeast, salt, and water. Let it rise for 1 hour.",
      "Roll out the dough into a circular shape.",
      "Spread tomato sauce evenly over the base.",
      "Add sliced tomatoes and mozzarella cheese.",
      "Drizzle olive oil and add fresh basil leaves.",
      "Bake at 475°F (245°C) for 12-15 minutes until golden."
    ],
    nutritionalInfo: {
      calories: 280,
      protein: 12,
      carbs: 35,
      fat: 10
    },
    dietaryRestrictions: ["vegetarian"],
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002"
  },
  {
    id: 2,
    name: "Chicken Stir Fry",
    cuisine: "Asian",
    difficulty: "Easy",
    cookingTime: 20,
    servings: 3,
    ingredients: [
      "chicken", "broccoli", "carrot", "soy sauce", "ginger", "garlic", "rice", "oil"
    ],
    substitutions: {
      "chicken": ["tofu", "shrimp", "beef"],
      "soy sauce": ["tamari", "coconut aminos"]
    },
    steps: [
      "Cut chicken into bite-sized pieces and marinate with soy sauce and ginger.",
      "Heat oil in a wok or large pan over high heat.",
      "Add chicken and cook until golden brown, about 5 minutes.",
      "Add chopped vegetables (broccoli, carrots) and stir fry for 3-4 minutes.",
      "Add minced garlic and additional soy sauce.",
      "Serve hot over steamed rice."
    ],
    nutritionalInfo: {
      calories: 320,
      protein: 28,
      carbs: 25,
      fat: 12
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
  },
  {
    id: 3,
    name: "Vegan Buddha Bowl",
    cuisine: "Healthy",
    difficulty: "Easy",
    cookingTime: 25,
    servings: 2,
    ingredients: [
      "quinoa", "chickpea", "avocado", "spinach", "tomato", "lemon", "tahini", "olive oil"
    ],
    substitutions: {
      "quinoa": ["brown rice", "couscous"],
      "chickpea": ["black beans", "lentils"]
    },
    steps: [
      "Cook quinoa according to package instructions.",
      "Roast chickpeas with olive oil and spices at 400°F for 20 minutes.",
      "Prepare tahini dressing with tahini, lemon juice, and water.",
      "Arrange quinoa, roasted chickpeas, fresh spinach, sliced avocado, and tomatoes in a bowl.",
      "Drizzle with tahini dressing and serve."
    ],
    nutritionalInfo: {
      calories: 380,
      protein: 15,
      carbs: 42,
      fat: 18
    },
    dietaryRestrictions: ["vegan", "vegetarian", "gluten-free"],
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
  },
  {
    id: 4,
    name: "Spaghetti Carbonara",
    cuisine: "Italian",
    difficulty: "Medium",
    cookingTime: 25,
    servings: 4,
    ingredients: [
      "spaghetti", "bacon", "egg", "cheese", "garlic", "black pepper", "salt"
    ],
    substitutions: {
      "bacon": ["pancetta", "turkey bacon"],
      "spaghetti": ["fettuccine", "gluten-free pasta"]
    },
    steps: [
      "Cook spaghetti in salted boiling water until al dente.",
      "Fry bacon until crispy, then add minced garlic.",
      "Beat eggs with grated cheese and black pepper.",
      "Drain pasta and immediately mix with bacon.",
      "Remove from heat and quickly stir in egg mixture.",
      "The residual heat will cook the eggs into a creamy sauce."
    ],
    nutritionalInfo: {
      calories: 420,
      protein: 22,
      carbs: 48,
      fat: 16
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3"
  },
  {
    id: 5,
    name: "Greek Salad",
    cuisine: "Mediterranean",
    difficulty: "Easy",
    cookingTime: 10,
    servings: 4,
    ingredients: [
      "tomato", "cucumber", "onion", "olive", "cheese", "olive oil", "lemon", "oregano"
    ],
    substitutions: {
      "cheese": ["vegan feta", "tofu"],
      "olive oil": ["avocado oil"]
    },
    steps: [
      "Chop tomatoes, cucumber, and red onion into bite-sized pieces.",
      "Add Kalamata olives and cubed feta cheese.",
      "Drizzle with olive oil and fresh lemon juice.",
      "Season with oregano, salt, and pepper.",
      "Toss gently and serve immediately."
    ],
    nutritionalInfo: {
      calories: 180,
      protein: 6,
      carbs: 12,
      fat: 14
    },
    dietaryRestrictions: ["vegetarian", "gluten-free"],
    imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
  },
  {
    id: 6,
    name: "Beef Tacos",
    cuisine: "Mexican",
    difficulty: "Easy",
    cookingTime: 20,
    servings: 4,
    ingredients: [
      "beef", "tortilla", "tomato", "lettuce", "cheese", "onion", "avocado", "lime"
    ],
    substitutions: {
      "beef": ["chicken", "fish", "black beans"],
      "tortilla": ["lettuce wraps", "corn tortillas"]
    },
    steps: [
      "Brown ground beef in a pan with diced onions.",
      "Add taco seasoning and cook for 5 minutes.",
      "Warm tortillas in a dry pan or microwave.",
      "Fill tortillas with seasoned beef.",
      "Top with diced tomatoes, shredded lettuce, cheese, and avocado.",
      "Squeeze fresh lime juice over the top and serve."
    ],
    nutritionalInfo: {
      calories: 340,
      protein: 24,
      carbs: 28,
      fat: 16
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b"
  },
  {
    id: 7,
    name: "Mushroom Risotto",
    cuisine: "Italian",
    difficulty: "Hard",
    cookingTime: 40,
    servings: 4,
    ingredients: [
      "rice", "mushroom", "cheese", "white wine", "onion", "garlic", "butter", "broth"
    ],
    substitutions: {
      "white wine": ["vegetable broth", "apple cider vinegar"],
      "butter": ["olive oil", "vegan butter"]
    },
    steps: [
      "Sauté diced onion and garlic in butter until soft.",
      "Add arborio rice and toast for 2 minutes.",
      "Pour in white wine and stir until absorbed.",
      "Add warm broth one ladle at a time, stirring constantly.",
      "In a separate pan, sauté sliced mushrooms until golden.",
      "Once rice is creamy, stir in mushrooms, cheese, and butter.",
      "Season with salt and pepper, serve immediately."
    ],
    nutritionalInfo: {
      calories: 380,
      protein: 10,
      carbs: 54,
      fat: 14
    },
    dietaryRestrictions: ["vegetarian"],
    imageUrl: "https://images.unsplash.com/photo-1476124369491-3852b1c2b90c"
  },
  {
    id: 8,
    name: "Salmon Teriyaki",
    cuisine: "Japanese",
    difficulty: "Medium",
    cookingTime: 25,
    servings: 2,
    ingredients: [
      "salmon", "soy sauce", "ginger", "garlic", "honey", "rice", "sesame", "broccoli"
    ],
    substitutions: {
      "salmon": ["tofu", "chicken", "shrimp"],
      "honey": ["maple syrup", "agave nectar"]
    },
    steps: [
      "Mix soy sauce, honey, minced ginger, and garlic for teriyaki sauce.",
      "Marinate salmon fillets in half the sauce for 15 minutes.",
      "Heat a pan and cook salmon skin-side down for 4-5 minutes.",
      "Flip and cook another 3-4 minutes until done.",
      "Steam broccoli and cook rice separately.",
      "Serve salmon over rice with steamed broccoli.",
      "Drizzle remaining teriyaki sauce and sprinkle sesame seeds."
    ],
    nutritionalInfo: {
      calories: 420,
      protein: 34,
      carbs: 38,
      fat: 14
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1580959375944-2e89b9e7bea6"
  },
  {
    id: 9,
    name: "Vegetable Curry",
    cuisine: "Indian",
    difficulty: "Medium",
    cookingTime: 35,
    servings: 4,
    ingredients: [
      "potato", "carrot", "peas", "coconut milk", "curry powder", "onion", "garlic", "ginger"
    ],
    substitutions: {
      "coconut milk": ["yogurt", "cream"],
      "curry powder": ["garam masala", "individual spices"]
    },
    steps: [
      "Sauté onions, garlic, and ginger in oil until fragrant.",
      "Add curry powder and toast for 1 minute.",
      "Add diced potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and bring to a simmer.",
      "Cook for 20 minutes until vegetables are tender.",
      "Add peas in the last 5 minutes.",
      "Season with salt and serve with rice or naan."
    ],
    nutritionalInfo: {
      calories: 280,
      protein: 6,
      carbs: 36,
      fat: 14
    },
    dietaryRestrictions: ["vegan", "vegetarian", "gluten-free"],
    imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe"
  },
  {
    id: 10,
    name: "Caesar Salad",
    cuisine: "American",
    difficulty: "Easy",
    cookingTime: 15,
    servings: 3,
    ingredients: [
      "lettuce", "chicken", "cheese", "bread", "egg", "lemon", "garlic", "olive oil"
    ],
    substitutions: {
      "chicken": ["shrimp", "tofu", "chickpeas"],
      "bread": ["gluten-free bread croutons"]
    },
    steps: [
      "Grill or bake chicken breast until cooked through, then slice.",
      "Cut bread into cubes and toast with olive oil and garlic for croutons.",
      "Make dressing with egg yolk, lemon juice, garlic, and olive oil.",
      "Tear romaine lettuce into bite-sized pieces.",
      "Toss lettuce with Caesar dressing.",
      "Top with sliced chicken, croutons, and shaved parmesan cheese."
    ],
    nutritionalInfo: {
      calories: 340,
      protein: 26,
      carbs: 18,
      fat: 20
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1"
  },
  {
    id: 11,
    name: "Pad Thai",
    cuisine: "Thai",
    difficulty: "Medium",
    cookingTime: 30,
    servings: 3,
    ingredients: [
      "rice noodle", "shrimp", "egg", "peanut", "lime", "bean sprout", "garlic", "soy sauce"
    ],
    substitutions: {
      "shrimp": ["chicken", "tofu"],
      "peanut": ["cashew", "almond"]
    },
    steps: [
      "Soak rice noodles in warm water for 20 minutes, then drain.",
      "Heat oil in a wok and scramble eggs, set aside.",
      "Cook shrimp until pink, about 3 minutes.",
      "Add garlic and cook until fragrant.",
      "Add noodles, soy sauce, and tamarind paste.",
      "Toss everything together with bean sprouts.",
      "Serve with lime wedges, crushed peanuts, and cilantro."
    ],
    nutritionalInfo: {
      calories: 380,
      protein: 22,
      carbs: 46,
      fat: 12
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1559314809-0d155014e29e"
  },
  {
    id: 12,
    name: "Caprese Salad",
    cuisine: "Italian",
    difficulty: "Easy",
    cookingTime: 10,
    servings: 2,
    ingredients: [
      "tomato", "cheese", "basil", "olive oil", "balsamic vinegar", "salt"
    ],
    substitutions: {
      "cheese": ["vegan mozzarella", "burrata"],
      "balsamic vinegar": ["balsamic glaze", "red wine vinegar"]
    },
    steps: [
      "Slice fresh tomatoes and mozzarella into 1/4 inch rounds.",
      "Arrange alternating slices of tomato and mozzarella on a plate.",
      "Tuck fresh basil leaves between slices.",
      "Drizzle with olive oil and balsamic vinegar.",
      "Season with salt and freshly cracked black pepper.",
      "Serve immediately at room temperature."
    ],
    nutritionalInfo: {
      calories: 220,
      protein: 12,
      carbs: 8,
      fat: 16
    },
    dietaryRestrictions: ["vegetarian", "gluten-free"],
    imageUrl: "https://images.unsplash.com/photo-1592417817038-d13a706b0d4c"
  },
  {
    id: 13,
    name: "Chicken Alfredo Pasta",
    cuisine: "Italian",
    difficulty: "Medium",
    cookingTime: 30,
    servings: 4,
    ingredients: [
      "pasta", "chicken", "cream", "cheese", "garlic", "butter", "parsley"
    ],
    substitutions: {
      "cream": ["half and half", "cashew cream"],
      "pasta": ["zucchini noodles", "gluten-free pasta"]
    },
    steps: [
      "Cook fettuccine pasta according to package instructions.",
      "Season and cook chicken breast, then slice into strips.",
      "In a pan, melt butter and sauté minced garlic.",
      "Add heavy cream and bring to a gentle simmer.",
      "Stir in grated parmesan cheese until smooth.",
      "Add cooked pasta and chicken to the sauce.",
      "Toss to coat, garnish with parsley and serve."
    ],
    nutritionalInfo: {
      calories: 520,
      protein: 32,
      carbs: 44,
      fat: 24
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a"
  },
  {
    id: 14,
    name: "Lentil Soup",
    cuisine: "Mediterranean",
    difficulty: "Easy",
    cookingTime: 45,
    servings: 6,
    ingredients: [
      "lentil", "carrot", "onion", "garlic", "tomato", "vegetable broth", "cumin", "spinach"
    ],
    substitutions: {
      "lentil": ["split peas", "beans"],
      "vegetable broth": ["chicken broth", "water with bouillon"]
    },
    steps: [
      "Sauté diced onions, carrots, and garlic in olive oil.",
      "Add cumin and cook for 1 minute until fragrant.",
      "Add rinsed lentils, diced tomatoes, and vegetable broth.",
      "Bring to a boil, then reduce heat and simmer for 30 minutes.",
      "Add chopped spinach in the last 5 minutes.",
      "Season with salt, pepper, and lemon juice.",
      "Serve hot with crusty bread."
    ],
    nutritionalInfo: {
      calories: 240,
      protein: 14,
      carbs: 38,
      fat: 4
    },
    dietaryRestrictions: ["vegan", "vegetarian", "gluten-free"],
    imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd"
  },
  {
    id: 15,
    name: "Beef Burgers",
    cuisine: "American",
    difficulty: "Easy",
    cookingTime: 20,
    servings: 4,
    ingredients: [
      "beef", "buns", "lettuce", "tomato", "onion", "cheese", "pickle", "ketchup"
    ],
    substitutions: {
      "beef": ["turkey", "black bean patty", "veggie burger"],
      "buns": ["lettuce wraps", "gluten-free buns"]
    },
    steps: [
      "Form ground beef into 4 patties, season with salt and pepper.",
      "Heat a grill or pan over medium-high heat.",
      "Cook burgers for 4-5 minutes per side for medium doneness.",
      "Add cheese slices in the last minute to melt.",
      "Toast burger buns lightly.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and condiments.",
      "Serve hot with fries or salad."
    ],
    nutritionalInfo: {
      calories: 480,
      protein: 32,
      carbs: 36,
      fat: 22
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },
  {
    id: 16,
    name: "Shrimp Scampi",
    cuisine: "Italian",
    difficulty: "Easy",
    cookingTime: 20,
    servings: 3,
    ingredients: [
      "shrimp", "garlic", "butter", "white wine", "lemon", "pasta", "parsley", "red pepper flakes"
    ],
    substitutions: {
      "shrimp": ["chicken", "scallops"],
      "white wine": ["chicken broth", "vegetable broth"]
    },
    steps: [
      "Cook linguine pasta according to package instructions.",
      "Heat butter and olive oil in a large pan.",
      "Add minced garlic and red pepper flakes, cook for 30 seconds.",
      "Add shrimp and cook until pink, about 2-3 minutes per side.",
      "Pour in white wine and lemon juice, simmer for 2 minutes.",
      "Toss cooked pasta with the shrimp and sauce.",
      "Garnish with fresh parsley and serve immediately."
    ],
    nutritionalInfo: {
      calories: 380,
      protein: 26,
      carbs: 42,
      fat: 12
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1633964913295-ceb43826edf2"
  },
  {
    id: 17,
    name: "Veggie Pizza",
    cuisine: "Italian",
    difficulty: "Medium",
    cookingTime: 35,
    servings: 4,
    ingredients: [
      "flour", "tomato", "cheese", "bell pepper", "mushroom", "onion", "olive", "basil"
    ],
    substitutions: {
      "flour": ["cauliflower crust", "gluten-free flour"],
      "cheese": ["vegan cheese", "nutritional yeast"]
    },
    steps: [
      "Prepare pizza dough and let it rise for 1 hour.",
      "Roll out dough into desired shape and thickness.",
      "Spread tomato sauce evenly on the base.",
      "Add shredded mozzarella cheese.",
      "Top with sliced bell peppers, mushrooms, onions, and olives.",
      "Drizzle with olive oil and add fresh basil.",
      "Bake at 475°F for 15-18 minutes until crust is golden."
    ],
    nutritionalInfo: {
      calories: 320,
      protein: 14,
      carbs: 42,
      fat: 12
    },
    dietaryRestrictions: ["vegetarian"],
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
  },
  {
    id: 18,
    name: "Smoothie Bowl",
    cuisine: "Healthy",
    difficulty: "Easy",
    cookingTime: 10,
    servings: 1,
    ingredients: [
      "banana", "berry", "yogurt", "granola", "honey", "almond", "chia seed"
    ],
    substitutions: {
      "yogurt": ["coconut yogurt", "almond milk"],
      "honey": ["maple syrup", "agave"]
    },
    steps: [
      "Blend frozen bananas and berries with yogurt until smooth and thick.",
      "Pour into a bowl.",
      "Top with granola, sliced almonds, chia seeds, and fresh berries.",
      "Drizzle with honey.",
      "Serve immediately."
    ],
    nutritionalInfo: {
      calories: 320,
      protein: 10,
      carbs: 54,
      fat: 8
    },
    dietaryRestrictions: ["vegetarian"],
    imageUrl: "https://images.unsplash.com/photo-1590301157890-4810ed352733"
  },
  {
    id: 19,
    name: "Fish and Chips",
    cuisine: "British",
    difficulty: "Medium",
    cookingTime: 30,
    servings: 3,
    ingredients: [
      "fish", "potato", "flour", "beer", "lemon", "peas", "oil", "salt"
    ],
    substitutions: {
      "beer": ["sparkling water", "club soda"],
      "fish": ["tofu", "halloumi"]
    },
    steps: [
      "Cut potatoes into thick strips and soak in cold water.",
      "Make batter with flour, beer, and salt.",
      "Pat fish dry and coat in batter.",
      "Heat oil to 350°F and fry fish until golden, about 5-6 minutes.",
      "Dry potatoes and fry until crispy and golden.",
      "Serve fish and chips with mushy peas, lemon wedges, and tartar sauce."
    ],
    nutritionalInfo: {
      calories: 520,
      protein: 28,
      carbs: 58,
      fat: 20
    },
    dietaryRestrictions: [],
    imageUrl: "https://images.unsplash.com/photo-1579208575657-c595a05383b7"
  },
  {
    id: 20,
    name: "Falafel Wrap",
    cuisine: "Middle Eastern",
    difficulty: "Medium",
    cookingTime: 35,
    servings: 4,
    ingredients: [
      "chickpea", "onion", "garlic", "parsley", "cumin", "pita", "tahini", "tomato"
    ],
    substitutions: {
      "pita": ["lettuce wrap", "gluten-free wrap"],
      "tahini": ["hummus", "yogurt sauce"]
    },
    steps: [
      "Blend chickpeas, onion, garlic, parsley, and cumin into a paste.",
      "Form mixture into small balls or patties.",
      "Fry in oil until golden and crispy, about 3-4 minutes per side.",
      "Warm pita bread.",
      "Spread tahini sauce on pita.",
      "Add falafel, diced tomatoes, cucumber, and lettuce.",
      "Roll up and serve with extra tahini sauce."
    ],
    nutritionalInfo: {
      calories: 380,
      protein: 14,
      carbs: 52,
      fat: 14
    },
    dietaryRestrictions: ["vegan", "vegetarian"],
    imageUrl: "https://images.unsplash.com/photo-1593000283822-26b5fc4d58d0"
  },
  {
    id: 21,
    name: "Tom Yum Soup",
    cuisine: "Thai",
    difficulty: "Medium",
    cookingTime: 30,
    servings: 4,
    ingredients: [
      "shrimp", "mushroom", "lemongrass", "lime", "chili", "tomato", "broth", "fish sauce"
    ],
    substitutions: {
      "shrimp": ["chicken", "tofu"],
      "fish sauce": ["soy sauce", "tamari"]
    },
    steps: [
      "Bring broth to a boil with lemongrass, lime leaves, and galangal.",
      "Add sliced mushrooms and cherry tomatoes.",
      "Simmer for 10 minutes.",
      "Add shrimp and cook until pink, about 3-4 minutes.",
      "Season with fish sauce, lime juice, and chili paste.",
      "Remove lemongrass stalks before serving.",
      "Garnish with cilantro and serve hot."
    ],
    nutritionalInfo: {
      calories: 140,
      protein: 18,
      carbs: 12,
      fat: 2
    },
    dietaryRestrictions: ["gluten-free"],
    imageUrl: "https://images.unsplash.com/photo-1567876534908-017cb8857227"
  }
];