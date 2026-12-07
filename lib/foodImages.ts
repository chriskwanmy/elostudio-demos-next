// Verified Unsplash photo IDs from Batch 1 static pages, grouped by cuisine
const CUISINE_MAP: { keywords: string[]; ids: string[] }[] = [
  {
    keywords: ["sushi", "sashimi", "izakaya", "japanese sushi"],
    ids: ["1579871494447-9811cf80d66c", "1579027989536-b7b1f875659b"],
  },
  {
    keywords: ["ramen", "tonkotsu", "yakisoba", "japanese ramen", "japanese noodle", "japanese chicken katsu"],
    ids: ["1569718212165-3a8278d5f624"],
  },
  {
    keywords: ["dim sum", "bamboo steamer", "steamed bao", "cantonese", "chinese claypot", "chinese wonton", "chinese food"],
    ids: ["1563245372-f21724e3856d", "1563245372-f24dba0f97e7"],
  },
  {
    keywords: ["pho", "vietnamese", "spring rolls"],
    ids: ["1582878826629-29b7ad1cdc43", "1555126678-4a5e8f8b8c1a"],
  },
  {
    keywords: ["thai", "pad thai"],
    ids: ["1559317277-e46be2e1330b", "1559314809-0d155014e29e"],
  },
  {
    keywords: ["indian", "butter chicken", "naan", "curry", "chai", "samosa", "dosa"],
    ids: ["1585937421612-70a008356fbe", "1601050690597-df0568f70950"],
  },
  {
    keywords: ["shawarma", "donair", "falafel", "lebanese", "mediterranean", "middle eastern", "kebab", "kabob"],
    ids: ["1529006557810-274b9b2fc783", "1529193591184-b1d58069ecdd"],
  },
  {
    keywords: ["pizza"],
    ids: ["1513104890138-7c749659a591", "1574071318508-1cdbab80d002"],
  },
  {
    keywords: ["burger", "smash burger", "drive-in", "fries"],
    ids: ["1568901346375-23c9450c58cd", "1571091718767-18b5b1457add", "1568605114967-8130f3a36994"],
  },
  {
    keywords: ["pub", "fish and chips", "beer", "ale", "sports bar", "karaoke"],
    ids: ["1517248135467-4c7edcad34c4", "1514933651103-005eec06c04b", "1555396273-367ea4eb4db5"],
  },
  {
    keywords: ["korean", "bibimbap", "bulgogi", "jjajangmyeon", "jjamppong", "katsu", "donut"],
    ids: ["1552611052-33e04de081de", "1555126678-4897d8b0cbb5", "1547592180-85f173990554"],
  },
  {
    keywords: ["filipino", "sisig", "lechon", "tapsilog", "crispy pata"],
    ids: ["1512058564366-18510be2db19", "1504674900247-0877df9cc836"],
  },
  {
    keywords: ["mexican", "tacos", "al pastor"],
    ids: ["1565299507177-b0ac66763828", "1565299624946-b28f40a0ae38", "1615870216519-2f9fa575ce7c"],
  },
  {
    keywords: ["bakery", "pastry", "croissant", "cake", "creampie", "chimney cake", "croffle", "waffle", "dessert", "ice cream", "gelato", "frozen yogurt", "honey cake"],
    ids: ["1555507036-ab1f4038808a", "1509440159596-0249088772ff", "1559305616-3f99cd43e353", "1488900128323-21503983a07e"],
  },
  {
    keywords: ["bubble tea", "boba", "milk tea", "fruit tea"],
    ids: ["1559305616-3f99cd43e353", "1488900128323-21503983a07e"],
  },
  {
    keywords: ["jamaican", "jerk chicken"],
    ids: ["1532550907401-a500c9a57435", "1553909489-cd47e0907980"],
  },
  {
    keywords: ["bbq", "grill", "skewer", "char siu", "roast duck", "chinese bbq", "chinese barbecue", "east african", "kenyan", "ethiopian"],
    ids: ["1544025162-d76694265947", "1518492104633-130d0cc84637", "1529193591184-b1d58069ecdd"],
  },
  {
    keywords: ["hot pot", "sichuan", "mala"],
    ids: ["1552566626-52f8b828add9", "1552611052-33e04de081de"],
  },
  {
    keywords: ["cafe", "coffee", "latte", "espresso", "cinnamon", "muffin", "breakfast"],
    ids: ["1554118811-1e0d58224f24", "1517248135467-4c7edcad34c4"],
  },
  {
    keywords: ["diner", "eggs", "benedict", "brunch", "pancakes", "french toast", "homemade breakfast"],
    ids: ["1533089860772-21cc60f701bf", "1484723091739-30a097e8f929"],
  },
  {
    keywords: ["ukrainian", "pierogi", "borscht", "czech", "schnitzel", "hungarian"],
    ids: ["1556909212-d5b604d0c90d"],
  },
  {
    keywords: ["indonesian", "rendang", "taiwanese", "braised pork"],
    ids: ["1553163147-622ab57be1c7", "1552566626-52f8b828add9"],
  },
  {
    keywords: ["smoothie", "juice", "healthy", "protein"],
    ids: ["1512621776951-a57141f2eefd", "1554118811-1e0d58224f24"],
  },
  {
    keywords: ["sandwich", "deli", "sub"],
    ids: ["1509440159596-0249088772ff", "1517248135467-4c7edcad34c4"],
  },
];

// Fallback general food photos
const FALLBACK = [
  "1544025162-d76694265947",
  "1504674900247-0877df9cc836",
  "1540189549336-e6e99c3679fe",
  "1555396273-367ea4eb4db5",
];

function slugHash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function foodImg(slug: string, index = 0, keywords = "", w = 1200, h = 800): string {
  const kw = keywords.toLowerCase();
  let pool = FALLBACK;

  for (const entry of CUISINE_MAP) {
    if (entry.keywords.some((k) => kw.includes(k))) {
      pool = entry.ids;
      break;
    }
  }

  const id = pool[(slugHash(slug + index) % pool.length)];
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;
}
