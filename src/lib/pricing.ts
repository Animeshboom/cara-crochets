/** Single source of truth for service prices (INR). */
export const WEBSITE = {
  starter: {
    name: 'Starter', price: 20000, freeMonths: 1,
    includes: ['Up to 5 pages', 'Mobile and desktop responsive design', 'Product catalogue', 'WhatsApp enquiry button'],
  },
  premium: {
    name: 'Premium', price: 35000, freeMonths: 2,
    includes: ['Everything in Starter', 'Shopping cart and checkout flow', 'Admin dashboard', 'Basic on-page SEO setup'],
  },
} as const

export const SEO_MONTHLY = 5000
export const META_SETUP = 2000
export const META_MANAGEMENT_MONTHLY = 4000
export const MAINTENANCE_PER_TERM = 5000

export const SOCIAL = {
  starter: { name: 'Social Media Starter', price: 3000 },
  growth: { name: 'Social Media Growth', price: 5000 },
  premium: { name: 'Social Media Premium', price: 7000 },
} as const

/** Social Media Starter plus Meta Ads management, sold together. */
export const GROWTH_ADS_MONTHLY = SOCIAL.starter.price + META_MANAGEMENT_MONTHLY

export const AD_BUDGETS = [300, 500, 1000] as const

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
