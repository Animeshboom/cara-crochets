import { useState, type ReactNode } from 'react'
import DigitalServices from '../components/DigitalServices'
import Reveal from '../components/Reveal'
import { whatsappLink } from '../data/digitalServices'
import { useSeo } from '../hooks/seo'
import { inr } from '../lib/money'
import {
  AD_BUDGETS, adSpend, estimate, MAINTENANCE_PER_TERM, META_MANAGEMENT_MONTHLY, META_SETUP, SEO_MONTHLY, SOCIAL, WEBSITE,
  type Selection, type SocialPlan, type WebsitePlan,
} from '../lib/pricing'

const ADDONS = [
  ['SEO', `${inr(SEO_MONTHLY)} / month`, 'Keyword research, on-page fixes and a monthly report.'],
  ['Meta Ads setup', `${inr(META_SETUP)} one-time`, 'Ad account, tracking and first campaign structure.'],
  ['Meta Ads management', `${inr(META_MANAGEMENT_MONTHLY)} / month`, 'Targeting, weekly optimisation and a monthly report.'],
  ...Object.values(SOCIAL).map((s) => [s.name, `${inr(s.price)} / month`, 'Post count and platforms to be agreed before starting.']),
]

function Section({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="wrap mt-14">
      <h2>{title}</h2>
      <p className="mt-2 max-w-prose text-neutral-700">{intro}</p>
      <Reveal className="mt-6">{children}</Reveal>
    </section>
  )
}

