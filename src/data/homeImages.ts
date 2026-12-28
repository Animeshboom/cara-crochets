/**
 * PLACEHOLDER photos cut from the design mock-up. They are low resolution and are not
 * confirmed photos of Cara Crochets products. Replace each file path with a real photo.
 */
const ref = (name: string) => `/images/reference/${name}.webp`

export const HERO_SLIDES = [
  { src: ref('hero-model'), alt: 'Woman wearing a black crochet cardigan with yellow sunflowers', position: 'center' },
  { src: '/images/white-flower-cardigan.webp', alt: 'Red cardigan with white crochet flowers', position: 'center 35%' },
  { src: '/images/sunflower-cardigan.webp', alt: 'Black sunflower cardigan on a rooftop garden', position: 'center 30%' },
]

export const HERO_CARDS = {
  roses: { src: ref('card-roses'), alt: 'Bouquet of red crochet roses' },
  blanket: { src: ref('card-blanket'), alt: 'Colourful granny square blanket on a chair' },
}

export const CATEGORY_CARDS = [
  { slug: 'flowers', lines: ['Crochet', 'Flowers'], src: ref('cat-flowers') },
  { slug: 'sweaters', lines: ['Sweaters'], src: ref('cat-sweaters') },
  { slug: 'cardigans', lines: ['Cardigans'], src: ref('cat-cardigans') },
  { slug: 'gifts', lines: ['Handmade', 'Gifts'], src: ref('cat-gifts') },
  { slug: 'accessories', lines: ['Accessories'], src: ref('cat-accessories') },
]
