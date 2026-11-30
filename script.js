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
];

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
];

const customers = [
  { name: "Emma", avatar: "👩🏻" },
  { name: "Oliver", avatar: "👨🏽" },
  { name: "Sofia", avatar: "👩🏽" },
  { name: "Theo", avatar: "🧑🏼" },
  { name: "Maya", avatar: "👩🏾" },
  { name: "Leo", avatar: "🧑🏻" },
];

let selectedIngredientCategory = "All";
let ingredientSearchQuery = "";
const branchTypeDefinitions = {
  corner: {
    label: "Main Shop",
    ingredientUses: ["Coffee", "Sandwich", "Juice", "Snack pack"],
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
) {
  const allowedUses = branchTypeDefinitions[type].ingredientUses;
  const availableProductIds = menu
    .filter((product) => (product.shopType || "corner") === type)
    .map((product) => product.id);
  const selectedProductIds = Array.isArray(savedProductIds)
    ? [...new Set(savedProductIds)].filter((productId) =>
        availableProductIds.includes(productId),
      )
    : availableProductIds;
  const savedStock = Array.isArray(savedIngredients) ? savedIngredients : [];
  const ingredients = ingredientCatalog
    .filter((ingredient) => allowedUses.includes(ingredient.use))
    .map((ingredient) => {
      const savedIngredient = savedStock.find(
        (item) => item && item.id === ingredient.id,
      );
      if (!savedIngredient) return { ...ingredient };
      const stock = Number.isSafeInteger(savedIngredient.stock)
        ? Math.min(ingredient.capacity, Math.max(0, savedIngredient.stock))
        : ingredient.stock;
      return {
        ...ingredient,
        stock,
        deliveryQuantity: Number.isSafeInteger(savedIngredient.deliveryQuantity)
          ? Math.min(
              ingredient.capacity - stock,
              Math.max(0, savedIngredient.deliveryQuantity),
            )
          : 0,
        deliveryFinishAt: Number.isFinite(savedIngredient.deliveryFinishAt)
          ? savedIngredient.deliveryFinishAt
          : null,
      };
    });
  return {
    id,
    type,
    name,
    ingredients,
    productIds: selectedProductIds.length
      ? selectedProductIds
      : availableProductIds,
  };
}

function normalizeBranchState(parsed) {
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
        : index === 0 || (savedBranch && savedBranch.id === parsed.activeBranchId)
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
    );
  });
  if (!branches.length) {
    branches.push(createBranchRecord("branch-1", "corner"));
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
    definitions.find(
      (item) => savedMission && item.id === savedMission.id,
    ) || null;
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
    savedMissionState && savedMissionState.login
      ? savedMissionState.login
      : {};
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
  };
}

function createMissionState() {
  return normalizeMissionState(null);
}

const membershipSpendThreshold = 1000;
const membershipDiscountRate = 0.1;
const vipDiscountRate = 0.2;
const vipRequestChance = 0.1;
const customerComplaintChance = 0.1;
const customerComplaintPenalty = 0.1;
const feedbackHistoryLimit = 25;
const salesHistoryLimit = 100;
const paymentMethods = ["Cash", "Card", "GCash"];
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

