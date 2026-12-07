// Verified Unsplash photo IDs from Batch 1 static pages
// Categories are ordered from most-specific to least-specific

const CATEGORIES: { name: string; keywords: string[]; ids: string[] }[] = [
  // ── Japanese: Sushi ──────────────────────────────────────────────────────────
  {
    name: "sushi",
    keywords: ["sushi", "sashimi", "japanese sushi", "japanese izakaya", "sushi bento", "sushi platter", "salmon dragon roll", "salmon tuna"],
    ids: ["1579871494447-9811cf80d66c", "1579027989536-b7b1f875659b"],
  },
  // ── Japanese: Ramen ──────────────────────────────────────────────────────────
  {
    name: "ramen",
    keywords: ["ramen", "tonkotsu", "yakisoba", "japanese ramen", "japanese noodle", "japanese chicken katsu curry ramen"],
    ids: ["1569718212165-3a8278d5f624"],
  },
  // ── Japanese: Brunch / other ─────────────────────────────────────────────────
  {
    name: "japanese-other",
    keywords: ["japanese brunch", "japanese fish and chips", "karaage", "matcha pancakes", "japanese"],
    ids: ["1484723091739-30a097e8f929", "1579871494447-9811cf80d66c"],
  },
  // ── Chinese: BBQ / Roast (before dim-sum: "cantonese roast" must beat "cantonese") ──
  {
    name: "chinese-bbq",
    keywords: ["char siu", "roast duck", "chinese bbq", "chinese barbecue", "chinese roast", "cantonese roast"],
    ids: ["1544025162-d76694265947", "1518492104633-130d0cc84637"],
  },
  // ── Chinese: Dim Sum ─────────────────────────────────────────────────────────
  {
    name: "dim-sum",
    // removed bare "cantonese" – too generic, matched BBQ restaurants before chinese-bbq
    keywords: ["dim sum", "bamboo steamer", "chinese claypot", "chinese wonton", "steamed bao", "chinese cantonese"],
    ids: ["1563245372-f21724e3856d", "1512058564366-18510be2db19"],
  },
  // ── Chinese: Hot Pot ─────────────────────────────────────────────────────────
  {
    name: "hot-pot",
    keywords: ["hot pot", "sichuan", "mala", "beef slices broth"],
    ids: ["1552611052-33e04de081de", "1512058564366-18510be2db19", "1569718212165-3a8278d5f624"],
  },
  // ── Korean (before chinese-noodles: "jjamppong"/"jjajangmyeon" must beat "noodle") ──
  {
    name: "korean",
    keywords: ["korean", "bibimbap", "bulgogi", "jjajangmyeon", "jjamppong", "katsu plate", "korean black bean", "korean spicy seafood", "korean breakfast", "korean brunch"],
    ids: ["1552611052-33e04de081de", "1547592180-85f173990554", "1569718212165-3a8278d5f624"],
  },
  // ── Vietnamese: Pho (before chinese-noodles: "pho" must beat "noodle") ───────
  {
    name: "pho",
    // removed bare "vietnamese" – too generic, matched bubble-tea shops; removed "vietnamese bubble tea" compound
    keywords: ["pho", "spring rolls"],
    ids: ["1582878826629-29b7ad1cdc43", "1569718212165-3a8278d5f624"],
  },
  // ── Thai (before chinese-noodles: "thai"/"pad thai" must beat "noodle") ──────
  {
    name: "thai",
    keywords: ["thai", "pad thai"],
    ids: ["1559314809-0d155014e29e", "1512058564366-18510be2db19"],
  },
  // ── Chinese: Noodles / Rice / Stir Fry ───────────────────────────────────────
  {
    name: "chinese-noodles",
    keywords: ["noodle", "rice box", "wok", "stir fry", "asian noodle", "takeout", "congee", "ginger beef", "ginger chicken", "chinese food", "chinese ginger", "chinese skewers"],
    // removed 1544025162 (BBQ ribs) – belongs only in chinese-bbq/bbq; caused wok-box-creekside to show steak
    ids: [
      "1512058564366-18510be2db19",
      "1569718212165-3a8278d5f624",
      "1563245372-f21724e3856d",
      "1559314809-0d155014e29e",
      "1582878826629-29b7ad1cdc43",
    ],
  },
  // ── Taiwanese ─────────────────────────────────────────────────────────────────
  {
    name: "taiwanese",
    keywords: ["taiwanese", "braised pork rice"],
    ids: ["1553163147-622ab57be1c7"],
  },
  // ── Indonesian / Malaysian ────────────────────────────────────────────────────
  {
    name: "se-asian",
    keywords: ["indonesian", "rendang", "malaysian"],
    ids: ["1553163147-622ab57be1c7", "1559314809-0d155014e29e"],
  },
  // ── Indian / South Asian ──────────────────────────────────────────────────────
  {
    name: "indian",
    keywords: ["indian", "butter chicken", "naan", "curry", "chai", "samosa", "dosa", "chai vegetarian"],
    ids: ["1585937421612-70a008356fbe", "1601050690597-df0568f70950"],
  },
  // ── Middle Eastern / Mediterranean ───────────────────────────────────────────
  {
    name: "middle-eastern",
    keywords: ["shawarma", "donair", "falafel", "lebanese", "mediterranean", "middle eastern", "kebab", "kabob", "mezze"],
    ids: ["1529006557810-274b9b2fc783", "1529193591184-b1d58069ecdd"],
  },
  // ── Filipino ──────────────────────────────────────────────────────────────────
  {
    name: "filipino",
    keywords: ["filipino", "sisig", "lechon", "tapsilog", "crispy pata", "boodle feast", "ube", "lumpia"],
    ids: ["1512058564366-18510be2db19", "1504674900247-0877df9cc836"],
  },
  // ── African / Jamaican / Caribbean ───────────────────────────────────────────
  {
    name: "african-caribbean",
    keywords: ["jamaican", "jerk chicken", "east african", "kenyan", "ethiopian", "injera", "kitfo", "ugali", "pilau", "african bbq"],
    ids: ["1532550907401-a500c9a57435", "1553909489-cd47e0907980", "1544025162-d76694265947"],
  },
  // ── Eastern European ──────────────────────────────────────────────────────────
  {
    name: "eastern-european",
    keywords: ["ukrainian", "pierogi", "borscht", "cabbage roll", "czech", "schnitzel", "goulash", "hungarian", "chimney cake", "mennonite"],
    ids: ["1556909212-d5b604d0c90d", "1509440159596-0249088772ff"],
  },
  // ── Mexican ───────────────────────────────────────────────────────────────────
  {
    name: "mexican",
    keywords: ["mexican", "tacos", "taco", "enchilada", "burrito", "al pastor", "quesadilla"],
    ids: ["1529193591184-b1d58069ecdd", "1544025162-d76694265947"],
  },
  // ── Dessert / Ice Cream (before burger+bakery: "ice cream"/"sundae" must beat "milkshake"/"waffle") ──
  {
    name: "dessert",
    // removed bare "cake" – matched "pancakes" as substring, misclassifying brunch restaurants
    // "milkshake" kept in burger only – ice cream shops match via "ice cream"/"sundae"
    keywords: ["dessert", "ice cream", "hard ice cream", "sundae", "banana split", "honey cake", "birthday cake", "waffle cone"],
    ids: ["1559305616-3f99cd43e353", "1488900128323-21503983a07e"],
  },
  // ── Burger / Fast Food ────────────────────────────────────────────────────────
  {
    name: "burger",
    keywords: ["burger", "smash burger", "drive-in", "milkshake", "loaded fries"],
    ids: ["1568901346375-23c9450c58cd", "1571091718767-18b5b1457add", "1568605114967-8130f3a36994"],
  },
  // ── Pizza ─────────────────────────────────────────────────────────────────────
  {
    name: "pizza",
    keywords: ["pizza", "detroit style pizza", "roman style pizza"],
    ids: ["1513104890138-7c749659a591", "1574071318508-1cdbab80d002"],
  },
  // ── Pub / Bar ─────────────────────────────────────────────────────────────────
  {
    name: "pub",
    keywords: ["pub", "fish and chips", "beer", "ale", "sports bar", "karaoke", "pub interior"],
    ids: ["1517248135467-4c7edcad34c4", "1514933651103-005eec06c04b", "1555396273-367ea4eb4db5"],
  },
  // ── Bubble Tea / Boba ─────────────────────────────────────────────────────────
  {
    name: "bubble-tea",
    keywords: ["bubble tea", "boba", "milk tea", "fruit tea", "gelato"],
    ids: ["1559305616-3f99cd43e353", "1488900128323-21503983a07e"],
  },
  // ── Cafe / Coffee ─────────────────────────────────────────────────────────────
  {
    name: "cafe",
    keywords: ["cafe", "coffee", "latte", "espresso", "cinnamon bun", "library", "muffin", "specialty coffee", "strawberry croissant", "cozy cafe", "fireplace", "frozen yogurt"],
    ids: ["1554118811-1e0d58224f24", "1517248135467-4c7edcad34c4"],
  },
  // ── Bakery / Pastry ───────────────────────────────────────────────────────────
  {
    name: "bakery",
    keywords: ["bakery", "pastry", "croissant", "croffle", "waffle", "creampie", "market stall", "french pastries", "artisan"],
    ids: ["1555507036-ab1f4038808a", "1509440159596-0249088772ff"],
  },
  // ── Diner / Brunch ────────────────────────────────────────────────────────────
  {
    name: "brunch",
    keywords: ["diner", "breakfast", "eggs benedict", "pancakes", "french toast", "brunch", "homemade breakfast"],
    ids: ["1484723091739-30a097e8f929", "1579871494447-9811cf80d66c"],
  },
  // ── Healthy / Smoothie ────────────────────────────────────────────────────────
  {
    name: "healthy",
    keywords: ["smoothie", "juice bar", "healthy", "protein", "salad"],
    ids: ["1512621776951-a57141f2eefd", "1554118811-1e0d58224f24"],
  },
  // ── Sandwich / Deli ───────────────────────────────────────────────────────────
  {
    name: "sandwich",
    keywords: ["sandwich", "deli counter", "sub"],
    ids: ["1509440159596-0249088772ff", "1517248135467-4c7edcad34c4"],
  },
  // ── BBQ / Grill (generic) ─────────────────────────────────────────────────────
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

export function foodImg(slug: string, index = 0, keywords: string | string[] | null | undefined = "", w = 1200, h = 800): string {
  const kw = (Array.isArray(keywords) ? keywords.join(" ") : keywords ?? "").toLowerCase();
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

