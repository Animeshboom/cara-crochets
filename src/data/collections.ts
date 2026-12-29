// Groupings for browsing. Product names, prices and categories stay in products.ts.
const CARDIGANS = ['sunflower-cardigan', 'daisy-cardigan', 'rose-cardigan', 'heart-sweater', 'butterfly-cardigan-women', 'butterfly-cardigan', 'white-flower-cardigan', 'turquoise-daisy-cardigan', 'maroon-daisy-short-cardigan', 'patchwork-heart-cardigan']
const FLOWERS = ['sunflower-bloom', 'sunflower-stem', 'mini-sunflower', 'red-rose', 'lily', 'calla-lily']

export const COLLECTIONS = [
  { slug: 'flowers', label: 'Crochet Flowers', cover: 'mini-sunflower', ids: FLOWERS },
  // The pieces the live store lists as sweaters.
  { slug: 'sweaters', label: 'Sweaters', cover: 'heart-sweater', ids: ['daisy-cardigan', 'heart-sweater', 'patchwork-heart-cardigan'] },
  { slug: 'cardigans', label: 'Cardigans', cover: 'rose-cardigan', ids: CARDIGANS },
  { slug: 'gifts', label: 'Handmade Gifts', cover: 'red-rose', ids: [...FLOWERS, 'flower-mate', 'granny-square-shawl'] },
  { slug: 'accessories', label: 'Accessories', cover: 'granny-square-shawl', ids: ['granny-square-shawl', 'flower-mate'] },
]

// Demo selections. There is no sales data behind "best sellers".
export const BEST_SELLERS = ['mini-sunflower', 'sunflower-cardigan', 'daisy-cardigan', 'rose-cardigan', 'red-rose', 'butterfly-cardigan']
export const NEW_ARRIVALS = ['white-flower-cardigan', 'heart-sweater', 'calla-lily']
export const SEASONAL = ['granny-square-shawl', 'daisy-cardigan', 'sunflower-cardigan']

/** Labels the live store showed in December 2026. */
export const LABELS: Record<string, string> = { 'white-flower-cardigan': 'New', 'butterfly-cardigan': 'Best', 'mini-sunflower': 'Top' }
