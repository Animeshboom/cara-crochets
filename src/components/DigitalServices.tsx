import { useState, type ReactNode } from 'react'
import * as data from '../data/digitalServices'
import { imageOf } from '../data/products'
import { inr } from '../lib/money'
import { AD_BUDGETS, adSpend, adViews, CPM_INDIA, CPM_SOURCE, GROWTH_ADS_MONTHLY, META_MANAGEMENT_MONTHLY, META_SETUP, SOCIAL } from '../lib/pricing'
import Icon, { type IconName } from './Icons'
import Reveal from './Reveal'
import '../styles/digital.css'

const Ticks = ({ items, cross = false }: { items: string[]; cross?: boolean }) => (
  <ul className={cross ? 'ds-list ds-cross' : 'ds-list'}>{items.map((i) => <li key={i}>{i}</li>)}</ul>
)

const Fold = ({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) => (
  <details className="ds-fold" open={open}><summary>{title}</summary>{children}</details>
)

const Chips = ({ items }: { items: string[] }) => <ul className="ds-chips">{items.map((i) => <li key={i}>{i}</li>)}</ul>

const HIGHLIGHT_ICONS: IconName[] = ['grid', 'heart', 'flower']

export default function DigitalServices() {
  const [enquiry, setEnquiry] = useState<data.Enquiry>('starter')

  const Cta = ({ plan, children, className = '' }: { plan: data.Enquiry; children: ReactNode; className?: string }) => (
    <a className={`btn ${className}`} href={data.whatsappLink(data.MESSAGES[plan])} target="_blank" rel="noopener noreferrer">{children}</a>
  )

  const toContact = () => {
    const box = document.getElementById('service-contact')
    box?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    box?.focus({ preventScroll: true })
  }

  return (
    <div className="ds">
      <section id="social" className="ds-intro" aria-labelledby="ds-title">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="ds-kicker">Digital growth services</p>
            <h2 id="ds-title" className="ds-title">Your Website Is Just the Beginning. Let’s Grow Your Brand.</h2>
            <p className="mt-4 max-w-prose">Building a professional website is the first step towards establishing your online presence. To grow your business further, you also need consistent social media activity, engaging content and effective digital advertising.</p>
            <p className="mt-3 max-w-prose">We help businesses manage their social media presence, improve their content presentation and reach potential customers through Meta advertising.</p>
            <p className="mt-3 max-w-prose font-semibold">Choose the services that match your business goals. Whether you need regular social media management or a complete social media and paid advertising solution, we offer flexible monthly plans.</p>
            <button type="button" className="btn mt-5 cursor-pointer" onClick={toContact}>Start your service</button>
          </Reveal>
          <figure className="ds-phone">
            <div>{['sunflower-cardigan', 'mini-sunflower', 'heart-sweater', 'granny-square-shawl', 'red-rose', 'rose-cardigan', 'lily', 'daisy-cardigan', 'calla-lily'].map((id) => <img key={id} src={imageOf(id, 1, true)} alt="" loading="lazy" />)}</div>
            <figcaption>Illustration of a content grid, using this demo’s product photos.</figcaption>
          </figure>
        </div>
        <ul className="wrap mt-10 grid gap-4 md:grid-cols-3">
          {data.HIGHLIGHTS.map(([title, text], i) => (
            <li key={title} className="ds-highlight"><Icon name={HIGHLIGHT_ICONS[i]} className="size-7 text-pink" /><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-16" aria-labelledby="ds-starter">
        <article className="ds-starter">
          <div className="ds-price-col">
            <p className="ds-badge">Best for Consistency</p>
            <h2 id="ds-starter">Social Media Starter</h2>
            <p className="ds-price"><strong>{inr(SOCIAL.starter.price)}</strong> / month</p>
            <p>Build a consistent and professional social media presence.</p>
            <h3>Ideal for</h3>
            <Chips items={data.STARTER_IDEAL} />
            <Cta plan="starter" className="mt-5 w-full">Get Social Media Starter</Cta>
          </div>
          <div>
            <h3>What you get</h3>
            {data.STARTER_GETS.map(([title, items], i) => <Fold key={title} title={title} open={i === 0}><Ticks items={items} /></Fold>)}
            <Fold title="What is not included"><Ticks items={data.STARTER_EXCLUDES} cross /></Fold>
            <h3 className="mt-5">What you provide</h3>
            <Chips items={['Product photographs', 'Product videos', 'Business information', 'Logo and brand assets', 'Product details', 'Promotions and offers', 'Approvals']} />
            <p className="ds-note">You create and supply the original product content. We handle content planning, creative assistance, management and publishing within the agreed scope, and help improve how your material looks.</p>
          </div>
        </article>
      </section>

      <section className="wrap mt-16" aria-labelledby="ds-growth">
        <article className="ds-growth">
          <header>
            <p className="ds-badge">Best for Advertising &amp; Growth</p>
            <h2 id="ds-growth">Social Media Growth + Meta Ads</h2>
            <p>Take your online presence further with strategic social media management, creative support and paid advertising.</p>
            <p className="ds-price"><strong>{inr(GROWTH_ADS_MONTHLY)}</strong> / month</p>
            <p className="font-bold">{inr(META_SETUP)} one-time Meta Ads setup.</p>
            <p className="ds-sum">Social media management {inr(SOCIAL.starter.price)} + Meta Ads management {inr(META_MANAGEMENT_MONTHLY)} = {inr(GROWTH_ADS_MONTHLY)} a month. Your advertising budget is extra and paid directly to Meta.</p>
            <Cta plan="growth" className="ds-btn-light">Get Growth + Meta Ads</Cta>
          </header>
          <div className="ds-drafts">
            <p><strong>Up to 8</strong> ready-to-post content drafts per week</p>
            <Chips items={data.DRAFT_TYPES} />
            <Ticks items={data.DRAFT_TERMS} />
          </div>
          <div className="ds-growth-grid">
            <div><h3>Social media management</h3><Ticks items={data.GROWTH_MANAGEMENT} /></div>
            <div><h3>Meta Ads management</h3><p className="text-sm">Meta Ads let a business advertise on Facebook and Instagram.</p><ol className="ds-numbered">{data.ADS_WORK.map((i) => <li key={i}>{i}</li>)}</ol></div>
            <div><h3>Monthly performance report</h3><p className="text-sm">Covers the metrics that are available:</p><Ticks items={data.METRICS} /><p className="ds-note">Sales, leads, conversions and return on ad spend are not guaranteed.</p></div>
            <div><h3>Advertising account help</h3><Ticks items={data.ACCOUNT_HELP} /><p className="ds-note">You keep ownership of your advertising accounts.</p></div>
          </div>
          <Fold title="What is not included in this package" open><Ticks items={data.GROWTH_EXCLUDES} cross /><p className="text-sm">Any work outside the agreed scope is quoted separately.</p></Fold>
          <p className="ds-identify">Ideal for: {data.GROWTH_IDEAL.join(', ')}.</p>
        </article>
      </section>

      <section className="wrap mt-16" aria-labelledby="ds-compare">
        <h2 id="ds-compare">Compare the two packages</h2>
        <table className="ds-table">
          <thead><tr><th scope="col">Feature</th><th scope="col">Starter<span>Best for Consistency</span></th><th scope="col">Growth + Meta Ads<span>Best for Advertising &amp; Growth</span></th></tr></thead>
          <tbody>{data.COMPARISON.map(([f, a, b]) => <tr key={f}><th scope="row">{f}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </section>

      <section id="ads" className="ds-budget mt-16" aria-labelledby="ds-budget">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <div>
            <h2 id="ds-budget">Management fees and ad spend are different</h2>
            <ul className="ds-fees">{data.FEES.map(([name, price]) => <li key={name}><span>{name}</span><strong>{price}</strong></li>)}</ul>
            <p className="mt-4">The advertising budget is not included in our management charges. Clients decide how much they want to spend on advertisements and pay Meta directly through their own advertising account.</p>
            <Cta plan="ads" className="mt-5">Ask about Meta Ads</Cta>
          </div>
          <div>
            <h3>Example budgets and estimated views</h3>
            <table className="ds-table ds-table-small">
              <thead><tr><th scope="col">Daily budget</th><th scope="col">7 days</th><th scope="col">30 days</th><th scope="col">Estimated views in 30 days</th></tr></thead>
              <tbody>{AD_BUDGETS.map((d) => {
                const { weekly, thirtyDay } = adSpend(d)
                const views = adViews(thirtyDay)
                return <tr key={d}><th scope="row">{inr(d)}</th><td>{inr(weekly)}</td><td>{inr(thirtyDay)}</td><td>{views.fewest.toLocaleString('en-IN')} to {views.most.toLocaleString('en-IN')}</td></tr>
              })}</tbody>
            </table>
            <p className="ds-note">These are illustrative spending calculations, not recommended minimum budgets. Actual advertising spend depends on the client’s decision.</p>
            <p className="ds-note">Views are estimates, not a promise. A view is one showing of your ad, and the same person may see it more than once, so fewer people are reached than the view count. They assume {inr(CPM_INDIA.low)} to {inr(CPM_INDIA.high)} per 1,000 views, a <a className="underline" href={CPM_SOURCE} target="_blank" rel="noopener noreferrer">published 2026 India range from AdsSarthi</a>. Audience, season and ad quality change the result, and festival weeks usually cost more.</p>
          </div>
        </div>
      </section>

      <section className="wrap mt-16" aria-labelledby="ds-own">
        <div className="ds-own">
          <Icon name="shield" className="size-16 text-pink" />
          <div>
            <h2 id="ds-own">Your Business. Your Accounts. Your Ownership.</h2>
            <Ticks items={data.OWNERSHIP} />
            <p className="ds-note">We do not ask for personal passwords unnecessarily. We use Meta’s authorized access and business permission system wherever possible.</p>
          </div>
        </div>
      </section>

      <section className="wrap mt-16" aria-labelledby="ds-process">
        <h2 id="ds-process">How we work together</h2>
        <p className="ds-process-intro">You always see and approve the content before it is published.</p>
        <div className="ds-phases">
          {data.PHASES.map(([phase, when], p) => (
            <div key={phase} className="ds-phase">
              <h3>{phase}</h3>
              <p className="ds-when">{when}</p>
              <ol className="ds-steps" start={p * 3 + 1}>
                {data.STEPS.slice(p * 3, p * 3 + 3).map(([title, text, who], i) => (
                  <li key={title} data-who={who}>
                    <span className="ds-num" aria-hidden="true">{p * 3 + i + 1}</span>
                    <h4>{title}</h4>
                    <span className="ds-who">{who}</span>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap mt-16 grid gap-8 lg:grid-cols-2" aria-label="Billing terms and questions">
        <div><h2>Monthly billing and terms</h2><Ticks items={data.TERMS} /></div>
        <div><h2>Common questions</h2>{data.FAQS.map(([q, a]) => <Fold key={q} title={q}><p className="pb-3 text-sm">{a}</p></Fold>)}</div>
      </section>

      <section className="wrap mt-16" aria-labelledby="ds-contact">
        <div id="service-contact" tabIndex={-1} className="ds-contact">
          <h2 id="ds-contact">Start your service</h2>
          <label>I am interested in
            <select value={enquiry} onChange={(e) => setEnquiry(e.target.value as data.Enquiry)}>
              <option value="starter">Social Media Starter</option>
              <option value="growth">Social Media Growth + Meta Ads</option>
              <option value="ads">Meta Ads setup and management</option>
            </select>
          </label>
          <p className="ds-message">{data.MESSAGES[enquiry]}</p>
          <Cta plan={enquiry} className="ds-btn-light">Send on WhatsApp</Cta>
          <p className="mt-3 text-sm">WhatsApp: +91 70086 65245</p>
        </div>
      </section>
    </div>
  )
}
