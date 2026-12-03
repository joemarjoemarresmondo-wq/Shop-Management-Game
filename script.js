const menu = [
  {
    id: "coffee",
    name: "Coffee",
    emoji: "☕",
    station: "☕",
    steps: [
      { title: "Add coffee beans", action: "Grind beans", emoji: "🫘" },
      { title: "Pour in milk", action: "Add milk", emoji: "🥛" },
      { title: "Brew the coffee", action: "Brew coffee", emoji: "☕" },
    ],
    price: 7,
    secondsPerUnit: 4,
    recipe: { beans: 2, milk: 1 },
  },
  {
    id: "espresso",
    name: "Espresso",
    emoji: "☕",
    station: "☕",
    steps: [
      { title: "Measure coffee beans", action: "Measure beans", emoji: "🫘" },
      { title: "Grind the beans", action: "Grind beans", emoji: "🫘" },
      {
        title: "Pull a rich espresso shot",
        action: "Pull espresso",
        emoji: "☕",
      },
    ],
    price: 7,
    secondsPerUnit: 4,
    recipe: { beans: 2 },
  },
  {
    id: "double-espresso",
    name: "Double Espresso",
    emoji: "☕",
    station: "☕",
    steps: [
      {
        title: "Measure extra coffee beans",
        action: "Measure beans",
        emoji: "🫘",
      },
      { title: "Grind the beans", action: "Grind beans", emoji: "🫘" },
      { title: "Add a little sugar", action: "Sweeten espresso", emoji: "☕" },
    ],
    price: 9,
    secondsPerUnit: 5,
    recipe: { beans: 3, sugar: 1 },
  },
  {
    id: "latte",
    name: "Latte",
    emoji: "☕",
    station: "☕",
    steps: [
      { title: "Grind fresh coffee beans", action: "Grind beans", emoji: "🫘" },
      { title: "Steam the milk", action: "Steam milk", emoji: "🥛" },
      {
        title: "Add vanilla syrup and pour",
        action: "Finish the latte",
        emoji: "☕",
      },
    ],
    price: 12,
    secondsPerUnit: 5,
    recipe: { beans: 2, milk: 2, vanillaSyrup: 1 },
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    emoji: "☕",
    station: "☕",
    steps: [
      { title: "Grind fresh coffee beans", action: "Grind beans", emoji: "🫘" },
      { title: "Steam the milk", action: "Steam milk", emoji: "🥛" },
      {
        title: "Top with foam and cinnamon",
        action: "Finish cappuccino",
        emoji: "☕",
      },
      { title: "Add whipped cream", action: "Add cream", emoji: "🥛" },
    ],
    price: 14,
    secondsPerUnit: 5,
    recipe: { beans: 3, milk: 1, cinnamon: 1, whippedCream: 1 },
  },
  {
    id: "macchiato",
    name: "Macchiato",
    emoji: "☕",
    station: "☕",
    steps: [
      { title: "Grind fresh coffee beans", action: "Grind beans", emoji: "🫘" },
      {
        title: "Brew a strong coffee shot",
        action: "Brew coffee",
        emoji: "☕",
      },
      {
        title: "Add steamed milk and caramel",
        action: "Finish macchiato",
        emoji: "🥛",
      },
    ],
    price: 14,
    secondsPerUnit: 5,
    recipe: { beans: 3, milk: 1, caramelSyrup: 1 },
  },
  {
    id: "sandwich",
    name: "Sandwich",
    emoji: "🥪",
    station: "🍳",
    steps: [
      { title: "Place bread on the pan", action: "Add bread", emoji: "🍞" },
      { title: "Add ham and cheese", action: "Add filling", emoji: "🥓🧀" },
      { title: "Flip the sandwich", action: "Flip sandwich", emoji: "🥪" },
    ],
    price: 9,
    secondsPerUnit: 7,
    recipe: { bread: 2, ham: 1, cheese: 1 },
  },
  {
    id: "juice",
    name: "Orange juice",
    emoji: "🍊",
    station: "🥤",
    steps: [
      { title: "Slice the oranges", action: "Add oranges", emoji: "🍊" },
      { title: "Add ice", action: "Add ice", emoji: "🧊" },
      { title: "Blend the juice", action: "Blend juice", emoji: "🥤" },
    ],
    price: 5,
    secondsPerUnit: 6,
    recipe: { oranges: 2, ice: 1 },
  },
  {
    id: "orange-splash",
    name: "Orange Splash",
    emoji: "🍊",
    station: "🥤",
    steps: [
      { title: "Slice fresh oranges", action: "Slice oranges", emoji: "🍊" },
      { title: "Add a little ice", action: "Add ice", emoji: "🧊" },
      { title: "Blend with fresh mint", action: "Blend juice", emoji: "🥤" },
    ],
    price: 7,
    secondsPerUnit: 5,
    recipe: { oranges: 3, ice: 1, mintLeaves: 1 },
  },
  {
    id: "orange-slush",
    name: "Orange Slush",
    emoji: "🍊",
    station: "🥤",
    steps: [
      { title: "Slice fresh oranges", action: "Slice oranges", emoji: "🍊" },
      { title: "Add extra ice", action: "Add ice", emoji: "🧊" },
      {
        title: "Add fruit syrup and blend",
        action: "Make a slush",
        emoji: "🥤",
      },
    ],
    price: 10,
    secondsPerUnit: 5,
    recipe: { oranges: 3, ice: 2, fruitSyrup: 1 },
  },
  {
    id: "citrus-cooler",
    name: "Citrus Cooler",
    emoji: "🍊",
    station: "🥤",
    steps: [
      { title: "Slice oranges and lemon", action: "Slice fruit", emoji: "🍊" },
      { title: "Add ice and mint", action: "Add fresh garnish", emoji: "🧊" },
      {
        title: "Press and serve the juice",
        action: "Finish the cooler",
        emoji: "🥤",
      },
    ],
    price: 11,
    secondsPerUnit: 6,
    recipe: { oranges: 4, ice: 1, lemons: 1, mintLeaves: 1 },
  },
  {
    id: "frosty-orange-juice",
    name: "Frosty Orange Juice",
    emoji: "🍊",
    station: "🥤",
    steps: [
      { title: "Slice fresh oranges", action: "Slice oranges", emoji: "🍊" },
      { title: "Fill with crushed ice", action: "Add ice", emoji: "🧊" },
      { title: "Blend with creamy yogurt", action: "Blend juice", emoji: "🥤" },
    ],
    price: 10,
    secondsPerUnit: 6,
    recipe: { oranges: 2, ice: 3, yogurt: 1 },
  },
  {
    id: "fresh-orange-juice",
    name: "Honey Orange Juice",
    emoji: "🍊",
    station: "🥤",
    steps: [
      { title: "Slice extra oranges", action: "Slice oranges", emoji: "🍊" },
      { title: "Drizzle in honey", action: "Add honey", emoji: "🍯" },
      { title: "Blend fresh orange juice", action: "Blend juice", emoji: "🥤" },
    ],
    price: 9,
    secondsPerUnit: 6,
    recipe: { oranges: 4, honey: 1 },
  },
  {
    id: "snacks",
    name: "Snack pack",
    emoji: "🍿",
    station: "🍳",
    steps: [
      { title: "Add potatoes to the pan", action: "Add potatoes", emoji: "🥔" },
      { title: "Pour in cooking oil", action: "Add oil", emoji: "🫒" },
      { title: "Fry until crispy", action: "Fry snack", emoji: "🍿" },
    ],
    price: 4,
    secondsPerUnit: 5,
    recipe: { potatoes: 2, oil: 1 },
  },
  {
    id: "cheese-pizza",
    shopType: "pizza",
    name: "Cheese Pizza",
    emoji: "🍕",
    station: "🔥",
    steps: [
      { title: "Spread sauce on the dough", action: "Add sauce", emoji: "🍅" },
      { title: "Add cheese and bake", action: "Bake pizza", emoji: "🧀" },
    ],
    price: 18,
    secondsPerUnit: 6,
    recipe: { pizzaDough: 1, tomatoSauce: 1, mozzarella: 2, pizzaBox: 1 },
  },
  {
    id: "pepperoni-pizza",
    shopType: "pizza",
    name: "Pepperoni Pizza",
    emoji: "🍕",
    station: "🔥",
    steps: [
      { title: "Spread sauce and cheese", action: "Add toppings", emoji: "🧀" },
      { title: "Add pepperoni and bake", action: "Bake pizza", emoji: "🍕" },
    ],
    price: 22,
    secondsPerUnit: 7,
    recipe: {
      pizzaDough: 1,
      tomatoSauce: 1,
      mozzarella: 2,
      pepperoni: 1,
      pizzaBox: 1,
    },
  },
  {
    id: "veggie-pizza",
    shopType: "pizza",
    name: "Garden Veggie Pizza",
    emoji: "🍕",
    station: "🔥",
    steps: [
      { title: "Spread sauce and cheese", action: "Add toppings", emoji: "🧀" },
      { title: "Add vegetables and bake", action: "Bake pizza", emoji: "🍕" },
    ],
    price: 24,
    secondsPerUnit: 7,
    recipe: {
      pizzaDough: 1,
      tomatoSauce: 1,
      mozzarella: 2,
      bellPepper: 1,
      mushrooms: 1,
      olives: 1,
      pizzaBox: 1,
    },
  },
  {
    id: "bbq-chicken-pizza",
    shopType: "pizza",
    name: "BBQ Chicken Pizza",
    emoji: "🍕",
    station: "🔥",
    steps: [
      {
        title: "Spread BBQ sauce on the dough",
        action: "Add sauce",
        emoji: "🍯",
      },
      { title: "Add chicken and bake", action: "Bake pizza", emoji: "🍕" },
    ],
    price: 26,
    secondsPerUnit: 8,
    recipe: {
      pizzaDough: 1,
      bbqSauce: 1,
      mozzarella: 1,
      chicken: 1,
      pizzaBox: 1,
    },
  },
  {
    id: "supreme-pizza",
    shopType: "pizza",
    name: "Supreme Pizza",
    emoji: "🍕",
    station: "🔥",
    steps: [
      { title: "Spread sauce and cheese", action: "Add toppings", emoji: "🧀" },
      {
        title: "Add supreme toppings and bake",
        action: "Bake pizza",
        emoji: "🍕",
      },
    ],
    price: 29,
    secondsPerUnit: 9,
    recipe: {
      pizzaDough: 1,
      tomatoSauce: 1,
      mozzarella: 2,
      pepperoni: 1,
      bellPepper: 1,
      mushrooms: 1,
      olives: 1,
      pizzaBox: 1,
    },
  },
  {
    id: "smartphone",
    shopType: "electronics",
    name: "Smartphone",
    emoji: "📱",
    station: "📦",
    steps: [
      { title: "Inspect the smartphone", action: "Inspect item", emoji: "📱" },
      { title: "Pack it safely", action: "Pack order", emoji: "📦" },
    ],
    price: 550,
    secondsPerUnit: 4,
    recipe: { smartphoneStock: 1 },
  },
  {
    id: "tablet",
    shopType: "electronics",
    name: "Tablet",
    emoji: "📱",
    station: "📦",
    steps: [
      { title: "Check the tablet", action: "Inspect item", emoji: "📱" },
      { title: "Pack it safely", action: "Pack order", emoji: "📦" },
    ],
    price: 350,
    secondsPerUnit: 4,
    recipe: { tabletStock: 1 },
  },
  {
    id: "laptop",
    shopType: "electronics",
    name: "Laptop",
    emoji: "💻",
    station: "📦",
    steps: [
      { title: "Test the laptop", action: "Test item", emoji: "💻" },
      { title: "Pack it safely", action: "Pack order", emoji: "📦" },
    ],
    price: 1100,
    secondsPerUnit: 5,
    recipe: { laptopStock: 1 },
  },
  {
    id: "headphones",
    shopType: "electronics",
    name: "Wireless Headphones",
    emoji: "🎧",
    station: "📦",
    steps: [
      { title: "Test the headphones", action: "Test item", emoji: "🎧" },
      { title: "Pack them safely", action: "Pack order", emoji: "📦" },
    ],
    price: 85,
    secondsPerUnit: 3,
    recipe: { headphoneStock: 1 },
  },
  {
    id: "game-console",
    shopType: "electronics",
    name: "Game Console",
    emoji: "🎮",
    station: "📦",
    steps: [
      { title: "Check the console", action: "Inspect item", emoji: "🎮" },
      { title: "Pack it safely", action: "Pack order", emoji: "📦" },
    ],
    price: 480,
    secondsPerUnit: 4,
    recipe: { consoleStock: 1 },
  },
  {
    id: "smartwatch",
    shopType: "electronics",
    name: "Smartwatch",
    emoji: "⌚",
    station: "📦",
    steps: [
      { title: "Test the smartwatch", action: "Test item", emoji: "⌚" },
      { title: "Pack it safely", action: "Pack order", emoji: "📦" },
    ],
    price: 195,
    secondsPerUnit: 3,
    recipe: { smartwatchStock: 1 },
  },
  {
    id: "mocha",
    expansionLevel: 1,
    name: "Mocha",
    emoji: "🍫",
    station: "☕",
    steps: [
      { title: "Grind the coffee beans", action: "Grind beans", emoji: "🫘" },
      {
        title: "Add cocoa and steamed milk",
        action: "Mix the mocha",
        emoji: "🍫",
      },
      { title: "Brew and serve", action: "Serve mocha", emoji: "☕" },
    ],
    price: 15,
    secondsPerUnit: 6,
    recipe: { beans: 2, milk: 1, cocoaPowder: 1 },
  },
  {
    id: "berry-smoothie",
    expansionLevel: 2,
    name: "Berry Smoothie",
    emoji: "🫐",
    station: "🥤",
    steps: [
      { title: "Add mixed berries", action: "Add berries", emoji: "🫐" },
      {
        title: "Add yogurt and ice",
        action: "Add yogurt and ice",
        emoji: "🧊",
      },
      { title: "Blend the smoothie", action: "Blend smoothie", emoji: "🥤" },
    ],
    price: 14,
    secondsPerUnit: 7,
    recipe: { mixedBerries: 2, yogurt: 1, ice: 1 },
  },
  {
    id: "cinnamon-roll",
    expansionLevel: 3,
    name: "Cinnamon Roll",
    emoji: "🥐",
    station: "🍳",
    steps: [
      {
        title: "Prepare the pastry dough",
        action: "Prepare dough",
        emoji: "🥐",
      },
      { title: "Add cinnamon", action: "Add cinnamon", emoji: "🧂" },
      { title: "Bake the cinnamon roll", action: "Bake pastry", emoji: "🥐" },
    ],
    price: 12,
    secondsPerUnit: 7,
    recipe: { pastryDough: 1, cinnamon: 1 },
  },
  {
    id: "strawberry-milkshake",
    expansionLevel: 4,
    name: "Strawberry Milkshake",
    emoji: "🍓",
    station: "🥤",
    steps: [
      { title: "Pour in fresh milk", action: "Add milk", emoji: "🥛" },
      {
        title: "Add strawberry syrup and ice",
        action: "Add strawberry",
        emoji: "🍓",
      },
      { title: "Blend the milkshake", action: "Blend milkshake", emoji: "🥤" },
    ],
    price: 16,
    secondsPerUnit: 7,
    recipe: { milk: 2, strawberrySyrup: 1, ice: 1 },
  },
  {
    id: "chocolate-cookie",
    expansionLevel: 5,
    name: "Chocolate Cookie",
    emoji: "🍪",
    station: "🍳",
    steps: [
      { title: "Shape the cookie dough", action: "Shape cookie", emoji: "🍪" },
      { title: "Add cocoa and bake", action: "Bake cookie", emoji: "🍫" },
    ],
    price: 8,
    secondsPerUnit: 5,
    recipe: { cookieDough: 1, cocoaPowder: 1 },
  },
  {
    id: "salted-caramel-latte",
    expansionLevel: 6,
    name: "Salted Caramel Latte",
    emoji: "☕",
    station: "☕",
    steps: [
      { title: "Grind the coffee beans", action: "Grind beans", emoji: "🫘" },
      { title: "Steam the milk", action: "Steam milk", emoji: "🥛" },
      {
        title: "Add salted caramel and serve",
        action: "Finish latte",
        emoji: "☕",
      },
    ],
    price: 22,
    secondsPerUnit: 6,
    recipe: { beans: 2, milk: 2, saltedCaramelSyrup: 1 },
  },
  {
    id: "mango-smoothie",
    expansionLevel: 7,
    name: "Mango Smoothie",
    emoji: "🥭",
    station: "🥤",
    steps: [
      { title: "Add mango puree", action: "Add mango", emoji: "🥭" },
      { title: "Add yogurt and ice", action: "Add yogurt", emoji: "🧊" },
      { title: "Blend the smoothie", action: "Blend smoothie", emoji: "🥤" },
    ],
    price: 28,
    secondsPerUnit: 7,
    recipe: { mangoPuree: 2, yogurt: 1, ice: 1 },
  },
  {
    id: "blueberry-muffin",
    expansionLevel: 8,
    name: "Blueberry Muffin",
    emoji: "🧁",
    station: "🍳",
    steps: [
      {
        title: "Pour the muffin batter",
        action: "Fill muffin tray",
        emoji: "🧁",
      },
      { title: "Add berries and bake", action: "Bake muffin", emoji: "🫐" },
    ],
    price: 20,
    secondsPerUnit: 7,
    recipe: { muffinBatter: 1, mixedBerries: 1 },
  },
  {
    id: "iced-matcha-latte",
    expansionLevel: 9,
    name: "Iced Matcha Latte",
    emoji: "🍵",
    station: "🥤",
    steps: [
      { title: "Whisk the matcha powder", action: "Whisk matcha", emoji: "🍵" },
      {
        title: "Pour in milk and ice",
        action: "Add milk and ice",
        emoji: "🧊",
      },
      { title: "Finish the matcha latte", action: "Serve matcha", emoji: "🥤" },
    ],
    price: 19,
    secondsPerUnit: 6,
    recipe: { matchaPowder: 1, milk: 1, ice: 1 },
  },
  {
    id: "lemonade",
    expansionLevel: 10,
    name: "Fresh Lemonade",
    emoji: "🍋",
    station: "🥤",
    steps: [
      { title: "Mix the lemon concentrate", action: "Mix lemon", emoji: "🍋" },
      { title: "Add sugar and ice", action: "Add ice", emoji: "🧊" },
      { title: "Shake and serve", action: "Serve lemonade", emoji: "🥤" },
    ],
    price: 13,
    secondsPerUnit: 5,
    recipe: { lemonadeConcentrate: 1, sugar: 1, ice: 1 },
  },
  {
    id: "apple-turnover",
    expansionLevel: 11,
    name: "Apple Turnover",
    emoji: "🥧",
    station: "🍳",
    steps: [
      {
        title: "Fill the pastry dough",
        action: "Add apple filling",
        emoji: "🍎",
      },
      { title: "Fold and bake", action: "Bake turnover", emoji: "🥧" },
    ],
    price: 18,
    secondsPerUnit: 7,
    recipe: { appleFilling: 1, pastryDough: 1 },
  },
  {
    id: "chai-latte",
    expansionLevel: 12,
    name: "Chai Latte",
    emoji: "☕",
    station: "☕",
    steps: [
      { title: "Brew the chai spices", action: "Brew chai", emoji: "🫖" },
      { title: "Steam and pour the milk", action: "Steam milk", emoji: "🥛" },
      { title: "Serve the chai latte", action: "Serve chai", emoji: "☕" },
    ],
    price: 18,
    secondsPerUnit: 6,
    recipe: { chaiSpice: 1, milk: 1, sugar: 1 },
  },
  {
    id: "glazed-donut",
    expansionLevel: 13,
    name: "Glazed Donut",
    emoji: "🍩",
    station: "🍳",
    steps: [
      { title: "Shape the donut dough", action: "Shape donut", emoji: "🍩" },
      { title: "Fry and glaze the donut", action: "Glaze donut", emoji: "🍩" },
    ],
    price: 13,
    secondsPerUnit: 6,
    recipe: { donutDough: 1, sugar: 1 },
  },
  {
    id: "peanut-butter-toast",
    expansionLevel: 14,
    name: "Peanut Butter Toast",
    emoji: "🍞",
    station: "🍳",
    steps: [
      {
        title: "Toast two slices of bread",
        action: "Toast bread",
        emoji: "🍞",
      },
      {
        title: "Spread the peanut butter",
        action: "Spread peanut butter",
        emoji: "🥜",
      },
    ],
    price: 16,
    secondsPerUnit: 5,
    recipe: { bread: 2, peanutButter: 1 },
  },
  {
    id: "pineapple-cooler",
    expansionLevel: 15,
    name: "Pineapple Cooler",
    emoji: "🍍",
    station: "🥤",
    steps: [
      { title: "Add pineapple chunks", action: "Add pineapple", emoji: "🍍" },
      { title: "Add syrup and ice", action: "Add ice", emoji: "🧊" },
      { title: "Blend and serve", action: "Serve cooler", emoji: "🥤" },
    ],
    price: 28,
    secondsPerUnit: 6,
    recipe: { pineappleChunks: 2, fruitSyrup: 1, ice: 1 },
  },
  {
    id: "red-velvet-cupcake",
    expansionLevel: 16,
    name: "Red Velvet Cupcake",
    emoji: "🧁",
    station: "🍳",
    steps: [
      {
        title: "Pour the red velvet mix",
        action: "Fill cupcake tray",
        emoji: "🧁",
      },
      { title: "Bake and add cream", action: "Finish cupcake", emoji: "🍰" },
    ],
    price: 19,
    secondsPerUnit: 7,
    recipe: { redVelvetMix: 1, whippedCream: 1 },
  },
  {
    id: "marshmallow-hot-chocolate",
    expansionLevel: 17,
    name: "Marshmallow Hot Chocolate",
    emoji: "☕",
    station: "☕",
    steps: [
      {
        title: "Mix cocoa into the milk",
        action: "Mix hot chocolate",
        emoji: "🍫",
      },
      {
        title: "Warm and add marshmallows",
        action: "Add marshmallows",
        emoji: "☁️",
      },
    ],
    price: 28,
    secondsPerUnit: 6,
    recipe: { cocoaPowder: 1, milk: 1, marshmallows: 2 },
  },
  {
    id: "strawberry-tart",
    expansionLevel: 18,
    name: "Strawberry Tart",
    emoji: "🥧",
    station: "🍳",
    steps: [
      { title: "Bake the tart shell", action: "Bake tart shell", emoji: "🥧" },
      {
        title: "Add strawberry filling",
        action: "Add strawberries",
        emoji: "🍓",
      },
    ],
    price: 20,
    secondsPerUnit: 8,
    recipe: { tartShell: 1, strawberrySyrup: 1 },
  },
  {
    id: "caramel-popcorn",
    expansionLevel: 19,
    name: "Caramel Popcorn",
    emoji: "🍿",
    station: "🍳",
    steps: [
      { title: "Pop the popcorn kernels", action: "Pop kernels", emoji: "🍿" },
      { title: "Coat with caramel", action: "Add caramel", emoji: "🍯" },
    ],
    price: 16,
    secondsPerUnit: 5,
    recipe: { popcornKernels: 1, caramelSyrup: 1 },
  },
  {
    id: "green-tea-frappe",
    expansionLevel: 20,
    name: "Green Tea Frappe",
    emoji: "🍵",
    station: "🥤",
    steps: [
      { title: "Add green tea powder", action: "Add tea powder", emoji: "🍵" },
      { title: "Add milk and ice", action: "Add milk and ice", emoji: "🧊" },
      { title: "Blend the frappe", action: "Blend frappe", emoji: "🥤" },
    ],
    price: 21,
    secondsPerUnit: 7,
    recipe: { greenTeaPowder: 1, milk: 1, ice: 1 },
  },
  {
    id: "banana-bread",
    expansionLevel: 21,
    name: "Banana Bread",
    emoji: "🍞",
    station: "🍳",
    steps: [
      {
        title: "Mash the bananas into dough",
        action: "Mash bananas",
        emoji: "🍌",
      },
      { title: "Bake the banana bread", action: "Bake bread", emoji: "🍞" },
    ],
    price: 22,
    secondsPerUnit: 7,
    recipe: { banana: 2, pastryDough: 1 },
  },
  {
    id: "smores-cookie",
    expansionLevel: 22,
    name: "S'mores Cookie",
    emoji: "🍪",
    station: "🍳",
    steps: [
      { title: "Shape the cookie dough", action: "Shape cookie", emoji: "🍪" },
      {
        title: "Add s'mores filling and bake",
        action: "Bake cookie",
        emoji: "🔥",
      },
    ],
    price: 21,
    secondsPerUnit: 6,
    recipe: { cookieDough: 1, smoresKit: 1 },
  },
  {
    id: "peach-iced-tea",
    expansionLevel: 23,
    name: "Peach Iced Tea",
    emoji: "🍑",
    station: "🥤",
    steps: [
      { title: "Brew the tea", action: "Brew tea", emoji: "🫖" },
      { title: "Add peach nectar and ice", action: "Add peach", emoji: "🍑" },
      { title: "Shake and serve", action: "Serve iced tea", emoji: "🥤" },
    ],
    price: 16,
    secondsPerUnit: 6,
    recipe: { peachNectar: 1, ice: 1, sugar: 1 },
  },
  {
    id: "cinnamon-churros",
    expansionLevel: 24,
    name: "Cinnamon Churros",
    emoji: "🥨",
    station: "🍳",
    steps: [
      { title: "Pipe the churro dough", action: "Shape churros", emoji: "🥨" },
      {
        title: "Fry and dust with cinnamon",
        action: "Finish churros",
        emoji: "🧂",
      },
    ],
    price: 17,
    secondsPerUnit: 6,
    recipe: { churroDough: 1, cinnamon: 1 },
  },
  {
    id: "chocolate-waffle",
    expansionLevel: 25,
    name: "Chocolate Waffle",
    emoji: "🧇",
    station: "🍳",
    steps: [
      {
        title: "Pour the waffle batter",
        action: "Fill waffle iron",
        emoji: "🧇",
      },
      { title: "Add cocoa and cook", action: "Cook waffle", emoji: "🍫" },
    ],
    price: 22,
    secondsPerUnit: 7,
    recipe: { waffleBatter: 1, cocoaPowder: 1 },
  },
];