function createCustomerProfiles(savedProfiles) {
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
    profiles[customer.name] = {
      totalSpent,
      membership:
        Boolean(savedProfile && savedProfile.membership) ||
        totalSpent >= membershipSpendThreshold,
      vip: Boolean(savedProfile && savedProfile.vip),
      vipRequestResolved: Boolean(
        savedProfile && savedProfile.vipRequestResolved,
      ),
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

function normalizeSalesHistory(entries) {
  if (!Array.isArray(entries)) return [];
  return entries
    .filter(
      (entry) =>
        entry &&
        customers.some((customer) => customer.name === entry.customerName) &&
        menu.some((product) => product.id === entry.productId) &&
        typeof entry.productName === "string" &&
        typeof entry.productEmoji === "string" &&
        Number.isInteger(entry.quantity) &&
        entry.quantity > 0 &&
        Number.isFinite(entry.amountPaid) &&
        Number.isFinite(entry.shopIncome) &&
        Number.isFinite(entry.discountRate) &&
        paymentMethods.includes(entry.paymentMethod) &&
        Number.isFinite(entry.timestamp),
    )
    .slice(0, salesHistoryLimit);
}

const initialMaxOrderQuantity = 5;
const maxOrderQuantityCap = 10;
const maxOrderUpgradeCost = 120;
const preparationSpeedMaxLevel = 5;
const preparationSpeedBaseCost = 150;
const preparationTimeReductionPerLevel = 0.1;
const customerWaitTimeMaxLevel = 5;
const customerWaitTimeBaseCost = 200;
const customerPatienceBaseMs = 60 * 1000;
const customerPatienceIncreasePerLevelMs = 10 * 1000;
const fastForward2xCost = 500;
const fastForwardHighSpeedCashThreshold = 10000;
const timeSpeedOptions = [1, 2, 4, 8];
const discountRate = 0.1;
const branchExpansionCost = 1000;
const maxBranchCount = 10;
const earningsMultiplierPerRebirth = 0.5;
const rebirthRequiredLevel = 10;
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
const initialState = {
  cash: 250,
  day: 1,
  clockMinutes: 0,
  dayCompleted: false,
  closing: false,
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
  nextCustomerAt: null,
  customerCooldownMs: 0,
  discountEnabled: false,
  customerProfiles: createCustomerProfiles(),
  feedbackHistory: [],
  salesHistory: [],
  pendingVipRequest: null,
  ingredients: ingredientCatalog.map((ingredient) => ({ ...ingredient })),
  missionState: createMissionState(),
  staff: { cashier: false, cook: false },
  upgrades: {
    fastDelivery: false,
    maxOrderQuantity: initialMaxOrderQuantity,
    preparationSpeed: 0,
    customerWaitTime: 0,
    fastForward2xUnlocked: false,
    fastForwardHighSpeedsUnlocked: false,
  },
  settings: { shopName: "Milo's Corner", largeText: false, darkMode: true },
  level: 1,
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
    missionState: createMissionState(),
  };
}

let state = createInitialState();
const saved = localStorage.getItem("corner-shop-save");
let hasSavedGame = false;
if (saved) {
  try {
    const parsed = JSON.parse(saved);
    const branchState = normalizeBranchState(parsed);
    const activeBranch = branchState.branches.find(
      (branch) => branch.id === branchState.activeBranchId,
    );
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
    state = {
      ...initialState,
      ...parsed,
      ...branchState,
      tutorialCompleted: Boolean(parsed.tutorialCompleted),
      open: Boolean(parsed.open),
      discountEnabled: Boolean(parsed.discountEnabled),
      customerProfiles: createCustomerProfiles(parsed.customerProfiles),
      feedbackHistory: normalizeFeedbackHistory(parsed.feedbackHistory),
      salesHistory: normalizeSalesHistory(parsed.salesHistory),
      missionState: normalizeMissionState(parsed.missionState),
      pendingVipRequest:
        typeof parsed.pendingVipRequest === "string" &&
        customers.some((customer) => customer.name === parsed.pendingVipRequest)
          ? parsed.pendingVipRequest
          : null,
      currentCustomer: resumableOrder,
      pausedAt: parsed.open
        ? Number.isFinite(parsed.pausedAt)
          ? parsed.pausedAt
          : Date.now()
        : null,
      staff: { ...initialState.staff, ...(parsed.staff || {}) },
      rebirthCount:
        Number.isSafeInteger(parsed.rebirthCount) && parsed.rebirthCount >= 0
          ? parsed.rebirthCount
          : 0,
      timeSpeed: timeSpeedOptions.includes(parsed.timeSpeed)
        ? parsed.timeSpeed
        : 1,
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
const getCustomerPatienceMs = () =>
  customerPatienceBaseMs +
  state.upgrades.customerWaitTime * customerPatienceIncreasePerLevelMs;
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
  return [Math.max(1, 3 - level), Math.max(1, 8 - level)];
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
const getNextBranchCost = () => state.branches.length * branchExpansionCost;
const getCurrentBranch = () =>
  state.branches.find((branch) => branch.id === state.activeBranchId) ||
  state.branches[0];
const getMenuForBranchType = (type) =>
  menu.filter((product) => (product.shopType || "corner") === type);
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

function save() {
  if (state.cash >= fastForwardHighSpeedCashThreshold) {
    state.upgrades.fastForwardHighSpeedsUnlocked = true;
  }
  const activeBranch = getCurrentBranch();
  if (activeBranch) {
    activeBranch.ingredients = state.ingredients;
    state.branchCount = state.branches.length;
  }
  localStorage.setItem("corner-shop-save", JSON.stringify(state));
  hasSavedGame = true;
  updateMenuButtons();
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
    `Returning customers keep their spend total. Membership unlocks at ${formatMoney(membershipSpendThreshold)} spent; Membership saves 10%, and VIP saves 20%. Only the best available discount applies.`;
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
    progressLabel.textContent = profile.membership
      ? profile.vip
        ? "VIP status"
        : "Membership earned"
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

function renderSalesHistory() {
  const rows = $("#salesHistoryRows");
  rows.replaceChildren();
  state.salesHistory.forEach((sale) => {
    const row = document.createElement("tr");
    const values = [
      sale.specialCustomer ? `⭐ ${sale.customerName} (OP)` : sale.customerName,
      `${sale.quantity} × ${sale.productEmoji} ${sale.productName}`,
      sale.branchName || "Main Shop",
      sale.discountRate > 0 ? `${sale.discountRate * 100}%` : "—",
      sale.paymentMethod,
      formatMoney(sale.amountPaid),
      formatMoney(sale.shopIncome),
      new Date(sale.timestamp).toLocaleString(),
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    rows.append(row);
  });
  $("#salesHistoryEmpty").hidden = state.salesHistory.length > 0;
  $("#salesHistorySummary").textContent =
    `Showing the latest ${state.salesHistory.length} sale${state.salesHistory.length === 1 ? "" : "s"} (up to ${salesHistoryLimit}).`;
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

function checkAchievements() {
  achievementDefinitions.forEach((achievement) => {
    if (
      state.missionState.achievements[achievement.id] ||
      getAchievementProgress(achievement) < achievement.target
    ) {
      return;
    }
    state.missionState.achievements[achievement.id] = true;
    state.cash += achievement.reward;
    addActivity(
      "🏆",
      `Achievement unlocked: ${achievement.title}`,
      achievement.description,
      `+${formatMoney(achievement.reward)}`,
    );
  });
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
  const button = $(`#claim${prefix === "daily" ? "Daily" : "Weekly"}MissionButton`);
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
    "Daily missions reset at midnight and weekly missions reset every Monday. Rewards and achievements are shared across your shops.";
  renderMissionPeriod("daily", state.missionState.daily);
  renderMissionPeriod("weekly", state.missionState.weekly);

  const login = state.missionState.login;
  const today = getLocalDateKey();
  const claimedToday = login.lastClaimDate === today;
  const rewardIndex = Math.max(0, (login.streak || 1) - 1) % loginRewardAmounts.length;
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
    reward.textContent = unlocked
      ? "Unlocked"
      : `${formatMoney(achievement.reward)} reward`;
    heading.append(title, reward);
    const description = document.createElement("p");
    description.textContent = achievement.description;
    const meter = document.createElement("div");
    meter.className = "mission-progress-track";
    const fill = document.createElement("div");
    fill.style.width =
      `${Math.min(100, (progress / achievement.target) * 100)}%`;
    meter.append(fill);
    const status = document.createElement("small");
    status.textContent =
      achievement.stat === "earnings"
        ? `${formatMoney(Math.min(progress, achievement.target))} / ${formatMoney(achievement.target)}`
        : `${Math.min(progress, achievement.target)} / ${achievement.target}`;
    card.append(heading, description, meter, status);
    achievementList.append(card);
  });
}

function claimMission(period) {
  refreshMissionPeriods();
  const mission =
    period === "daily"
      ? state.missionState.daily
      : state.missionState.weekly;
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

function showVipRequestDialog() {
  if (!state.pendingVipRequest) return;
  $("#vipRequestMessage").textContent =
    `${state.pendingVipRequest} wants to join your VIP program. Would you like to approve the request?`;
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
  showVipRequestDialog();
  save();
  return true;
}

function answerVipRequest(approved) {
  const customerName = state.pendingVipRequest;
  if (!customerName) return;
  const profile = state.customerProfiles[customerName];
  state.pendingVipRequest = null;
  if (approved && profile) {
    profile.vip = true;
    addActivity(
      "★",
      `${customerName} became a VIP`,
      "VIP discount applies to future orders",
      "20% off",
    );
  }
  if ($("#vipRequestDialog").open) $("#vipRequestDialog").close();
  renderAll();
  if (state.open && !state.closing) scheduleNextCustomer();
  if (!state.tutorialCompleted) openTutorial();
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
    ? "Buy stock <span>↗</span>"
    : "Buy ingredients <span>↗</span>";
  $("#inventoryRestockAllButton").innerHTML = electronicsShop
    ? "Buy stock <span>↗</span>"
    : "Buy ingredients <span>↗</span>";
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
      const deliveryRemaining = delivering
        ? Math.ceil(getRemainingGameMs(ingredient.deliveryFinishAt) / 1000)
        : 0;
      return `
      <article class="product-card">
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
            : `Order time: ${getDeliveryDuration(ingredient)}s`
        }</p>
        <div class="product-footer">
          <strong class="product-price">${formatMoney(ingredient.cost)}<small class="unit-label"> / unit</small></strong>
          <button class="restock-button" data-restock="${ingredient.id}" ${ingredient.stock >= ingredient.capacity || delivering ? "disabled" : ""}>${delivering ? "On the way" : "+ Buy 5"}</button>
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
  document.querySelectorAll("[data-restock]").forEach((button) => {
    button.addEventListener("click", () => restock(button.dataset.restock));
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
        const quantity = Math.min(
          ingredient.deliveryQuantity,
          ingredient.capacity - ingredient.stock,
        );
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
  if (
    !ingredient ||
    ingredient.stock >= ingredient.capacity ||
    ingredient.deliveryFinishAt
  )
    return;
  const quantity = Math.min(5, ingredient.capacity - ingredient.stock);
  const cost = quantity * ingredient.cost;
  if (state.cash < cost) {
    toast("Not enough cash");
    return;
  }
  state.cash -= cost;
  startDelivery(ingredient, quantity);
  addActivity(
    "📦",
    "Shop stock ordered",
    `${quantity} × ${ingredient.name} · ${getDeliveryDuration(ingredient)}s delivery`,
    `-${formatMoney(cost)}`,
    true,
  );
  renderAll();
  toast(`${ingredient.name} ordered`);
}

function restockAll() {
  const purchases = state.ingredients
    .map((ingredient) => {
      const quantity = ingredient.deliveryFinishAt
        ? 0
        : Math.min(5, ingredient.capacity - ingredient.stock);
      return { ingredient, quantity, cost: quantity * ingredient.cost };
    })
    .filter((purchase) => purchase.quantity > 0);
  const totalCost = purchases.reduce((sum, purchase) => sum + purchase.cost, 0);
  const totalQuantity = purchases.reduce(
    (sum, purchase) => sum + purchase.quantity,
    0,
  );

  if (totalQuantity === 0) {
    toast("Stock is full or deliveries are already on the way");
    return;
  }
  if (state.cash < totalCost) {
    toast("Not enough cash");
    return;
  }

  purchases.forEach(({ ingredient, quantity }) => {
    startDelivery(ingredient, quantity);
  });
  state.cash -= totalCost;
  addActivity(
    "📦",
    "Shop stock orders placed",
    `${totalQuantity} items · delivery in progress`,
    `-${formatMoney(totalCost)}`,
    true,
  );
  renderAll();
  toast("Shop stock deliveries ordered");
}

function getMissingIngredients(product, quantity) {
  return Object.entries(product.recipe)
    .map(([id, amount]) => ({
      ingredient: getIngredient(id),
      amount: amount * quantity,
    }))
    .filter(
      ({ ingredient, amount }) => !ingredient || ingredient.stock < amount,
    );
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
  if (getMissingIngredients(product, customer.quantity).length) return;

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
  clearTimeout(customerTimeout);
  clearInterval(customerCooldownInterval);
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  state.nextCustomerAt = null;
  state.customerCooldownMs = 0;
  $("#customerCooldownMeter").hidden = true;
  const person = customers[Math.floor(Math.random() * customers.length)];
  const currentMenu = getCurrentMenu();
  const product = currentMenu[Math.floor(Math.random() * currentMenu.length)];
  const quantity =
    Math.floor(Math.random() * state.upgrades.maxOrderQuantity) + 1;
  const missing = getMissingIngredients(product, quantity);
  state.currentCustomer = {
    name: person.name,
    avatar: person.avatar,
    productId: product.id,
    quantity,
    isSpecial: Math.random() < specialCustomerChance,
    status: missing.length ? "unavailable" : "waiting",
    patienceFinishAt: missing.length
      ? null
      : Date.now() + getCustomerPatienceMs() / state.timeSpeed,
    finishAt: null,
  };
  renderCustomer();
  startCustomerPatienceTimer();
  save();
  if (state.currentCustomer.isSpecial) {
    toast("A rare OP customer arrived! Complete the order for a 10× payout.");
  }
  if (state.staff.cashier) {
    if (missing.length) {
      scheduleCustomerTurnAway();
    } else {
      acceptCustomerOrder();
    }
  }
}

function renderCustomer() {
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
    hint.textContent =
      `${specialHint}Need: ${missingLabels} · Turn away: −0.2 rating`;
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
    hint.textContent =
      `${specialHint}Make time: ${Math.ceil(getOrderPreparationSeconds(product, customer.quantity))}s${discountRate ? ` · ${discountRate * 100}% off` : ""}`;
    button.textContent =
      state.staff.cook && !state.staff.cashier ? "Take order" : "Make order";
  } else if (customer.status === "accepted") {
    status.textContent = "Order taken";
    status.className = "waiting-chip ready";
    hint.textContent =
      `${specialHint}${state.staff.cashier ? "Cashier accepted it. Prepare this order." : "Order accepted. Kitchen helper is preparing it."}`;
    button.textContent = "Make product";
  } else if (customer.status === "minigame") {
    status.textContent = "Your turn";
    status.className = "waiting-chip making-chip";
    hint.textContent =
      `${specialHint}Follow the preparation steps to complete this order`;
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
    hint.textContent =
      `${specialHint}Preparing order · ${secondsLeft}s remaining`;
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
    return;
  }

  const remainingMs = getRemainingGameMs(customer.patienceFinishAt);
  $("#customerPatienceTime").textContent = `${Math.ceil(remainingMs / 1000)}s`;
  $("#customerPatienceProgress").style.width =
    `${Math.max(0, Math.min(100, (remainingMs / getCustomerPatienceMs()) * 100))}%`;
  panel.hidden = false;
  panel.classList.toggle("urgent", remainingMs <= 15000);
  if (remainingMs === 0) customerLeavesImpatiently();
}

function startCustomerPatienceTimer() {
  clearInterval(customerPatienceInterval);
  customerPatienceInterval = null;
  renderCustomerPatience();
  if (
    !state.pausedAt &&
    state.currentCustomer &&
    state.currentCustomer.patienceFinishAt &&
    !["unavailable", "leaving"].includes(state.currentCustomer.status)
  ) {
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
    scheduleNextCustomer();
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
    scheduleNextCustomer();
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
  const paymentMethod =
    paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
  const profile = state.customerProfiles[customer.name];
  const hadMembership = profile.membership;
  profile.totalSpent =
    Math.round((profile.totalSpent + productTotal) * 100) / 100;
  if (profile.totalSpent >= membershipSpendThreshold) {
    profile.membership = true;
  }
  if (!hadMembership && profile.membership) {
    addActivity(
      "✦",
      `${customer.name} became a Member`,
      "Lifetime customer spending reached $1,000",
      "10% off future orders",
    );
  }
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
    paymentMethod,
    timestamp: Date.now(),
  });
  state.salesHistory = state.salesHistory.slice(0, salesHistoryLimit);
  recordCustomerFeedback(customer.name);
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
  checkAchievements();
  if (state.customers % 8 === 0) state.level = Math.min(10, state.level + 1);
  addActivity(
    customer.isSpecial ? "⭐" : "✓",
    customer.isSpecial
      ? `${customer.name} · OP customer served`
      : `${customer.name} served`,
    `${customer.quantity} × ${product.name} · ${branch.name} · ${paymentMethod}${tip ? ` · ${formatMoney(tip)} tip` : ""}${customer.isSpecial ? " · 10× payout" : ""}`,
    `+${formatMoney(sale)}`,
  );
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
  scheduleNextCustomer();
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
  document.querySelectorAll("[data-time-speed]").forEach((button) => {
    const speed = Number(button.dataset.timeSpeed);
    const unlocked = isTimeSpeedUnlocked(speed);
    button.disabled = !unlocked;
    button.setAttribute("aria-pressed", String(state.timeSpeed === speed));
    button.title = unlocked
      ? `Set game speed to ${speed}x`
      : speed === 2
        ? "Unlock 2x in Upgrades for $500"
        : "Reach $10,000 cash and unlock 2x to use this speed";
  });

  const upgradeButton = $("#fastForwardUpgradeButton");
  upgradeButton.disabled =
    state.upgrades.fastForward2xUnlocked || state.cash < fastForward2xCost;
  upgradeButton.textContent = state.upgrades.fastForward2xUnlocked
    ? "2x unlocked"
    : state.cash < fastForward2xCost
      ? `Need ${formatMoney(fastForward2xCost)}`
      : `Unlock 2x · ${formatMoney(fastForward2xCost)}`;
  const highSpeedStatus = state.upgrades.fastForwardHighSpeedsUnlocked
    ? state.upgrades.fastForward2xUnlocked
      ? "4x and 8x unlocked"
      : "4x and 8x ready after unlocking 2x"
    : `4x and 8x unlock at ${formatMoney(fastForwardHighSpeedCashThreshold)} cash`;
  $("#fastForwardUpgradeStatus").textContent =
    `${state.timeSpeed}x active · ${state.upgrades.fastForward2xUnlocked ? "2x unlocked" : "2x locked"} · ${highSpeedStatus}`;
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
  state.branches.forEach((branch) => {
    branch.ingredients.forEach((ingredient) => {
      ingredient.deliveryFinishAt = rescaleDeadline(ingredient.deliveryFinishAt);
    });
  });
  state.timeSpeed = nextSpeed;

  if (!state.pausedAt) {
    clearTimeout(customerTimeout);
    customerTimeout = null;
    const customer = state.currentCustomer;
    if (state.open && !customer && state.nextCustomerAt) {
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
    `DAY ${state.day} · ${state.pausedAt && state.open ? "PAUSED" : state.closing ? "CLOSING" : state.open ? "OPEN" : state.dayCompleted ? "CLOSED" : "READY"} · ${time}`;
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
  state.cash -= rentDue;
  state.lastSummary = {
    day: state.day,
    revenue: state.revenue,
    customers: state.customers,
    weekEarnings,
    rentDue,
    cashAfterRent: state.cash,
  };
  if (isRentDay) state.weeklyRevenue = 0;
  state.open = false;
  state.closing = false;
  state.dayCompleted = true;
  state.currentCustomer = null;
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
      ? "Midnight close. Weekly rent has been paid from this week's earnings."
      : "Midnight close. The shop is closed until you open it tomorrow.";
  $("#summaryRevenue").textContent = formatMoney(summary.revenue);
  $("#summaryCustomers").textContent = summary.customers;
  $("#summaryWeekRevenue").textContent = formatMoney(summary.weekEarnings);
  $("#summaryRent").textContent =
    summary.day % 7 === 0 ? `-${formatMoney(summary.rentDue)}` : "Not due";
  $("#summaryCash").textContent = formatMoney(summary.cashAfterRent);
}

function prepareNextDay() {
  if (!state.dayCompleted) return;
  state.day += 1;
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
  cashierButton.disabled = state.staff.cashier || state.cash < 60;
  cookButton.disabled = state.staff.cook || state.cash < 80;
  cashierButton.textContent = state.staff.cashier
    ? "Hired"
    : state.cash < 60
      ? "Need $60"
      : "Hire · $60";
  cookButton.textContent = state.staff.cook
    ? "Hired"
    : state.cash < 80
      ? "Need $80"
      : "Hire · $80";
  $("#staffStatusMessage").textContent =
    `Cash available: ${formatMoney(state.cash)}. Hiring is a one-time cost.`;
}

function renderUpgrades() {
  renderFastForwardControls();
  const button = $("#fastDeliveryUpgradeButton");
  button.disabled = state.upgrades.fastDelivery || state.cash < 120;
  button.textContent = state.upgrades.fastDelivery
    ? "Purchased"
    : state.cash < 120
      ? "Need $120"
      : "Upgrade · $120";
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
  $("#upgradeStatusMessage").textContent =
    `Cash available: ${formatMoney(state.cash)}.`;
}

function renderBranches() {
  const rebirthMultiplier =
    1 + state.rebirthCount * earningsMultiplierPerRebirth;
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
    description.textContent =
      `${branchTypeDefinitions[branch.type].label} · ${branch.productIds.length}/${branchMenu.length} products · ${branch.ingredients.reduce((sum, ingredient) => sum + ingredient.stock, 0)} stock`;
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
    `Current bonus: ${formatMultiplier(rebirthMultiplier)} · Rebirths: ${state.rebirthCount} · Unlock at level ${rebirthRequiredLevel}`;
  const rebirthButton = $("#rebirthButton");
  rebirthButton.disabled = state.level < rebirthRequiredLevel;
  rebirthButton.textContent =
    state.level < rebirthRequiredLevel
      ? `Need level ${rebirthRequiredLevel}`
      : `Rebirth · +${formatMultiplier(earningsMultiplierPerRebirth)}`;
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
  if (!Object.prototype.hasOwnProperty.call(branchTypeDefinitions, type) || type === "corner") {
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
  if (state.level < rebirthRequiredLevel) {
    toast(`Reach shop level ${rebirthRequiredLevel} to rebirth`);
    return;
  }
  if (
    !confirm(
      "Rebirth now? This resets your cash, stock, staff, upgrades, shop level, and branches. Your missions, achievements, login streak, and rebirth bonus will stay.",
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

function buyFastDeliveryUpgrade() {
  if (state.upgrades.fastDelivery) return;
  if (state.cash < 120) {
    toast("Not enough cash for this upgrade");
    return;
  }

  state.cash -= 120;
  state.upgrades.fastDelivery = true;
  const now = state.pausedAt || Date.now();
  state.branches.forEach((branch) => {
    branch.ingredients.forEach((ingredient) => {
      if (ingredient.deliveryFinishAt && ingredient.deliveryFinishAt > now) {
        ingredient.deliveryFinishAt =
          now +
          Math.max(
            250 / state.timeSpeed,
            Math.ceil((ingredient.deliveryFinishAt - now) / 2),
          );
      }
    });
  });
  addActivity(
    "🚚",
    "Faster deliveries unlocked",
    "All shop stock deliveries take half as long",
    "-$120",
    true,
  );
  renderAll();
  renderUpgrades();
  if (
    state.branches.some((branch) =>
      branch.ingredients.some((ingredient) => ingredient.deliveryFinishAt),
    ) &&
    !state.pausedAt &&
    !deliveryInterval
  ) {
    deliveryInterval = setInterval(updateDeliveries, 250);
  }
  toast("Delivery speed upgraded");
}

function buyFastForward2xUpgrade() {
  if (state.upgrades.fastForward2xUnlocked) return;
  if (state.cash < fastForward2xCost) {
    toast("Not enough cash for the 2x speed upgrade");
    return;
  }

  state.cash -= fastForward2xCost;
  state.upgrades.fastForward2xUnlocked = true;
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

function hireStaff(role) {
  const cost = role === "cashier" ? 60 : 80;
  if (state.staff[role]) return;
  if (state.cash < cost) {
    toast("Not enough cash to hire");
    return;
  }

  state.cash -= cost;
  state.staff[role] = true;
  addActivity(
    "＋",
    role === "cashier" ? "Cashier hired" : "Kitchen helper hired",
    "Ready to help your shop",
    `-${formatMoney(cost)}`,
    true,
  );
  renderAll();
  renderStaff();
  toast(role === "cashier" ? "Cashier hired" : "Kitchen helper hired");

  const customer = state.currentCustomer;
  if (!state.open || !customer || state.pausedAt) return;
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

function renderAll() {
  renderStats();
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
        scheduleNextCustomer();
      }
      startBusinessClock();
    } else {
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
    if (state.nextCustomerAt) {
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
      renderMissions();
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
$("#hireCashierButton").addEventListener("click", () => hireStaff("cashier"));
$("#hireCookButton").addEventListener("click", () => hireStaff("cook"));
$("#closeStaffButton").addEventListener("click", () =>
  $("#staffDialog").close(),
);
$("#fastDeliveryUpgradeButton").addEventListener(
  "click",
  buyFastDeliveryUpgrade,
);
$("#maxOrderUpgradeButton").addEventListener("click", buyMaxOrderUpgrade);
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
  $("#upgradeDialog").close(),
);
$("#closePremiumShopButton").addEventListener("click", () =>
  $("#premiumShopDialog").close(),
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
$("#resetButton").addEventListener("click", () => {
  if (!confirm("Reset this shop and start over?")) return;
  resetGame();
});

$("#loadMenuButton").addEventListener("click", () => {
  $("#loadStatusMessage").textContent = "";
  $("#loadDialog").showModal();
});
$("#closeLoadButton").addEventListener("click", () => $("#loadDialog").close());
$("#loadSavedButton").addEventListener("click", enterGame);
$("#continueMenuButton").addEventListener("click", enterGame);
$("#startMenuButton").addEventListener("click", () => {
  if (
    hasSavedGame &&
    !confirm("Start a new game and replace your current autosave?")
  )
    return;
  $("#newGameShopName").value = "";
  $("#newGameDialog").showModal();
  $("#newGameShopName").focus();
});
$("#closeNewGameButton").addEventListener("click", () =>
  $("#newGameDialog").close(),
);
$("#randomizeShopNameButton").addEventListener("click", () => {
  $("#newGameShopName").value = getRandomShopName();
});
$("#newGameForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const shopName = $("#newGameShopName").value.trim() || getRandomShopName();
  $("#newGameDialog").close();
  resetGame();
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
  $("#settingsDialog").close(),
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
