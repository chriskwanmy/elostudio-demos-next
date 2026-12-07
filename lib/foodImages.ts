// Curated Unsplash food & restaurant photo IDs — stable, no API key needed
const FOOD_PHOTOS = [
  "1414235077428-338989a2e8c0", // fine dining spread
  "1555396273-367ea4eb4db5", // restaurant table
  "1504674900247-0877df9cc836", // food overhead
  "1540189549336-e6e99c3679fe", // colourful healthy
  "1567620905732-2d1ec7ab7445", // pancakes close-up
  "1565299624946-b28f40a0ae38", // pizza
  "1565958011703-44f9829ba187", // burger
  "1484980972926-edee96e0960d", // pasta
  "1565299507177-b0ac66763828", // sushi
  "1546069901-ba9599a7e63c", // salad
  "1482049016688-2d3e1b311543", // avocado toast
  "1484723091739-30a097e8f929", // waffles
  "1476224203421-74177f9d5d0a", // dessert platter
  "1414235077428-338989a2e8c0", // plated dish
  "1559847844-5315695dadae", // noodles
  "1563379926898-05f4575a45d8", // grilled meat
  "1551218808-04c4b89f88db", // ramen
  "1455619452474-d2be8182ae5a", // roast
  "1512621776951-a57141f2eefd", // vegetarian
  "1473093295043-cdd812d0e601", // brunch
  "1498654896293-37aacf113fd9", // rice bowl
  "1534482421-64566f976cfa", // pizza close-up
  "1544025162-d76694265947", // BBQ
  "1569050467447-ce54b3bbc37d", // sushi roll
  "1571091718767-18b5b1457add", // burger close-up
  "1467003909585-2f8a72700288", // steak
  "1541614101331-1a5a3a194e92", // tacos
  "1518779578993-ec3579fee39f", // seafood
  "1455619452474-d2be8182ae5a", // roasted chicken
  "1529042410902-9519f2432c6b", // dessert
];

function slugHash(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function foodImg(slug: string, index = 0, w = 1200, h = 800): string {
  const base = slugHash(slug + "-" + index) % FOOD_PHOTOS.length;
  const id = FOOD_PHOTOS[base];
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;
}