const ingredientCostMultiplier = 1.25;
const productExpansionLevelMax = menu.filter((product) =>
  Number.isSafeInteger(product.expansionLevel),
).length;
const productExpansionUpgradeBaseCost = 1000;
const ingredientCatalog = [
  {
    id: "beans",
    name: "Coffee beans",
    use: "Coffee",
    emoji: "🫘",
    cost: 2,
    stock: 0,
    capacity: 40,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "milk",
    name: "Milk",
    use: "Coffee",
    emoji: "🥛",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 6,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "sugar",
    name: "Coffee sugar",
    use: "Coffee",
    emoji: "🍚",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 6,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "vanillaSyrup",
    name: "Vanilla syrup",
    use: "Coffee",
    emoji: "🧴",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "cinnamon",
    name: "Cinnamon",
    use: "Coffee",
    emoji: "🫙",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "whippedCream",
    name: "Whipped cream",
    use: "Coffee",
    emoji: "🥛",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "caramelSyrup",
    name: "Caramel syrup",
    use: "Coffee",
    emoji: "🧴",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "bread",
    name: "Bread",
    use: "Sandwich",
    emoji: "🍞",
    cost: 2,
    stock: 0,
    capacity: 40,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "ham",
    name: "Ham",
    use: "Sandwich",
    emoji: "🥓",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "cheese",
    name: "Cheese",
    use: "Sandwich",
    emoji: "🧀",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "oranges",
    name: "Oranges",
    use: "Juice",
    emoji: "🍊",
    cost: 1,
    stock: 0,
    capacity: 40,
    deliverySeconds: 12,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "ice",
    name: "Ice",
    use: "Juice",
    emoji: "🧊",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 5,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "mintLeaves",
    name: "Mint leaves",
    use: "Juice",
    emoji: "🌿",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "fruitSyrup",
    name: "Fruit syrup",
    use: "Juice",
    emoji: "🧴",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "lemons",
    name: "Lemons",
    use: "Juice",
    emoji: "🍋",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "yogurt",
    name: "Yogurt",
    use: "Juice",
    emoji: "🥛",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "honey",
    name: "Honey",
    use: "Juice",
    emoji: "🍯",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "potatoes",
    name: "Potatoes",
    use: "Snack pack",
    emoji: "🥔",
    cost: 1,
    stock: 0,
    capacity: 50,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "oil",
    name: "Cooking oil",
    use: "Snack pack",
    emoji: "🫒",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "pizzaDough",
    name: "Pizza dough",
    use: "Pizza",
    emoji: "🍞",
    cost: 2,
    stock: 0,
    capacity: 40,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "tomatoSauce",
    name: "Tomato sauce",
    use: "Pizza",
    emoji: "🍅",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "mozzarella",
    name: "Mozzarella cheese",
    use: "Pizza",
    emoji: "🧀",
    cost: 2,
    stock: 0,
    capacity: 40,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    use: "Pizza",
    emoji: "🥓",
    cost: 3,
    stock: 0,
    capacity: 30,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "bellPepper",
    name: "Bell pepper",
    use: "Pizza",
    emoji: "🫑",
    cost: 1,
    stock: 0,
    capacity: 30,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "mushrooms",
    name: "Mushrooms",
    use: "Pizza",
    emoji: "🍄",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "olives",
    name: "Olives",
    use: "Pizza",
    emoji: "🫒",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "chicken",
    name: "Chicken",
    use: "Pizza",
    emoji: "🍗",
    cost: 4,
    stock: 0,
    capacity: 30,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "bbqSauce",
    name: "BBQ sauce",
    use: "Pizza",
    emoji: "🧴",
    cost: 2,
    stock: 0,
    capacity: 30,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "pizzaBox",
    name: "Pizza box",
    use: "Pizza",
    emoji: "📦",
    cost: 1,
    stock: 0,
    capacity: 40,
    deliverySeconds: 6,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "smartphoneStock",
    name: "Smartphone stock",
    use: "Electronics",
    emoji: "📱",
    cost: 300,
    stock: 0,
    capacity: 20,
    deliverySeconds: 12,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "tabletStock",
    name: "Tablet stock",
    use: "Electronics",
    emoji: "📱",
    cost: 180,
    stock: 0,
    capacity: 20,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "laptopStock",
    name: "Laptop stock",
    use: "Electronics",
    emoji: "💻",
    cost: 650,
    stock: 0,
    capacity: 20,
    deliverySeconds: 14,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "headphoneStock",
    name: "Wireless headphone stock",
    use: "Electronics",
    emoji: "🎧",
    cost: 25,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "consoleStock",
    name: "Game console stock",
    use: "Electronics",
    emoji: "🎮",
    cost: 250,
    stock: 0,
    capacity: 20,
    deliverySeconds: 12,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "smartwatchStock",
    name: "Smartwatch stock",
    use: "Electronics",
    emoji: "⌚",
    cost: 80,
    stock: 0,
    capacity: 25,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "cocoaPowder",
    expansionLevel: 1,
    name: "Cocoa powder",
    use: "Specialty",
    emoji: "🍫",
    cost: 5,
    stock: 0,
    capacity: 40,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "mixedBerries",
    expansionLevel: 2,
    name: "Mixed berries",
    use: "Specialty",
    emoji: "🫐",
    cost: 6,
    stock: 0,
    capacity: 35,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "pastryDough",
    expansionLevel: 3,
    name: "Pastry dough",
    use: "Specialty",
    emoji: "🥐",
    cost: 4,
    stock: 0,
    capacity: 35,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "strawberrySyrup",
    expansionLevel: 4,
    name: "Strawberry syrup",
    use: "Specialty",
    emoji: "🍓",
    cost: 5,
    stock: 0,
    capacity: 35,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "cookieDough",
    expansionLevel: 5,
    name: "Cookie dough",
    use: "Specialty",
    emoji: "🍪",
    cost: 4,
    stock: 0,
    capacity: 35,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "saltedCaramelSyrup",
    expansionLevel: 6,
    name: "Salted caramel syrup",
    use: "Specialty",
    emoji: "🍯",
    cost: 7,
    stock: 0,
    capacity: 35,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "mangoPuree",
    expansionLevel: 7,
    name: "Mango puree",
    use: "Specialty",
    emoji: "🥭",
    cost: 8,
    stock: 0,
    capacity: 35,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "muffinBatter",
    expansionLevel: 8,
    name: "Muffin batter",
    use: "Specialty",
    emoji: "🧁",
    cost: 7,
    stock: 0,
    capacity: 35,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "matchaPowder",
    expansionLevel: 9,
    name: "Matcha powder",
    use: "Specialty",
    emoji: "🍵",
    cost: 9,
    stock: 0,
    capacity: 30,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "lemonadeConcentrate",
    expansionLevel: 10,
    name: "Lemonade concentrate",
    use: "Specialty",
    emoji: "🍋",
    cost: 5,
    stock: 0,
    capacity: 35,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "appleFilling",
    expansionLevel: 11,
    name: "Apple filling",
    use: "Specialty",
    emoji: "🍎",
    cost: 7,
    stock: 0,
    capacity: 35,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "chaiSpice",
    expansionLevel: 12,
    name: "Chai spice mix",
    use: "Specialty",
    emoji: "🫖",
    cost: 6,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "donutDough",
    expansionLevel: 13,
    name: "Donut dough",
    use: "Specialty",
    emoji: "🍩",
    cost: 6,
    stock: 0,
    capacity: 35,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "peanutButter",
    expansionLevel: 14,
    name: "Peanut butter",
    use: "Specialty",
    emoji: "🥜",
    cost: 7,
    stock: 0,
    capacity: 30,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "pineappleChunks",
    expansionLevel: 15,
    name: "Pineapple chunks",
    use: "Specialty",
    emoji: "🍍",
    cost: 8,
    stock: 0,
    capacity: 35,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "redVelvetMix",
    expansionLevel: 16,
    name: "Red velvet cake mix",
    use: "Specialty",
    emoji: "🧁",
    cost: 9,
    stock: 0,
    capacity: 30,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "marshmallows",
    expansionLevel: 17,
    name: "Marshmallows",
    use: "Specialty",
    emoji: "☁️",
    cost: 6,
    stock: 0,
    capacity: 35,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "tartShell",
    expansionLevel: 18,
    name: "Tart shell",
    use: "Specialty",
    emoji: "🥧",
    cost: 8,
    stock: 0,
    capacity: 30,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "popcornKernels",
    expansionLevel: 19,
    name: "Popcorn kernels",
    use: "Specialty",
    emoji: "🍿",
    cost: 5,
    stock: 0,
    capacity: 40,
    deliverySeconds: 7,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "greenTeaPowder",
    expansionLevel: 20,
    name: "Green tea powder",
    use: "Specialty",
    emoji: "🍵",
    cost: 9,
    stock: 0,
    capacity: 30,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "banana",
    expansionLevel: 21,
    name: "Bananas",
    use: "Specialty",
    emoji: "🍌",
    cost: 5,
    stock: 0,
    capacity: 40,
    deliverySeconds: 8,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "smoresKit",
    expansionLevel: 22,
    name: "S'mores filling",
    use: "Specialty",
    emoji: "🔥",
    cost: 9,
    stock: 0,
    capacity: 30,
    deliverySeconds: 10,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "peachNectar",
    expansionLevel: 23,
    name: "Peach nectar",
    use: "Specialty",
    emoji: "🍑",
    cost: 8,
    stock: 0,
    capacity: 35,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "churroDough",
    expansionLevel: 24,
    name: "Churro dough",
    use: "Specialty",
    emoji: "🥨",
    cost: 7,
    stock: 0,
    capacity: 35,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
  {
    id: "waffleBatter",
    expansionLevel: 25,
    name: "Waffle batter",
    use: "Specialty",
    emoji: "🧇",
    cost: 8,
    stock: 0,
    capacity: 30,
    deliverySeconds: 9,
    deliveryQuantity: 0,
    deliveryFinishAt: null,
  },
].map((ingredient) => ({
  ...ingredient,
  cost: Math.round(ingredient.cost * ingredientCostMultiplier * 100) / 100,
}));

const customers = [
  { name: "Emma", avatar: "👩🏻" },
  { name: "Oliver", avatar: "👨🏽" },
  { name: "Sofia", avatar: "👩🏽" },
  { name: "Theo", avatar: "🧑🏼" },
  { name: "Maya", avatar: "👩🏾" },
  { name: "Leo", avatar: "🧑🏻" },
  { name: "Ava", avatar: "👩🏼" },
  { name: "Noah", avatar: "👨🏻" },
  { name: "Liam", avatar: "👨🏼" },
  { name: "Isabella", avatar: "👩🏻" },
  { name: "Ethan", avatar: "👨🏾" },
  { name: "Mia", avatar: "👩🏽" },
  { name: "Lucas", avatar: "🧑🏽" },
  { name: "Amara", avatar: "👩🏿" },
  { name: "Gabriel", avatar: "👨🏽" },
  { name: "Chloe", avatar: "👩🏼" },
  { name: "Mateo", avatar: "🧑🏻" },
  { name: "Luna", avatar: "👩🏾" },
  { name: "Aiden", avatar: "👨🏻" },
  { name: "Priya", avatar: "👩🏽" },
  { name: "Kai", avatar: "🧑🏼" },
  { name: "Zoe", avatar: "👩🏻" },
  { name: "Daniel", avatar: "👨🏾" },
  { name: "Nia", avatar: "👩🏿" },
  { name: "Caleb", avatar: "👨🏼" },
  { name: "Aria", avatar: "👩🏽" },
];

let selectedIngredientCategory = "All";
let ingredientSearchQuery = "";
const branchTypeDefinitions = {
  corner: {
    label: "Main Shop",
    ingredientUses: ["Coffee", "Sandwich", "Juice", "Snack pack", "Specialty"],
  },
  pizza: { label: "Pizza Shop", ingredientUses: ["Pizza"] },
  electronics: { label: "Electronics Shop", ingredientUses: ["Electronics"] },
};

function createBranchRecord(
  id,
  type,
  savedIngredients = [],
  name = branchTypeDefinitions[type].label,
  savedProductIds = null,
  savedCart = [],
  productExpansionLevel = 0,
) {
  const allowedUses = branchTypeDefinitions[type].ingredientUses;
  const availableProductIds = menu
    .filter(
      (product) =>
        (product.shopType || "corner") === type &&
        (!product.expansionLevel ||
          product.expansionLevel <= productExpansionLevel),
    )
    .map((product) => product.id);
  const selectedProductIds = Array.isArray(savedProductIds)
    ? [...new Set(savedProductIds)].filter((productId) =>
        availableProductIds.includes(productId),
      )
    : availableProductIds;
  const savedStock = Array.isArray(savedIngredients) ? savedIngredients : [];
  const ingredients = ingredientCatalog
    .filter(
      (ingredient) =>
        allowedUses.includes(ingredient.use) &&
        (!ingredient.expansionLevel ||
          ingredient.expansionLevel <= productExpansionLevel),
    )
    .map((ingredient) => {
      const savedIngredient = savedStock.find(
        (item) => item && item.id === ingredient.id,
      );
      if (!savedIngredient) return { ...ingredient };
      const stock = Number.isSafeInteger(savedIngredient.stock)
        ? Math.max(0, savedIngredient.stock)
        : ingredient.stock;
      return {
        ...ingredient,
        stock,
        deliveryQuantity: Number.isSafeInteger(savedIngredient.deliveryQuantity)
          ? Math.max(0, savedIngredient.deliveryQuantity)
          : 0,
        deliveryFinishAt: Number.isFinite(savedIngredient.deliveryFinishAt)
          ? savedIngredient.deliveryFinishAt
          : null,
      };
    });
  const cart = [];
  if (Array.isArray(savedCart)) {
    savedCart.forEach((entry) => {
      if (
        !entry ||
        typeof entry.ingredientId !== "string" ||
        !Number.isSafeInteger(entry.quantity) ||
        entry.quantity <= 0
      ) {
        return;
      }
      const ingredient = ingredients.find(
        (item) => item.id === entry.ingredientId,
      );
      if (!ingredient) return;
      const existing = cart.find((item) => item.ingredientId === ingredient.id);
      const reservedStock = ingredient.deliveryFinishAt
        ? ingredient.deliveryQuantity
        : 0;
      const room = Math.max(
        0,
        ingredient.capacity - ingredient.stock - reservedStock,
      );
      const quantity = Math.min(
        room,
        (existing ? existing.quantity : 0) + entry.quantity,
      );
      if (existing) {
        existing.quantity = quantity;
      } else if (quantity > 0) {
        cart.push({ ingredientId: ingredient.id, quantity });
      }
    });
  }
  return {
    id,
    type,
    name,
    ingredients,
    cart,
    productIds: selectedProductIds.length
      ? selectedProductIds
      : availableProductIds,
  };
}

function normalizeBranchState(parsed, productExpansionLevel = 0) {
  const savedBranches = Array.isArray(parsed.branches)
    ? parsed.branches.slice(0, maxBranchCount)
    : [];
  const legacyCount =
    Number.isSafeInteger(parsed.branchCount) && parsed.branchCount >= 1
      ? Math.min(maxBranchCount, parsed.branchCount)
      : 1;
  const branchCount = savedBranches.length || legacyCount;
  const usedIds = new Set();
  const branches = Array.from({ length: branchCount }, (_, index) => {
    const savedBranch = savedBranches[index];
    const type =
      savedBranch &&
      Object.prototype.hasOwnProperty.call(
        branchTypeDefinitions,
        savedBranch.type,
      )
        ? savedBranch.type
        : "corner";
    let id =
      savedBranch && typeof savedBranch.id === "string"
        ? savedBranch.id
        : `branch-${index + 1}`;
    if (!id || usedIds.has(id)) id = `branch-${index + 1}`;
    while (usedIds.has(id)) id = `${id}-copy`;
    usedIds.add(id);
    const savedIngredients =
      savedBranch && Array.isArray(savedBranch.ingredients)
        ? savedBranch.ingredients
        : index === 0 ||
            (savedBranch && savedBranch.id === parsed.activeBranchId)
          ? parsed.ingredients
          : [];
    const defaultName =
      index === 0 && type === "corner"
        ? branchTypeDefinitions[type].label
        : `${branchTypeDefinitions[type].label} ${index + 1}`;
    return createBranchRecord(
      id,
      type,
      savedIngredients,
      defaultName,
      savedBranch && savedBranch.productIds,
      savedBranch && savedBranch.cart,
      productExpansionLevel,
    );
  });
  if (!branches.length) {
    branches.push(
      createBranchRecord(
        "branch-1",
        "corner",
        [],
        branchTypeDefinitions.corner.label,
        null,
        [],
        productExpansionLevel,
      ),
    );
  }
  const activeBranchId = branches.some(
    (branch) => branch.id === parsed.activeBranchId,
  )
    ? parsed.activeBranchId
    : branches[0].id;
  const activeBranch = branches.find((branch) => branch.id === activeBranchId);
  return {
    branches,
    branchCount: branches.length,
    activeBranchId,
    ingredients: activeBranch.ingredients,
  };
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLocalWeekKey(date = new Date()) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);
  return getLocalDateKey(monday);
}

const dailyMissionDefinitions = [
  {
    id: "daily-orders",
    title: "Serve 5 customers",
    description: "Complete 5 customer orders today.",
    metric: "orders",
    target: 5,
    reward: 250,
  },
  {
    id: "daily-items",
    title: "Sell 15 products",
    description: "Sell 15 products across your shops today.",
    metric: "items",
    target: 15,
    reward: 300,
  },
  {
    id: "daily-earnings",
    title: "Earn $500",
    description: "Make $500 from sales today.",
    metric: "earnings",
    target: 500,
    reward: 400,
  },
  {
    id: "daily-orders-3",
    title: "Serve 3 customers",
    description: "Complete 3 customer orders today.",
    metric: "orders",
    target: 3,
    reward: 200,
  },
  {
    id: "daily-orders-8",
    title: "Welcome 8 customers",
    description: "Complete 8 customer orders today.",
    metric: "orders",
    target: 8,
    reward: 350,
  },
  {
    id: "daily-orders-12",
    title: "Busy counter",
    description: "Complete 12 customer orders today.",
    metric: "orders",
    target: 12,
    reward: 500,
  },
  {
    id: "daily-orders-20",
    title: "Rush hour",
    description: "Complete 20 customer orders today.",
    metric: "orders",
    target: 20,
    reward: 800,
  },
  {
    id: "daily-orders-30",
    title: "Customer favorite",
    description: "Complete 30 customer orders today.",
    metric: "orders",
    target: 30,
    reward: 1200,
  },
  {
    id: "daily-items-10",
    title: "Small batch",
    description: "Sell 10 products today.",
    metric: "items",
    target: 10,
    reward: 200,
  },
  {
    id: "daily-items-25",
    title: "Product parade",
    description: "Sell 25 products today.",
    metric: "items",
    target: 25,
    reward: 400,
  },
  {
    id: "daily-items-40",
    title: "Keep the shelves moving",
    description: "Sell 40 products today.",
    metric: "items",
    target: 40,
    reward: 600,
  },
  {
    id: "daily-items-60",
    title: "Big sales day",
    description: "Sell 60 products today.",
    metric: "items",
    target: 60,
    reward: 900,
  },
  {
    id: "daily-items-100",
    title: "Product marathon",
    description: "Sell 100 products today.",
    metric: "items",
    target: 100,
    reward: 1500,
  },
  {
    id: "daily-earnings-250",
    title: "First $250",
    description: "Make $250 from sales today.",
    metric: "earnings",
    target: 250,
    reward: 250,
  },
  {
    id: "daily-earnings-750",
    title: "Strong sales",
    description: "Make $750 from sales today.",
    metric: "earnings",
    target: 750,
    reward: 450,
  },
  {
    id: "daily-earnings-1000",
    title: "Four-digit day",
    description: "Make $1,000 from sales today.",
    metric: "earnings",
    target: 1000,
    reward: 600,
  },
  {
    id: "daily-earnings-1500",
    title: "Golden till",
    description: "Make $1,500 from sales today.",
    metric: "earnings",
    target: 1500,
    reward: 850,
  },
  {
    id: "daily-earnings-2500",
    title: "Record-breaking day",
    description: "Make $2,500 from sales today.",
    metric: "earnings",
    target: 2500,
    reward: 1200,
  },
  {
    id: "daily-pizza-1",
    title: "Pizza debut",
    description: "Complete 1 Pizza Shop order today.",
    metric: "pizzaOrders",
    target: 1,
    reward: 300,
  },
  {
    id: "daily-pizza-3",
    title: "Pizza rush",
    description: "Complete 3 Pizza Shop orders today.",
    metric: "pizzaOrders",
    target: 3,
    reward: 600,
  },
  {
    id: "daily-pizza-5",
    title: "Pizza regular",
    description: "Complete 5 Pizza Shop orders today.",
    metric: "pizzaOrders",
    target: 5,
    reward: 900,
  },
  {
    id: "daily-pizza-8",
    title: "Pizza party",
    description: "Complete 8 Pizza Shop orders today.",
    metric: "pizzaOrders",
    target: 8,
    reward: 1300,
  },
  {
    id: "daily-electronics-1",
    title: "First tech sale",
    description: "Complete 1 Electronics Shop order today.",
    metric: "electronicsOrders",
    target: 1,
    reward: 350,
  },
  {
    id: "daily-electronics-3",
    title: "Gadget rush",
    description: "Complete 3 Electronics Shop orders today.",
    metric: "electronicsOrders",
    target: 3,
    reward: 700,
  },
  {
    id: "daily-electronics-5",
    title: "Tech shopper",
    description: "Complete 5 Electronics Shop orders today.",
    metric: "electronicsOrders",
    target: 5,
    reward: 1050,
  },
  {
    id: "daily-electronics-8",
    title: "Device parade",
    description: "Complete 8 Electronics Shop orders today.",
    metric: "electronicsOrders",
    target: 8,
    reward: 1500,
  },
  {
    id: "daily-special-1",
    title: "Star guest",
    description: "Serve 1 OP special customer today.",
    metric: "specialCustomers",
    target: 1,
    reward: 450,
  },
  {
    id: "daily-special-2",
    title: "Double stardom",
    description: "Serve 2 OP special customers today.",
    metric: "specialCustomers",
    target: 2,
    reward: 900,
  },
];
const weeklyMissionDefinitions = [
  {
    id: "weekly-orders",
    title: "Serve 35 customers",
    description: "Complete 35 customer orders this week.",
    metric: "orders",
    target: 35,
    reward: 1500,
  },
  {
    id: "weekly-items",
    title: "Sell 100 products",
    description: "Sell 100 products across your shops this week.",
    metric: "items",
    target: 100,
    reward: 2000,
  },
  {
    id: "weekly-earnings",
    title: "Earn $5,000",
    description: "Make $5,000 from sales this week.",
    metric: "earnings",
    target: 5000,
    reward: 2500,
  },
  {
    id: "weekly-orders-20",
    title: "Serve 20 customers",
    description: "Complete 20 customer orders this week.",
    metric: "orders",
    target: 20,
    reward: 1000,
  },
  {
    id: "weekly-orders-50",
    title: "Steady service",
    description: "Complete 50 customer orders this week.",
    metric: "orders",
    target: 50,
    reward: 2000,
  },
  {
    id: "weekly-orders-70",
    title: "Busy week",
    description: "Complete 70 customer orders this week.",
    metric: "orders",
    target: 70,
    reward: 3000,
  },
  {
    id: "weekly-orders-100",
    title: "Hundred served",
    description: "Complete 100 customer orders this week.",
    metric: "orders",
    target: 100,
    reward: 5000,
  },
  {
    id: "weekly-orders-150",
    title: "Service champion",
    description: "Complete 150 customer orders this week.",
    metric: "orders",
    target: 150,
    reward: 8000,
  },
  {
    id: "weekly-items-50",
    title: "Stock mover",
    description: "Sell 50 products this week.",
    metric: "items",
    target: 50,
    reward: 800,
  },
  {
    id: "weekly-items-150",
    title: "Product streak",
    description: "Sell 150 products this week.",
    metric: "items",
    target: 150,
    reward: 2000,
  },
  {
    id: "weekly-items-200",
    title: "Packed shelves",
    description: "Sell 200 products this week.",
    metric: "items",
    target: 200,
    reward: 3000,
  },
  {
    id: "weekly-items-300",
    title: "Sales machine",
    description: "Sell 300 products this week.",
    metric: "items",
    target: 300,
    reward: 5000,
  },
  {
    id: "weekly-items-500",
    title: "Wholesale week",
    description: "Sell 500 products this week.",
    metric: "items",
    target: 500,
    reward: 8000,
  },
  {
    id: "weekly-earnings-2500",
    title: "Earn $2,500",
    description: "Make $2,500 from sales this week.",
    metric: "earnings",
    target: 2500,
    reward: 1600,
  },
  {
    id: "weekly-earnings-10000",
    title: "Five-figure week",
    description: "Make $10,000 from sales this week.",
    metric: "earnings",
    target: 10000,
    reward: 4000,
  },
  {
    id: "weekly-earnings-15000",
    title: "Earn $15,000",
    description: "Make $15,000 from sales this week.",
    metric: "earnings",
    target: 15000,
    reward: 5000,
  },
  {
    id: "weekly-earnings-25000",
    title: "Twenty-five-thousand week",
    description: "Make $25,000 from sales this week.",
    metric: "earnings",
    target: 25000,
    reward: 8000,
  },
  {
    id: "weekly-earnings-50000",
    title: "Fifty-thousand week",
    description: "Make $50,000 from sales this week.",
    metric: "earnings",
    target: 50000,
    reward: 15000,
  },
  {
    id: "weekly-pizza-5",
    title: "Pizza week",
    description: "Complete 5 Pizza Shop orders this week.",
    metric: "pizzaOrders",
    target: 5,
    reward: 1200,
  },
  {
    id: "weekly-pizza-10",
    title: "Pizza regulars",
    description: "Complete 10 Pizza Shop orders this week.",
    metric: "pizzaOrders",
    target: 10,
    reward: 2500,
  },
  {
    id: "weekly-pizza-20",
    title: "Pizza specialist",
    description: "Complete 20 Pizza Shop orders this week.",
    metric: "pizzaOrders",
    target: 20,
    reward: 5000,
  },
  {
    id: "weekly-pizza-35",
    title: "Pizzeria powerhouse",
    description: "Complete 35 Pizza Shop orders this week.",
    metric: "pizzaOrders",
    target: 35,
    reward: 9000,
  },
  {
    id: "weekly-electronics-5",
    title: "Tech week",
    description: "Complete 5 Electronics Shop orders this week.",
    metric: "electronicsOrders",
    target: 5,
    reward: 1500,
  },
  {
    id: "weekly-electronics-10",
    title: "Gadget regulars",
    description: "Complete 10 Electronics Shop orders this week.",
    metric: "electronicsOrders",
    target: 10,
    reward: 3000,
  },
  {
    id: "weekly-electronics-20",
    title: "Device specialist",
    description: "Complete 20 Electronics Shop orders this week.",
    metric: "electronicsOrders",
    target: 20,
    reward: 6000,
  },
  {
    id: "weekly-electronics-35",
    title: "Tech empire",
    description: "Complete 35 Electronics Shop orders this week.",
    metric: "electronicsOrders",
    target: 35,
    reward: 10000,
  },
  {
    id: "weekly-special-3",
    title: "Three-star service",
    description: "Serve 3 OP special customers this week.",
    metric: "specialCustomers",
    target: 3,
    reward: 2500,
  },
  {
    id: "weekly-special-5",
    title: "Star-studded week",
    description: "Serve 5 OP special customers this week.",
    metric: "specialCustomers",
    target: 5,
    reward: 6000,
  },
];
const loginRewardAmounts = [100, 150, 200, 300, 400, 500, 750];
const achievementDefinitions = [
  {
    id: "first-order",
    title: "First Sale",
    description: "Complete your first customer order.",
    stat: "orders",
    target: 1,
    reward: 150,
  },
  {
    id: "regular-service",
    title: "Neighborhood Favorite",
    description: "Serve 25 customers.",
    stat: "orders",
    target: 25,
    reward: 500,
  },
  {
    id: "big-seller",
    title: "Big Seller",
    description: "Sell 100 products.",
    stat: "items",
    target: 100,
    reward: 750,
  },
  {
    id: "cash-builder",
    title: "Business Is Booming",
    description: "Earn $5,000 from customer orders.",
    stat: "earnings",
    target: 5000,
    reward: 1000,
  },
  {
    id: "pizza-start",
    title: "Pizza Time",
    description: "Complete an order at a Pizza Shop.",
    stat: "pizzaOrders",
    target: 1,
    reward: 300,
  },
  {
    id: "electronics-start",
    title: "Tech Dealer",
    description: "Complete an order at an Electronics Shop.",
    stat: "electronicsOrders",
    target: 1,
    reward: 500,
  },
  {
    id: "special-customer",
    title: "Star Treatment",
    description: "Serve an OP special customer.",
    stat: "specialCustomers",
    target: 1,
    reward: 1000,
  },
  {
    id: "three-shops",
    title: "Growing Network",
    description: "Open 3 shop branches.",
    stat: "branches",
    target: 3,
    reward: 750,
  },
  {
    id: "login-week",
    title: "Daily Regular",
    description: "Claim login rewards 7 days in a row.",
    stat: "loginStreak",
    target: 7,
    reward: 1000,
  },
  {
    id: "orders-5",
    title: "Familiar Face",
    description: "Complete 5 customer orders.",
    stat: "orders",
    target: 5,
    reward: 250,
  },
  {
    id: "orders-10",
    title: "Quick Service",
    description: "Complete 10 customer orders.",
    stat: "orders",
    target: 10,
    reward: 400,
  },
  {
    id: "orders-50",
    title: "Neighborhood Staple",
    description: "Complete 50 customer orders.",
    stat: "orders",
    target: 50,
    reward: 800,
  },
  {
    id: "orders-100",
    title: "Local Legend",
    description: "Complete 100 customer orders.",
    stat: "orders",
    target: 100,
    reward: 1200,
  },
  {
    id: "orders-250",
    title: "Order Rush",
    description: "Complete 250 customer orders.",
    stat: "orders",
    target: 250,
    reward: 2000,
  },
  {
    id: "orders-500",
    title: "Service Superstar",
    description: "Complete 500 customer orders.",
    stat: "orders",
    target: 500,
    reward: 3500,
  },
  {
    id: "orders-1000",
    title: "Corner Shop Icon",
    description: "Complete 1,000 customer orders.",
    stat: "orders",
    target: 1000,
    reward: 6000,
  },
  {
    id: "items-25",
    title: "First Batch",
    description: "Sell 25 products.",
    stat: "items",
    target: 25,
    reward: 200,
  },
  {
    id: "items-250",
    title: "Stock Moving",
    description: "Sell 250 products.",
    stat: "items",
    target: 250,
    reward: 600,
  },
  {
    id: "items-500",
    title: "Product Parade",
    description: "Sell 500 products.",
    stat: "items",
    target: 500,
    reward: 1000,
  },
  {
    id: "items-1000",
    title: "Busy Shelves",
    description: "Sell 1,000 products.",
    stat: "items",
    target: 1000,
    reward: 1800,
  },
  {
    id: "items-2500",
    title: "Market Favorite",
    description: "Sell 2,500 products.",
    stat: "items",
    target: 2500,
    reward: 3000,
  },
  {
    id: "items-5000",
    title: "Wholesale Wonder",
    description: "Sell 5,000 products.",
    stat: "items",
    target: 5000,
    reward: 5000,
  },
  {
    id: "items-10000",
    title: "Mass Seller",
    description: "Sell 10,000 products.",
    stat: "items",
    target: 10000,
    reward: 8000,
  },
  {
    id: "items-25000",
    title: "Mega Retailer",
    description: "Sell 25,000 products.",
    stat: "items",
    target: 25000,
    reward: 15000,
  },
  {
    id: "earnings-10000",
    title: "Ten Thousand Earned",
    description: "Earn $10,000 from customer orders.",
    stat: "earnings",
    target: 10000,
    reward: 1500,
  },
  {
    id: "earnings-25000",
    title: "Rising Revenue",
    description: "Earn $25,000 from customer orders.",
    stat: "earnings",
    target: 25000,
    reward: 2500,
  },
  {
    id: "earnings-50000",
    title: "Fifty Thousand Earned",
    description: "Earn $50,000 from customer orders.",
    stat: "earnings",
    target: 50000,
    reward: 4000,
  },
  {
    id: "earnings-100000",
    title: "Six-Figure Sales",
    description: "Earn $100,000 from customer orders.",
    stat: "earnings",
    target: 100000,
    reward: 6000,
  },
  {
    id: "earnings-250000",
    title: "Quarter-Million Business",
    description: "Earn $250,000 from customer orders.",
    stat: "earnings",
    target: 250000,
    reward: 10000,
  },
  {
    id: "earnings-500000",
    title: "Half-Million Milestone",
    description: "Earn $500,000 from customer orders.",
    stat: "earnings",
    target: 500000,
    reward: 15000,
  },
  {
    id: "earnings-1000000",
    title: "Million-Dollar Shop",
    description: "Earn $1,000,000 from customer orders.",
    stat: "earnings",
    target: 1000000,
    reward: 25000,
  },
  {
    id: "earnings-2500000",
    title: "Retail Fortune",
    description: "Earn $2,500,000 from customer orders.",
    stat: "earnings",
    target: 2500000,
    reward: 40000,
  },
  {
    id: "pizza-orders-5",
    title: "Pizza Fan",
    description: "Complete 5 orders at Pizza Shops.",
    stat: "pizzaOrders",
    target: 5,
    reward: 600,
  },
  {
    id: "pizza-orders-10",
    title: "Pizza Regular",
    description: "Complete 10 orders at Pizza Shops.",
    stat: "pizzaOrders",
    target: 10,
    reward: 900,
  },
  {
    id: "pizza-orders-25",
    title: "Pizza Favorite",
    description: "Complete 25 orders at Pizza Shops.",
    stat: "pizzaOrders",
    target: 25,
    reward: 1500,
  },
  {
    id: "pizza-orders-50",
    title: "Pizza Specialist",
    description: "Complete 50 orders at Pizza Shops.",
    stat: "pizzaOrders",
    target: 50,
    reward: 2500,
  },
  {
    id: "pizza-orders-100",
    title: "Pizzeria Pro",
    description: "Complete 100 orders at Pizza Shops.",
    stat: "pizzaOrders",
    target: 100,
    reward: 4000,
  },
  {
    id: "pizza-orders-250",
    title: "Pizza Legend",
    description: "Complete 250 orders at Pizza Shops.",
    stat: "pizzaOrders",
    target: 250,
    reward: 7000,
  },
  {
    id: "electronics-orders-5",
    title: "Gadget Shopper",
    description: "Complete 5 orders at Electronics Shops.",
    stat: "electronicsOrders",
    target: 5,
    reward: 800,
  },
  {
    id: "electronics-orders-10",
    title: "Tech Regular",
    description: "Complete 10 orders at Electronics Shops.",
    stat: "electronicsOrders",
    target: 10,
    reward: 1200,
  },
  {
    id: "electronics-orders-25",
    title: "Gadget Favorite",
    description: "Complete 25 orders at Electronics Shops.",
    stat: "electronicsOrders",
    target: 25,
    reward: 2000,
  },
  {
    id: "electronics-orders-50",
    title: "Device Specialist",
    description: "Complete 50 orders at Electronics Shops.",
    stat: "electronicsOrders",
    target: 50,
    reward: 3500,
  },
  {
    id: "electronics-orders-100",
    title: "Tech Dealer Pro",
    description: "Complete 100 orders at Electronics Shops.",
    stat: "electronicsOrders",
    target: 100,
    reward: 6000,
  },
  {
    id: "electronics-orders-250",
    title: "Electronics Empire",
    description: "Complete 250 orders at Electronics Shops.",
    stat: "electronicsOrders",
    target: 250,
    reward: 10000,
  },
  {
    id: "special-customers-5",
    title: "Star Spotter",
    description: "Serve 5 OP special customers.",
    stat: "specialCustomers",
    target: 5,
    reward: 1500,
  },
  {
    id: "special-customers-10",
    title: "Star Collector",
    description: "Serve 10 OP special customers.",
    stat: "specialCustomers",
    target: 10,
    reward: 2500,
  },
  {
    id: "special-customers-25",
    title: "Celebrity Service",
    description: "Serve 25 OP special customers.",
    stat: "specialCustomers",
    target: 25,
    reward: 4000,
  },
  {
    id: "special-customers-50",
    title: "VIP to the Stars",
    description: "Serve 50 OP special customers.",
    stat: "specialCustomers",
    target: 50,
    reward: 6000,
  },
  {
    id: "special-customers-100",
    title: "Specialist to the Stars",
    description: "Serve 100 OP special customers.",
    stat: "specialCustomers",
    target: 100,
    reward: 10000,
  },
  {
    id: "special-customers-250",
    title: "Hall of Fame Service",
    description: "Serve 250 OP special customers.",
    stat: "specialCustomers",
    target: 250,
    reward: 15000,
  },
  {
    id: "branches-4",
    title: "Multi-Shop Manager",
    description: "Open 4 shop branches.",
    stat: "branches",
    target: 4,
    reward: 1000,
  },
  {
    id: "branches-5",
    title: "Branch Builder",
    description: "Open 5 shop branches.",
    stat: "branches",
    target: 5,
    reward: 1500,
  },
  {
    id: "branches-6",
    title: "Regional Reach",
    description: "Open 6 shop branches.",
    stat: "branches",
    target: 6,
    reward: 2500,
  },
  {
    id: "branches-7",
    title: "Chain Owner",
    description: "Open 7 shop branches.",
    stat: "branches",
    target: 7,
    reward: 4000,
  },
  {
    id: "branches-8",
    title: "District Leader",
    description: "Open 8 shop branches.",
    stat: "branches",
    target: 8,
    reward: 6000,
  },
  {
    id: "branches-9",
    title: "Business Network",
    description: "Open 9 shop branches.",
    stat: "branches",
    target: 9,
    reward: 8500,
  },
  {
    id: "branches-10",
    title: "Retail Empire",
    description: "Open all 10 shop branches.",
    stat: "branches",
    target: 10,
    reward: 12000,
  },
  {
    id: "login-3",
    title: "Consistent Customer",
    description: "Claim login rewards 3 days in a row.",
    stat: "loginStreak",
    target: 3,
    reward: 350,
  },
  {
    id: "login-5",
    title: "Login Loyalist",
    description: "Claim login rewards 5 days in a row.",
    stat: "loginStreak",
    target: 5,
    reward: 700,
  },
];
const tutorialSteps = [
  {
    title: "Welcome to your shop",
    body: "Serve customers, prepare their orders, and grow your business. Open the shop when you are ready; the shop clock and customers run while it is open.",
  },
  {
    title: "Stock your shelves",
    body: "Use Inventory to buy ingredients or products for the selected shop. Every branch has separate stock, so switch shops while they are closed and restock each one.",
  },
  {
    title: "Prepare customer orders",
    body: "Customers order products from the active shop. Check the recipe or stock needed, prepare the order before patience runs out, then serve it to earn money.",
  },
  {
    title: "Open different branch types",
    body: "Open a Pizza Shop or Electronics Shop from Shop Branches, then choose which products to list. Pizza shops use recipes; electronics shops sell stocked devices. Only the selected branch gets customers.",
  },
  {
    title: "Earn mission rewards",
    body: "Missions & Rewards has a daily mission, a weekly mission, claimable login streak cash, and permanent achievements. Daily missions reset at midnight; weekly missions reset Monday.",
  },
  {
    title: "Meet OP special customers",
    body: "A rare special customer may appear at any shop. Finish their order to earn a 10× payout. They are still subject to the same stock and preparation rules.",
  },
  {
    title: "Use fast-forward",
    body: "Change game speed with the topbar controls. Unlock 2× in Upgrades for $500; 4× and 8× unlock after your cash reaches $10,000.",
  },
];
let tutorialStep = 0;
let tutorialPausedShop = false;
const careerStatDefaults = {
  orders: 0,
  items: 0,
  earnings: 0,
  pizzaOrders: 0,
  electronicsOrders: 0,
  specialCustomers: 0,
};

