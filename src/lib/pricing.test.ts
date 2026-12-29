import { describe, expect, it } from 'vitest'
import { adSpend, adViews, estimate, paymentSchedule, GROWTH_ADS_MONTHLY, META_SETUP } from './pricing'

describe('adSpend', () => {
  it.each([[300, 2100, 9000], [500, 3500, 15000], [1000, 7000, 30000]])(
    '₹%i a day is ₹%i a week and ₹%i over 30 days',
    (daily, weekly, thirtyDay) => expect(adSpend(daily)).toEqual({ daily, weekly, thirtyDay }),
  )
})

describe('estimate', () => {
  const none = { website: null, seo: false, metaAds: false, social: null, dailyBudget: 0 } as const

  it('is all zero with nothing selected', () => {
    expect(estimate(none)).toEqual({ oneTime: 0, monthly: 0, adSpend30: 0, freeMonths: 0, maintenancePer6Months: 0 })
  })
  it('keeps website, fees, ad spend and maintenance apart', () => {
    expect(estimate({ website: 'premium', seo: true, metaAds: true, social: 'starter', dailyBudget: 500 })).toEqual({
      oneTime: 37000, // 35,000 website + 2,000 Meta setup
      monthly: 13500, // 5,000 SEO + 5,500 Meta management + 3,000 social
      adSpend30: 15000,
      freeMonths: 2,
      maintenancePer6Months: 5000,
    })
  })
  it('gives Starter two free months', () => {
    expect(estimate({ ...none, website: 'starter' })).toMatchObject({ oneTime: 20000, freeMonths: 2 })
  })
  it.each([['starter', 3000]] as const)('prices social %s', (social, fee) => {
    expect(estimate({ ...none, social }).monthly).toBe(fee)
  })
})

it('prices the combined social and ads package once, matching the calculator', () => {
  expect(GROWTH_ADS_MONTHLY).toBe(8500)
  const both = estimate({ website: null, seo: false, metaAds: true, social: 'starter', dailyBudget: 0 })
  expect([both.monthly, both.oneTime]).toEqual([GROWTH_ADS_MONTHLY, META_SETUP])
})

it('estimates views from the published cost range', () => {
  expect(adViews(9000)).toEqual({ fewest: 32000, most: 164000 })
})

it('splits a website fee into 40, 40 and 20 percent', () => {
  expect(paymentSchedule(20000).map((s) => s.amount)).toEqual([8000, 8000, 4000])
  expect(paymentSchedule(35000).map((s) => s.amount)).toEqual([14000, 14000, 7000])
})
