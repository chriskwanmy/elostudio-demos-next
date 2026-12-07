// Verified Unsplash photo IDs from Batch 1 static pages
// Categories are ordered from most-specific to least-specific

const CATEGORIES: { name: string; keywords: string[]; ids: string[] }[] = [
  // â”€â”€ Japanese: Sushi â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "sushi",
    keywords: ["sushi", "sashimi", "japanese sushi", "japanese izakaya", "sushi bento", "sushi platter", "salmon dragon roll", "salmon tuna"],
    ids: ["1579871494447-9811cf80d66c", "1579027989536-b7b1f875659b"],
  },
  // â”€â”€ Japanese: Ramen â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "ramen",
    keywords: ["ramen", "tonkotsu", "yakisoba", "japanese ramen", "japanese noodle", "japanese chicken katsu curry ramen"],
    ids: ["1569718212165-3a8278d5f624"],
  },
  // â”€â”€ Japanese: Brunch / other â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "japanese-other",
    keywords: ["japanese brunch", "japanese fish and chips", "karaage", "matcha pancakes", "japanese"],
    ids: ["1484723091739-30a097e8f929", "1579871494447-9811cf80d66c"],
  },
  // â”€â”€ Chinese: Dim Sum â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "dim-sum",
    keywords: ["dim sum", "bamboo steamer", "cantonese", "chinese claypot", "chinese wonton", "steamed bao", "chinese cantonese"],
    ids: ["1563245372-f21724e3856d", "1512058564366-18510be2db19"],
  },
  // â”€â”€ Chinese: BBQ / Roast â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "chinese-bbq",
    keywords: ["char siu", "roast duck", "chinese bbq", "chinese barbecue", "chinese roast", "cantonese roast"],
    ids: ["1544025162-d76694265947", "1518492104633-130d0cc84637"],
  },
  // â”€â”€ Chinese: Noodles / Rice / Stir Fry â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "chinese-noodles",
    keywords: ["noodle", "rice box", "wok", "stir fry", "asian noodle", "takeout", "congee", "ginger beef", "ginger chicken", "chinese food", "chinese ginger", "chinese skewers"],
    ids: [
      "1512058564366-18510be2db19", // fried rice overhead (verified batch1 wok-box)
      "1569718212165-3a8278d5f624", // ramen/noodle soup (verified batch1 taro-noodle)
      "1563245372-f21724e3856d",    // dim sum steamer (verified batch1 aroma-dim-sum)
      "1559314809-0d155014e29e",    // thai (verified batch1 rueon-thai)
      "1582878826629-29b7ad1cdc43", // pho noodle bowl (verified batch1 pho restaurants)
      "1544025162-d76694265947",    // asian BBQ/meat (verified batch1 addys/feng-kee)
    ],
  },
  // â”€â”€ Chinese: Hot Pot â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "hot-pot",
    keywords: ["hot pot", "sichuan", "mala", "beef slices broth"],
    ids: ["1552611052-33e04de081de", "1512058564366-18510be2db19", "1569718212165-3a8278d5f624"],
  },
  // â”€â”€ Korean â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "korean",
    keywords: ["korean", "bibimbap", "bulgogi", "jjajangmyeon", "jjamppong", "katsu plate", "korean black bean", "korean spicy seafood", "korean breakfast", "korean brunch"],
    ids: ["1552611052-33e04de081de", "1547592180-85f173990554", "1569718212165-3a8278d5f624"],
  },
  // â”€â”€ Vietnamese: Pho â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "pho",
    keywords: ["pho", "vietnamese", "spring rolls", "vietnamese bubble tea"],
    ids: ["1582878826629-29b7ad1cdc43", "1569718212165-3a8278d5f624"],
  },
  // â”€â”€ Thai â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "thai",
    keywords: ["thai", "pad thai"],
    ids: ["1559314809-0d155014e29e", "1512058564366-18510be2db19"],
  },
  // â”€â”€ Taiwanese â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "taiwanese",
    keywords: ["taiwanese", "braised pork rice"],
    ids: ["1553163147-622ab57be1c7"],
  },
  // â”€â”€ Indonesian / Malaysian â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "se-asian",
    keywords: ["indonesian", "rendang", "malaysian"],
    ids: ["1553163147-622ab57be1c7", "1559314809-0d155014e29e"],
  },
  // â”€â”€ Indian / South Asian â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "indian",
    keywords: ["indian", "butter chicken", "naan", "curry", "chai", "samosa", "dosa", "chai vegetarian"],
    ids: ["1585937421612-70a008356fbe", "1601050690597-df0568f70950"],
  },
  // â”€â”€ Middle Eastern / Mediterranean â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "middle-eastern",
    keywords: ["shawarma", "donair", "falafel", "lebanese", "mediterranean", "middle eastern", "kebab", "kabob", "mezze"],
    ids: ["1529006557810-274b9b2fc783", "1529193591184-b1d58069ecdd"],
  },
  // â”€â”€ Filipino â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "filipino",
    keywords: ["filipino", "sisig", "lechon", "tapsilog", "crispy pata", "boodle feast", "ube", "lumpia"],
    ids: ["1512058564366-18510be2db19", "1504674900247-0877df9cc836"],
  },
  // â”€â”€ African / Jamaican / Caribbean â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "african-caribbean",
    keywords: ["jamaican", "jerk chicken", "east african", "kenyan", "ethiopian", "injera", "kitfo", "ugali", "pilau", "african bbq"],
    ids: ["1532550907401-a500c9a57435", "1553909489-cd47e0907980", "1544025162-d76694265947"],
  },
  // â”€â”€ Eastern European â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "eastern-european",
    keywords: ["ukrainian", "pierogi", "borscht", "cabbage roll", "czech", "schnitzel", "goulash", "hungarian", "chimney cake", "mennonite"],
    ids: ["1556909212-d5b604d0c90d", "1509440159596-0249088772ff"],
  },
  // â”€â”€ Burger / Fast Food â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "burger",
    keywords: ["burger", "smash burger", "drive-in", "milkshake", "loaded fries"],
    ids: ["1568901346375-23c9450c58cd", "1571091718767-18b5b1457add", "1568605114967-8130f3a36994"],
  },
  // â”€â”€ Pizza â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "pizza",
    keywords: ["pizza", "detroit style pizza", "roman style pizza"],
    ids: ["1513104890138-7c749659a591", "1574071318508-1cdbab80d002"],
  },
  // â”€â”€ Pub / Bar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "pub",
    keywords: ["pub", "fish and chips", "beer", "ale", "sports bar", "karaoke", "pub interior"],
    ids: ["1517248135467-4c7edcad34c4", "1514933651103-005eec06c04b", "1555396273-367ea4eb4db5"],
  },
  // â”€â”€ Bubble Tea / Boba â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "bubble-tea",
    keywords: ["bubble tea", "boba", "milk tea", "fruit tea", "gelato"],
    ids: ["1559305616-3f99cd43e353", "1488900128323-21503983a07e"],
  },
  // â”€â”€ Cafe / Coffee â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "cafe",
    keywords: ["cafe", "coffee", "latte", "espresso", "cinnamon bun", "library", "muffin", "specialty coffee", "strawberry croissant", "cozy cafe", "fireplace", "frozen yogurt"],
    ids: ["1554118811-1e0d58224f24", "1517248135467-4c7edcad34c4"],
  },
  // â”€â”€ Bakery / Pastry â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "bakery",
    keywords: ["bakery", "pastry", "croissant", "croffle", "waffle", "creampie", "market stall", "french pastries", "artisan"],
    ids: ["1555507036-ab1f4038808a", "1509440159596-0249088772ff"],
  },
  // â”€â”€ Dessert / Ice Cream â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "dessert",
    keywords: ["dessert", "ice cream", "hard ice cream", "sundae", "banana split", "cake", "honey cake", "birthday cake", "waffle cone", "gelato"],
    ids: ["1559305616-3f99cd43e353", "1488900128323-21503983a07e"],
  },
  // â”€â”€ Diner / Brunch â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "brunch",
    keywords: ["diner", "breakfast", "eggs benedict", "pancakes", "french toast", "brunch", "homemade breakfast"],
    ids: ["1484723091739-30a097e8f929", "1579871494447-9811cf80d66c"],
  },
  // â”€â”€ Healthy / Smoothie â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "healthy",
    keywords: ["smoothie", "juice bar", "healthy", "protein", "salad"],
    ids: ["1512621776951-a57141f2eefd", "1554118811-1e0d58224f24"],
  },
  // â”€â”€ Sandwich / Deli â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "sandwich",
    keywords: ["sandwich", "deli counter", "sub"],
    ids: ["1509440159596-0249088772ff", "1517248135467-4c7edcad34c4"],
  },
  // â”€â”€ BBQ / Grill (generic) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    name: "bbq",
    keywords: ["bbq", "grill", "skewer", "grilled meat"],
    ids: ["1544025162-d76694265947", "1529193591184-b1d58069ecdd", "1518492104633-130d0cc84637"],
  },
];

const FALLBACK_IDS = [
  "1504674900247-0877df9cc836",
  "1540189549336-e6e99c3679fe",
  "1555396273-367ea4eb4db5",
  "1512621776951-a57141f2eefd",
];

function slugHash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function foodImg(slug: string, index = 0, keywords = "", w = 1200, h = 800): string {
  const kw = keywords.toLowerCase();
  let pool = FALLBACK_IDS;

  for (const cat of CATEGORIES) {
    if (cat.keywords.some((k) => kw.includes(k))) {
      pool = cat.ids;
      break;
    }
  }

  // index 0 (hero): hash-based so each restaurant gets its own consistent photo
  // index > 0 (gallery): offset the hash by index so gallery photos cycle through the pool
  const base = slugHash(slug) % pool.length;
  const pos = index === 0 ? base : (base + index) % pool.length;
  const id = pool[pos];
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;
}

