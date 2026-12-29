/** Single source of truth for service prices (INR). */
/** Delivery time for either website plan. */
export const TIMELINE = { workingWeeks: 6, fullMonths: '4 to 6' } as const

/** How a website fee is paid. The percentages add up to 100. */
export const PAYMENT_STAGES = [
  { percent: 40, when: 'To start', detail: 'Paid when you confirm the project, before work begins.' },
  { percent: 40, when: 'After design approval', detail: 'Paid once you have seen the design and confirmed it.' },
  { percent: 20, when: 'After delivery', detail: 'The rest, paid when your website is delivered.' },
] as const

export const paymentSchedule = (price: number) => PAYMENT_STAGES.map((s) => ({ ...s, amount: (price * s.percent) / 100 }))

/** Not part of either website price. */
const BOTH_EXCLUDE = ['Domain and hosting charges', 'Product photography and content writing', 'Logo design', 'Social media management and Meta Ads', 'Monthly SEO service', 'Mobile app']

export const WEBSITE = {
  starter: {
    name: 'Starter', price: 20000, freeMonths: 2,
    tagline: 'Show your products and receive enquiries.',
    includes: ['Up to 5 pages', 'Mobile and desktop responsive design', 'Product catalogue', 'WhatsApp enquiry button', 'Contact details and social media links'],
    excludes: ['Shopping cart and checkout: customers cannot order on the website', 'Admin dashboard: you cannot manage prices or orders yourself', 'On-page SEO setup', 'Product search, filters and wishlist', ...BOTH_EXCLUDE],
  },
  premium: {
    name: 'Premium E-commerce', price: 35000, freeMonths: 2,
    tagline: 'A complete online shop where customers can order.',
    includes: ['Everything in Starter', 'Shopping cart and checkout flow', 'Admin dashboard to manage prices, stock and order status', 'Product categories, search and filters', 'Wishlist', 'Basic on-page SEO setup'],
    excludes: ['Payment gateway fees', ...BOTH_EXCLUDE],
  },
} as const

export const SEO_MONTHLY = 5000
export const META_SETUP = 2000
export const META_MANAGEMENT_MONTHLY = 5500
export const MAINTENANCE_PER_TERM = 5000

export const SOCIAL = {
  starter: { name: 'Social Media Starter', price: 3000 },
} as const

/** Social Media Starter plus Meta Ads management, sold together. */
export const GROWTH_ADS_MONTHLY = SOCIAL.starter.price + META_MANAGEMENT_MONTHLY

export const AD_BUDGETS = [300, 500, 1000] as const

/**
 * Published planning range for the cost of 1,000 ad views in India on Meta, not our own results.
 * Source: AdsSarthi, "Meta CPM India 2026", 17 May 2026.
 */
export const CPM_INDIA = { low: 55, high: 280 } as const
export const CPM_SOURCE = 'https://adssarthi.com/blog/meta-cpm-india-benchmarks-2026.html'

/** Estimated views (not people) for a spend, rounded to the nearest thousand. */
export function adViews(spend: number) {
  const round = (n: number) => Math.round(n / 1000) * 1000
  return { fewest: round((spend / CPM_INDIA.high) * 1000), most: round((spend / CPM_INDIA.low) * 1000) }
}

export type WebsitePlan = keyof typeof WEBSITE
export type SocialPlan = keyof typeof SOCIAL

export function adSpend(daily: number) {
  return { daily, weekly: daily * 7, thirtyDay: daily * 30 }
}

export interface Selection {
  website: WebsitePlan | null
  seo: boolean
  metaAds: boolean
  social: SocialPlan | null
  dailyBudget: number
}

export function estimate(s: Selection) {
  const site = s.website ? WEBSITE[s.website] : null
  return {
    oneTime: (site?.price ?? 0) + (s.metaAds ? META_SETUP : 0),
    monthly:
      (s.seo ? SEO_MONTHLY : 0) +
      (s.metaAds ? META_MANAGEMENT_MONTHLY : 0) +
      (s.social ? SOCIAL[s.social].price : 0),
    adSpend30: adSpend(s.dailyBudget).thirtyDay,
    freeMonths: site?.freeMonths ?? 0,
    maintenancePer6Months: site ? MAINTENANCE_PER_TERM : 0,
  }
}