function createMissionPeriod(definitions, period) {
  const definition =
    definitions[Math.floor(Math.random() * definitions.length)];
  return { ...definition, period, progress: 0, claimed: false };
}

function normalizeMissionPeriod(savedMission, definitions, period) {
  const definition =
    definitions.find((item) => savedMission && item.id === savedMission.id) ||
    null;
  if (!definition || savedMission.period !== period) {
    return createMissionPeriod(definitions, period);
  }
  const progress = Number.isFinite(savedMission.progress)
    ? Math.min(definition.target, Math.max(0, savedMission.progress))
    : 0;
  return {
    ...definition,
    period,
    progress,
    claimed: Boolean(savedMission.claimed) && progress >= definition.target,
  };
}

function normalizeMissionState(savedMissionState) {
  const savedLogin =
    savedMissionState && savedMissionState.login ? savedMissionState.login : {};
  const savedStats =
    savedMissionState && savedMissionState.careerStats
      ? savedMissionState.careerStats
      : {};
  const savedAchievements =
    savedMissionState && savedMissionState.achievements
      ? savedMissionState.achievements
      : {};
  const careerStats = Object.fromEntries(
    Object.keys(careerStatDefaults).map((key) => [
      key,
      Number.isFinite(savedStats[key])
        ? Math.max(0, savedStats[key])
        : careerStatDefaults[key],
    ]),
  );
  const achievements = Object.fromEntries(
    achievementDefinitions.map((achievement) => [
      achievement.id,
      Boolean(savedAchievements[achievement.id]),
    ]),
  );
  return {
    daily: normalizeMissionPeriod(
      savedMissionState && savedMissionState.daily,
      dailyMissionDefinitions,
      getLocalDateKey(),
    ),
    weekly: normalizeMissionPeriod(
      savedMissionState && savedMissionState.weekly,
      weeklyMissionDefinitions,
      getLocalWeekKey(),
    ),
    login: {
      lastClaimDate:
        typeof savedLogin.lastClaimDate === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(savedLogin.lastClaimDate)
          ? savedLogin.lastClaimDate
          : "",
      streak: Number.isSafeInteger(savedLogin.streak)
        ? Math.min(7, Math.max(0, savedLogin.streak))
        : 0,
    },
    careerStats,
    achievements,
    achievementNotificationPending:
      savedMissionState &&
      typeof savedMissionState.achievementNotificationPending === "boolean"
        ? savedMissionState.achievementNotificationPending
        : Object.values(achievements).some(Boolean),
  };
}

function createMissionState() {
  return normalizeMissionState(null);
}

const membershipSpendThreshold = 1000;
const regularMembershipDurationDays = 30;
const vipMembershipDurationDays = 15;
const membershipDiscountRate = 0.1;
const vipDiscountRate = 0.2;
const vipRequestChance = 0.1;
const vipMinimumOffer = 1000;
const vipMaximumOffer = 5000;
const vipOfferIncrement = 500;
const customerComplaintChance = 0.1;
const customerComplaintPenalty = 0.1;
const feedbackHistoryLimit = 25;
const salesHistoryLimit = 100;
const paymentMethods = ["Cash", "Card", "GCash"];
const staffHiringCosts = {
  cashier: 60,
  cook: 80,
  stockBuyer: 100,
};

function limitHistoryPerDay(entries) {
  const countsByDay = new Map();
  return entries.filter((entry) => {
    const day =
      Number.isSafeInteger(entry.day) && entry.day >= 1 ? entry.day : "unknown";
    const count = countsByDay.get(day) || 0;
    if (count >= salesHistoryLimit) return false;
    countsByDay.set(day, count + 1);
    return true;
  });
}
const positiveFeedbackMessages = [
  "Loved the order!",
  "Fresh and delicious!",
  "Quick and friendly service!",
];
const complaintMessages = [
  "The order took too long.",
  "This was not quite what I expected.",
  "I had a problem with my order.",
];

function createCustomerProfiles(savedProfiles, currentDay = 1) {
  const gameDay =
    Number.isSafeInteger(currentDay) && currentDay >= 1 ? currentDay : 1;
  return customers.reduce((profiles, customer) => {
    const savedProfile =
      savedProfiles && typeof savedProfiles === "object"
        ? savedProfiles[customer.name]
        : null;
    const totalSpent =
      savedProfile &&
      Number.isFinite(savedProfile.totalSpent) &&
      savedProfile.totalSpent > 0
        ? savedProfile.totalSpent
        : 0;
    const savedVip = Boolean(savedProfile && savedProfile.vip);
    const savedVipExpiration = savedVip
      ? Number.isSafeInteger(savedProfile.vipExpiresAtDay) &&
        savedProfile.vipExpiresAtDay >= 1
        ? savedProfile.vipExpiresAtDay
        : gameDay + vipMembershipDurationDays
      : null;
    const vip = savedVip && gameDay < savedVipExpiration;
    const vipExpired = savedVip && !vip;
    const savedMembership =
      savedProfile && typeof savedProfile.membership === "boolean"
        ? savedProfile.membership
        : totalSpent >= membershipSpendThreshold;
    const savedMembershipExpiration = savedMembership
      ? Number.isSafeInteger(savedProfile.membershipExpiresAtDay) &&
        savedProfile.membershipExpiresAtDay >= 1
        ? savedProfile.membershipExpiresAtDay
        : gameDay + regularMembershipDurationDays
      : null;
    const membership =
      !vip &&
      !vipExpired &&
      savedMembership &&
      gameDay < savedMembershipExpiration;
    profiles[customer.name] = {
      totalSpent,
      membership,
      membershipExpiresAtDay: membership ? savedMembershipExpiration : null,
      vip,
      vipExpiresAtDay: vip ? savedVipExpiration : null,
      vipRequestResolved:
        vipExpired && !vip
          ? false
          : Boolean(savedProfile && savedProfile.vipRequestResolved),
      lastFeedback:
        savedProfile && typeof savedProfile.lastFeedback === "string"
          ? savedProfile.lastFeedback
          : "",
    };
    return profiles;
  }, {});
}

function normalizeFeedbackHistory(entries) {
  if (!Array.isArray(entries)) return [];
  return entries
    .filter(
      (entry) =>
        entry &&
        customers.some((customer) => customer.name === entry.customerName) &&
        ["feedback", "complaint"].includes(entry.kind) &&
        typeof entry.message === "string" &&
        Number.isFinite(entry.timestamp),
    )
    .slice(0, feedbackHistoryLimit);
}

function calculateIngredientCost(
  product,
  quantity,
  ingredients = ingredientCatalog,
) {
  const cost = Object.entries(product.recipe).reduce(
    (total, [ingredientId, amount]) => {
      const ingredient = ingredients.find((item) => item.id === ingredientId);
      return total + (ingredient ? ingredient.cost * amount * quantity : 0);
    },
    0,
  );
  return Math.round(cost * 100) / 100;
}

function normalizeSalesHistory(entries) {
  if (!Array.isArray(entries)) return [];
  const history = entries
    .filter((entry) => {
      if (
        !entry ||
        !customers.some((customer) => customer.name === entry.customerName) ||
        !Number.isFinite(entry.amountPaid) ||
        !Number.isFinite(entry.shopIncome) ||
        !Number.isFinite(entry.timestamp)
      ) {
        return false;
      }
      if (entry.type === "vip-membership") return true;
      return (
        menu.some((product) => product.id === entry.productId) &&
        typeof entry.productName === "string" &&
        typeof entry.productEmoji === "string" &&
        Number.isInteger(entry.quantity) &&
        entry.quantity > 0 &&
        Number.isFinite(entry.discountRate) &&
        paymentMethods.includes(entry.paymentMethod)
      );
    })
    .map((entry) => {
      if (entry.type === "vip-membership") {
        return {
          type: "vip-membership",
          customerName: entry.customerName,
          productName: "VIP Membership",
          productEmoji: "★",
          branchName:
            typeof entry.branchName === "string"
              ? entry.branchName
              : "Main Shop",
          specialCustomer: false,
          quantity: 1,
          amountPaid: entry.amountPaid,
          shopIncome: entry.shopIncome,
          ingredientCost: 0,
          discountRate: 0,
          paymentMethod: "VIP Membership",
          timestamp: entry.timestamp,
          day:
            Number.isSafeInteger(entry.day) && entry.day >= 1
              ? entry.day
              : null,
        };
      }
      return {
        ...entry,
        day:
          Number.isSafeInteger(entry.day) && entry.day >= 1 ? entry.day : null,
        ingredientCost:
          Number.isFinite(entry.ingredientCost) && entry.ingredientCost >= 0
            ? entry.ingredientCost
            : calculateIngredientCost(
                menu.find((product) => product.id === entry.productId),
                entry.quantity,
              ),
      };
    });
  return limitHistoryPerDay(history);
}

function normalizeStockPurchaseHistory(entries) {
  if (!Array.isArray(entries)) return [];
  const history = entries
    .filter(
      (entry) =>
        entry &&
        typeof entry.branchName === "string" &&
        Array.isArray(entry.items) &&
        Number.isFinite(entry.timestamp),
    )
    .map((entry) => {
      const items = entry.items
        .filter(
          (item) =>
            item &&
            typeof item.ingredientId === "string" &&
            typeof item.ingredientName === "string" &&
            Number.isSafeInteger(item.quantity) &&
            item.quantity > 0 &&
            Number.isFinite(item.unitCost) &&
            item.unitCost >= 0,
        )
        .map((item) => ({
          ingredientId: item.ingredientId,
          ingredientName: item.ingredientName,
          emoji: typeof item.emoji === "string" ? item.emoji : "📦",
          quantity: item.quantity,
          unitCost: item.unitCost,
        }));
      const totalCost = items.reduce(
        (sum, item) => sum + item.unitCost * item.quantity,
        0,
      );
      return {
        branchName: entry.branchName,
        source: entry.source === "stock-buyer" ? "stock-buyer" : "manual",
        items,
        totalCost: Math.round(totalCost * 100) / 100,
        timestamp: entry.timestamp,
        day:
          Number.isSafeInteger(entry.day) && entry.day >= 1 ? entry.day : null,
      };
    })
    .filter((entry) => entry.items.length > 0);
  return limitHistoryPerDay(history);
}

function normalizeUpgradePurchaseHistory(entries) {
  if (!Array.isArray(entries)) return [];
  const history = entries
    .filter(
      (entry) =>
        entry &&
        typeof entry.upgradeName === "string" &&
        Number.isFinite(entry.cost) &&
        entry.cost > 0 &&
        Number.isFinite(entry.timestamp),
    )
    .map((entry) => ({
      upgradeName: entry.upgradeName,
      cost: entry.cost,
      timestamp: entry.timestamp,
      day: Number.isSafeInteger(entry.day) && entry.day >= 1 ? entry.day : null,
    }));
  return limitHistoryPerDay(history);
}

function normalizeStaffPayrollHistory(entries) {
  if (!Array.isArray(entries)) return [];
  const history = entries
    .filter(
      (entry) =>
        entry &&
        Number.isSafeInteger(entry.day) &&
        entry.day >= 1 &&
        Number.isFinite(entry.cost) &&
        entry.cost > 0 &&
        Number.isFinite(entry.timestamp),
    )
    .map((entry) => ({
      day: entry.day,
      cost: entry.cost,
      timestamp: entry.timestamp,
    }));
  return limitHistoryPerDay(history);
}

function getDailyStaffWages() {
  return Object.entries(staffHiringCosts).reduce(
    (total, [role, cost]) => total + (state.staff[role] ? cost : 0),
    0,
  );
}

const initialMaxOrderQuantity = 5;
const maxOrderQuantityCap = 50;
const maxOrderUpgradeCost = 1000;
const getNextProductExpansionCost = (level) =>
  productExpansionUpgradeBaseCost * (level + 1);
const getNextProductExpansion = (level) =>
  menu.find((product) => product.expansionLevel === level + 1);
const preparationSpeedMaxLevel = 10;
const preparationSpeedBaseCost = 350;
const preparationTimeReductionPerLevel = 0.1;
const customerWaitTimeMaxLevel = 10;
const customerWaitTimeBaseCost = 200;
const customerPatienceBaseMs = 60 * 1000;
const customerPatienceIncreasePerLevelMs = 10 * 1000;
const difficultyPresets = {
  beginner: {
    startingCash: 500,
    patienceMs: 90 * 1000,
    minimumArrivalSeconds: 4,
    maximumArrivalSeconds: 10,
  },
  normal: {
    startingCash: 250,
    patienceMs: customerPatienceBaseMs,
    minimumArrivalSeconds: 3,
    maximumArrivalSeconds: 8,
  },
  hard: {
    startingCash: 100,
    patienceMs: 45 * 1000,
    minimumArrivalSeconds: 2,
    maximumArrivalSeconds: 6,
  },
};
const fastForward2xCost = 500;
const fastForwardHighSpeedCashThreshold = 50000;
const fastForward2xRebirthRequirement = 3;
const customerQueueMaxLevel = 10;
const customerQueueUpgradeCost = 10000;
const timeSpeedOptions = [1, 2, 4, 8];
const discountRate = 0.1;
const branchExpansionCost = 100000;
const maxBranchCount = 10;
const earningsMultiplierPerRebirth = 0.5;
const shopLevelsPerRebirth = 10;
const initialShopLevelCap = 10;
const shopLevelProgressionVersion = 3;
const getMaxShopLevel = (rebirthCount) =>
  initialShopLevelCap + rebirthCount * shopLevelsPerRebirth;
const getNextRebirthLevel = (rebirthCount) => getMaxShopLevel(rebirthCount);
const getCustomersRequiredForNextLevel = (level) => 50 + (level - 1) * 100;
const ratingPenalty = 0.2;
const customerTipChance = 0.2;
const specialCustomerChance = 0.05;
const specialCustomerPayoutMultiplier = 10;
const randomShopNames = [
  "Mango Corner",
  "Sunny Basket",
  "Little Lantern",
  "Cozy Cup",
  "Fresh Start Market",
  "Happy Harvest",
  "Golden Spoon",
  "Corner Cravings",
  "Morning Basket",
  "Green Apron Cafe",
  "Tiny Town Market",
  "Sweet Street Shop",
];
const openingMinute = 8 * 60;
const closingMinute = 24 * 60;
const businessDayMinutes = closingMinute - openingMinute;
const gameMinutesPerSecond = 1;

function normalizeCustomerQueue(queue, branch, maxQueueSize) {
  if (!Array.isArray(queue) || !branch || maxQueueSize <= 0) return [];
  const availableProducts = menu.filter(
    (product) =>
      (product.shopType || "corner") === branch.type &&
      branch.productIds.includes(product.id),
  );
  return queue
    .slice(0, maxQueueSize)
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const person = customers.find(
        (customer) => customer.name === entry.name,
      );
      const product = availableProducts.find(
        (item) => item.id === entry.productId,
      );
      if (
        !person ||
        !product ||
        !Number.isSafeInteger(entry.quantity) ||
        entry.quantity < 1 ||
        entry.quantity > maxOrderQuantityCap
      ) {
        return null;
      }
      return {
        name: person.name,
        avatar: person.avatar,
        productId: product.id,
        quantity: entry.quantity,
        isSpecial: Boolean(entry.isSpecial),
        status: "queued",
        patienceFinishAt: Number.isFinite(entry.patienceFinishAt)
          ? entry.patienceFinishAt
          : null,
        finishAt: null,
        stockBuyerIssue: null,
      };
    })
    .filter(Boolean);
}

const initialState = {
  cash: 250,
  difficulty: "normal",
  day: 1,
  clockMinutes: 0,
  dayCompleted: false,
  closing: false,
  savedAt: null,
  lastSummary: null,
  pausedAt: null,
  revenue: 0,
  weeklyRevenue: 0,
  customers: 0,
  sold: 0,
  rating: 5.0,
  rebirthCount: 0,
  branchCount: 1,
  activeBranchId: "branch-1",
  branches: [],
  tutorialCompleted: false,
  timeSpeed: 1,
  open: false,
  currentCustomer: null,
  customerQueue: [],
  nextCustomerAt: null,
  customerCooldownMs: 0,
  discountEnabled: false,
  customerProfiles: createCustomerProfiles(),
  feedbackHistory: [],
  salesHistory: [],
  stockPurchaseHistory: [],
  upgradePurchaseHistory: [],
  staffPayrollHistory: [],
  pendingVipRequest: null,
  pendingVipOffer: null,
  pendingVipMinimumPrice: null,
  pendingVipCounterOffer: null,
  ingredients: ingredientCatalog.map((ingredient) => ({ ...ingredient })),
  missionState: createMissionState(),
  staff: { cashier: false, cook: false, stockBuyer: false },
  upgrades: {
    fastDelivery: false,
    maxOrderQuantity: initialMaxOrderQuantity,
    preparationSpeed: 0,
    customerWaitTime: 0,
    customerQueueLevel: 0,
    fastForward2xUnlocked: false,
    fastForwardHighSpeedsUnlocked: false,
    productExpansion: 0,
  },
  settings: { shopName: "Milo's Corner", largeText: false, darkMode: true },
  level: 1,
  shopLevelCustomers: 0,
  shopLevelProgressionVersion,
  activities: [
    {
      icon: "＋",
      title: "New shop",
      detail: "Your pantry is empty",
      value: "$250",
      minus: false,
    },
    {
      icon: "♡",
      title: "Starting rating",
      detail: "Ready to welcome customers",
      value: "5.0",
      minus: false,
    },
    {
      icon: "▣",
      title: "First step",
      detail: "Buy ingredients to begin",
      value: "",
      minus: false,
    },
  ],
};

function createInitialState() {
  const mainBranch = createBranchRecord("branch-1", "corner");
  return {
    ...initialState,
    open: false,
    currentCustomer: null,
    branches: [mainBranch],
    activeBranchId: mainBranch.id,
    ingredients: mainBranch.ingredients,
    staff: { ...initialState.staff },
    upgrades: { ...initialState.upgrades },
    settings: { ...initialState.settings },
    activities: initialState.activities.map((activity) => ({ ...activity })),
    customerProfiles: createCustomerProfiles(),
    feedbackHistory: [],
    salesHistory: [],
    stockPurchaseHistory: [],
    upgradePurchaseHistory: [],
    staffPayrollHistory: [],
    missionState: createMissionState(),
  };
}

let state = createInitialState();
let salesHistoryDaySelection = null;
const saved = localStorage.getItem("corner-shop-save");
let hasSavedGame = false;
if (saved) {
  try {
    const parsed = JSON.parse(saved);
    const savedProductExpansionLevel = Number.isSafeInteger(
      parsed.upgrades && parsed.upgrades.productExpansion,
    )
      ? Math.min(
          productExpansionLevelMax,
          Math.max(0, parsed.upgrades.productExpansion),
        )
      : 0;
    const branchState = normalizeBranchState(
      parsed,
      savedProductExpansionLevel,
    );
    const activeBranch = branchState.branches.find(
      (branch) => branch.id === branchState.activeBranchId,
    );
    const savedCustomerQueueLevel =
      parsed.upgrades &&
      Number.isInteger(parsed.upgrades.customerQueueLevel)
        ? Math.min(
            customerQueueMaxLevel,
            Math.max(0, parsed.upgrades.customerQueueLevel),
          )
        : 0;
    const savedCustomerQueue = normalizeCustomerQueue(
      parsed.customerQueue,
      activeBranch,
      parsed.open && !parsed.closing ? savedCustomerQueueLevel : 0,
    );
    const legacyOpenSaveWithoutTimestamp =
      Boolean(parsed.open) &&
      !Number.isFinite(parsed.pausedAt) &&
      !Number.isFinite(parsed.savedAt);
    const resumableOrder =
      parsed.currentCustomer &&
      [
        "waiting",
        "unavailable",
        "leaving",
        "accepted",
        "minigame",
        "making",
        "ready",
        "cashiering",
      ].includes(parsed.currentCustomer.status) &&
      menu.some(
        (product) =>
          product.id === parsed.currentCustomer.productId &&
          (product.shopType || "corner") === activeBranch.type,
      )
        ? parsed.currentCustomer
        : null;
    const pendingVipRequest =
      typeof parsed.pendingVipRequest === "string" &&
      customers.some((customer) => customer.name === parsed.pendingVipRequest)
        ? parsed.pendingVipRequest
        : null;
    const pendingVipOffer = pendingVipRequest
      ? Number.isSafeInteger(parsed.pendingVipOffer) &&
        parsed.pendingVipOffer >= vipMinimumOffer &&
        parsed.pendingVipOffer <= vipMaximumOffer
        ? parsed.pendingVipOffer
        : vipMaximumOffer
      : null;
    const pendingVipMinimumPrice = pendingVipRequest
      ? Number.isSafeInteger(parsed.pendingVipMinimumPrice) &&
        parsed.pendingVipMinimumPrice >= vipMinimumOffer &&
        parsed.pendingVipMinimumPrice <= pendingVipOffer
        ? parsed.pendingVipMinimumPrice
        : Math.min(3000, pendingVipOffer)
      : null;
    const pendingVipCounterOffer =
      pendingVipRequest &&
      Number.isSafeInteger(parsed.pendingVipCounterOffer) &&
      parsed.pendingVipCounterOffer >= pendingVipMinimumPrice &&
      parsed.pendingVipCounterOffer <= pendingVipOffer
        ? parsed.pendingVipCounterOffer
        : null;
    const savedRebirthCount =
      Number.isSafeInteger(parsed.rebirthCount) && parsed.rebirthCount >= 0
        ? parsed.rebirthCount
        : 0;
    const parsedShopLevel = Number.isSafeInteger(parsed.level)
      ? Math.max(1, parsed.level)
      : initialState.level;
    const levelForCurrentProgression =
      parsed.shopLevelProgressionVersion === 2 && savedRebirthCount > 0
        ? parsedShopLevel -
          savedRebirthCount * (initialShopLevelCap + shopLevelsPerRebirth) +
          1
        : parsedShopLevel;
    const savedShopLevel = Math.min(
      getMaxShopLevel(savedRebirthCount),
      Math.max(1, levelForCurrentProgression),
    );
    const savedShopLevelCustomers =
      Number.isSafeInteger(parsed.shopLevelProgressionVersion) &&
      parsed.shopLevelProgressionVersion >= shopLevelProgressionVersion &&
      Number.isSafeInteger(parsed.shopLevelCustomers) &&
      parsed.shopLevelCustomers >= 0
        ? Math.min(
            getCustomersRequiredForNextLevel(savedShopLevel) - 1,
            parsed.shopLevelCustomers,
          )
        : 0;
    delete parsed.shopLevelXp;
    state = {
      ...initialState,
      ...parsed,
      ...branchState,
      level: savedShopLevel,
      shopLevelCustomers: savedShopLevelCustomers,
      difficulty: Object.prototype.hasOwnProperty.call(
        difficultyPresets,
        parsed.difficulty,
      )
        ? parsed.difficulty
        : "normal",
      tutorialCompleted: Boolean(parsed.tutorialCompleted),
      open: Boolean(parsed.open),
      discountEnabled: Boolean(parsed.discountEnabled),
      customerProfiles: createCustomerProfiles(
        parsed.customerProfiles,
        parsed.day,
      ),
      feedbackHistory: normalizeFeedbackHistory(parsed.feedbackHistory),
      salesHistory: normalizeSalesHistory(parsed.salesHistory),
      stockPurchaseHistory: normalizeStockPurchaseHistory(
        parsed.stockPurchaseHistory,
      ),
      upgradePurchaseHistory: normalizeUpgradePurchaseHistory(
        parsed.upgradePurchaseHistory,
      ),
      staffPayrollHistory: normalizeStaffPayrollHistory(
        parsed.staffPayrollHistory,
      ),
      missionState: normalizeMissionState(parsed.missionState),
      pendingVipRequest,
      pendingVipOffer,
      pendingVipMinimumPrice,
      pendingVipCounterOffer,
      currentCustomer: resumableOrder,
      savedAt: Number.isFinite(parsed.savedAt) ? parsed.savedAt : null,
      pausedAt: parsed.open
        ? Number.isFinite(parsed.pausedAt)
          ? parsed.pausedAt
          : Number.isFinite(parsed.savedAt)
            ? parsed.savedAt
            : Date.now()
        : null,
      staff: { ...initialState.staff, ...(parsed.staff || {}) },
      rebirthCount: savedRebirthCount,
      shopLevelProgressionVersion,
      timeSpeed: timeSpeedOptions.includes(parsed.timeSpeed)
        ? parsed.timeSpeed
        : 1,
      customerQueue: savedCustomerQueue,
      upgrades: {
        ...initialState.upgrades,
        ...(parsed.upgrades || {}),
        maxOrderQuantity:
          parsed.upgrades && Number.isInteger(parsed.upgrades.maxOrderQuantity)
            ? Math.min(
                maxOrderQuantityCap,
                Math.max(
                  initialMaxOrderQuantity,
                  parsed.upgrades.maxOrderQuantity,
                ),
              )
            : initialMaxOrderQuantity,
        preparationSpeed:
          parsed.upgrades && Number.isInteger(parsed.upgrades.preparationSpeed)
            ? Math.min(
                preparationSpeedMaxLevel,
                Math.max(0, parsed.upgrades.preparationSpeed),
              )
            : 0,
        customerWaitTime:
          parsed.upgrades && Number.isInteger(parsed.upgrades.customerWaitTime)
            ? Math.min(
                customerWaitTimeMaxLevel,
                Math.max(0, parsed.upgrades.customerWaitTime),
              )
            : 0,
        customerQueueLevel: savedCustomerQueueLevel,
        productExpansion: savedProductExpansionLevel,
        fastForward2xUnlocked: Boolean(
          parsed.upgrades && parsed.upgrades.fastForward2xUnlocked,
        ),
        fastForwardHighSpeedsUnlocked: Boolean(
          (parsed.upgrades && parsed.upgrades.fastForwardHighSpeedsUnlocked) ||
          (Number.isFinite(parsed.cash) &&
            parsed.cash >= fastForwardHighSpeedCashThreshold),
        ),
      },
      settings: { ...initialState.settings, ...(parsed.settings || {}) },
    };
    if (state.rebirthCount >= fastForward2xRebirthRequirement) {
      state.upgrades.fastForward2xUnlocked = true;
    }
    if (state.customerQueue.length) {
      const patienceMs =
        (difficultyPresets[state.difficulty] || difficultyPresets.normal)
          .patienceMs +
        state.upgrades.customerWaitTime * customerPatienceIncreasePerLevelMs;
      const queueDeadlineReference = Number.isFinite(state.pausedAt)
        ? state.pausedAt
        : Date.now();
      state.customerQueue.forEach((customer) => {
        if (
          legacyOpenSaveWithoutTimestamp ||
          !Number.isFinite(customer.patienceFinishAt)
        ) {
          customer.patienceFinishAt =
            queueDeadlineReference + patienceMs / state.timeSpeed;
        }
      });
    }
    if (state.timeSpeed >= 2 && !state.upgrades.fastForward2xUnlocked) {
      state.timeSpeed = 1;
    } else if (
      state.timeSpeed >= 4 &&
      !state.upgrades.fastForwardHighSpeedsUnlocked
    ) {
      state.timeSpeed = 2;
    }
    hasSavedGame = true;
  } catch (error) {
    console.error("Could not load the saved shop game:", error);
  }
}

