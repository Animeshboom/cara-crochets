import { useState, type ReactNode } from 'react'
import { whatsappLink } from '../data/digitalServices'
import { inr } from '../lib/money'
import {
  AD_BUDGETS, adSpend, adViews, estimate, GROWTH_ADS_MONTHLY, MAINTENANCE_PER_TERM, paymentSchedule, META_MANAGEMENT_MONTHLY, META_SETUP, SEO_MONTHLY, SOCIAL, TIMELINE, WEBSITE,
  type Selection, type WebsitePlan,
} from '../lib/pricing'

const START: Selection = { website: 'premium', seo: false, metaAds: false, social: null, dailyBudget: 0 }
const views = (spend: number) => { const v = adViews(spend); return `${v.fewest.toLocaleString('en-IN')} to ${v.most.toLocaleString('en-IN')}` }

function Step({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="sv-step"><legend>{title}</legend><div>{children}</div></fieldset>
}

function Option({ type, name, checked, onChange, label, price }: { type: 'radio' | 'checkbox'; name: string; checked: boolean; onChange: (on: boolean) => void; label: string; price?: string }) {
  return (
    <label className="sv-option">
      <input type={type} name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
      {price && <strong>{price}</strong>}
    </label>
  )
}

export default function Calculator() {
  const [sel, setSel] = useState<Selection>(START)
  const set = <K extends keyof Selection>(key: K, value: Selection[K]) => setSel((s) => ({ ...s, [key]: value }))
  const total = estimate(sel)
  const site = sel.website ? WEBSITE[sel.website] : null
  const isGrowth = sel.metaAds && sel.social === 'starter'

  const oneTime = [
    site && [`${site.name} website`, site.price],
    sel.metaAds && ['Meta Ads setup', META_SETUP],
  ].filter(Boolean) as [string, number][]
  const monthly = [
    sel.seo && ['SEO', SEO_MONTHLY],
    isGrowth ? ['Growth + Meta Ads', GROWTH_ADS_MONTHLY] : sel.metaAds && ['Meta Ads management', META_MANAGEMENT_MONTHLY],
    !isGrowth && sel.social && [SOCIAL[sel.social].name, SOCIAL[sel.social].price],
  ].filter(Boolean) as [string, number][]

  const message = [
    'Hi, here is the estimate I made on your website:',
    ...oneTime.map(([name, price]) => `One-time: ${name}, ${inr(price)}`),
    ...monthly.map(([name, price]) => `Monthly: ${name}, ${inr(price)}`),
    sel.dailyBudget ? `Ad budget: ${inr(sel.dailyBudget)} a day, paid to Meta` : '',
    site ? `Website payment: ${paymentSchedule(site.price).map((s) => `${inr(s.amount)} ${s.when.toLowerCase()}`).join(', ')}` : '',
    site ? `Maintenance after free support: ${inr(MAINTENANCE_PER_TERM)} per 6 months (optional)` : '',
    'Please share the details.',
  ].filter(Boolean).join('\n')

  const lines = (items: [string, number][]) => items.map(([name, price]) => <p key={name} className="sv-line"><span>{name}</span><span>{inr(price)}</span></p>)

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
      <form className="sv-card grid gap-6" onSubmit={(e) => e.preventDefault()}>
        <Step title="1. Choose a website">
          {Object.entries(WEBSITE).map(([key, w]) => <Option key={key} type="radio" name="website" label={w.name} price={inr(w.price)} checked={sel.website === key} onChange={() => set('website', key as WebsitePlan)} />)}
          <Option type="radio" name="website" label="No new website" checked={!sel.website} onChange={() => set('website', null)} />
        </Step>
        <Step title="2. Add monthly services (optional)">
          <Option type="checkbox" name="social" label={SOCIAL.starter.name} price={`${inr(SOCIAL.starter.price)} / month`} checked={sel.social === 'starter'} onChange={(on) => set('social', on ? 'starter' : null)} />
          <Option type="checkbox" name="ads" label={`Meta Ads (${inr(META_SETUP)} one-time setup)`} price={`${inr(META_MANAGEMENT_MONTHLY)} / month`} checked={sel.metaAds} onChange={(on) => set('metaAds', on)} />
          <Option type="checkbox" name="seo" label="SEO" price={`${inr(SEO_MONTHLY)} / month`} checked={sel.seo} onChange={(on) => set('seo', on)} />
          <p className="text-sm text-neutral-600">{isGrowth ? `You picked the Growth + Meta Ads plan: ${inr(GROWTH_ADS_MONTHLY)} a month.` : `Social Media Starter with Meta Ads makes the Growth + Meta Ads plan: ${inr(GROWTH_ADS_MONTHLY)} a month.`}</p>
        </Step>
        <Step title="3. Daily advertising budget (paid to Meta)">
          <div className="sv-budgets">
            {[0, ...AD_BUDGETS].map((d) => <Option key={d} type="radio" name="budget" label={d ? `${inr(d)} a day` : 'None'} checked={sel.dailyBudget === d} onChange={() => set('dailyBudget', d)} />)}
          </div>
        </Step>
        <button type="button" className="justify-self-start text-sm font-semibold text-pink underline" onClick={() => setSel(START)}>Start again</button>
      </form>

      <div className="sv-total" aria-live="polite">
        <h3>Your estimate</h3>
        <dl>
          <dt>One-time fees</dt><dd data-testid="one-time">{inr(total.oneTime)}</dd>
        </dl>
        {lines(oneTime)}
        <dl>
          <dt>Monthly service fees</dt><dd data-testid="monthly">{inr(total.monthly)}</dd>
        </dl>
        {lines(monthly)}
        <dl>
          <dt>Advertising spend over 30 days, paid to Meta</dt><dd data-testid="ad-spend">{inr(total.adSpend30)}</dd>
          <dt>Maintenance, per 6 months after free support (optional)</dt><dd data-testid="maintenance">{inr(total.maintenancePer6Months)}</dd>
        </dl>
        {sel.dailyBudget > 0 && <p>{inr(adSpend(sel.dailyBudget).weekly)} per week. Estimated {views(total.adSpend30)} ad views in 30 days, not guaranteed.</p>}
        {site && (
          <div className="sv-time">
            <p><strong>Website payment</strong></p>
            {paymentSchedule(site.price).map((s) => <p key={s.when} className="sv-line"><span>{s.when} ({s.percent}%)</span><span>{inr(s.amount)}</span></p>)}
          </div>
        )}
        {site && (
          <div className="sv-time">
            <p><strong>Working website:</strong> by week {TIMELINE.workingWeeks}</p>
            <p><strong>Full development:</strong> {TIMELINE.fullMonths} months</p>
            <p><strong>Free support:</strong> {total.freeMonths} months</p>
          </div>
        )}
        <a className="btn mt-4 w-full" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Send this estimate on WhatsApp</a>
        <p>Hosting, domain, third-party charges and any applicable taxes are not included.</p>
      </div>
    </div>
  )
}
