// Names tidied and prices copied from caracrochets.com on 29 December 2026. Demo use only.
export const CATEGORIES = ['Cardigans', 'Flowers', 'Shawls and mats'] as const
export type Category = (typeof CATEGORIES)[number]

export interface Product {
  id: string
  name: string
  category: Category
  price: number
  listPrice: number
  sizes?: string[]
  description: string
}

const p = (id: string, name: string, category: Category, price: number, listPrice: number, description: string, sizes?: string[]): Product =>
  ({ id, name, category, price, listPrice, description, sizes })

export const PRODUCTS: Product[] = [
  p('sunflower-cardigan', 'Sunflower Cardigan', 'Cardigans', 2500, 3200, 'A black open-front cardigan covered in bright sunflower motifs.', ['M', 'L']),
  p('daisy-cardigan', 'Maroon Daisy Cardigan', 'Cardigans', 3200, 5400, 'A deep maroon cardigan with rows of white daisy squares.', ['S', 'M', 'L']),
  p('rose-cardigan', 'Rose Garden Cardigan', 'Cardigans', 3999, 5999, 'A cream cardigan with raised roses in mixed colours.'),
  p('heart-sweater', 'Cream Heart Cardigan', 'Cardigans', 3200, 3200, 'A cream cardigan with rows of red crochet hearts.'),
  p('butterfly-cardigan-women', 'Butterfly Wing Cardigan', 'Cardigans', 3999, 6999, 'Wide wing sleeves in pink and black that open like a butterfly.'),
  p('butterfly-cardigan', 'Monarch Butterfly Cardigan', 'Cardigans', 3999, 5999, 'A red and black butterfly-wing design.'),
  p('white-flower-cardigan', 'Red Blossom Cardigan', 'Cardigans', 2199, 3499, 'A red buttoned cardigan with large white flowers.'),
  p('turquoise-daisy-cardigan', 'Turquoise Daisy Cardigan', 'Cardigans', 3999, 5999, 'A turquoise open-front cardigan with white daisy squares.'),
  p('maroon-daisy-short-cardigan', 'Maroon Daisy Open Cardigan', 'Cardigans', 3500, 5400, 'A maroon open-front cardigan with white daisy squares.'),
  p('patchwork-heart-cardigan', 'Patchwork Heart Cardigan', 'Cardigans', 3500, 5400, 'A pink patchwork cardigan with a heart in each colourful square.'),
  p('granny-square-shawl', 'Granny Square Shawl', 'Shawls and mats', 1900, 3200, 'Dozens of multicoloured flower squares framed in white.'),
  p('flower-mate', 'Flower Border Mat', 'Shawls and mats', 4500, 5500, 'A round cream mat edged with lilac blossoms.'),
  p('sunflower-bloom', 'Large Sunflower Stem', 'Flowers', 350, 499, 'One full-size crochet sunflower on a green stem.'),
  p('sunflower-stem', 'Sunflower Stem', 'Flowers', 150, 250, 'A crochet sunflower stem. The photo shows several stems together.'),
  p('mini-sunflower', 'Small Sunflower', 'Flowers', 150, 350, 'A small crochet sunflower that stays bright all year.'),
  p('red-rose', 'Red Rose Stem', 'Flowers', 150, 250, 'A single layered red rose with a leaf.'),
  p('lily', 'White Lily Stem', 'Flowers', 180, 300, 'A white lily with yellow stamens.'),
  p('calla-lily', 'Calla Lily Stem', 'Flowers', 150, 250, 'A calla lily stem. The photo shows the colour range.'),
]

/** Number of extra photos per product (from the live product pages). */
const EXTRA_PHOTOS: Record<string, number> = { 'maroon-daisy-short-cardigan': 1, 'sunflower-cardigan': 1, 'heart-sweater': 2, 'rose-cardigan': 1, 'butterfly-cardigan': 1 }

export const imageOf = (id: string, n = 1, small = false) => `/images/${id}${n > 1 ? `-${n}` : ''}${small ? '-sm' : ''}.webp`
export const photosOf = (id: string) => Array.from({ length: 1 + (EXTRA_PHOTOS[id] ?? 0) }, (_, i) => i + 1)