const $ = (selector) => document.querySelector(selector);
const formatMoney = (value) => {
  const formattedValue = Number.isInteger(value)
    ? Math.round(value).toLocaleString("en-US")
    : value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
  return `$${formattedValue}`;
};
function getCustomerDiscountRate(customerName) {
  const profile = state.customerProfiles[customerName];
  if (profile && profile.vip) return vipDiscountRate;
  if (profile && profile.membership) return membershipDiscountRate;
  return state.discountEnabled ? discountRate : 0;
}
const getNextPreparationSpeedCost = (level) =>
  preparationSpeedBaseCost * (level + 1);
const getNextCustomerWaitTimeCost = (level) =>
  customerWaitTimeBaseCost * (level + 1);
const getCurrentDifficultyPreset = () =>
  difficultyPresets[state.difficulty] || difficultyPresets.normal;
const getCustomerPatienceMs = () =>
  getCurrentDifficultyPreset().patienceMs +
  state.upgrades.customerWaitTime * customerPatienceIncreasePerLevelMs;
function awardShopLevelProgress() {
  if (state.level >= getMaxShopLevel(state.rebirthCount)) return false;
  state.shopLevelCustomers += 1;
  const requiredCustomers = getCustomersRequiredForNextLevel(state.level);
  if (state.shopLevelCustomers < requiredCustomers) return false;
  state.shopLevelCustomers = 0;
  state.level += 1;
  return true;
}
const getRemainingGameMs = (
  deadline,
  referenceNow = state.pausedAt || Date.now(),
) => Math.max(0, (deadline - referenceNow) * state.timeSpeed);
function rescaleTimeDeadline(deadline, oldSpeed, newSpeed, referenceNow) {
  if (!Number.isFinite(deadline)) return deadline;
  return (
    referenceNow + (Math.max(0, deadline - referenceNow) * oldSpeed) / newSpeed
  );
}
function isTimeSpeedUnlocked(speed) {
  if (speed === 1) return true;
  if (speed === 2) return state.upgrades.fastForward2xUnlocked;
  return (
    state.upgrades.fastForward2xUnlocked &&
    state.upgrades.fastForwardHighSpeedsUnlocked
  );
}
function getCustomerArrivalWaitRange() {
  const level = state.upgrades.customerWaitTime;
  const difficulty = getCurrentDifficultyPreset();
  return [
    Math.max(1, difficulty.minimumArrivalSeconds - level),
    Math.max(1, difficulty.maximumArrivalSeconds - level),
  ];
}
function getOrderPreparationSeconds(product, quantity) {
  const speedLevel = state.upgrades.preparationSpeed;
  const timeMultiplier = 1 - speedLevel * preparationTimeReductionPerLevel;
  return Math.max(1, product.secondsPerUnit * quantity * timeMultiplier);
}
const getEarningsMultiplier = () =>
  1 + state.rebirthCount * earningsMultiplierPerRebirth;
const formatMultiplier = (value) =>
  `${Number.isInteger(value) ? value : value.toFixed(1)}x`;
const getNextBranchCost = () => branchExpansionCost;
const getCurrentBranch = () =>
  state.branches.find((branch) => branch.id === state.activeBranchId) ||
  state.branches[0];
const getMenuForBranchType = (type) =>
  menu.filter(
    (product) =>
      (product.shopType || "corner") === type &&
      (!product.expansionLevel ||
        product.expansionLevel <= state.upgrades.productExpansion),
  );
const getCurrentMenu = () => {
  const branch = getCurrentBranch();
  return getMenuForBranchType(branch.type).filter((product) =>
    branch.productIds.includes(product.id),
  );
};
const getIngredient = (id) =>
  state.ingredients.find((ingredient) => ingredient.id === id);
const getCurrentShopName = () => {
  const branch = getCurrentBranch();
  return branch.type === "corner"
    ? state.settings.shopName
    : `${state.settings.shopName} · ${branch.name}`;
};
function getRandomShopName() {
  return randomShopNames[Math.floor(Math.random() * randomShopNames.length)];
}
let timerInterval = null;
let minigameInterval = null;
let deliveryInterval = null;
let businessClockInterval = null;
let customerTimeout = null;
let customerCooldownInterval = null;
let customerPatienceInterval = null;
const savedGameSlotsStorageKey = "corner-shop-save-slots";

function save() {
  if (state.cash >= fastForwardHighSpeedCashThreshold) {
    state.upgrades.fastForwardHighSpeedsUnlocked = true;
  }
  const activeBranch = getCurrentBranch();
  if (activeBranch) {
    activeBranch.ingredients = state.ingredients;
    state.branchCount = state.branches.length;
  }
  state.savedAt = Date.now();
  localStorage.setItem("corner-shop-save", JSON.stringify(state));
  hasSavedGame = true;
  updateMenuButtons();
}

function readSavedGameSlots() {
  const savedSlots = localStorage.getItem(savedGameSlotsStorageKey);
  if (!savedSlots) return [];

  const slots = JSON.parse(savedSlots);
  if (
    !Array.isArray(slots) ||
    slots.some(
      (slot) =>
        !slot ||
        typeof slot.id !== "string" ||
        typeof slot.saveData !== "string" ||
        !Number.isFinite(slot.savedAt),
    )
  ) {
    throw new Error("Saved game slots are damaged and could not be loaded.");
  }
  return slots;
}

function archiveCurrentSave() {
  const saveData = localStorage.getItem("corner-shop-save");
  if (!saveData) return false;

  const currentSave = JSON.parse(saveData);
  if (!currentSave || typeof currentSave !== "object") {
    throw new Error("The current autosave could not be archived.");
  }

  const slots = readSavedGameSlots();
  if (slots.some((slot) => slot.saveData === saveData)) return false;

  slots.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    shopName:
      typeof currentSave.settings?.shopName === "string"
        ? currentSave.settings.shopName
        : "My Shop",
    day: Number.isFinite(currentSave.day) ? currentSave.day : 1,
    cash: Number.isFinite(currentSave.cash) ? currentSave.cash : 0,
    savedAt: Date.now(),
    saveData,
  });
  localStorage.setItem(savedGameSlotsStorageKey, JSON.stringify(slots));
  return true;
}

function renderSavedGameSlots() {
  const container = $("#savedGameSlots");
  container.replaceChildren();

  let slots;
  try {
    slots = readSavedGameSlots();
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not read saved game slots.";
    container.textContent = message;
    $("#loadStatusMessage").textContent = message;
    return;
  }

  if (slots.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "saved-game-empty";
    emptyMessage.textContent = "No saved game slots yet.";
    container.append(emptyMessage);
    return;
  }

  slots.forEach((slot) => {
    const card = document.createElement("article");
    card.className = "saved-game-slot";

    const copy = document.createElement("div");
    copy.className = "saved-game-slot-copy";

    const shopName = document.createElement("strong");
    shopName.textContent =
      typeof slot.shopName === "string" ? slot.shopName : "My Shop";
    copy.append(shopName);

    const details = document.createElement("small");
    const day = Number.isFinite(slot.day) ? slot.day : 1;
    const cash = Number.isFinite(slot.cash) ? slot.cash : 0;
    details.textContent = `Day ${day} · ${formatMoney(cash)} · Saved ${new Date(slot.savedAt).toLocaleString()}`;
    copy.append(details);

    const loadButton = document.createElement("button");
    loadButton.className = "menu-button secondary";
    loadButton.type = "button";
    loadButton.textContent = "Load";
    loadButton.addEventListener("click", () => loadSavedGameSlot(slot.id));

    card.append(copy, loadButton);
    container.append(card);
  });
}

function loadSavedGameSlot(slotId) {
  try {
    const slot = readSavedGameSlots().find(
      (savedSlot) => savedSlot.id === slotId,
    );
    if (!slot) throw new Error("That saved game slot could not be found.");

    const savedState = JSON.parse(slot.saveData);
    if (
      !savedState ||
      typeof savedState !== "object" ||
      !Number.isFinite(savedState.cash) ||
      !Array.isArray(savedState.ingredients)
    ) {
      throw new Error("That saved game slot is not a valid save.");
    }

    archiveCurrentSave();
    localStorage.setItem("corner-shop-save", slot.saveData);
    location.reload();
  } catch (error) {
    $("#loadStatusMessage").textContent =
      error instanceof Error
        ? error.message
        : "Could not load that saved game.";
  }
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 1800);
}

function addActivity(icon, title, detail, value, minus = false) {
  state.activities.unshift({ icon, title, detail, value, minus });
  state.activities = state.activities.slice(0, 4);
  renderActivities();
}

function renderActivities() {
  $("#activityList").innerHTML = state.activities
    .map(
      (item) => `
    <article class="activity-item">
      <span class="activity-icon">${item.icon}</span>
      <div class="activity-copy"><strong>${item.title}</strong><small>${item.detail}</small></div>
      <span class="activity-value ${item.minus ? "minus" : ""}">${item.value}</span>
    </article>
  `,
    )
    .join("");
}

function renderCustomers() {
  $("#customerProgramSummary").textContent =
    `Regular membership unlocks at ${formatMoney(membershipSpendThreshold)} spent and lasts ${regularMembershipDurationDays} in-game days; VIP lasts ${vipMembershipDurationDays} in-game days. VIP customers cannot also be regular Members. After VIP ends, regular membership can be earned again through purchases.`;
  const customerList = $("#customerList");
  customerList.replaceChildren();

  customers.forEach((customer) => {
    const profile = state.customerProfiles[customer.name];
    const remaining = Math.max(
      0,
      membershipSpendThreshold - profile.totalSpent,
    );
    const card = document.createElement("article");
    card.className = "customer-profile";

    const heading = document.createElement("div");
    heading.className = "customer-profile-heading";
    const name = document.createElement("strong");
    name.textContent = customer.name;
    const tier = document.createElement("span");
    tier.className = `customer-tier${profile.vip ? " vip" : ""}`;
    tier.textContent = profile.vip
      ? "VIP · 20% off"
      : profile.membership
        ? "Member · 10% off"
        : "Regular";
    heading.append(name, tier);

    const details = document.createElement("div");
    details.className = "customer-profile-details";
    const spend = document.createElement("span");
    spend.textContent = `Spent ${formatMoney(profile.totalSpent)}`;
    const progressLabel = document.createElement("span");
    const membershipDaysRemaining = Number.isSafeInteger(
      profile.membershipExpiresAtDay,
    )
      ? Math.max(0, profile.membershipExpiresAtDay - state.day)
      : regularMembershipDurationDays;
    const vipDaysRemaining = Number.isSafeInteger(profile.vipExpiresAtDay)
      ? Math.max(0, profile.vipExpiresAtDay - state.day)
      : vipMembershipDurationDays;
    progressLabel.textContent = profile.vip
      ? `VIP · ${vipDaysRemaining} days left`
      : profile.membership
        ? `Member · ${membershipDaysRemaining} days left`
        : `${formatMoney(remaining)} to membership`;
    details.append(spend, progressLabel);

    const progress = document.createElement("div");
    progress.className = "customer-progress-track";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", `${customer.name} membership progress`);
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", String(membershipSpendThreshold));
    progress.setAttribute(
      "aria-valuenow",
      String(Math.min(profile.totalSpent, membershipSpendThreshold)),
    );
    const progressFill = document.createElement("div");
    progressFill.style.width = `${Math.min(100, (profile.totalSpent / membershipSpendThreshold) * 100)}%`;
    progress.append(progressFill);

    const lastFeedback = document.createElement("small");
    lastFeedback.className = "customer-profile-feedback";
    lastFeedback.textContent = profile.lastFeedback
      ? `Latest: ${profile.lastFeedback}`
      : "No feedback yet";

    card.append(heading, details, progress, lastFeedback);
    if (profile.vip) {
      const removeMembershipButton = document.createElement("button");
      removeMembershipButton.className = "customer-membership-remove";
      removeMembershipButton.type = "button";
      removeMembershipButton.textContent = "Remove VIP membership";
      removeMembershipButton.addEventListener("click", () =>
        removeVipMembership(customer.name),
      );
      card.append(removeMembershipButton);
    }
    customerList.append(card);
  });

  const feedbackList = $("#feedbackList");
  feedbackList.replaceChildren();
  if (!state.feedbackHistory.length) {
    const empty = document.createElement("p");
    empty.className = "sales-history-empty";
    empty.textContent = "Customer feedback and complaints will appear here.";
    feedbackList.append(empty);
    return;
  }

  state.feedbackHistory.forEach((entry) => {
    const item = document.createElement("article");
    item.className = `customer-feedback-entry${entry.kind === "complaint" ? " complaint" : ""}`;
    const title = document.createElement("strong");
    title.textContent = `${entry.customerName} · ${entry.kind === "complaint" ? "Complaint" : "Feedback"}`;
    const message = document.createElement("small");
    message.textContent = `${entry.message} · ${new Date(entry.timestamp).toLocaleString()}`;
    item.append(title, message);
    feedbackList.append(item);
  });
}

function removeVipMembership(customerName) {
  const profile = state.customerProfiles[customerName];
  if (!profile || !profile.vip) return;
  if (
    !confirm(
      `Remove ${customerName}'s VIP membership? They will lose the 20% discount. No refund will be issued.`,
    )
  ) {
    return;
  }

  profile.vip = false;
  profile.vipExpiresAtDay = null;
  profile.membership = false;
  profile.membershipExpiresAtDay = null;
  profile.vipRequestResolved = false;
  addActivity(
    "★",
    `${customerName}'s VIP membership ended`,
    "VIP ended; regular membership can be earned again through purchases.",
    "",
  );
  renderCustomers();
  save();
}

function calculateSalesHistoryTotals(
  sales,
  purchases,
  upgradePurchases,
  staffPayroll = [],
) {
  const totalIncome = sales.reduce((sum, sale) => sum + sale.shopIncome, 0);
  const totalIngredientCost = sales.reduce(
    (sum, sale) => sum + sale.ingredientCost,
    0,
  );
  const incomeByDay = new Map();
  sales.forEach((sale) => {
    const day = Number.isSafeInteger(sale.day) ? sale.day : "legacy";
    incomeByDay.set(day, (incomeByDay.get(day) || 0) + sale.shopIncome);
  });
  const taxExpense = [...incomeByDay.values()].reduce(
    (sum, dayIncome) => sum + Math.round(dayIncome * 0.1 * 100) / 100,
    0,
  );
  const totalPurchases = purchases.reduce(
    (sum, purchase) => sum + purchase.totalCost,
    0,
  );
  const totalUpgradePurchases = upgradePurchases.reduce(
    (sum, purchase) => sum + purchase.cost,
    0,
  );
  const totalStaffPayroll = staffPayroll.reduce(
    (sum, payroll) => sum + payroll.cost,
    0,
  );
  const totalExpenses =
    totalIngredientCost +
    taxExpense +
    totalPurchases +
    totalUpgradePurchases +
    totalStaffPayroll;
  const netProfit = Math.round((totalIncome - totalExpenses) * 100) / 100;
  return {
    totalIncome,
    totalExpenses: Math.round(totalExpenses * 100) / 100,
    netProfit,
    totalPurchases,
    totalUpgradePurchases,
    totalStaffPayroll,
  };
}