export default function Services() {
  const [sel, setSel] = useState<Selection>({ website: 'premium', seo: false, metaAds: false, social: null, dailyBudget: 0 })
  const set = <K extends keyof Selection>(key: K, value: Selection[K]) => setSel((s) => ({ ...s, [key]: value }))
  const total = estimate(sel)
  useSeo({ title: 'Animesh Ray web development: packages and pricing', description: 'Website packages, optional SEO, Meta Ads and social media services, maintenance terms and a cost calculator.', path: '/web-development' })

  return (
    <>
      <div className="bg-blush">
        <div className="wrap py-12">
          <h1>Animesh Ray, web development</h1>
          <p className="mt-4 max-w-prose text-lg">Websites for small businesses, with optional marketing and upkeep. Every cost is listed separately, so you can see what is paid once, monthly, to Meta, or every six months.</p>
          <p className="mt-3 text-sm">WhatsApp: <a className="font-semibold text-pink underline" href={whatsappLink('Hi, I would like to discuss a website for my business.')} target="_blank" rel="noopener noreferrer">+91 70086 65245</a></p>
        </div>
      </div>
      <div className="scallop" aria-hidden="true" />

      <Section title="1. Website development, paid once" intro="Scope shown is proposed and to be confirmed in writing before work starts.">
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(WEBSITE).map(([key, w]) => (
            <article key={key} className={`panel ${key === 'premium' ? 'border-2 border-pink!' : ''}`}>
              <h3 className="text-xl!">{w.name}</h3>
              <p className="mt-2"><span className="font-display text-4xl text-pink">{inr(w.price)}</span> one-time</p>
              <p className="mt-3 font-semibold">{w.freeMonths} {w.freeMonths === 1 ? 'month' : 'months'} of free support</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">{w.includes.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </Section>

      <DigitalServices />

      <Section title="2. Digital marketing, optional" intro="None of these are needed to own the website. Monthly services are billed for each month you choose to continue.">
        <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
          {ADDONS.map(([name, price, detail]) => (
            <li key={name} className="grid gap-1 p-4 sm:grid-cols-[14rem_1fr_auto] sm:gap-4">
              <span className="font-semibold">{name}</span><span className="text-sm text-neutral-600">{detail}</span><span className="font-bold text-pink">{price}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="3. Meta advertising spend" intro="This money goes to Meta to show your ads. It is separate from the setup and management fees above.">
        <div className="overflow-x-auto rounded-2xl border border-neutral-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-mist"><tr><th className="p-3">Daily budget</th><th className="p-3">Weekly (7 days)</th><th className="p-3">30 days</th></tr></thead>
            <tbody>
              {AD_BUDGETS.map((d) => {
                const s = adSpend(d)
                return <tr key={d} className="border-t border-neutral-200"><td className="p-3 font-semibold">{inr(s.daily)}</td><td className="p-3">{inr(s.weekly)}</td><td className="p-3">{inr(s.thirtyDay)}</td></tr>
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="4. Maintenance, every six months" intro={`After the free support period, maintenance is ${inr(MAINTENANCE_PER_TERM)} for each 6-month term.`}>
        <p className="note mb-4 font-bold">{inr(MAINTENANCE_PER_TERM)} per six-month maintenance cycle, not per month. Renewal is optional and needs your agreement.</p>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="panel">
            <h3>How renewal works</h3>
            <p className="mt-2 text-sm">Starter: the first paid term begins after 1 free month. Premium: after 2 free months. Each term lasts 6 months and then renews only if you agree, so two terms a year cost {inr(MAINTENANCE_PER_TERM * 2)}.</p>
          </div>
          <div className="panel">
            <h3>Covered</h3>
            <ul className="mt-2 list-disc pl-5 text-sm"><li>Bug fixes</li><li>Software updates and backups</li><li>Small text and image changes</li></ul>
          </div>
          <div className="panel">
            <h3>Not covered</h3>
            <ul className="mt-2 list-disc pl-5 text-sm"><li>New pages, features or integrations (quoted separately)</li><li>Major redesigns (quoted separately)</li><li>Product photography or content writing</li><li>Hosting, domain and third-party fees</li><li>SEO, social media, ads and ad spend</li></ul>
          </div>
        </div>
      </Section>

      <Section title="5. Hosting, domain and third-party charges" intro="Hosting, domain registration, payment gateway fees, paid plugins and messaging services are charged by their providers. They are not included in any price on this page, and are quoted only once the providers are chosen. Taxes are shown separately only where applicable and confirmed.">
        <></>
      </Section>

      <Section title="Cost calculator" intro="Choose what you want. The four kinds of cost stay separate.">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
          <form className="panel grid gap-5" onSubmit={(e) => e.preventDefault()}>
            <label className="font-semibold">Website package
              <select value={sel.website ?? ''} onChange={(e) => set('website', (e.target.value || null) as WebsitePlan | null)} className="mt-1 font-normal">
                <option value="">No new website</option>
                {Object.entries(WEBSITE).map(([k, w]) => <option key={k} value={k}>{w.name}, {inr(w.price)}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-3"><input type="checkbox" checked={sel.seo} onChange={(e) => set('seo', e.target.checked)} />SEO, {inr(SEO_MONTHLY)} / month</label>
            <label className="flex items-center gap-3"><input type="checkbox" checked={sel.metaAds} onChange={(e) => set('metaAds', e.target.checked)} />Meta Ads: {inr(META_SETUP)} setup + {inr(META_MANAGEMENT_MONTHLY)} / month management</label>
            <label className="font-semibold">Social media plan
              <select value={sel.social ?? ''} onChange={(e) => set('social', (e.target.value || null) as SocialPlan | null)} className="mt-1 font-normal">
                <option value="">None</option>
                {Object.entries(SOCIAL).map(([k, s]) => <option key={k} value={k}>{s.name}, {inr(s.price)} / month</option>)}
              </select>
            </label>
            <label className="font-semibold">Daily advertising budget (paid to Meta)
              <select value={sel.dailyBudget} onChange={(e) => set('dailyBudget', Number(e.target.value))} className="mt-1 font-normal">
                <option value={0}>No advertising spend</option>
                {AD_BUDGETS.map((d) => <option key={d} value={d}>{inr(d)} per day</option>)}
              </select>
            </label>
          </form>
          <dl className="panel bg-mist! [&_dd]:font-display [&_dd]:text-2xl [&_dd]:text-pink [&_dt]:mt-4 [&_dt]:text-sm [&_dt]:font-semibold first:[&_dt]:mt-0" aria-live="polite">
            <dt>One-time fees</dt><dd data-testid="one-time">{inr(total.oneTime)}</dd>
            <dt>Monthly service fees</dt><dd data-testid="monthly">{inr(total.monthly)}</dd>
            <dt>Advertising spend over 30 days, paid to Meta</dt><dd data-testid="ad-spend">{inr(total.adSpend30)}</dd>
            {sel.dailyBudget > 0 && <p className="text-sm">{inr(adSpend(sel.dailyBudget).weekly)} per week</p>}
            <dt>Maintenance, per 6 months after free support</dt><dd data-testid="maintenance">{inr(total.maintenancePer6Months)}</dd>
            {sel.website && <p className="text-sm">First {total.freeMonths} {total.freeMonths === 1 ? 'month' : 'months'} of support free.</p>}
            <p className="mt-4 text-sm text-neutral-600">Hosting, domain, third-party charges and any applicable taxes are not included.</p>
          </dl>
        </div>
      </Section>
    </>
  )
}