function renderSalesHistory() {
  const daySelect = $("#salesHistoryDaySelect");
  const hasUndatedHistory = [
    ...state.salesHistory,
    ...state.stockPurchaseHistory,
    ...state.upgradePurchaseHistory,
    ...state.staffPayrollHistory,
  ].some((entry) => !Number.isSafeInteger(entry.day));
  const selectedDayValue =
    salesHistoryDaySelection === "legacy" && hasUndatedHistory
      ? "legacy"
      : Number.isSafeInteger(salesHistoryDaySelection) &&
          salesHistoryDaySelection <= state.day
        ? String(salesHistoryDaySelection)
        : String(state.day);
  daySelect.replaceChildren();
  for (let day = state.day; day >= 1; day -= 1) {
    const option = document.createElement("option");
    option.value = String(day);
    option.textContent = `Day ${day} History`;
    daySelect.append(option);
  }
  if (hasUndatedHistory) {
    const legacyOption = document.createElement("option");
    legacyOption.value = "legacy";
    legacyOption.textContent = "Earlier History · day unknown";
    daySelect.append(legacyOption);
  }
  daySelect.value = selectedDayValue;
  salesHistoryDaySelection =
    selectedDayValue === "legacy" ? "legacy" : Number(selectedDayValue);

  const isSelectedDay = (entry) =>
    selectedDayValue === "legacy"
      ? !Number.isSafeInteger(entry.day)
      : entry.day === Number(selectedDayValue);
  const daySales = state.salesHistory.filter(isSelectedDay);
  const dayPurchases = state.stockPurchaseHistory.filter(isSelectedDay);
  const dayUpgradePurchases =
    state.upgradePurchaseHistory.filter(isSelectedDay);
  const dayStaffPayroll = state.staffPayrollHistory.filter(isSelectedDay);

  const rows = $("#salesHistoryRows");
  rows.replaceChildren();
  daySales.forEach((sale) => {
    const row = document.createElement("tr");
    const isVipMembership = sale.type === "vip-membership";
    const values = [
      sale.specialCustomer ? `⭐ ${sale.customerName} (OP)` : sale.customerName,
      isVipMembership
        ? `${sale.productEmoji} ${sale.productName}`
        : `${sale.quantity} × ${sale.productEmoji} ${sale.productName}`,
      sale.branchName || "Main Shop",
      sale.discountRate > 0 ? `${sale.discountRate * 100}%` : "—",
      sale.paymentMethod,
      formatMoney(sale.amountPaid),
      formatMoney(sale.shopIncome),
      formatMoney(sale.ingredientCost),
      new Date(sale.timestamp).toLocaleString(),
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    rows.append(row);
  });
  $("#salesHistoryEmpty").hidden = daySales.length > 0;
  const purchaseRows = $("#stockPurchaseRows");
  purchaseRows.replaceChildren();
  dayPurchases.forEach((purchase) => {
    const row = document.createElement("tr");
    const values = [
      purchase.source === "stock-buyer"
        ? `${purchase.branchName} · Stock Buyer`
        : purchase.branchName,
      purchase.items
        .map(
          (item) => `${item.quantity} × ${item.emoji} ${item.ingredientName}`,
        )
        .join(", "),
      formatMoney(purchase.totalCost),
      new Date(purchase.timestamp).toLocaleString(),
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    purchaseRows.append(row);
  });
  $("#stockPurchasesEmpty").hidden = dayPurchases.length > 0;
  const upgradeRows = $("#upgradePurchaseRows");
  upgradeRows.replaceChildren();
  dayUpgradePurchases.forEach((purchase) => {
    const row = document.createElement("tr");
    const values = [
      purchase.upgradeName,
      formatMoney(purchase.cost),
      new Date(purchase.timestamp).toLocaleString(),
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    upgradeRows.append(row);
  });
  $("#upgradePurchasesEmpty").hidden = dayUpgradePurchases.length > 0;

  const dayTotals = calculateSalesHistoryTotals(
    daySales,
    dayPurchases,
    dayUpgradePurchases,
    dayStaffPayroll,
  );
  const allTimeTotals = calculateSalesHistoryTotals(
    state.salesHistory,
    state.stockPurchaseHistory,
    state.upgradePurchaseHistory,
    state.staffPayrollHistory,
  );
  $("#salesAllTimeIncome").textContent = formatMoney(allTimeTotals.totalIncome);
  $("#salesAllTimeExpenses").textContent = formatMoney(
    allTimeTotals.totalExpenses,
  );
  $("#salesAllTimeNetProfit").textContent = formatMoney(
    allTimeTotals.netProfit,
  );
  $("#salesAllTimeNetProfit").parentElement.classList.toggle(
    "is-negative",
    allTimeTotals.netProfit < 0,
  );
  $("#salesTotalIncome").textContent = formatMoney(dayTotals.totalIncome);
  $("#salesTotalExpenses").textContent = formatMoney(dayTotals.totalExpenses);
  $("#salesNetProfit").textContent = formatMoney(dayTotals.netProfit);
  $("#salesNetProfit").parentElement.classList.toggle(
    "is-negative",
    dayTotals.netProfit < 0,
  );
  const dayLabel =
    selectedDayValue === "legacy"
      ? "Earlier History · day unknown"
      : `Day ${selectedDayValue} History`;
  $("#salesHistorySummary").textContent =
    `${dayLabel} · ${daySales.length} sale${daySales.length === 1 ? "" : "s"} or membership payment${daySales.length === 1 ? "" : "s"}`;
  $("#stockPurchaseSummary").textContent =
    `${dayPurchases.length} purchase${dayPurchases.length === 1 ? "" : "s"} · ${formatMoney(dayTotals.totalPurchases)} spent`;
  $("#upgradePurchaseSummary").textContent =
    `${dayUpgradePurchases.length} upgrade${dayUpgradePurchases.length === 1 ? "" : "s"} · ${formatMoney(dayTotals.totalUpgradePurchases)} spent`;
}

function refreshMissionPeriods() {
  const today = getLocalDateKey();
  const thisWeek = getLocalWeekKey();
  let changed = false;
  if (state.missionState.daily.period !== today) {
    state.missionState.daily = createMissionPeriod(
      dailyMissionDefinitions,
      today,
    );
    changed = true;
  }
  if (state.missionState.weekly.period !== thisWeek) {
    state.missionState.weekly = createMissionPeriod(
      weeklyMissionDefinitions,
      thisWeek,
    );
    changed = true;
  }
  if (changed) save();
}

function updateMissionProgress(metric, amount) {
  refreshMissionPeriods();
  [state.missionState.daily, state.missionState.weekly].forEach((mission) => {
    if (mission.metric === metric) {
      mission.progress = Math.min(mission.target, mission.progress + amount);
    }
  });
}

function getAchievementProgress(achievement) {
  if (achievement.stat === "branches") return state.branches.length;
  if (achievement.stat === "loginStreak") {
    return state.missionState.login.streak;
  }
  return state.missionState.careerStats[achievement.stat] || 0;
}

function renderMissionNavigation() {
  const completedMissionAvailable = [
    state.missionState.daily,
    state.missionState.weekly,
  ].some((mission) => mission.progress >= mission.target && !mission.claimed);
  const hasNotification =
    completedMissionAvailable ||
    state.missionState.achievementNotificationPending;
  $("#missionsNotificationDot").hidden = !hasNotification;
  $("#missionsNavButton").setAttribute(
    "aria-label",
    hasNotification
      ? "Missions & Rewards, completion available"
      : "Missions & Rewards",
  );
}

function checkAchievements() {
  let unlockedAchievement = false;
  achievementDefinitions.forEach((achievement) => {
    if (
      state.missionState.achievements[achievement.id] ||
      getAchievementProgress(achievement) < achievement.target
    ) {
      return;
    }
    state.missionState.achievements[achievement.id] = true;
    unlockedAchievement = true;
    state.cash += achievement.reward;
    addActivity(
      "🏆",
      `Achievement unlocked: ${achievement.title}`,
      achievement.description,
      `+${formatMoney(achievement.reward)}`,
    );
  });
  if (unlockedAchievement && $("#missionsView").hidden) {
    state.missionState.achievementNotificationPending = true;
  }
  renderMissionNavigation();
}

function renderMissionPeriod(prefix, mission) {
  const complete = mission.progress >= mission.target;
  $(`#${prefix}MissionName`).textContent = mission.title;
  $(`#${prefix}MissionDescription`).textContent = mission.description;
  $(`#${prefix}MissionReward`).textContent = formatMoney(mission.reward);
  $(`#${prefix}MissionProgress`).style.width =
    `${Math.min(100, (mission.progress / mission.target) * 100)}%`;
  const progressText =
    mission.metric === "earnings"
      ? `${formatMoney(mission.progress)} / ${formatMoney(mission.target)}`
      : `${Math.floor(mission.progress)} / ${mission.target}`;
  $(`#${prefix}MissionStatus`).textContent = mission.claimed
    ? `${progressText} · reward claimed`
    : complete
      ? `${progressText} · mission complete`
      : progressText;
  const button = $(
    `#claim${prefix === "daily" ? "Daily" : "Weekly"}MissionButton`,
  );
  button.disabled = !complete || mission.claimed;
  button.textContent = mission.claimed
    ? "Reward claimed"
    : complete
      ? `Claim ${formatMoney(mission.reward)}`
      : "In progress";
}

function renderMissions() {
  refreshMissionPeriods();
  $("#missionProgramSummary").textContent =
    "Missions and rewards are shared across your shops. Daily missions reset at midnight, weekly missions reset every Monday, and achievement cash rewards are paid automatically when unlocked.";
  renderMissionPeriod("daily", state.missionState.daily);
  renderMissionPeriod("weekly", state.missionState.weekly);

  const login = state.missionState.login;
  const today = getLocalDateKey();
  const claimedToday = login.lastClaimDate === today;
  const rewardIndex =
    Math.max(0, (login.streak || 1) - 1) % loginRewardAmounts.length;
  $("#loginRewardValue").textContent = formatMoney(
    loginRewardAmounts[rewardIndex],
  );
  $("#loginRewardStreak").textContent =
    `Login streak: ${login.streak} day${login.streak === 1 ? "" : "s"}`;
  $("#loginRewardDescription").textContent =
    "Claim once per day. The reward increases through a 7-day streak.";
  $("#loginRewardStatus").textContent = claimedToday
    ? "Today's login reward has been claimed."
    : "Your next claim is ready.";
  $("#claimLoginRewardButton").disabled = claimedToday;
  $("#claimLoginRewardButton").textContent = claimedToday
    ? "Claimed today"
    : `Claim ${formatMoney(loginRewardAmounts[rewardIndex])}`;

  const achievementList = $("#achievementList");
  achievementList.replaceChildren();
  achievementDefinitions.forEach((achievement) => {
    const progress = getAchievementProgress(achievement);
    const unlocked = state.missionState.achievements[achievement.id];
    const card = document.createElement("article");
    card.className = `achievement-card${unlocked ? " is-unlocked" : ""}`;
    const heading = document.createElement("div");
    heading.className = "achievement-card-heading";
    const title = document.createElement("strong");
    title.textContent = `${unlocked ? "🏆" : "◇"} ${achievement.title}`;
    const reward = document.createElement("span");
    reward.textContent = `Reward: ${formatMoney(achievement.reward)}`;
    heading.append(title, reward);
    const description = document.createElement("p");
    description.textContent = achievement.description;
    const meter = document.createElement("div");
    meter.className = "mission-progress-track";
    const fill = document.createElement("div");
    fill.style.width = `${Math.min(100, (progress / achievement.target) * 100)}%`;
    meter.append(fill);
    const status = document.createElement("small");
    status.textContent = unlocked
      ? `Unlocked · ${formatMoney(achievement.reward)} reward paid`
      : achievement.stat === "earnings"
        ? `${formatMoney(Math.min(progress, achievement.target))} / ${formatMoney(achievement.target)}`
        : `${Math.min(progress, achievement.target)} / ${achievement.target}`;
    card.append(heading, description, meter, status);
    achievementList.append(card);
  });
  renderMissionNavigation();
}

function claimMission(period) {
  refreshMissionPeriods();
  const mission =
    period === "daily" ? state.missionState.daily : state.missionState.weekly;
  if (mission.claimed || mission.progress < mission.target) {
    toast("Complete the mission before claiming its reward");
    return;
  }
  mission.claimed = true;
  state.cash += mission.reward;
  addActivity(
    "🎁",
    `${period === "daily" ? "Daily" : "Weekly"} mission reward`,
    mission.title,
    `+${formatMoney(mission.reward)}`,
  );
  renderAll();
  toast(`${formatMoney(mission.reward)} mission reward claimed`);
}

function claimDailyLoginReward() {
  const login = state.missionState.login;
  const today = getLocalDateKey();
  if (login.lastClaimDate === today) {
    toast("You already claimed today's login reward");
    return;
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  login.streak =
    login.lastClaimDate === getLocalDateKey(yesterday)
      ? (login.streak % loginRewardAmounts.length) + 1
      : 1;
  const reward = loginRewardAmounts[login.streak - 1];
  login.lastClaimDate = today;
  state.cash += reward;
  addActivity(
    "🎁",
    "Daily login reward claimed",
    `Day ${login.streak} login streak`,
    `+${formatMoney(reward)}`,
  );
  checkAchievements();
  renderAll();
  toast(`Daily login reward: ${formatMoney(reward)}`);
}

function recordCustomerFeedback(customerName) {
  const profile = state.customerProfiles[customerName];
  const complaint = Math.random() < customerComplaintChance;
  const choices = complaint ? complaintMessages : positiveFeedbackMessages;
  const message = choices[Math.floor(Math.random() * choices.length)];
  profile.lastFeedback = message;
  if (complaint) {
    state.rating = Math.max(
      1,
      Math.round((state.rating - customerComplaintPenalty) * 10) / 10,
    );
  }
  state.feedbackHistory.unshift({
    customerName,
    kind: complaint ? "complaint" : "feedback",
    message,
    timestamp: Date.now(),
  });
  state.feedbackHistory = state.feedbackHistory.slice(0, feedbackHistoryLimit);
  addActivity(
    complaint ? "!" : "♡",
    complaint ? `${customerName} complained` : `Feedback from ${customerName}`,
    message,
    complaint ? `-${customerComplaintPenalty.toFixed(1)} rating` : "",
    complaint,
  );
}

function setVipOfferInputRange() {
  const customerOffer = state.pendingVipOffer || vipMaximumOffer;
  const offerInput = $("#vipOfferInput");
  $("#vipOfferRange").textContent =
    `Your offer · ${formatMoney(vipMinimumOffer)}–${formatMoney(vipMaximumOffer)}`;
  offerInput.min = String(vipMinimumOffer);
  offerInput.max = String(vipMaximumOffer);
  offerInput.step = String(vipOfferIncrement);
  offerInput.value = customerOffer;
}

function showVipRequestDialog() {
  if (!state.pendingVipRequest) return;
  const counterOffer = state.pendingVipCounterOffer;
  if (Number.isFinite(counterOffer)) {
    $("#vipRequestMessage").textContent =
      `${state.pendingVipRequest} cannot accept your offer and counters with ${formatMoney(counterOffer)}.`;
    $("#vipInitialActions").hidden = true;
    $("#vipNegotiationControls").hidden = true;
    $("#vipCounterActions").hidden = false;
    $("#acceptVipCounterButton").textContent =
      `Accept ${formatMoney(counterOffer)}`;
  } else {
    const customerOffer = state.pendingVipOffer || vipMaximumOffer;
    $("#vipRequestMessage").textContent =
      `${state.pendingVipRequest} is offering ${formatMoney(customerOffer)} for VIP membership.`;
    $("#vipInitialActions").hidden = false;
    $("#vipNegotiationControls").hidden = true;
    $("#vipCounterActions").hidden = true;
    $("#acceptVipRequestButton").textContent =
      `Accept ${formatMoney(customerOffer)}`;
    setVipOfferInputRange();
  }
  if (!$("#vipRequestDialog").open) $("#vipRequestDialog").showModal();
}

function maybePromptForVip(customerName) {
  const profile = state.customerProfiles[customerName];
  if (
    !profile ||
    profile.vip ||
    profile.vipRequestResolved ||
    Math.random() >= vipRequestChance
  )
    return false;
  profile.vipRequestResolved = true;
  state.pendingVipRequest = customerName;
  const availableOfferCount =
    (vipMaximumOffer - vipMinimumOffer) / vipOfferIncrement + 1;
  state.pendingVipOffer =
    vipMinimumOffer +
    Math.floor(Math.random() * availableOfferCount) * vipOfferIncrement;
  const acceptableOfferCount =
    (state.pendingVipOffer - vipMinimumOffer) / vipOfferIncrement + 1;
  state.pendingVipMinimumPrice =
    vipMinimumOffer +
    Math.floor(Math.random() * acceptableOfferCount) * vipOfferIncrement;
  state.pendingVipCounterOffer = null;
  showVipRequestDialog();
  save();
  return true;
}

function answerVipRequest(
  approved,
  agreedPrice = state.pendingVipOffer || vipMaximumOffer,
) {
  const customerName = state.pendingVipRequest;
  if (!customerName) return;
  const profile = state.customerProfiles[customerName];
  state.pendingVipRequest = null;
  state.pendingVipOffer = null;
  state.pendingVipMinimumPrice = null;
  state.pendingVipCounterOffer = null;
  if (approved && profile) {
    profile.vip = true;
    profile.vipExpiresAtDay = state.day + vipMembershipDurationDays;
    profile.membership = false;
    profile.membershipExpiresAtDay = null;
    state.cash += agreedPrice;
    state.revenue += agreedPrice;
    state.weeklyRevenue += agreedPrice;
    salesHistoryDaySelection = state.day;
    state.salesHistory.unshift({
      type: "vip-membership",
      customerName,
      branchName: getCurrentBranch().name,
      amountPaid: agreedPrice,
      shopIncome: agreedPrice,
      ingredientCost: 0,
      timestamp: Date.now(),
      day: state.day,
    });
    state.salesHistory = limitHistoryPerDay(state.salesHistory);
    addActivity(
      "★",
      `${customerName} became a VIP`,
      `Paid ${formatMoney(agreedPrice)} · 20% off future orders`,
      `+${formatMoney(agreedPrice)}`,
    );
  }
  if ($("#vipRequestDialog").open) $("#vipRequestDialog").close();
  renderAll();
  if (state.open && !state.closing) promoteNextCustomer();
  if (!state.tutorialCompleted) openTutorial();
}

function openVipNegotiation() {
  if (!state.pendingVipRequest) return;
  $("#vipInitialActions").hidden = true;
  $("#vipNegotiationControls").hidden = false;
  $("#vipCounterActions").hidden = true;
  setVipOfferInputRange();
  $("#vipOfferInput").focus();
}

function submitVipOffer() {
  const offer = Number($("#vipOfferInput").value);
  if (
    !Number.isSafeInteger(offer) ||
    offer < vipMinimumOffer ||
    offer > vipMaximumOffer
  ) {
    toast(
      `Enter an offer from ${formatMoney(vipMinimumOffer)} to ${formatMoney(vipMaximumOffer)}`,
    );
    return;
  }

  const minimumPrice = state.pendingVipMinimumPrice || vipMinimumOffer;
  if (Math.random() < 0.5) {
    answerVipRequest(true, offer);
    return;
  }

  state.pendingVipCounterOffer = minimumPrice;
  showVipRequestDialog();
  save();
}

function getCart() {
  return getCurrentBranch().cart;
}

function getCartQuantity(ingredientId) {
  const entry = getCart().find((item) => item.ingredientId === ingredientId);
  return entry ? entry.quantity : 0;
}

function getCartRoom(ingredient) {
  const reservedStock = ingredient.deliveryFinishAt
    ? ingredient.deliveryQuantity
    : 0;
  return Math.max(
    0,
    ingredient.capacity -
      ingredient.stock -
      reservedStock -
      getCartQuantity(ingredient.id),
  );
}

function renderIngredients() {
  const activeCategories = [
    ...new Set(state.ingredients.map((ingredient) => ingredient.use)),
  ];
  if (
    selectedIngredientCategory !== "All" &&
    !activeCategories.includes(selectedIngredientCategory)
  ) {
    selectedIngredientCategory = "All";
  }
  const electronicsShop = getCurrentBranch().type === "electronics";
  const emptyStockMessage = electronicsShop
    ? "No products match your search."
    : "No ingredients match your search.";
  $("#ingredientNoResults").textContent = emptyStockMessage;
  $("#inventoryIngredientNoResults").textContent = emptyStockMessage;
  $("#shopInventoryEyebrow").textContent = electronicsShop
    ? "PRODUCT INVENTORY"
    : getCurrentBranch().type === "pizza"
      ? "PIZZA PANTRY"
      : "PANTRY INVENTORY";
  $("#shopInventoryTitle").textContent = electronicsShop
    ? "Products for sale"
    : getCurrentBranch().type === "pizza"
      ? "Pizza ingredients"
      : "Ingredients & supplies";
  $("#allStockTitle").textContent = electronicsShop
    ? "All products"
    : "All stock";
  $("#restockAllButton").innerHTML = electronicsShop
    ? "Add stock to cart <span>↗</span>"
    : "Add ingredients to cart <span>↗</span>";
  $("#inventoryRestockAllButton").innerHTML = electronicsShop
    ? "Add stock to cart <span>↗</span>"
    : "Add ingredients to cart <span>↗</span>";
  const searchQuery = ingredientSearchQuery.trim().toLowerCase();
  const filteredIngredients = state.ingredients.filter((ingredient) => {
    const matchesCategory =
      selectedIngredientCategory === "All" ||
      ingredient.use === selectedIngredientCategory;
    const matchesSearch =
      !searchQuery ||
      [ingredient.name, ingredient.use].some((value) =>
        value.toLowerCase().includes(searchQuery),
      );
    return matchesCategory && matchesSearch;
  });
  const ingredientCards = filteredIngredients
    .map((ingredient) => {
      const low = ingredient.stock > 0 && ingredient.stock <= 5;
      const delivering = Boolean(ingredient.deliveryFinishAt);
      const addableQuantity = Math.min(5, getCartRoom(ingredient));
      const deliveryRemaining = delivering
        ? Math.ceil(getRemainingGameMs(ingredient.deliveryFinishAt) / 1000)
        : 0;
      return `
      <article
        class="product-card"
        data-restock="${ingredient.id}"
        role="button"
        aria-disabled="${addableQuantity === 0 || delivering}"
        aria-label="${delivering ? `${ingredient.name} delivery is on the way` : `Add ${addableQuantity} ${ingredient.name} to cart`}"
        tabindex="${addableQuantity === 0 || delivering ? "-1" : "0"}"
      >
        <div class="product-top">
          <span class="product-emoji">${ingredient.emoji}</span>
          <span class="stock-count ${ingredient.stock === 0 ? "out-of-stock" : low ? "low" : ""}">${ingredient.stock === 0 ? "Out of stock" : ingredient.stock}</span>
        </div>
        <h3>${ingredient.name}</h3>
        <span class="ingredient-category">For ${ingredient.use}</span>
        <p>Cost ${formatMoney(ingredient.cost)} each</p>
        <p class="delivery-info ${delivering ? "is-delivering" : ""}">${
          delivering
            ? `Arrives in <span data-delivery-countdown="${ingredient.id}">${deliveryRemaining}s</span>`
            : "Available immediately"
        }</p>
        <div class="product-footer">
          <strong class="product-price">${formatMoney(ingredient.cost)}<small class="unit-label"> / unit</small></strong>
          <span class="restock-button product-add-hint" aria-hidden="true">${delivering ? "On the way" : `+ Add ${addableQuantity}`}</span>
        </div>
      </article>
    `;
    })
    .join("");

  $("#shelfGrid").innerHTML = ingredientCards;
  $("#inventoryShelfGrid").innerHTML = ingredientCards;
  $("#ingredientNoResults").hidden = filteredIngredients.length > 0;
  $("#inventoryIngredientNoResults").hidden = filteredIngredients.length > 0;

  const categoryMarkup = ["All", ...activeCategories]
    .map(
      (category) =>
        `<button class="ingredient-category-button" type="button" data-ingredient-category="${category}" aria-pressed="${category === selectedIngredientCategory}">${category === "All" ? "All" : `For ${category}`}</button>`,
    )
    .join("");
  [
    $("#ingredientCategoryFilters"),
    $("#inventoryIngredientCategoryFilters"),
  ].forEach((container) => {
    container.innerHTML = categoryMarkup;
    container
      .querySelectorAll("[data-ingredient-category]")
      .forEach((button) => {
        button.setAttribute(
          "aria-pressed",
          String(
            button.dataset.ingredientCategory === selectedIngredientCategory,
          ),
        );
      });
  });
  [$("#ingredientSearch"), $("#inventoryIngredientSearch")].forEach((input) => {
    if (input !== document.activeElement) input.value = ingredientSearchQuery;
  });

  const totalStock = state.ingredients.reduce(
    (sum, ingredient) => sum + ingredient.stock,
    0,
  );
  $("#stockBadge").textContent = totalStock;
  document.querySelectorAll("[data-cart-count]").forEach((count) => {
    count.textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
  });
  document.querySelectorAll("[data-restock]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") !== "true") {
        restock(button.dataset.restock);
      }
    });
    button.addEventListener("keydown", (event) => {
      if (
        button.getAttribute("aria-disabled") !== "true" &&
        (event.key === "Enter" || event.key === " ")
      ) {
        event.preventDefault();
        restock(button.dataset.restock);
      }
    });
  });
  renderCart();
}

function renderCart() {
  const branch = getCurrentBranch();
  const cartItems = branch.cart
    .map((entry) => {
      const ingredient = branch.ingredients.find(
        (item) => item.id === entry.ingredientId,
      );
      if (!ingredient) return "";
      const lineTotal = entry.quantity * ingredient.cost;
      return `
        <article class="cart-item">
          <div class="cart-item-details">
            <span class="cart-item-emoji">${ingredient.emoji}</span>
            <div>
              <strong>${ingredient.name}</strong>
              <small>${formatMoney(ingredient.cost)} each · ${formatMoney(lineTotal)}</small>
            </div>
          </div>
          <div class="cart-item-controls">
            <button type="button" data-cart-action="decrease" data-cart-id="${ingredient.id}" aria-label="Remove one ${ingredient.name}">−</button>
            <strong>${entry.quantity}</strong>
            <button type="button" data-cart-action="increase" data-cart-id="${ingredient.id}" aria-label="Add one ${ingredient.name}">+</button>
            <button class="cart-remove-button" type="button" data-cart-action="remove" data-cart-id="${ingredient.id}" aria-label="Remove ${ingredient.name} from cart">×</button>
          </div>
        </article>
      `;
    })
    .join("");
  const total = branch.cart.reduce((sum, entry) => {
    const ingredient = branch.ingredients.find(
      (item) => item.id === entry.ingredientId,
    );
    return sum + (ingredient ? ingredient.cost * entry.quantity : 0);
  }, 0);
  $("#cartBranchName").textContent =
    `${branch.name} · items will be added to stock at checkout`;
  $("#cartItems").innerHTML =
    cartItems ||
    '<p class="cart-empty">Your cart is empty. Add stock to get started.</p>';
  $("#cartTotal").textContent = formatMoney(total);
  $("#cartCashAvailable").textContent =
    `Available cash: ${formatMoney(state.cash)}`;
  $("#checkoutButton").disabled = branch.cart.length === 0;
  $("#cartAddFiveButton").disabled = branch.cart.length === 0;
  $("#clearCartButton").disabled = branch.cart.length === 0;
  $("#cartItems")
    .querySelectorAll("[data-cart-action]")
    .forEach((button) => {
      button.addEventListener("click", () =>
        updateCartItem(button.dataset.cartId, button.dataset.cartAction),
      );
    });
}

function getDeliveryDuration(ingredient) {
  return Math.max(
    1,
    Math.ceil(
      ingredient.deliverySeconds * (state.upgrades.fastDelivery ? 0.5 : 1),
    ),
  );
}

function startDelivery(ingredient, quantity) {
  ingredient.deliveryQuantity = quantity;
  ingredient.deliveryFinishAt =
    (state.pausedAt || Date.now()) +
    (getDeliveryDuration(ingredient) * 1000) / state.timeSpeed;
  if (!state.pausedAt && !deliveryInterval) {
    deliveryInterval = setInterval(updateDeliveries, 250);
  }
}

function updateDeliveries() {
  if (state.pausedAt) return;
  const now = Date.now();
  const arrived = [];
  state.branches.forEach((branch) => {
    branch.ingredients.forEach((ingredient) => {
      if (!ingredient.deliveryFinishAt) return;
      if (ingredient.deliveryFinishAt <= now) {
        const quantity = ingredient.deliveryQuantity;
        ingredient.stock += quantity;
        ingredient.deliveryQuantity = 0;
        ingredient.deliveryFinishAt = null;
        if (quantity > 0) arrived.push({ branch, ingredient, quantity });
      } else if (branch.id === state.activeBranchId) {
        const countdowns = document.querySelectorAll(
          `[data-delivery-countdown="${ingredient.id}"]`,
        );
        countdowns.forEach((countdown) => {
          countdown.textContent = `${Math.ceil(getRemainingGameMs(ingredient.deliveryFinishAt) / 1000)}s`;
        });
      }
    });
  });

  if (arrived.length) {
    const total = arrived.reduce((sum, item) => sum + item.quantity, 0);
    addActivity(
      "📦",
      "Shop stock delivery arrived",
      arrived
        .map(({ branch, ingredient }) => `${branch.name}: ${ingredient.name}`)
        .join(", "),
      `+${total}`,
    );
    refreshUnavailableOrder();
    renderAll();
    toast("Your shop stock delivery has arrived");
  }

  if (
    !state.branches.some((branch) =>
      branch.ingredients.some((ingredient) => ingredient.deliveryFinishAt),
    )
  ) {
    clearInterval(deliveryInterval);
    deliveryInterval = null;
  }
}

function restock(id) {
  const ingredient = getIngredient(id);
  if (!ingredient || ingredient.deliveryFinishAt) return;
  const quantity = Math.min(5, getCartRoom(ingredient));
  if (quantity <= 0) {
    toast(`${ingredient.name} is already in your cart or stock is full`);
    return;
  }
  const cartItem = getCart().find(
    (item) => item.ingredientId === ingredient.id,
  );
  if (cartItem) cartItem.quantity += quantity;
  else getCart().push({ ingredientId: ingredient.id, quantity });
  renderAll();
  openCart();
  toast(`${ingredient.name} added to cart`);
}

function restockAll() {
  const additions = state.ingredients
    .map((ingredient) => ({
      ingredient,
      quantity: Math.min(5, getCartRoom(ingredient)),
    }))
    .filter((item) => item.quantity > 0);
  const totalQuantity = additions.reduce((sum, item) => sum + item.quantity, 0);

  if (totalQuantity === 0) {
    toast("No more stock can be added to your cart");
    return;
  }

  additions.forEach(({ ingredient, quantity }) => {
    const cartItem = getCart().find(
      (item) => item.ingredientId === ingredient.id,
    );
    if (cartItem) cartItem.quantity += quantity;
    else getCart().push({ ingredientId: ingredient.id, quantity });
  });
  renderAll();
  openCart();
  toast(`${totalQuantity} items added to cart`);
}

function openCart() {
  renderCart();
  if (!$("#cartDialog").open) $("#cartDialog").showModal();
}

function updateCartItem(ingredientId, action) {
  const cart = getCart();
  const index = cart.findIndex((item) => item.ingredientId === ingredientId);
  if (index < 0) return;
  if (action === "remove") {
    cart.splice(index, 1);
  } else if (action === "decrease") {
    cart[index].quantity -= 1;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
  } else if (action === "increase") {
    const ingredient = getIngredient(ingredientId);
    if (!ingredient || getCartRoom(ingredient) <= 0) {
      toast("No more room for this stock");
      return;
    }
    cart[index].quantity += 1;
  }
  renderAll();
}

function clearCart() {
  const cart = getCart();
  if (cart.length === 0) return;
  cart.length = 0;
  renderAll();
  toast("Cart cleared");
}

function addFiveToCartItems() {
  const cart = getCart();
  if (cart.length === 0) return;
  let limitedByStorage = false;
  let totalAdded = 0;
  cart.forEach((entry) => {
    const ingredient = getIngredient(entry.ingredientId);
    if (!ingredient) return;
    const quantityToAdd = Math.min(5, getCartRoom(ingredient));
    entry.quantity += quantityToAdd;
    totalAdded += quantityToAdd;
    if (quantityToAdd < 5) limitedByStorage = true;
  });
  if (totalAdded === 0) {
    toast("No more stock can be added to your cart");
    return;
  }
  renderAll();
  toast(
    limitedByStorage
      ? "Added available stock; storage limits prevented +5 for some items."
      : "Added 5 more of each cart item.",
  );
}

function checkoutCart() {
  const branch = getCurrentBranch();
  const purchases = branch.cart
    .map((entry) => {
      const ingredient = branch.ingredients.find(
        (item) => item.id === entry.ingredientId,
      );
      const available = ingredient
        ? Math.max(
            0,
            ingredient.capacity -
              ingredient.stock -
              (ingredient.deliveryFinishAt ? ingredient.deliveryQuantity : 0),
          )
        : 0;
      return {
        entry,
        ingredient,
        quantity: Math.min(entry.quantity, available),
      };
    })
    .filter((item) => item.ingredient && item.quantity > 0);
  const totalCost = purchases.reduce(
    (sum, item) => sum + item.quantity * item.ingredient.cost,
    0,
  );
  if (purchases.length === 0) {
    branch.cart = [];
    renderAll();
    toast("Cart items are no longer available");
    return;
  }
  if (state.cash < totalCost) {
    toast("Not enough cash to checkout");
    return;
  }

  const totalQuantity = purchases.reduce((sum, item) => sum + item.quantity, 0);
  purchases.forEach(({ ingredient, quantity }) => {
    ingredient.stock += quantity;
  });
  salesHistoryDaySelection = state.day;
  state.stockPurchaseHistory.unshift({
    branchName: branch.name,
    source: "manual",
    items: purchases.map(({ ingredient, quantity }) => ({
      ingredientId: ingredient.id,
      ingredientName: ingredient.name,
      emoji: ingredient.emoji,
      quantity,
      unitCost: ingredient.cost,
    })),
    totalCost: Math.round(totalCost * 100) / 100,
    timestamp: Date.now(),
    day: state.day,
  });
  state.stockPurchaseHistory = limitHistoryPerDay(state.stockPurchaseHistory);
  branch.cart = [];
  state.cash -= totalCost;
  addActivity(
    "🛒",
    "Shop stock purchased",
    `${totalQuantity} items · available immediately`,
    `-${formatMoney(totalCost)}`,
    true,
  );
  refreshUnavailableOrder();
  renderAll();
  $("#cartDialog").close();
  toast("Checkout complete. Stock added to inventory.");
}

function getMissingIngredients(product, quantity) {
  return Object.entries(product.recipe)
    .map(([id, amount]) => {
      const ingredient = getIngredient(id);
      const requiredAmount = amount * quantity;
      return {
        ingredient,
        amount: ingredient
          ? Math.max(0, requiredAmount - ingredient.stock)
          : requiredAmount,
      };
    })
    .filter(({ ingredient, amount }) => !ingredient || amount > 0);
}

function purchaseMissingOrderStock(product, quantity) {
  const branch = getCurrentBranch();
  if (!product || !product.recipe) {
    return {
      purchased: false,
      reason: "The order ingredients could not be identified.",
    };
  }
  const purchases = getMissingIngredients(product, quantity);
  if (purchases.length === 0) {
    return { purchased: false, reason: null };
  }
  if (purchases.some(({ ingredient, amount }) => !ingredient || amount <= 0)) {
    return {
      purchased: false,
      reason: "A required ingredient is not available in this shop.",
    };
  }

  const totalCost = purchases.reduce(
    (sum, { ingredient, amount }) => sum + ingredient.cost * amount,
    0,
  );
  if (state.cash < totalCost) {
    return {
      purchased: false,
      reason: "There is not enough cash for the full restock.",
    };
  }

  purchases.forEach(({ ingredient, amount }) => {
    ingredient.stock += amount;
  });
  state.cash -= totalCost;
  salesHistoryDaySelection = state.day;
  state.stockPurchaseHistory.unshift({
    branchName: branch.name,
    source: "stock-buyer",
    items: purchases.map(({ ingredient, amount }) => ({
      ingredientId: ingredient.id,
      ingredientName: ingredient.name,
      emoji: ingredient.emoji,
      quantity: amount,
      unitCost: ingredient.cost,
    })),
    totalCost: Math.round(totalCost * 100) / 100,
    timestamp: Date.now(),
    day: state.day,
  });
  state.stockPurchaseHistory = limitHistoryPerDay(state.stockPurchaseHistory);
  const totalQuantity = purchases.reduce((sum, { amount }) => sum + amount, 0);
  addActivity(
    "🛒",
    "Stock Buyer purchased ingredients",
    `${totalQuantity} items · exact amount for customer order`,
    `-${formatMoney(totalCost)}`,
    true,
  );
  return { purchased: true, reason: null };
}

function scheduleCashierCompletion() {
  const customer = state.currentCustomer;
  if (!customer || customer.status !== "cashiering") return;
  const referenceNow = state.pausedAt || Date.now();
  if (!Number.isFinite(customer.cashierFinishAt)) {
    customer.cashierFinishAt = referenceNow + 700 / state.timeSpeed;
  }
  if (!state.pausedAt) {
    customerTimeout = setTimeout(
      completeOrder,
      Math.max(0, customer.cashierFinishAt - Date.now()),
    );
  }
}

function scheduleCustomerTurnAway() {
  const customer = state.currentCustomer;
  if (!customer || customer.status !== "unavailable") return;
  const referenceNow = state.pausedAt || Date.now();
  if (!Number.isFinite(customer.turnAwayAt)) {
    customer.turnAwayAt = referenceNow + 15000 / state.timeSpeed;
  }
  if (!state.pausedAt) {
    customerTimeout = setTimeout(
      turnAwayCustomer,
      Math.max(0, customer.turnAwayAt - Date.now()),
    );
  }
}

function refreshUnavailableOrder() {
  const customer = state.currentCustomer;
  if (!customer || customer.status !== "unavailable") return;
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  if (state.staff.stockBuyer) {
    const result = purchaseMissingOrderStock(product, customer.quantity);
    customer.stockBuyerIssue = result.reason;
  }
  if (getMissingIngredients(product, customer.quantity).length) {
    renderCustomer();
    return;
  }

  clearTimeout(customerTimeout);
  customer.status = "waiting";
  customer.patienceFinishAt =
    Date.now() + getCustomerPatienceMs() / state.timeSpeed;
  startCustomerPatienceTimer();
  if (state.staff.cashier) {
    acceptCustomerOrder();
  } else {
    renderCustomer();
    save();
  }
  toast("You now have the ingredients for this order");
}

function renderCustomerArrival() {
  if (!state.open || state.currentCustomer) return;
  const remainingMs = Math.max(
    0,
    state.nextCustomerAt - (state.pausedAt || Date.now()),
  );
  const remaining = Math.ceil(getRemainingGameMs(state.nextCustomerAt) / 1000);
  $("#customerName").textContent = state.closing
    ? "Closing time"
    : "Next customer";
  $("#customerStatus").textContent = state.closing ? "Closing" : "Arriving";
  $("#customerStatus").className = "waiting-chip";
  $("#customerCard").className = "customer-card";
  $("#customerAvatar").textContent = state.closing ? "🌙" : "🚶";
  $("#customerOrder").textContent = state.closing
    ? "No more orders today"
    : "A new customer is on the way";
  $("#customerOrderHint").textContent = state.closing
    ? "Finish the current order to close"
    : `Next customer in ${remaining}s`;
  $("#serveButton").textContent = state.closing ? "Closing..." : "Wait...";
  $("#serveButton").disabled = true;
  const meter = $("#customerCooldownMeter");
  meter.hidden = state.closing;
  const progress = state.customerCooldownMs
    ? 100 * (1 - remainingMs / state.customerCooldownMs)
    : 0;
  $("#customerCooldownProgress").style.width =
    `${Math.max(0, Math.min(100, progress))}%`;
}

function scheduleNextCustomer(delaySeconds) {
  if (!state.open || state.closing || state.pausedAt || state.pendingVipRequest)
    return;
  clearTimeout(customerTimeout);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  const [minimumWait, maximumWait] = getCustomerArrivalWaitRange();
  const wait =
    delaySeconds === undefined
      ? minimumWait +
        Math.floor(Math.random() * (maximumWait - minimumWait + 1))
      : Math.max(0.1, delaySeconds);
  const realWaitMs = (wait * 1000) / state.timeSpeed;
  state.customerCooldownMs = realWaitMs;
  state.nextCustomerAt = Date.now() + realWaitMs;
  renderCustomerArrival();
  customerTimeout = setTimeout(setCustomer, realWaitMs);
  customerCooldownInterval = setInterval(renderCustomerArrival, 100);
  save();
}

function setCustomer() {
  if (!state.open || state.closing || state.pausedAt) return;
  if (state.currentCustomer) return;
  clearTimeout(customerTimeout);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  state.nextCustomerAt = null;
  state.customerCooldownMs = 0;
  $("#customerCooldownMeter").hidden = true;

  const customer = createCustomerOrder();
  if (!customer) return;
  const { missing, autoPurchased } = activateCustomer(customer);
  fillCustomerQueue();
  renderCustomer();
  if (autoPurchased) renderAll();
  startCustomerPatienceTimer();
  if (state.currentCustomer !== customer) return;
  save();
  notifyCustomerArrival(customer);
  if (state.staff.cashier) {
    if (missing.length) {
      scheduleCustomerTurnAway();
    } else {
      acceptCustomerOrder();
    }
  }
}

function createCustomerOrder() {
  const currentMenu = getCurrentMenu();
  if (currentMenu.length === 0) {
    console.error("Cannot create a customer order for an empty shop menu.");
    return null;
  }
  const person = customers[Math.floor(Math.random() * customers.length)];
  const product = currentMenu[Math.floor(Math.random() * currentMenu.length)];
  const quantity =
    Math.floor(Math.random() * state.upgrades.maxOrderQuantity) + 1;
  return {
    name: person.name,
    avatar: person.avatar,
    productId: product.id,
    quantity,
    isSpecial: Math.random() < specialCustomerChance,
    status: "queued",
    patienceFinishAt: Date.now() + getCustomerPatienceMs() / state.timeSpeed,
    finishAt: null,
    stockBuyerIssue: null,
  };
}

function activateCustomer(customer) {
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  let missing = getMissingIngredients(product, customer.quantity);
  let autoPurchased = false;
  let stockBuyerIssue = null;
  if (missing.length && state.staff.stockBuyer) {
    const result = purchaseMissingOrderStock(product, customer.quantity);
    autoPurchased = result.purchased;
    stockBuyerIssue = result.reason;
    missing = getMissingIngredients(product, customer.quantity);
  }
  customer.status = missing.length ? "unavailable" : "waiting";
  customer.patienceFinishAt = missing.length
    ? null
    : Number.isFinite(customer.patienceFinishAt)
      ? customer.patienceFinishAt
      : Date.now() + getCustomerPatienceMs() / state.timeSpeed;
  customer.finishAt = null;
  customer.stockBuyerIssue = stockBuyerIssue;
  state.currentCustomer = customer;
  return { missing, autoPurchased };
}

function fillCustomerQueue() {
  if (!state.open || state.closing || !state.currentCustomer) return;
  const queueCapacity = Math.min(
    customerQueueMaxLevel,
    state.upgrades.customerQueueLevel,
  );
  while (state.customerQueue.length < queueCapacity) {
    const customer = createCustomerOrder();
    if (!customer) return;
    state.customerQueue.push(customer);
  }
}

function notifyCustomerArrival(customer) {
  if (customer.isSpecial) {
    toast("A rare OP customer arrived! Complete the order for a 10× payout.");
  }
}

function promoteNextCustomer() {
  if (
    !state.open ||
    state.closing ||
    state.pausedAt ||
    state.pendingVipRequest
  ) {
    return;
  }
  if (state.currentCustomer) return;
  if (state.customerQueue.length === 0) {
    scheduleNextCustomer();
    return;
  }
  expireQueuedCustomers();
  if (state.customerQueue.length === 0) {
    scheduleNextCustomer();
    return;
  }

  clearTimeout(customerTimeout);
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  state.nextCustomerAt = null;
  state.customerCooldownMs = 0;
  $("#customerCooldownMeter").hidden = true;
  const customer = state.customerQueue.shift();
  const { missing, autoPurchased } = activateCustomer(customer);
  fillCustomerQueue();
  renderCustomer();
  if (autoPurchased) renderAll();
  startCustomerPatienceTimer();
  if (state.currentCustomer !== customer) return;
  save();
  notifyCustomerArrival(customer);
  if (state.staff.cashier) {
    if (missing.length) {
      scheduleCustomerTurnAway();
    } else {
      acceptCustomerOrder();
    }
  }
}

function renderCustomerQueue() {
  const panel = $("#customerQueuePanel");
  const queue = state.customerQueue || [];
  const capacity = Math.min(
    customerQueueMaxLevel,
    state.upgrades.customerQueueLevel,
  );
  panel.hidden = !state.open || capacity === 0;
  $("#customerQueueCount").textContent = `${queue.length}/${capacity}`;
  const list = $("#customerQueueList");
  list.replaceChildren();
  queue.forEach((customer) => {
    const product = getCurrentMenu().find(
      (item) => item.id === customer.productId,
    );
    if (!product) return;
    const item = document.createElement("li");
    item.textContent =
      `${customer.isSpecial ? "⭐ " : ""}${customer.name} · ${customer.quantity} × ${product.name}`;
    list.append(item);
  });
  $("#customerQueueEmpty").hidden = queue.length > 0;
}

function renderCustomer() {
  renderCustomerQueue();
  const customer = state.currentCustomer;
  if (!customer) return;
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  const missing = getMissingIngredients(product, customer.quantity);
  const orderLabel = `${customer.quantity} × ${product.name}`;
  const specialHint = customer.isSpecial
    ? "⭐ OP customer · 10× payout · "
    : "";

  $("#customerName").textContent =
    `${customer.isSpecial ? "⭐ " : ""}${customer.name}`;
  $("#customerAvatar").textContent = customer.avatar;
  $("#customerOrder").textContent = orderLabel;
  $("#customerCard").className =
    `customer-card${customer.isSpecial ? " special-customer" : ""} ${customer.status === "unavailable" ? "unavailable" : customer.status === "waiting" || customer.status === "accepted" || customer.status === "ready" ? "ready" : ""}`;

  const status = $("#customerStatus");
  const button = $("#serveButton");
  const hint = $("#customerOrderHint");
  const minigame = $("#kitchenMinigame");
  minigame.hidden = customer.status !== "minigame";
  button.disabled = false;

  if (customer.status === "unavailable") {
    status.textContent = "Out of stock";
    status.className = "waiting-chip unavailable-chip";
    const missingLabels = missing
      .map(
        ({ ingredient, amount }) =>
          `${amount} ${ingredient ? ingredient.name : "ingredient"}`,
      )
      .join(", ");
    const stockBuyerIssue =
      state.staff.stockBuyer && customer.stockBuyerIssue
        ? ` · Stock Buyer: ${customer.stockBuyerIssue}`
        : "";
    hint.textContent = `${specialHint}Need: ${missingLabels} · Turn away: −0.2 rating${stockBuyerIssue}`;
    button.textContent = "Turn away";
  } else if (customer.status === "leaving") {
    status.textContent = "Leaving";
    status.className = "waiting-chip unavailable-chip";
    hint.textContent = "Customer left without an order";
    button.textContent = "Please wait";
    button.disabled = true;
  } else if (customer.status === "waiting") {
    status.textContent = "New order";
    status.className = "waiting-chip ready";
    const discountRate = getCustomerDiscountRate(customer.name);
    hint.textContent = `${specialHint}Make time: ${Math.ceil(getOrderPreparationSeconds(product, customer.quantity))}s${discountRate ? ` · ${discountRate * 100}% off` : ""}`;
    button.textContent =
      state.staff.cook && !state.staff.cashier ? "Take order" : "Make order";
  } else if (customer.status === "accepted") {
    status.textContent = "Order taken";
    status.className = "waiting-chip ready";
    hint.textContent = `${specialHint}${state.staff.cashier ? "Cashier accepted it. Prepare this order." : "Order accepted. Kitchen helper is preparing it."}`;
    button.textContent = "Make product";
  } else if (customer.status === "minigame") {
    status.textContent = "Your turn";
    status.className = "waiting-chip making-chip";
    hint.textContent = `${specialHint}Follow the preparation steps to complete this order`;
    button.textContent = "Preparing...";
    button.disabled = true;
    renderCookingGame(customer, product);
  } else if (customer.status === "making") {
    const secondsLeft = Math.max(
      0,
      Math.ceil(getRemainingGameMs(customer.finishAt) / 1000),
    );
    status.textContent = "Making";
    status.className = "waiting-chip making-chip";
    hint.textContent = `${specialHint}Preparing order · ${secondsLeft}s remaining`;
    button.textContent = "Making...";
    button.disabled = true;
  } else if (customer.status === "cashiering") {
    status.textContent = "Cashier";
    status.className = "waiting-chip ready";
    hint.textContent = `${specialHint}Completing payment automatically`;
    button.textContent = "Cashier serving";
    button.disabled = true;
  } else {
    status.textContent = "Ready";
    status.className = "waiting-chip ready";
    hint.textContent = `${specialHint}Ready to serve`;
    button.textContent = "Serve order";
  }
  renderCustomerPatience();
}

function renderCustomerPatience() {
  expireQueuedCustomers();
  const customer = state.currentCustomer;
  const panel = $("#customerPatience");
  if (
    !state.open ||
    !customer ||
    !customer.patienceFinishAt ||
    ["unavailable", "leaving"].includes(customer.status)
  ) {
    panel.hidden = true;
    panel.classList.remove("urgent");
    if (!hasCustomerPatienceCountdown()) {
      clearInterval(customerPatienceInterval);
      customerPatienceInterval = null;
    }
    return;
  }

  const remainingMs = getRemainingGameMs(customer.patienceFinishAt);
  $("#customerPatienceTime").textContent = `${Math.ceil(remainingMs / 1000)}s`;
  $("#customerPatienceProgress").style.width =
    `${Math.max(0, Math.min(100, (remainingMs / getCustomerPatienceMs()) * 100))}%`;
  panel.hidden = false;
  panel.classList.toggle("urgent", remainingMs <= 15000);
  if (remainingMs === 0) {
    customerLeavesImpatiently();
    return;
  }
}

function hasCustomerPatienceCountdown() {
  const customer = state.currentCustomer;
  return Boolean(
    (customer &&
      Number.isFinite(customer.patienceFinishAt) &&
      !["unavailable", "leaving"].includes(customer.status)) ||
      state.customerQueue.some((queuedCustomer) =>
        Number.isFinite(queuedCustomer.patienceFinishAt),
      ),
  );
}

function expireQueuedCustomers() {
  if (!state.open || state.pausedAt || !state.customerQueue.length) return;
  const expiredCustomers = state.customerQueue.filter(
    (customer) =>
      Number.isFinite(customer.patienceFinishAt) &&
      getRemainingGameMs(customer.patienceFinishAt) === 0,
  );
  if (expiredCustomers.length === 0) return;

  const queueNames = new Set(expiredCustomers);
  state.customerQueue = state.customerQueue.filter(
    (customer) => !queueNames.has(customer),
  );
  const ratingBefore = state.rating;
  state.rating = Math.max(
    1,
    Math.round((state.rating - ratingPenalty * expiredCustomers.length) * 10) /
      10,
  );
  const ratingLost = Math.round((ratingBefore - state.rating) * 10) / 10;
  addActivity(
    "!",
    "Customers left the line",
    `${expiredCustomers.length} customer${expiredCustomers.length === 1 ? "" : "s"} waited too long`,
    `-${ratingLost.toFixed(1)} rating`,
    ratingLost > 0,
  );
  renderCustomerQueue();
  renderStats();
  save();
  toast(
    `${expiredCustomers.length} customer${expiredCustomers.length === 1 ? "" : "s"} left the line`,
  );
}

function startCustomerPatienceTimer() {
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  renderCustomerPatience();
  if (customerPatienceInterval) return;
  if (!state.pausedAt && state.open && hasCustomerPatienceCountdown()) {
    customerPatienceInterval = setInterval(renderCustomerPatience, 250);
  }
}

function acceptCustomerOrder() {
  const customer = state.currentCustomer;
  if (!state.open || !customer || customer.status !== "waiting") return;
  customer.status = "accepted";
  addActivity(
    state.staff.cashier ? "🧾" : "✓",
    state.staff.cashier ? "Cashier took order" : "Order accepted",
    `${customer.name} · ${customer.quantity} × ${getCurrentMenu().find((item) => item.id === customer.productId).name}`,
    "Accepted",
  );
  renderCustomer();
  save();
  if (state.staff.cook) beginOrder();
}

function beginOrder() {
  const customer = state.currentCustomer;
  if (
    !state.open ||
    !customer ||
    !["waiting", "accepted", "minigame"].includes(customer.status)
  )
    return;
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  const missing = getMissingIngredients(product, customer.quantity);
  if (missing.length) {
    customer.status = "unavailable";
    customer.patienceFinishAt = null;
    clearInterval(customerPatienceInterval);
    customerPatienceInterval = null;
    renderCustomer();
    return;
  }

  Object.entries(product.recipe).forEach(([id, amount]) => {
    getIngredient(id).stock -= amount * customer.quantity;
  });
  const preparationSeconds = getOrderPreparationSeconds(
    product,
    customer.quantity,
  );
  customer.status = "making";
  customer.finishAt =
    (state.pausedAt || Date.now()) +
    (preparationSeconds * 1000) / state.timeSpeed;
  addActivity(
    "◷",
    product.shopType === "electronics"
      ? "Item preparation started"
      : "Order in the kitchen",
    `${customer.quantity} × ${product.name}`,
    `${Math.ceil(preparationSeconds)}s`,
  );
  renderAll();
  renderCustomer();
  save();
  clearInterval(timerInterval);
  timerInterval = state.pausedAt ? null : setInterval(updateOrderTimer, 250);
}

function startMinigame() {
  const customer = state.currentCustomer;
  if (
    !state.open ||
    !customer ||
    !["waiting", "accepted"].includes(customer.status)
  )
    return;
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  if (getMissingIngredients(product, customer.quantity).length) {
    customer.status = "unavailable";
    customer.patienceFinishAt = null;
    clearInterval(customerPatienceInterval);
    customerPatienceInterval = null;
    renderCustomer();
    return;
  }

  customer.status = "minigame";
  customer.prepStep = 0;
  customer.prepEmojis = [];
  renderCustomer();
  save();
  clearInterval(minigameInterval);
  minigameInterval = state.pausedAt
    ? null
    : setInterval(updateCookingGame, 250);
}

function renderCookingGame(customer, product) {
  const electronicsOrder = product.shopType === "electronics";
  const stepIndex = customer.prepStep || 0;
  const step = product.steps[stepIndex];

  $("#minigameTitle").textContent =
    `${electronicsOrder ? "Preparing" : "Making"} ${product.name}`;
  $("#cookingStation").textContent = product.station;
  $("#prepActivityLabel").textContent = electronicsOrder
    ? "📦 Checking stock"
    : "🔥 Cooking";
  $("#cookingRecipeHint").textContent = electronicsOrder
    ? "Stock required"
    : "Ingredients needed";
  $("#cookingFood").textContent = customer.prepEmojis.length
    ? customer.prepEmojis.join(" ")
    : product.emoji;
  $("#cookingRecipeProduct").textContent =
    `${customer.quantity} × ${product.name}`;
  $("#cookingRecipeIngredients").innerHTML = Object.entries(product.recipe)
    .map(([ingredientId, amount]) => {
      const ingredient = getIngredient(ingredientId);
      return `
        <span class="cooking-recipe-item">
          ${ingredient.emoji} <strong>${amount * customer.quantity}×</strong> ${ingredient.name}
        </span>
      `;
    })
    .join("");
  $("#cookingStepCount").textContent =
    `Step ${Math.min(stepIndex + 1, product.steps.length)} of ${product.steps.length}`;
  $("#cookingStepName").textContent = step ? step.title : "Cooking complete";
  $("#cookingSteps").innerHTML = product.steps
    .map(
      (item, index) => `
    <div class="cooking-step ${index < stepIndex ? "done" : index === stepIndex ? "current" : ""}">
      <span>${index < stepIndex ? "✓" : index + 1}</span>
      <strong>${item.title}</strong>
    </div>
  `,
    )
    .join("");
  $("#minigameActionButton").textContent = step ? step.action : "Done";
  $("#cookingBonusTimer").textContent = "20% chance of a random tip";
}

function updateCookingGame() {
  if (state.pausedAt) return;
  const customer = state.currentCustomer;
  if (!customer || customer.status !== "minigame") {
    clearInterval(minigameInterval);
    return;
  }
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  renderCookingGame(customer, product);
}

function finishMinigame() {
  const customer = state.currentCustomer;
  if (!customer || customer.status !== "minigame") return;
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  const step = product.steps[customer.prepStep];
  if (!step) return;

  customer.prepEmojis.push(step.emoji);
  customer.prepStep += 1;
  if (customer.prepStep < product.steps.length) {
    renderCustomer();
    save();
    return;
  }

  clearInterval(minigameInterval);
  toast(
    product.shopType === "electronics"
      ? "Item preparation finished. The order is ready for checkout."
      : "Cooking finished. The order is now in the kitchen.",
  );
  beginOrder();
}

function updateOrderTimer() {
  if (state.pausedAt) return;
  const customer = state.currentCustomer;
  if (!customer || customer.status !== "making") {
    clearInterval(timerInterval);
    return;
  }

  if (Date.now() >= customer.finishAt) {
    customer.status = "ready";
    customer.finishAt = null;
    clearInterval(timerInterval);
    const product = getCurrentMenu().find(
      (item) => item.id === customer.productId,
    );
    addActivity(
      "✓",
      "Order is ready",
      `${customer.quantity} × ${product.name}`,
      state.staff.cashier ? "Cashier serving" : "Serve now",
    );
    if (state.staff.cashier) {
      customer.status = "cashiering";
      renderCustomer();
      save();
      scheduleCashierCompletion();
      return;
    }
    renderCustomer();
    save();
    return;
  }

  renderCustomer();
}

function turnAwayCustomer() {
  const customer = state.currentCustomer;
  if (!state.open || !customer || customer.status !== "unavailable") return;
  clearTimeout(customerTimeout);
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  customer.status = "leaving";
  renderCustomer();
  state.rating = Math.max(
    1,
    Math.round((state.rating - ratingPenalty) * 10) / 10,
  );
  addActivity(
    "!",
    "Order unavailable",
    `${customer.name} couldn't be served`,
    `-${ratingPenalty.toFixed(1)} rating`,
    true,
  );
  renderAll();
  toast(`Rating decreased to ${state.rating.toFixed(1)}`);
  state.currentCustomer = null;
  if (state.closing) {
    closeForDay();
  } else {
    promoteNextCustomer();
  }
}

function customerLeavesImpatiently() {
  const customer = state.currentCustomer;
  if (
    state.pausedAt ||
    !state.open ||
    !customer ||
    !customer.patienceFinishAt ||
    ["unavailable", "leaving"].includes(customer.status)
  ) {
    return;
  }

  clearInterval(customerPatienceInterval);
  clearInterval(timerInterval);
  clearInterval(minigameInterval);
  clearTimeout(customerTimeout);
  customerPatienceInterval = null;
  timerInterval = null;
  minigameInterval = null;
  customerTimeout = null;
  state.currentCustomer = null;
  state.rating = Math.max(
    1,
    Math.round((state.rating - ratingPenalty) * 10) / 10,
  );
  $("#customerPatience").hidden = true;
  $("#kitchenMinigame").hidden = true;
  addActivity(
    "!",
    "Customer left waiting",
    `${customer.name} waited too long and left`,
    `-${ratingPenalty.toFixed(1)} rating`,
    true,
  );
  renderAll();
  toast(
    `Customer left waiting. Rating decreased to ${state.rating.toFixed(1)}`,
  );
  if (state.closing) {
    closeForDay();
  } else {
    promoteNextCustomer();
  }
}

function completeOrder() {
  const customer = state.currentCustomer;
  if (
    !state.open ||
    !customer ||
    !["ready", "cashiering"].includes(customer.status)
  )
    return;
  const product = getCurrentMenu().find(
    (item) => item.id === customer.productId,
  );
  const discountRate = getCustomerDiscountRate(customer.name);
  const productTotal =
    Math.round(product.price * customer.quantity * (1 - discountRate) * 100) /
    100;
  const tip =
    Math.random() < customerTipChance ? Math.floor(Math.random() * 100) + 1 : 0;
  const amountPaid = Math.round((productTotal + tip) * 100) / 100;
  const payoutMultiplier =
    getEarningsMultiplier() *
    (customer.isSpecial ? specialCustomerPayoutMultiplier : 1);
  const sale = Math.round(amountPaid * payoutMultiplier * 100) / 100;
  const branch = getCurrentBranch();
  const ingredientCost = calculateIngredientCost(
    product,
    customer.quantity,
    branch.ingredients,
  );
  const paymentMethod =
    paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
  const profile = state.customerProfiles[customer.name];
  const hadMembership = profile.membership;
  profile.totalSpent =
    Math.round((profile.totalSpent + productTotal) * 100) / 100;
  if (
    !profile.vip &&
    !profile.membership &&
    profile.totalSpent >= membershipSpendThreshold
  ) {
    profile.membership = true;
    profile.membershipExpiresAtDay = state.day + regularMembershipDurationDays;
  }
  if (!hadMembership && profile.membership) {
    addActivity(
      "✦",
      `${customer.name} became a Member`,
      `Regular membership lasts ${regularMembershipDurationDays} in-game days`,
      "10% off future orders",
    );
  }
  salesHistoryDaySelection = state.day;
  state.salesHistory.unshift({
    customerName: customer.name,
    productId: product.id,
    productName: product.name,
    productEmoji: product.emoji,
    branchName: branch.name,
    branchType: branch.type,
    specialCustomer: Boolean(customer.isSpecial),
    quantity: customer.quantity,
    discountRate,
    amountPaid,
    shopIncome: sale,
    ingredientCost,
    paymentMethod,
    timestamp: Date.now(),
    day: state.day,
  });
  state.salesHistory = limitHistoryPerDay(state.salesHistory);
  recordCustomerFeedback(customer.name);
  state.rating = Math.round((state.rating + 0.1) * 10) / 10;
  state.cash += sale;
  state.revenue += sale;
  state.weeklyRevenue += sale;
  state.customers += 1;
  state.sold += customer.quantity;
  state.missionState.careerStats.orders += 1;
  state.missionState.careerStats.items += customer.quantity;
  state.missionState.careerStats.earnings += sale;
  if (branch.type === "pizza") {
    state.missionState.careerStats.pizzaOrders += 1;
  } else if (branch.type === "electronics") {
    state.missionState.careerStats.electronicsOrders += 1;
  }
  if (customer.isSpecial) {
    state.missionState.careerStats.specialCustomers += 1;
  }
  updateMissionProgress("orders", 1);
  updateMissionProgress("items", customer.quantity);
  updateMissionProgress("earnings", sale);
  if (branch.type === "pizza") updateMissionProgress("pizzaOrders", 1);
  if (branch.type === "electronics") {
    updateMissionProgress("electronicsOrders", 1);
  }
  if (customer.isSpecial) updateMissionProgress("specialCustomers", 1);
  checkAchievements();
  const shopLevelBeforeOrder = state.level;
  const customerProgressEarned =
    state.level < getMaxShopLevel(state.rebirthCount) ? 1 : 0;
  const shopLeveledUp = awardShopLevelProgress();
  addActivity(
    customer.isSpecial ? "⭐" : "✓",
    customer.isSpecial
      ? `${customer.name} · OP customer served`
      : `${customer.name} served`,
    `${customer.quantity} × ${product.name} · ${branch.name} · ${paymentMethod}${tip ? ` · ${formatMoney(tip)} tip` : ""}${customer.isSpecial ? " · 10× payout" : ""}${customerProgressEarned ? " · +1 customer toward level" : ""}`,
    `+${formatMoney(sale)}`,
  );
  if (shopLeveledUp) {
    addActivity(
      "⬆",
      "Shop level increased",
      `Reached Shop Level ${state.level}`,
      `Level ${shopLevelBeforeOrder} → ${state.level}`,
    );
  }
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  state.currentCustomer = null;
  $("#customerPatience").hidden = true;
  renderAll();
  if (tip) toast(`${customer.name} left a ${formatMoney(tip)} tip!`);
  if (state.closing) {
    closeForDay();
    return;
  }
  if (maybePromptForVip(customer.name)) return;
  promoteNextCustomer();
}

function handleCustomerAction() {
  const customer = state.currentCustomer;
  if (!customer || !state.open) return;

  if (customer.status === "unavailable") {
    turnAwayCustomer();
    return;
  }
  if (customer.status === "waiting") {
    if (state.staff.cook && !state.staff.cashier) {
      acceptCustomerOrder();
    } else {
      startMinigame();
    }
    return;
  }
  if (customer.status === "accepted") {
    startMinigame();
    return;
  }
  if (customer.status === "ready") completeOrder();
}

function toggleShop() {
  if (state.closing) {
    toast("Finish today's last order first");
    return;
  }
  const button = $("#openShopButton");
  if (!state.open) {
    if (state.dayCompleted) prepareNextDay();
    state.open = true;
    state.closing = false;
    state.pausedAt = null;
    button.classList.remove("closed");
    button.classList.remove("paused");
    $("#openShopText").textContent = "Pause shop";
    $("#closeShopButton").hidden = false;
    $("#gameShell").classList.remove("game-paused");
    startBusinessClock();
    renderStats();
    scheduleNextCustomer();
  } else if (state.pausedAt) {
    enterGame();
  } else {
    pauseShop();
  }
}

function pauseShop() {
  state.pausedAt = Date.now();
  clearInterval(businessClockInterval);
  clearInterval(timerInterval);
  clearInterval(minigameInterval);
  clearInterval(deliveryInterval);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  clearTimeout(customerTimeout);
  businessClockInterval = null;
  timerInterval = null;
  minigameInterval = null;
  deliveryInterval = null;
  customerCooldownInterval = null;
  customerPatienceInterval = null;
  $("#openShopButton").classList.add("paused");
  $("#openShopText").textContent = "Resume shop";
  $("#gameShell").classList.add("game-paused");
  renderBusinessClock();
  save();
}

function resumeGameTime() {
  const pauseDuration = state.pausedAt
    ? Math.max(0, Date.now() - state.pausedAt)
    : 0;
  if (pauseDuration) {
    if (state.currentCustomer && state.currentCustomer.finishAt) {
      state.currentCustomer.finishAt += pauseDuration;
    }
    if (state.currentCustomer && state.currentCustomer.patienceFinishAt) {
      state.currentCustomer.patienceFinishAt += pauseDuration;
    }
    if (state.currentCustomer && state.currentCustomer.cashierFinishAt) {
      state.currentCustomer.cashierFinishAt += pauseDuration;
    }
    if (state.currentCustomer && state.currentCustomer.turnAwayAt) {
      state.currentCustomer.turnAwayAt += pauseDuration;
    }
    state.customerQueue.forEach((customer) => {
      if (Number.isFinite(customer.patienceFinishAt)) {
        customer.patienceFinishAt += pauseDuration;
      }
    });
    if (state.nextCustomerAt) state.nextCustomerAt += pauseDuration;
    state.branches.forEach((branch) => {
      branch.ingredients.forEach((ingredient) => {
        if (ingredient.deliveryFinishAt) {
          ingredient.deliveryFinishAt += pauseDuration;
        }
      });
    });
  }
  state.pausedAt = null;
}

function closeShop() {
  if (!state.open) return;
  if (state.closing) {
    toast("Finish today's last order first");
    return;
  }
  if (
    state.currentCustomer &&
    ["accepted", "minigame", "making", "ready", "cashiering"].includes(
      state.currentCustomer.status,
    )
  ) {
    toast("Finish the current order before closing");
    return;
  }

  resumeGameTime();
  state.open = false;
  state.nextCustomerAt = null;
  state.customerQueue = [];
  clearInterval(businessClockInterval);
  clearInterval(timerInterval);
  clearInterval(minigameInterval);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  clearTimeout(customerTimeout);
  businessClockInterval = null;
  timerInterval = null;
  minigameInterval = null;
  customerCooldownInterval = null;
  customerPatienceInterval = null;
  state.currentCustomer = null;
  renderCustomerQueue();
  $("#gameShell").classList.remove("game-paused");
  showClosedShop("Shop is closed");
  if (
    state.branches.some((branch) =>
      branch.ingredients.some((ingredient) => ingredient.deliveryFinishAt),
    ) &&
    !state.pausedAt &&
    !deliveryInterval
  ) {
    deliveryInterval = setInterval(updateDeliveries, 250);
  }
  renderBusinessClock();
  save();
}

function renderStats() {
  $("#cashValue").textContent = formatMoney(state.cash);
  $("#shopName").textContent = getCurrentShopName();
  const maxShopLevel = getMaxShopLevel(state.rebirthCount);
  const canRebirth = state.level >= maxShopLevel;
  const requiredShopCustomers = getCustomersRequiredForNextLevel(state.level);
  const currentShopCustomers = Math.min(
    state.shopLevelCustomers,
    requiredShopCustomers,
  );
  $("#shopLevelBadge").textContent = canRebirth
    ? `Shop Level ${state.level}/${maxShopLevel} · Rebirth ready`
    : `Shop Level ${state.level}/${maxShopLevel} · ${currentShopCustomers}/${requiredShopCustomers} customers`;
  $("#levelXpLabel").textContent = canRebirth
    ? "Rebirth ready"
    : `${currentShopCustomers} / ${requiredShopCustomers} customers served`;
  $("#levelXpProgress").style.width =
    `${canRebirth ? 100 : (currentShopCustomers / requiredShopCustomers) * 100}%`;
  $("#levelXpProgressBar").setAttribute(
    "aria-valuemax",
    String(canRebirth ? 100 : requiredShopCustomers),
  );
  $("#levelXpProgressBar").setAttribute(
    "aria-valuenow",
    String(canRebirth ? 100 : currentShopCustomers),
  );
  const discountButton = $("#discountToggleButton");
  discountButton.textContent = state.discountEnabled
    ? `${discountRate * 100}% Discount: On`
    : `${discountRate * 100}% Discount: Off`;
  discountButton.setAttribute("aria-pressed", String(state.discountEnabled));
  discountButton.classList.toggle("is-active", state.discountEnabled);
  $("#dayValue").textContent = state.day;
  $("#revenueValue").textContent = formatMoney(state.revenue);
  $("#customersValue").textContent = state.customers;
  $("#ratingValue").textContent = state.rating.toFixed(1);
  $("#soldValue").textContent = state.sold;
  $("#levelNumber").textContent = state.level;
  $("#levelLabel").textContent =
    state.level >= 5
      ? "Local favorite"
      : state.level >= 3
        ? "Neighborhood fave"
        : "Just opened";
  renderFastForwardControls();
  renderBusinessClock();
}

function renderFastForwardControls() {
  if (state.cash >= fastForwardHighSpeedCashThreshold) {
    state.upgrades.fastForwardHighSpeedsUnlocked = true;
  }
  const highSpeedUpgradeOnly =
    state.rebirthCount >= fastForward2xRebirthRequirement;
  if (highSpeedUpgradeOnly) state.upgrades.fastForward2xUnlocked = true;
  $("#fastForwardUpgradeDescription").textContent = highSpeedUpgradeOnly
    ? `2x unlocks automatically at ${fastForward2xRebirthRequirement} Rebirths. 4x and 8x unlock when you have ${formatMoney(fastForwardHighSpeedCashThreshold)} cash.`
    : `Unlock 2x for ${formatMoney(fastForward2xCost)}. 4x and 8x unlock when you have ${formatMoney(fastForwardHighSpeedCashThreshold)} cash.`;
  document.querySelectorAll("[data-time-speed]").forEach((button) => {
    const speed = Number(button.dataset.timeSpeed);
    const unlocked = isTimeSpeedUnlocked(speed);
    button.disabled = !unlocked;
    button.setAttribute("aria-pressed", String(state.timeSpeed === speed));
    button.title = unlocked
      ? `Set game speed to ${speed}x`
      : speed === 2
        ? "Unlock 2x in Upgrades for $500"
        : state.upgrades.fastForward2xUnlocked
          ? `Reach ${formatMoney(fastForwardHighSpeedCashThreshold)} cash to unlock this speed`
          : `Unlock 2x or reach ${fastForward2xRebirthRequirement} Rebirths first`;
  });

  const upgradeButton = $("#fastForwardUpgradeButton");
  upgradeButton.disabled = highSpeedUpgradeOnly
    ? true
    : state.upgrades.fastForward2xUnlocked || state.cash < fastForward2xCost;
  upgradeButton.textContent = highSpeedUpgradeOnly
    ? state.upgrades.fastForwardHighSpeedsUnlocked
      ? "4x and 8x unlocked"
      : `Need ${formatMoney(fastForwardHighSpeedCashThreshold)} for 4x and 8x`
    : state.upgrades.fastForward2xUnlocked
      ? "2x unlocked"
      : state.cash < fastForward2xCost
        ? `Need ${formatMoney(fastForward2xCost)}`
        : `Unlock 2x · ${formatMoney(fastForward2xCost)}`;
  const highSpeedStatus = state.upgrades.fastForwardHighSpeedsUnlocked
    ? "4x and 8x unlocked"
    : `4x and 8x unlock at ${formatMoney(fastForwardHighSpeedCashThreshold)} cash`;
  const twoXStatus = highSpeedUpgradeOnly
    ? `2x unlocked at ${fastForward2xRebirthRequirement} Rebirths`
    : state.upgrades.fastForward2xUnlocked
      ? "2x unlocked"
      : "2x locked";
  $("#fastForwardUpgradeStatus").textContent =
    `${state.timeSpeed}x active · ${twoXStatus} · ${highSpeedStatus}`;
}

function setTimeSpeed(nextSpeed) {
  if (!timeSpeedOptions.includes(nextSpeed)) return;
  if (!isTimeSpeedUnlocked(nextSpeed)) {
    toast("Unlock this speed in Upgrades first");
    return;
  }
  const previousSpeed = state.timeSpeed;
  if (previousSpeed === nextSpeed) return;

  const referenceNow = state.pausedAt || Date.now();
  const rescaleDeadline = (deadline) =>
    rescaleTimeDeadline(deadline, previousSpeed, nextSpeed, referenceNow);
  if (state.nextCustomerAt) {
    state.nextCustomerAt = rescaleDeadline(state.nextCustomerAt);
    state.customerCooldownMs *= previousSpeed / nextSpeed;
  }
  if (state.currentCustomer) {
    state.currentCustomer.patienceFinishAt = rescaleDeadline(
      state.currentCustomer.patienceFinishAt,
    );
    state.currentCustomer.finishAt = rescaleDeadline(
      state.currentCustomer.finishAt,
    );
    state.currentCustomer.cashierFinishAt = rescaleDeadline(
      state.currentCustomer.cashierFinishAt,
    );
    state.currentCustomer.turnAwayAt = rescaleDeadline(
      state.currentCustomer.turnAwayAt,
    );
  }
  state.customerQueue.forEach((customer) => {
    customer.patienceFinishAt = rescaleDeadline(customer.patienceFinishAt);
  });
  state.branches.forEach((branch) => {
    branch.ingredients.forEach((ingredient) => {
      ingredient.deliveryFinishAt = rescaleDeadline(
        ingredient.deliveryFinishAt,
      );
    });
  });
  state.timeSpeed = nextSpeed;

  if (!state.pausedAt) {
    clearTimeout(customerTimeout);
    customerTimeout = null;
    const customer = state.currentCustomer;
    if (state.open && !customer && state.customerQueue.length) {
      promoteNextCustomer();
    } else if (state.open && !customer && state.nextCustomerAt) {
      scheduleNextCustomer(
        Math.max(0.1, getRemainingGameMs(state.nextCustomerAt) / 1000),
      );
    } else if (state.open && customer && customer.status === "cashiering") {
      scheduleCashierCompletion();
    } else if (
      state.open &&
      state.staff.cashier &&
      customer &&
      customer.status === "unavailable"
    ) {
      scheduleCustomerTurnAway();
    }
  }

  if (state.currentCustomer) renderCustomer();
  renderAll();
  renderUpgrades();
  toast(`Game speed set to ${nextSpeed}x`);
}

function formatClockTime(minutesAfterOpening) {
  const totalMinutes = openingMinute + minutesAfterOpening;
  const hour24 = Math.floor(totalMinutes / 60) % 24;
  const minute = String(totalMinutes % 60).padStart(2, "0");
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${minute} ${hour24 >= 12 ? "PM" : "AM"}`;
}

function renderBusinessClock() {
  const minutes = Math.min(businessDayMinutes, Math.max(0, state.clockMinutes));
  const time = formatClockTime(minutes);
  $("#shopClock").textContent = time;
  $("#closingLabel").textContent = state.dayCompleted
    ? "Closed for today"
    : state.closing
      ? "Finishing last order"
      : "Closes at 12:00 AM";
  $("#topDateLabel").textContent =
    `DAY ${state.day} · ${state.difficulty.toUpperCase()} · ${state.pausedAt && state.open ? "PAUSED" : state.closing ? "CLOSING" : state.open ? "OPEN" : state.dayCompleted ? "CLOSED" : "READY"} · ${time}`;
  $("#dayProgress").style.width = `${(minutes / businessDayMinutes) * 100}%`;
}

function startBusinessClock() {
  clearInterval(businessClockInterval);
  businessClockInterval =
    state.open && !state.closing && !state.pausedAt
      ? setInterval(tickBusinessClock, 1000)
      : null;
}

function tickBusinessClock() {
  if (!state.open || state.closing || state.pausedAt) {
    clearInterval(businessClockInterval);
    businessClockInterval = null;
    return;
  }
  refreshMissionPeriods();
  state.clockMinutes = Math.min(
    businessDayMinutes,
    state.clockMinutes + gameMinutesPerSecond * state.timeSpeed,
  );
  renderBusinessClock();
  save();
  if (state.clockMinutes >= businessDayMinutes) closeForDay();
}

function showClosedShop(message) {
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  $("#customerPatience").hidden = true;
  $("#openShopButton").classList.add("closed");
  $("#openShopButton").classList.remove("paused");
  $("#openShopButton").disabled = false;
  $("#openShopText").textContent = "Open shop";
  $("#closeShopButton").hidden = true;
  $("#customerName").textContent = message;
  $("#customerStatus").textContent = "Closed";
  $("#customerStatus").className = "waiting-chip";
  $("#customerCard").className = "customer-card";
  $("#customerAvatar").textContent = "🌙";
  $("#customerOrder").textContent = state.dayCompleted
    ? "Come back tomorrow to serve more customers"
    : "Open the shop to welcome guests";
  $("#customerOrderHint").textContent = "";
  $("#serveButton").textContent = "Make order";
  $("#serveButton").disabled = true;
  $("#kitchenMinigame").hidden = true;
}

function closeForDay() {
  state.clockMinutes = businessDayMinutes;
  const customer = state.currentCustomer;
  if (
    customer &&
    ["accepted", "minigame", "making", "ready", "cashiering"].includes(
      customer.status,
    )
  ) {
    state.closing = true;
    state.customerQueue = [];
    renderCustomerQueue();
    clearInterval(businessClockInterval);
    businessClockInterval = null;
    if (customer.status !== "cashiering") clearTimeout(customerTimeout);
    clearInterval(customerCooldownInterval);
    state.nextCustomerAt = null;
    $("#openShopButton").disabled = true;
    $("#openShopText").textContent = "Closing...";
    $("#closeShopButton").hidden = true;
    renderBusinessClock();
    save();
    return;
  }

  const isRentDay = state.day % 7 === 0;
  const weekEarnings = state.weeklyRevenue;
  const rentDue = isRentDay ? Math.round(weekEarnings * 0.5) : 0;
  const taxDue = isRentDay ? Math.round(weekEarnings * 0.1) : 0;
  const staffWages = getDailyStaffWages();
  state.cash -= staffWages + rentDue + taxDue;
  if (staffWages > 0) {
    const activeStaffCount = Object.keys(staffHiringCosts).filter(
      (role) => state.staff[role],
    ).length;
    state.staffPayrollHistory.unshift({
      day: state.day,
      cost: staffWages,
      timestamp: Date.now(),
    });
    state.staffPayrollHistory = limitHistoryPerDay(state.staffPayrollHistory);
    addActivity(
      "−",
      "Daily staff salaries paid",
      `${activeStaffCount} staff member${activeStaffCount === 1 ? "" : "s"}`,
      `-${formatMoney(staffWages)}`,
      true,
    );
  }
  state.lastSummary = {
    day: state.day,
    revenue: state.revenue,
    customers: state.customers,
    weekEarnings,
    staffWages,
    rentDue,
    taxDue,
    cashAfterDeductions: state.cash,
  };
  if (isRentDay) state.weeklyRevenue = 0;
  state.open = false;
  state.closing = false;
  state.dayCompleted = true;
  state.currentCustomer = null;
  state.customerQueue = [];
  state.nextCustomerAt = null;
  clearInterval(businessClockInterval);
  businessClockInterval = null;
  clearInterval(timerInterval);
  clearInterval(minigameInterval);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  clearTimeout(customerTimeout);
  customerPatienceInterval = null;
  showClosedShop("Closed for today");
  renderAll();
  renderDaySummary();
  $("#daySummaryDialog").showModal();
  toast("Closing time! The shop is closed for today.");
}

function renderDaySummary() {
  const summary = state.lastSummary;
  if (!summary) return;
  $("#summaryTitle").textContent = `Day ${summary.day} complete`;
  $("#summaryMessage").textContent =
    summary.day % 7 === 0
      ? Number.isFinite(summary.taxDue)
        ? "Midnight close. Daily staff salaries, weekly rent, and 10% tax have been paid."
        : "Midnight close. Daily staff salaries and weekly rent have been paid; the new 10% tax will be charged on the next rent day."
      : "Midnight close. Daily staff salaries have been paid. The shop is closed until you open it tomorrow.";
  $("#summaryRevenue").textContent = formatMoney(summary.revenue);
  $("#summaryCustomers").textContent = summary.customers;
  $("#summaryWeekRevenue").textContent = formatMoney(summary.weekEarnings);
  $("#summaryStaffWages").textContent =
    Number.isFinite(summary.staffWages) && summary.staffWages > 0
      ? `-${formatMoney(summary.staffWages)}`
      : "No staff";
  $("#summaryRent").textContent =
    summary.day % 7 === 0 ? `-${formatMoney(summary.rentDue)}` : "Not due";
  $("#summaryTax").textContent =
    summary.day % 7 === 0 && Number.isFinite(summary.taxDue)
      ? `-${formatMoney(summary.taxDue)}`
      : summary.day % 7 === 0
        ? "Not recorded"
        : "Not due";
  $("#summaryCash").textContent = formatMoney(
    summary.cashAfterDeductions ?? summary.cashAfterRent,
  );
}

function expireCustomerMemberships() {
  const expiredMemberships = [];
  Object.entries(state.customerProfiles).forEach(([customerName, profile]) => {
    if (
      profile.vip &&
      Number.isSafeInteger(profile.vipExpiresAtDay) &&
      state.day >= profile.vipExpiresAtDay
    ) {
      profile.vip = false;
      profile.vipExpiresAtDay = null;
      profile.membership = false;
      profile.membershipExpiresAtDay = null;
      profile.vipRequestResolved = false;
      expiredMemberships.push(`${customerName} (VIP)`);
    } else if (
      profile.membership &&
      Number.isSafeInteger(profile.membershipExpiresAtDay) &&
      state.day >= profile.membershipExpiresAtDay
    ) {
      profile.membership = false;
      profile.membershipExpiresAtDay = null;
      expiredMemberships.push(`${customerName} (Member)`);
    }
  });

  if (expiredMemberships.length) {
    addActivity(
      "⌛",
      "Customer memberships expired",
      `${expiredMemberships.join(", ")} · membership time ended`,
      "",
    );
  }
}

function prepareNextDay() {
  if (!state.dayCompleted) return;
  state.day += 1;
  salesHistoryDaySelection = state.day;
  expireCustomerMemberships();
  state.clockMinutes = 0;
  state.dayCompleted = false;
  state.closing = false;
  state.revenue = 0;
  state.customers = 0;
  state.sold = 0;
  state.open = false;
  state.currentCustomer = null;
  state.nextCustomerAt = null;
  showClosedShop("Shop is closed");
  renderAll();
}

function renderStaff() {
  const cashierButton = $("#hireCashierButton");
  const cookButton = $("#hireCookButton");
  const stockBuyerButton = $("#hireStockBuyerButton");
  cashierButton.disabled =
    !state.staff.cashier && state.cash < staffHiringCosts.cashier;
  cookButton.disabled = !state.staff.cook && state.cash < staffHiringCosts.cook;
  stockBuyerButton.disabled =
    !state.staff.stockBuyer && state.cash < staffHiringCosts.stockBuyer;
  cashierButton.textContent = state.staff.cashier
    ? "Fire"
    : state.cash < staffHiringCosts.cashier
      ? `Need ${formatMoney(staffHiringCosts.cashier)}`
      : `Hire · ${formatMoney(staffHiringCosts.cashier)}`;
  cookButton.textContent = state.staff.cook
    ? "Fire"
    : state.cash < staffHiringCosts.cook
      ? `Need ${formatMoney(staffHiringCosts.cook)}`
      : `Hire · ${formatMoney(staffHiringCosts.cook)}`;
  stockBuyerButton.textContent = state.staff.stockBuyer
    ? "Fire"
    : state.cash < staffHiringCosts.stockBuyer
      ? `Need ${formatMoney(staffHiringCosts.stockBuyer)}`
      : `Hire · ${formatMoney(staffHiringCosts.stockBuyer)}`;
  $("#staffStatusMessage").textContent =
    `Cash available: ${formatMoney(state.cash)}. Each staff member is paid their hire cost at the end of every day. Current daily payroll: ${formatMoney(getDailyStaffWages())}.`;
}

function renderUpgrades() {
  renderFastForwardControls();
  const productExpansionLevel = state.upgrades.productExpansion;
  const nextProduct = getNextProductExpansion(productExpansionLevel);
  const productExpansionCost = getNextProductExpansionCost(
    productExpansionLevel,
  );
  const unlockedProductCount = menu.filter(
    (product) =>
      !product.expansionLevel ||
      product.expansionLevel <= productExpansionLevel,
  ).length;
  const productExpansionButton = $("#productExpansionUpgradeButton");
  productExpansionButton.disabled =
    !nextProduct || state.cash < productExpansionCost;
  productExpansionButton.textContent = !nextProduct
    ? "Maximum reached"
    : state.cash < productExpansionCost
      ? `Need ${formatMoney(productExpansionCost)}`
      : `Upgrade · ${formatMoney(productExpansionCost)}`;
  $("#productExpansionUpgradeStatus").textContent = nextProduct
    ? `Total products: ${unlockedProductCount}/${menu.length} · Next: ${nextProduct.name}`
    : `All ${menu.length} total products unlocked`;
  const orderLimitButton = $("#maxOrderUpgradeButton");
  const orderLimit = state.upgrades.maxOrderQuantity;
  const orderLimitMaxed = orderLimit >= maxOrderQuantityCap;
  orderLimitButton.disabled =
    orderLimitMaxed || state.cash < maxOrderUpgradeCost;
  orderLimitButton.textContent = orderLimitMaxed
    ? "Maximum reached"
    : state.cash < maxOrderUpgradeCost
      ? `Need ${formatMoney(maxOrderUpgradeCost)}`
      : `Upgrade · ${formatMoney(maxOrderUpgradeCost)}`;
  $("#maxOrderUpgradeStatus").textContent = orderLimitMaxed
    ? `Maximum order limit: ${orderLimit} items`
    : `Current limit: ${orderLimit} items · Upgrade to ${orderLimit + 1}`;
  const preparationSpeed = state.upgrades.preparationSpeed;
  const preparationSpeedMaxed = preparationSpeed >= preparationSpeedMaxLevel;
  const preparationSpeedCost = getNextPreparationSpeedCost(preparationSpeed);
  const preparationSpeedButton = $("#preparationSpeedUpgradeButton");
  preparationSpeedButton.disabled =
    preparationSpeedMaxed || state.cash < preparationSpeedCost;
  preparationSpeedButton.textContent = preparationSpeedMaxed
    ? "Maximum level"
    : state.cash < preparationSpeedCost
      ? `Need ${formatMoney(preparationSpeedCost)}`
      : `Upgrade · ${formatMoney(preparationSpeedCost)}`;
  $("#preparationSpeedUpgradeStatus").textContent = preparationSpeedMaxed
    ? `Maximum level · ${preparationSpeedMaxLevel * preparationTimeReductionPerLevel * 100}% faster`
    : `Level ${preparationSpeed}/${preparationSpeedMaxLevel} · ${preparationSpeed * preparationTimeReductionPerLevel * 100}% faster`;
  const customerWaitTime = state.upgrades.customerWaitTime;
  const customerWaitTimeMaxed = customerWaitTime >= customerWaitTimeMaxLevel;
  const customerWaitTimeCost = getNextCustomerWaitTimeCost(customerWaitTime);
  const customerWaitTimeButton = $("#customerWaitTimeUpgradeButton");
  customerWaitTimeButton.disabled =
    customerWaitTimeMaxed || state.cash < customerWaitTimeCost;
  customerWaitTimeButton.textContent = customerWaitTimeMaxed
    ? "Maximum level"
    : state.cash < customerWaitTimeCost
      ? `Need ${formatMoney(customerWaitTimeCost)}`
      : `Upgrade · ${formatMoney(customerWaitTimeCost)}`;
  const [minimumCustomerWait, maximumCustomerWait] =
    getCustomerArrivalWaitRange();
  $("#customerWaitTimeUpgradeStatus").textContent = customerWaitTimeMaxed
    ? `Maximum level · ${getCustomerPatienceMs() / 1000}s patience · arrivals in ${minimumCustomerWait}–${maximumCustomerWait}s`
    : `Level ${customerWaitTime}/${customerWaitTimeMaxLevel} · ${getCustomerPatienceMs() / 1000}s patience · arrivals in ${minimumCustomerWait}–${maximumCustomerWait}s`;
  const customerQueueLevel = state.upgrades.customerQueueLevel;
  const customerQueueMaxed = customerQueueLevel >= customerQueueMaxLevel;
  const customerQueueButton = $("#customerQueueUpgradeButton");
  customerQueueButton.disabled =
    customerQueueMaxed || state.cash < customerQueueUpgradeCost;
  customerQueueButton.textContent = customerQueueMaxed
    ? "Maximum level"
    : state.cash < customerQueueUpgradeCost
      ? `Need ${formatMoney(customerQueueUpgradeCost)}`
      : `Upgrade · ${formatMoney(customerQueueUpgradeCost)}`;
  $("#customerQueueUpgradeStatus").textContent =
    `Level ${customerQueueLevel}/${customerQueueMaxLevel} · ${customerQueueLevel} waiting spot${customerQueueLevel === 1 ? "" : "s"}`;
  $("#upgradeStatusMessage").textContent =
    `Cash available: ${formatMoney(state.cash)}.`;
}

function renderBranches() {
  const rebirthMultiplier =
    1 + state.rebirthCount * earningsMultiplierPerRebirth;
  const rebirthRequiredLevel = getNextRebirthLevel(state.rebirthCount);
  const nextBranchCost = getNextBranchCost();
  $("#branchEarningsSummary").textContent =
    `Each branch has its own menu and stock. Run one shop at a time · ${state.branches.length}/${maxBranchCount} branches · ${formatMultiplier(rebirthMultiplier)} rebirth bonus.`;
  const branchList = $("#branchList");
  branchList.replaceChildren();
  state.branches.forEach((branch) => {
    const active = branch.id === state.activeBranchId;
    const branchMenu = getMenuForBranchType(branch.type);
    const card = document.createElement("article");
    card.className = `staff-option branch-card${active ? " is-active" : ""}`;
    const icon = document.createElement("span");
    icon.className = "staff-option-icon";
    icon.textContent =
      branch.type === "pizza"
        ? "🍕"
        : branch.type === "electronics"
          ? "🎮"
          : "☕";
    const copy = document.createElement("div");
    copy.className = "staff-option-copy";
    const title = document.createElement("h3");
    title.textContent = branch.name;
    const description = document.createElement("p");
    description.textContent = `${branchTypeDefinitions[branch.type].label} · ${branch.productIds.length}/${branchMenu.length} products · ${branch.ingredients.reduce((sum, ingredient) => sum + ingredient.stock, 0)} stock`;
    const details = document.createElement("small");
    details.textContent = active
      ? "Currently selected"
      : state.open
        ? "Close the active shop before switching"
        : "Separate inventory and customers";
    copy.append(title, description, details);
    const switchButton = document.createElement("button");
    switchButton.className = "hire-button";
    switchButton.type = "button";
    switchButton.dataset.selectBranch = branch.id;
    switchButton.disabled = active || state.open;
    switchButton.textContent = active ? "Selected" : "Switch shop";
    card.append(icon, copy, switchButton);
    branchList.append(card);
  });
  renderBranchProductSelector();
  const maxBranchesReached = state.branches.length >= maxBranchCount;
  $("#branchCostLabel").textContent = maxBranchesReached
    ? `Maximum reached · ${maxBranchCount} branches`
    : `Next branch cost · ${formatMoney(nextBranchCost)}`;
  const openBranchButton = $("#openBranchButton");
  openBranchButton.disabled =
    maxBranchesReached || state.cash < nextBranchCost || state.open;
  openBranchButton.textContent = maxBranchesReached
    ? "Maximum reached"
    : state.open
      ? "Close shop first"
      : state.cash < nextBranchCost
        ? `Need ${formatMoney(nextBranchCost)}`
        : `Open · ${formatMoney(nextBranchCost)}`;
  $("#rebirthBonusLabel").textContent =
    `Current bonus: ${formatMultiplier(rebirthMultiplier)} · Rebirths: ${state.rebirthCount} · Rebirth at level ${rebirthRequiredLevel}`;
  const rebirthButton = $("#rebirthButton");
  rebirthButton.disabled = state.level < rebirthRequiredLevel;
  rebirthButton.textContent =
    state.level < rebirthRequiredLevel
      ? `Need level ${rebirthRequiredLevel}`
      : `Rebirth · +${shopLevelsPerRebirth} max levels · +${formatMultiplier(earningsMultiplierPerRebirth)}`;
}

function renderBranchProductSelector() {
  const branch = getCurrentBranch();
  $("#branchProductTitle").textContent = `Products to sell · ${branch.name}`;
  $("#branchProductInstructions").textContent = state.open
    ? "Close this shop before changing its product menu."
    : "Choose the products customers can order at this shop. Stock is managed separately for every branch.";
  const productList = $("#branchProductList");
  productList.replaceChildren();
  getMenuForBranchType(branch.type).forEach((product) => {
    const label = document.createElement("label");
    label.className = "branch-product-option";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = branch.productIds.includes(product.id);
    checkbox.disabled = state.open;
    checkbox.dataset.sellProduct = product.id;
    checkbox.setAttribute("aria-label", `Sell ${product.name}`);
    const name = document.createElement("span");
    name.textContent = `${product.emoji} ${product.name}`;
    label.append(checkbox, name);
    productList.append(label);
  });
}

function updateBranchProductSelection(input) {
  if (state.open) {
    toast("Close the active shop before changing products");
    renderBranchProductSelector();
    return;
  }
  const branch = getCurrentBranch();
  const productId = input.dataset.sellProduct;
  const selected = new Set(branch.productIds);
  if (input.checked) {
    selected.add(productId);
  } else {
    selected.delete(productId);
  }
  if (!selected.size) {
    toast("Keep at least one product on the shop menu");
    renderBranchProductSelector();
    return;
  }
  branch.productIds = [...selected];
  renderAll();
}

function openBranch() {
  if (state.open) {
    toast("Close your active shop before opening another branch");
    return;
  }
  if (state.branches.length >= maxBranchCount) {
    toast(`You can have up to ${maxBranchCount} branches`);
    return;
  }
  const type = $("#branchTypeSelect").value;
  if (
    !Object.prototype.hasOwnProperty.call(branchTypeDefinitions, type) ||
    type === "corner"
  ) {
    toast("Choose a valid branch type");
    return;
  }
  const cost = getNextBranchCost();
  if (state.cash < cost) {
    toast("Not enough cash to open a new branch");
    return;
  }
  state.cash -= cost;
  let branchNumber = state.branches.length + 1;
  let id = `branch-${branchNumber}`;
  while (state.branches.some((branch) => branch.id === id)) {
    branchNumber += 1;
    id = `branch-${branchNumber}`;
  }
  const typeCount =
    state.branches.filter((branch) => branch.type === type).length + 1;
  const branch = createBranchRecord(
    id,
    type,
    [],
    `${branchTypeDefinitions[type].label}${typeCount > 1 ? ` ${typeCount}` : ""}`,
    null,
    [],
    state.upgrades.productExpansion,
  );
  state.branches.push(branch);
  state.branchCount = state.branches.length;
  state.activeBranchId = branch.id;
  state.ingredients = branch.ingredients;
  checkAchievements();
  selectedIngredientCategory = "All";
  ingredientSearchQuery = "";
  showClosedShop(state.dayCompleted ? "Closed for today" : "Shop is closed");
  addActivity(
    type === "pizza" ? "🍕" : "🎮",
    "New branch opened",
    `${branch.name} · separate menu and inventory`,
    `-${formatMoney(cost)}`,
    true,
  );
  renderAll();
  renderBranches();
  toast(`${branch.name} opened. Stock this shop before serving customers.`);
}

function selectBranch(branchId) {
  if (state.open) {
    toast("Close the active shop before switching branches");
    return;
  }
  const branch = state.branches.find((item) => item.id === branchId);
  if (!branch || branch.id === state.activeBranchId) return;
  state.activeBranchId = branch.id;
  state.ingredients = branch.ingredients;
  state.currentCustomer = null;
  state.nextCustomerAt = null;
  state.customerCooldownMs = 0;
  selectedIngredientCategory = "All";
  ingredientSearchQuery = "";
  showClosedShop(state.dayCompleted ? "Closed for today" : "Shop is closed");
  renderAll();
  renderBranches();
  renderStaff();
  renderUpgrades();
  renderSettings();
  toast(`Now managing ${branch.name}`);
}

function rebirth() {
  const rebirthRequiredLevel = getNextRebirthLevel(state.rebirthCount);
  if (state.level < rebirthRequiredLevel) {
    toast(`Reach shop level ${rebirthRequiredLevel} to rebirth`);
    return;
  }
  if (
    !confirm(
      `Rebirth now? Your Shop Level will reset to 1 and the level cap will increase by ${shopLevelsPerRebirth}. Cash, stock, staff, upgrades, and branches will reset. Your missions, achievements, login streak, and income bonus will stay.`,
    )
  )
    return;
  resetGame(
    state.rebirthCount + 1,
    "Rebirth complete. Your permanent earnings bonus increased.",
    true,
  );
}

function renderSettings() {
  $("#shopNameSetting").value = state.settings.shopName;
  $("#largeTextSetting").checked = state.settings.largeText;
  $("#darkModeSetting").checked = state.settings.darkMode;
  applySettings();
}

function renderTutorialStep() {
  const step = tutorialSteps[tutorialStep];
  $("#tutorialTitle").textContent = step.title;
  $("#tutorialBody").textContent = step.body;
  $("#tutorialStepLabel").textContent =
    `Step ${tutorialStep + 1} of ${tutorialSteps.length}`;
  $("#tutorialPreviousButton").disabled = tutorialStep === 0;
  $("#tutorialNextButton").textContent =
    tutorialStep === tutorialSteps.length - 1 ? "Finish" : "Next";
}

function openTutorial() {
  tutorialStep = 0;
  tutorialPausedShop = state.open && !state.pausedAt;
  if (tutorialPausedShop) pauseShop();
  renderTutorialStep();
  if (!$("#tutorialDialog").open) $("#tutorialDialog").showModal();
}

function finishTutorial() {
  state.tutorialCompleted = true;
  if ($("#tutorialDialog").open) $("#tutorialDialog").close();
  save();
  if (tutorialPausedShop) {
    tutorialPausedShop = false;
    enterGame();
  }
}

function moveTutorial(direction) {
  const nextStep = tutorialStep + direction;
  if (nextStep < 0) return;
  if (nextStep >= tutorialSteps.length) {
    finishTutorial();
    return;
  }
  tutorialStep = nextStep;
  renderTutorialStep();
}

function applySettings() {
  $("#shopName").textContent = getCurrentShopName();
  document.body.classList.toggle("large-text", state.settings.largeText);
  document.documentElement.dataset.theme = state.settings.darkMode
    ? "dark"
    : "light";
}

function updateMenuButtons() {
  $("#continueMenuButton").disabled = !hasSavedGame;
  $("#loadSavedButton").disabled = !hasSavedGame;
  $("#exportSaveButton").disabled = !hasSavedGame;
}

function recordUpgradePurchase(upgradeName, cost) {
  salesHistoryDaySelection = state.day;
  state.upgradePurchaseHistory.unshift({
    upgradeName,
    cost,
    timestamp: Date.now(),
    day: state.day,
  });
  state.upgradePurchaseHistory = limitHistoryPerDay(
    state.upgradePurchaseHistory,
  );
}

function buyFastForward2xUpgrade() {
  if (state.upgrades.fastForward2xUnlocked) return;
  if (state.cash < fastForward2xCost) {
    toast("Not enough cash for the 2x speed upgrade");
    return;
  }

  state.cash -= fastForward2xCost;
  state.upgrades.fastForward2xUnlocked = true;
  recordUpgradePurchase("Fast-forward 2x", fastForward2xCost);
  addActivity(
    "⏩",
    "2x fast-forward unlocked",
    "All game timers can now run at double speed",
    `-${formatMoney(fastForward2xCost)}`,
    true,
  );
  setTimeSpeed(2);
}

function buyMaxOrderUpgrade() {
  const currentLimit = state.upgrades.maxOrderQuantity;
  if (currentLimit >= maxOrderQuantityCap) return;
  if (state.cash < maxOrderUpgradeCost) {
    toast("Not enough cash for this upgrade");
    return;
  }

  state.cash -= maxOrderUpgradeCost;
  state.upgrades.maxOrderQuantity += 1;
  recordUpgradePurchase(
    `Order limit · ${currentLimit} to ${state.upgrades.maxOrderQuantity} items`,
    maxOrderUpgradeCost,
  );
  addActivity(
    "🔢",
    "Order limit increased",
    `Customers can order up to ${state.upgrades.maxOrderQuantity} items`,
    `-${formatMoney(maxOrderUpgradeCost)}`,
    true,
  );
  renderAll();
  renderUpgrades();
  toast("Maximum order size upgraded");
}

function buyProductExpansionUpgrade() {
  const currentLevel = state.upgrades.productExpansion;
  const product = getNextProductExpansion(currentLevel);
  if (!product) return;
  const cost = getNextProductExpansionCost(currentLevel);
  if (state.cash < cost) {
    toast("Not enough cash for this upgrade");
    return;
  }

  const productBranchType = product.shopType || "corner";
  const branchesToUpdate = state.branches.filter(
    (branch) => branch.type === productBranchType,
  );
  const missingIngredients = Object.keys(product.recipe)
    .map((ingredientId) =>
      ingredientCatalog.find((ingredient) => ingredient.id === ingredientId),
    )
    .filter((ingredient) => !ingredient);
  if (!branchesToUpdate.length || missingIngredients.length) {
    console.error("Could not unlock product due to incomplete catalog data:", {
      productId: product.id,
      branchType: productBranchType,
      missingIngredientIds: Object.keys(product.recipe).filter(
        (ingredientId) =>
          !ingredientCatalog.some(
            (ingredient) => ingredient.id === ingredientId,
          ),
      ),
    });
    toast("Could not unlock this product. Please try again later.");
    return;
  }

  state.cash -= cost;
  state.upgrades.productExpansion += 1;
  branchesToUpdate.forEach((branch) => {
    if (!branch.productIds.includes(product.id)) {
      branch.productIds.push(product.id);
    }
    Object.keys(product.recipe).forEach((ingredientId) => {
      if (
        branch.ingredients.some((ingredient) => ingredient.id === ingredientId)
      ) {
        return;
      }
      const ingredient = ingredientCatalog.find(
        (entry) => entry.id === ingredientId,
      );
      if (ingredient) branch.ingredients.push({ ...ingredient });
    });
  });
  state.ingredients = getCurrentBranch().ingredients;
  recordUpgradePurchase(`New product · ${product.name}`, cost);
  addActivity(
    product.emoji,
    "New product unlocked",
    `${product.name} and its ingredients are now available`,
    `-${formatMoney(cost)}`,
    true,
  );
  renderAll();
  renderUpgrades();
  renderBranches();
  toast(`${product.name} unlocked. Stock its ingredients to start selling it.`);
}

function buyPreparationSpeedUpgrade() {
  const currentLevel = state.upgrades.preparationSpeed;
  if (currentLevel >= preparationSpeedMaxLevel) return;
  const cost = getNextPreparationSpeedCost(currentLevel);
  if (state.cash < cost) {
    toast("Not enough cash for this upgrade");
    return;
  }

  state.cash -= cost;
  state.upgrades.preparationSpeed += 1;
  recordUpgradePurchase(
    `Preparation speed · Level ${state.upgrades.preparationSpeed}`,
    cost,
  );
  const customer = state.currentCustomer;
  if (customer && customer.status === "making" && customer.finishAt) {
    const now = state.pausedAt || Date.now();
    const previousSpeed = 1 - currentLevel * preparationTimeReductionPerLevel;
    const upgradedSpeed =
      1 - state.upgrades.preparationSpeed * preparationTimeReductionPerLevel;
    customer.finishAt =
      now +
      Math.max(
        250,
        (customer.finishAt - now) * (upgradedSpeed / previousSpeed),
      );
    renderCustomer();
  }
  addActivity(
    "⏱️",
    "Order preparation upgraded",
    `Kitchen preparation is ${state.upgrades.preparationSpeed * preparationTimeReductionPerLevel * 100}% faster`,
    `-${formatMoney(cost)}`,
    true,
  );
  renderAll();
  renderUpgrades();
  toast("Order preparation upgraded");
}

function buyCustomerWaitTimeUpgrade() {
  const currentLevel = state.upgrades.customerWaitTime;
  if (currentLevel >= customerWaitTimeMaxLevel) return;
  const cost = getNextCustomerWaitTimeCost(currentLevel);
  if (state.cash < cost) {
    toast("Not enough cash for this upgrade");
    return;
  }

  state.cash -= cost;
  state.upgrades.customerWaitTime += 1;
  recordUpgradePurchase(
    `Customer wait time · Level ${state.upgrades.customerWaitTime}`,
    cost,
  );
  const customer = state.currentCustomer;
  if (
    customer &&
    customer.patienceFinishAt &&
    !["unavailable", "leaving"].includes(customer.status)
  ) {
    customer.patienceFinishAt +=
      customerPatienceIncreasePerLevelMs / state.timeSpeed;
    renderCustomerPatience();
  }

  if (
    state.open &&
    !state.closing &&
    !state.pausedAt &&
    !customer &&
    state.nextCustomerAt
  ) {
    const remainingWait = Math.max(
      0.1,
      ((state.nextCustomerAt - Date.now()) / 1000) * state.timeSpeed - 1,
    );
    scheduleNextCustomer(remainingWait);
  }

  const [minimumWait, maximumWait] = getCustomerArrivalWaitRange();
  addActivity(
    "⏳",
    "Customer wait time upgraded",
    `Patience ${getCustomerPatienceMs() / 1000}s · arrivals in ${minimumWait}–${maximumWait}s`,
    `-${formatMoney(cost)}`,
    true,
  );
  renderAll();
  renderUpgrades();
  toast("Customer wait time upgraded");
}

function buyCustomerQueueUpgrade() {
  const currentLevel = state.upgrades.customerQueueLevel;
  if (currentLevel >= customerQueueMaxLevel) return;
  if (state.cash < customerQueueUpgradeCost) {
    toast("Not enough cash for this upgrade");
    return;
  }

  state.cash -= customerQueueUpgradeCost;
  state.upgrades.customerQueueLevel += 1;
  recordUpgradePurchase(
    `Customer queue · Level ${state.upgrades.customerQueueLevel}`,
    customerQueueUpgradeCost,
  );
  fillCustomerQueue();
  startCustomerPatienceTimer();
  addActivity(
    "👥",
    "Customer queue upgraded",
    `${state.upgrades.customerQueueLevel} waiting spot${state.upgrades.customerQueueLevel === 1 ? "" : "s"} available`,
    `-${formatMoney(customerQueueUpgradeCost)}`,
    true,
  );
  renderCustomer();
  renderAll();
  renderUpgrades();
  toast("Customer queue upgraded");
}

function hireStaff(role) {
  const cost = staffHiringCosts[role];
  if (!Number.isFinite(cost)) return;
  if (state.staff[role]) return;
  if (state.cash < cost) {
    toast("Not enough cash to hire");
    return;
  }

  state.cash -= cost;
  state.staff[role] = true;
  const staffName =
    role === "cashier"
      ? "Cashier"
      : role === "cook"
        ? "Kitchen helper"
        : "Stock Buyer";
  addActivity(
    "＋",
    `${staffName} hired`,
    role === "stockBuyer"
      ? "Buys exact missing stock even beyond storage capacity"
      : "Ready to help your shop",
    `-${formatMoney(cost)}`,
    true,
  );
  if (
    role === "stockBuyer" &&
    state.open &&
    state.currentCustomer?.status === "unavailable" &&
    !state.pausedAt
  ) {
    refreshUnavailableOrder();
  }
  renderAll();
  renderStaff();
  toast(`${staffName} hired`);

  const customer = state.currentCustomer;
  if (!state.open || !customer || state.pausedAt || role === "stockBuyer")
    return;
  if (role === "cashier") {
    if (customer.status === "unavailable") {
      scheduleCustomerTurnAway();
    } else if (customer.status === "waiting") {
      acceptCustomerOrder();
    } else if (customer.status === "ready") {
      customer.status = "cashiering";
      renderCustomer();
      scheduleCashierCompletion();
    }
  } else if (role === "cook" && customer.status === "accepted") {
    beginOrder();
  }
}

function toggleStaff(role) {
  if (!state.staff[role]) {
    hireStaff(role);
    return;
  }

  const staffName =
    role === "cashier"
      ? "Cashier"
      : role === "cook"
        ? "Kitchen helper"
        : "Stock Buyer";
  if (
    !confirm(
      `Fire the ${staffName}? There is no firing fee or refund, and this staff member will no longer be paid at day's end.`,
    )
  ) {
    return;
  }
  state.staff[role] = false;
  addActivity(
    "−",
    `${staffName} fired`,
    "No refund; future daily pay stopped",
    "",
  );
  renderAll();
  renderStaff();
  toast(`${staffName} fired · no refund`);
}

function renderAll() {
  renderStats();
  renderCustomerQueue();
  renderIngredients();
  renderActivities();
  renderBranches();
  renderMissions();
  renderCustomers();
  renderSalesHistory();
  save();
}

function returnToMainMenu() {
  if (!state.pausedAt) state.pausedAt = Date.now();
  clearInterval(businessClockInterval);
  clearInterval(timerInterval);
  clearInterval(minigameInterval);
  clearInterval(deliveryInterval);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  clearTimeout(customerTimeout);
  businessClockInterval = null;
  timerInterval = null;
  minigameInterval = null;
  deliveryInterval = null;
  customerCooldownInterval = null;
  customerPatienceInterval = null;
  if ($("#staffDialog").open) $("#staffDialog").close();
  if ($("#upgradeDialog").open) $("#upgradeDialog").close();
  if ($("#premiumShopDialog").open) $("#premiumShopDialog").close();
  if ($("#vipRequestDialog").open) $("#vipRequestDialog").close();
  if ($("#settingsDialog").open) $("#settingsDialog").close();
  if ($("#daySummaryDialog").open) $("#daySummaryDialog").close();
  save();
  $("#gameShell").hidden = true;
  $("#titleScreen").hidden = false;
  $("#menuStatus").textContent = "Your progress saves automatically.";
}

function resetGame(
  rebirthCount = 0,
  resetMessage = "Game reset. Your shop is back at the start.",
  preservePersistentProgress = false,
) {
  const savedMissionState = preservePersistentProgress
    ? state.missionState
    : null;
  const savedTutorialCompleted = preservePersistentProgress
    ? state.tutorialCompleted
    : false;
  clearInterval(businessClockInterval);
  clearInterval(timerInterval);
  clearInterval(minigameInterval);
  clearInterval(deliveryInterval);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  businessClockInterval = null;
  timerInterval = null;
  minigameInterval = null;
  deliveryInterval = null;
  customerCooldownInterval = null;
  customerPatienceInterval = null;
  clearTimeout(customerTimeout);
  clearTimeout(toast.timer);
  localStorage.removeItem("corner-shop-save");
  state = createInitialState();
  state.rebirthCount = rebirthCount;
  state.upgrades.fastForward2xUnlocked =
    rebirthCount >= fastForward2xRebirthRequirement;
  if (preservePersistentProgress) {
    state.missionState = savedMissionState;
    state.tutorialCompleted = savedTutorialCompleted;
  }

  if ($("#staffDialog").open) $("#staffDialog").close();
  if ($("#upgradeDialog").open) $("#upgradeDialog").close();
  if ($("#premiumShopDialog").open) $("#premiumShopDialog").close();
  if ($("#vipRequestDialog").open) $("#vipRequestDialog").close();
  if ($("#settingsDialog").open) $("#settingsDialog").close();
  if ($("#daySummaryDialog").open) $("#daySummaryDialog").close();
  if ($("#tutorialDialog").open) $("#tutorialDialog").close();
  $("#openShopButton").classList.remove("closed");
  $("#openShopButton").classList.remove("paused");
  $("#openShopText").textContent = "Open shop";
  $("#closeShopButton").hidden = true;
  $("#gameShell").classList.remove("game-paused");
  $("#customerCooldownMeter").hidden = true;
  $("#customerPatience").hidden = true;
  $("#kitchenMinigame").hidden = true;
  $("#customerName").textContent = "No customer yet";
  $("#customerStatus").textContent = "Waiting";
  $("#customerStatus").className = "waiting-chip";
  $("#customerCard").className = "customer-card";
  $("#customerAvatar").textContent = "🙂";
  $("#customerOrder").textContent = "Open the shop to serve";
  $("#customerOrderHint").textContent = "";
  $("#serveButton").textContent = "Make order";
  $("#serveButton").disabled = true;
  $("#contentGrid").hidden = false;
  $("#inventoryView").hidden = true;
  $("#branchView").hidden = true;
  $("#missionsView").hidden = true;
  $("#customerView").hidden = true;
  $("#salesHistoryView").hidden = true;
  document.querySelectorAll(".nav-item[data-panel]").forEach((item) => {
    item.classList.toggle("active", item.dataset.panel === "shop");
  });

  renderAll();
  renderStaff();
  renderUpgrades();
  renderBranches();
  renderCustomers();
  renderSalesHistory();
  renderSettings();
  toast(resetMessage);
}

function enterGame() {
  if (!hasSavedGame) return;
  if ($("#loadDialog").open) $("#loadDialog").close();
  $("#titleScreen").hidden = true;
  $("#gameShell").hidden = false;
  resumeGameTime();
  checkAchievements();
  if (
    state.open &&
    state.staff.stockBuyer &&
    state.currentCustomer?.status === "unavailable"
  ) {
    refreshUnavailableOrder();
  }
  if (
    state.open &&
    state.currentCustomer &&
    !["unavailable", "leaving"].includes(state.currentCustomer.status) &&
    (!Number.isFinite(state.currentCustomer.patienceFinishAt) ||
      state.currentCustomer.patienceFinishAt <= Date.now())
  ) {
    state.currentCustomer.patienceFinishAt =
      Date.now() + getCustomerPatienceMs() / state.timeSpeed;
  }
  $("#gameShell").classList.remove("game-paused");
  renderStats();
  renderIngredients();
  renderActivities();
  renderStaff();
  renderUpgrades();
  renderBranches();
  renderMissions();
  renderCustomers();
  renderSalesHistory();
  renderSettings();

  if (state.open && state.currentCustomer) {
    $("#openShopButton").classList.remove("closed");
    $("#openShopButton").classList.remove("paused");
    $("#openShopButton").disabled = state.closing;
    $("#openShopText").textContent = state.closing
      ? "Closing..."
      : "Pause shop";
    $("#closeShopButton").hidden = state.closing;
    if (state.currentCustomer.status === "leaving") {
      state.currentCustomer = null;
      if (state.closing) {
        closeForDay();
      } else {
        promoteNextCustomer();
      }
      startBusinessClock();
    } else {
      fillCustomerQueue();
      startCustomerPatienceTimer();
      renderCustomer();
      if (state.currentCustomer.status === "minigame") {
        minigameInterval = setInterval(updateCookingGame, 250);
      } else if (state.currentCustomer.status === "making") {
        timerInterval = setInterval(updateOrderTimer, 250);
      } else if (state.currentCustomer.status === "cashiering") {
        scheduleCashierCompletion();
      } else if (state.currentCustomer.status === "unavailable") {
        scheduleCustomerTurnAway();
      } else if (
        state.currentCustomer.status === "accepted" &&
        state.staff.cook
      ) {
        beginOrder();
      } else if (
        state.currentCustomer.status === "waiting" &&
        state.staff.cashier
      ) {
        acceptCustomerOrder();
      } else if (
        state.currentCustomer.status === "ready" &&
        state.staff.cashier
      ) {
        state.currentCustomer.status = "cashiering";
        renderCustomer();
        scheduleCashierCompletion();
      }
      startBusinessClock();
    }
  } else if (state.open && state.closing) {
    closeForDay();
  } else if (state.open) {
    $("#openShopButton").classList.remove("closed");
    $("#openShopButton").classList.remove("paused");
    $("#openShopButton").disabled = false;
    $("#openShopText").textContent = "Pause shop";
    $("#closeShopButton").hidden = false;
    if (state.customerQueue.length) {
      promoteNextCustomer();
    } else if (state.nextCustomerAt) {
      scheduleNextCustomer(
        Math.max(
          0.1,
          ((state.nextCustomerAt - Date.now()) / 1000) * state.timeSpeed,
        ),
      );
    } else {
      scheduleNextCustomer();
    }
    startBusinessClock();
  } else if (state.dayCompleted) {
    showClosedShop("Closed for today");
  } else {
    showClosedShop("Shop is closed");
  }

  if (
    state.branches.some((branch) =>
      branch.ingredients.some((ingredient) => ingredient.deliveryFinishAt),
    ) &&
    !deliveryInterval
  ) {
    deliveryInterval = setInterval(updateDeliveries, 250);
  }
  if (state.pendingVipRequest) showVipRequestDialog();
  if (!state.pendingVipRequest && !state.tutorialCompleted) openTutorial();
  save();
}

document.querySelectorAll(".nav-item[data-panel]").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item[data-panel]")
      .forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    if (button.dataset.panel === "inventory") {
      $("#contentGrid").hidden = true;
      $("#inventoryView").hidden = false;
      $("#branchView").hidden = true;
      $("#missionsView").hidden = true;
      $("#customerView").hidden = true;
      $("#salesHistoryView").hidden = true;
      renderIngredients();
    } else if (button.dataset.panel === "shop") {
      $("#contentGrid").hidden = false;
      $("#inventoryView").hidden = true;
      $("#branchView").hidden = true;
      $("#missionsView").hidden = true;
      $("#customerView").hidden = true;
      $("#salesHistoryView").hidden = true;
    } else if (button.dataset.panel === "branches") {
      $("#contentGrid").hidden = true;
      $("#inventoryView").hidden = true;
      $("#branchView").hidden = false;
      $("#missionsView").hidden = true;
      $("#customerView").hidden = true;
      $("#salesHistoryView").hidden = true;
      renderBranches();
    } else if (button.dataset.panel === "missions") {
      $("#contentGrid").hidden = true;
      $("#inventoryView").hidden = true;
      $("#branchView").hidden = true;
      $("#missionsView").hidden = false;
      $("#customerView").hidden = true;
      $("#salesHistoryView").hidden = true;
      state.missionState.achievementNotificationPending = false;
      renderMissions();
      save();
    } else if (button.dataset.panel === "customers") {
      $("#contentGrid").hidden = true;
      $("#inventoryView").hidden = true;
      $("#branchView").hidden = true;
      $("#missionsView").hidden = true;
      $("#customerView").hidden = false;
      $("#salesHistoryView").hidden = true;
      renderCustomers();
    } else if (button.dataset.panel === "sales-history") {
      $("#contentGrid").hidden = true;
      $("#inventoryView").hidden = true;
      $("#branchView").hidden = true;
      $("#missionsView").hidden = true;
      $("#customerView").hidden = true;
      $("#salesHistoryView").hidden = false;
      renderSalesHistory();
    } else if (button.dataset.panel === "staff") {
      renderStaff();
      $("#staffDialog").showModal();
    } else if (button.dataset.panel === "upgrades") {
      renderUpgrades();
      $("#upgradeDialog").showModal();
    } else if (button.dataset.panel === "premium-shop") {
      $("#premiumShopDialog").showModal();
    } else if (button.dataset.panel !== "shop") {
      toast(`${button.textContent.trim()} view coming next`);
    }
  });
});

$("#salesHistoryDaySelect").addEventListener("change", (event) => {
  const selectedDay = event.currentTarget.value;
  salesHistoryDaySelection =
    selectedDay === "legacy" ? "legacy" : Number(selectedDay);
  renderSalesHistory();
});

function closeDialogAndReturnToShop(dialogId) {
  const dialog = $(dialogId);
  if (dialog.open) dialog.close();
  if (!$("#gameShell").hidden) {
    document.querySelector('.nav-item[data-panel="shop"]').click();
  }
}

document
  .querySelectorAll(".ingredient-category-filters")
  .forEach((container) => {
    container.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest("[data-ingredient-category]");
      if (!button) return;
      const category = button.dataset.ingredientCategory;
      selectedIngredientCategory =
        category === selectedIngredientCategory ? "All" : category;
      renderIngredients();
    });
  });
document.querySelectorAll("[data-time-speed]").forEach((button) => {
  button.addEventListener("click", () =>
    setTimeSpeed(Number(button.dataset.timeSpeed)),
  );
});
["ingredientSearch", "inventoryIngredientSearch"].forEach((id) => {
  $(`#${id}`).addEventListener("input", (event) => {
    ingredientSearchQuery = event.currentTarget.value;
    renderIngredients();
  });
});

$("#openShopButton").addEventListener("click", toggleShop);
$("#closeShopButton").addEventListener("click", closeShop);
$("#discountToggleButton").addEventListener("click", () => {
  state.discountEnabled = !state.discountEnabled;
  renderStats();
  save();
  toast(
    state.discountEnabled
      ? `${discountRate * 100}% discount turned on`
      : "Discount turned off",
  );
});
$("#acceptVipRequestButton").addEventListener("click", () =>
  answerVipRequest(true),
);
$("#negotiateVipButton").addEventListener("click", openVipNegotiation);
$("#makeVipOfferButton").addEventListener("click", submitVipOffer);
$("#acceptVipCounterButton").addEventListener("click", () => {
  const counterOffer = state.pendingVipCounterOffer;
  if (Number.isFinite(counterOffer)) {
    answerVipRequest(true, counterOffer);
  }
});
$("#declineVipRequestButton").addEventListener("click", () =>
  answerVipRequest(false),
);
$("#vipRequestDialog").addEventListener("cancel", (event) => {
  event.preventDefault();
  answerVipRequest(false);
});
$("#backToMenuButton").addEventListener("click", returnToMainMenu);
$("#nextDayButton").addEventListener("click", () => {
  if ($("#daySummaryDialog").open) $("#daySummaryDialog").close();
  prepareNextDay();
});
$("#serveButton").addEventListener("click", handleCustomerAction);
$("#restockAllButton").addEventListener("click", restockAll);
$("#inventoryRestockAllButton").addEventListener("click", restockAll);
document.querySelectorAll("[data-cart-open]").forEach((button) => {
  button.addEventListener("click", openCart);
});
$("#closeCartButton").addEventListener("click", () =>
  closeDialogAndReturnToShop("#cartDialog"),
);
$("#continueShoppingButton").addEventListener("click", () =>
  $("#cartDialog").close(),
);
$("#clearCartButton").addEventListener("click", clearCart);
$("#cartAddFiveButton").addEventListener("click", addFiveToCartItems);
$("#checkoutButton").addEventListener("click", checkoutCart);
$("#hireCashierButton").addEventListener("click", () => toggleStaff("cashier"));
$("#hireCookButton").addEventListener("click", () => toggleStaff("cook"));
$("#hireStockBuyerButton").addEventListener("click", () =>
  toggleStaff("stockBuyer"),
);
$("#closeStaffButton").addEventListener("click", () =>
  closeDialogAndReturnToShop("#staffDialog"),
);
$("#maxOrderUpgradeButton").addEventListener("click", buyMaxOrderUpgrade);
$("#productExpansionUpgradeButton").addEventListener(
  "click",
  buyProductExpansionUpgrade,
);
$("#preparationSpeedUpgradeButton").addEventListener(
  "click",
  buyPreparationSpeedUpgrade,
);
$("#fastForwardUpgradeButton").addEventListener(
  "click",
  buyFastForward2xUpgrade,
);
$("#customerWaitTimeUpgradeButton").addEventListener(
  "click",
  buyCustomerWaitTimeUpgrade,
);
$("#customerQueueUpgradeButton").addEventListener(
  "click",
  buyCustomerQueueUpgrade,
);
$("#openBranchButton").addEventListener("click", openBranch);
$("#claimDailyMissionButton").addEventListener("click", () =>
  claimMission("daily"),
);
$("#claimWeeklyMissionButton").addEventListener("click", () =>
  claimMission("weekly"),
);
$("#claimLoginRewardButton").addEventListener("click", claimDailyLoginReward);
$("#branchList").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-select-branch]");
  if (button) selectBranch(button.dataset.selectBranch);
});
$("#branchProductList").addEventListener("change", (event) => {
  if (
    event.target instanceof HTMLInputElement &&
    event.target.matches("[data-sell-product]")
  ) {
    updateBranchProductSelection(event.target);
  }
});
$("#rebirthButton").addEventListener("click", rebirth);
$("#closeUpgradeButton").addEventListener("click", () =>
  closeDialogAndReturnToShop("#upgradeDialog"),
);
$("#closePremiumShopButton").addEventListener("click", () =>
  closeDialogAndReturnToShop("#premiumShopDialog"),
);
$("#minigameActionButton").addEventListener("click", finishMinigame);
$("#tutorialButton").addEventListener("click", openTutorial);
$("#tutorialSkipButton").addEventListener("click", finishTutorial);
$("#tutorialPreviousButton").addEventListener("click", () => moveTutorial(-1));
$("#tutorialNextButton").addEventListener("click", () => moveTutorial(1));
$("#tutorialDialog").addEventListener("cancel", (event) => {
  event.preventDefault();
  finishTutorial();
});
function openNewGameDialog() {
  $("#newGameShopName").value = "";
  $("#newGameDifficulty").value = "normal";
  $("#newGameStatusMessage").textContent = "";
  $("#newGameDialog").showModal();
  $("#newGameShopName").focus();
}
$("#resetButton").addEventListener("click", () => {
  if (!confirm("Reset this shop and start over?")) return;
  openNewGameDialog();
});

$("#loadMenuButton").addEventListener("click", () => {
  $("#loadStatusMessage").textContent = "";
  renderSavedGameSlots();
  $("#loadDialog").showModal();
});
$("#closeLoadButton").addEventListener("click", () =>
  closeDialogAndReturnToShop("#loadDialog"),
);
$("#loadSavedButton").addEventListener("click", enterGame);
$("#continueMenuButton").addEventListener("click", enterGame);
$("#startMenuButton").addEventListener("click", () => {
  if (
    hasSavedGame &&
    !confirm(
      "Start a new game? Your current autosave will be saved as a separate slot.",
    )
  )
    return;
  openNewGameDialog();
});
$("#closeNewGameButton").addEventListener("click", () =>
  closeDialogAndReturnToShop("#newGameDialog"),
);
$("#randomizeShopNameButton").addEventListener("click", () => {
  $("#newGameShopName").value = getRandomShopName();
});
$("#newGameForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const shopName = $("#newGameShopName").value.trim() || getRandomShopName();
  const difficulty = $("#newGameDifficulty").value;
  if (!Object.prototype.hasOwnProperty.call(difficultyPresets, difficulty)) {
    $("#newGameStatusMessage").textContent = "Choose a valid difficulty level.";
    return;
  }
  try {
    archiveCurrentSave();
  } catch (error) {
    $("#newGameStatusMessage").textContent =
      error instanceof Error
        ? error.message
        : "Could not preserve the current save.";
    return;
  }
  $("#newGameDialog").close();
  resetGame();
  state.difficulty = difficulty;
  state.cash = difficultyPresets[difficulty].startingCash;
  state.activities[0].value = formatMoney(state.cash);
  state.settings.shopName = shopName.slice(0, 24);
  applySettings();
  save();
  enterGame();
});
$("#settingsMenuButton").addEventListener("click", () => {
  renderSettings();
  $("#settingsDialog").showModal();
});
$("#closeSettingsButton").addEventListener("click", () =>
  closeDialogAndReturnToShop("#settingsDialog"),
);
$("#settingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const shopName = $("#shopNameSetting").value.trim();
  if (!shopName) {
    $("#settingsStatusMessage").textContent =
      "Enter a shop name before saving.";
    return;
  }
  state.settings.shopName = shopName.slice(0, 24);
  state.settings.largeText = $("#largeTextSetting").checked;
  state.settings.darkMode = $("#darkModeSetting").checked;
  applySettings();
  save();
  $("#settingsStatusMessage").textContent = "Settings saved.";
});
$("#quitMenuButton").addEventListener("click", () => {
  $("#menuStatus").textContent = "You can close this browser tab to quit.";
});
$("#exportSaveButton").addEventListener("click", () => {
  if (!hasSavedGame) return;
  save();
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: "application/json",
  });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "corner-shop-save.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
});
$("#saveFileInput").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    const requiredNumbers = [
      "cash",
      "day",
      "revenue",
      "customers",
      "sold",
      "rating",
      "level",
    ];
    if (
      !imported ||
      typeof imported !== "object" ||
      requiredNumbers.some((key) => !Number.isFinite(imported[key])) ||
      !Array.isArray(imported.ingredients) ||
      !imported.ingredients.every(
        (ingredient) =>
          ingredient &&
          typeof ingredient.id === "string" &&
          Number.isFinite(ingredient.stock),
      )
    ) {
      throw new Error("This file is not a valid Corner Shop save.");
    }
    archiveCurrentSave();
    localStorage.setItem("corner-shop-save", JSON.stringify(imported));
    $("#loadStatusMessage").textContent = "Save loaded. Restarting the game...";
    location.reload();
  } catch (error) {
    $("#loadStatusMessage").textContent =
      error instanceof Error ? error.message : "Could not read that save file.";
  }
});

renderStats();
renderIngredients();
renderActivities();
renderStaff();
renderUpgrades();
renderBranches();
renderMissions();
renderCustomers();
renderSalesHistory();
renderSettings();
updateMenuButtons();
