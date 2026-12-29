import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Calculator from '../components/Calculator'
import DigitalServices from '../components/DigitalServices'
import Icon, { type IconName } from '../components/Icons'
import Reveal from '../components/Reveal'
import { whatsappLink } from '../data/digitalServices'
import { useSeo } from '../hooks/seo'
import { inr } from '../lib/money'
import { GROWTH_ADS_MONTHLY, MAINTENANCE_PER_TERM, META_MANAGEMENT_MONTHLY, META_SETUP, SEO_MONTHLY, SOCIAL, TIMELINE, WEBSITE, PAYMENT_STAGES, paymentSchedule } from '../lib/pricing'
import '../styles/services.css'

const HELLO = 'Hi, I would like to discuss a website for my business.'
const JUMPS = [['websites', 'Websites'], ['social', 'Social media'], ['ads', 'Ads'], ['maintenance', 'Maintenance'], ['calculator', 'Calculator']]
const ADDONS: [IconName, string, string, string][] = [
  ['search', 'SEO', `${inr(SEO_MONTHLY)} / month`, 'Keyword research, on-page fixes and a monthly report.'],
  ['shield', 'Meta Ads setup', `${inr(META_SETUP)} one-time`, 'Ad account, tracking and first campaign structure.'],
  ['flower', 'Meta Ads management', `${inr(META_MANAGEMENT_MONTHLY)} / month`, 'Targeting, weekly optimisation and a monthly report.'],
  ['grid', SOCIAL.starter.name, `${inr(SOCIAL.starter.price)} / month`, 'Planning, creatives, publishing and a monthly report.'],
  ['heart', 'Growth + Meta Ads', `${inr(GROWTH_ADS_MONTHLY)} / month`, `Social media with Meta Ads management, plus ${inr(META_SETUP)} one-time setup.`],
]

/** [icon, charge, what it is, usual billing, when it applies] */
const PROVIDER_FEES: [IconName, string, string, string, string][] = [
  ['search', 'Domain name', 'Your website address, such as yourshop.com.', 'Every year', 'For every website'],
  ['grid', 'Hosting', 'The server that keeps your website online.', 'Monthly or yearly', 'For every website'],
  ['cart', 'Payment gateway', 'Lets customers pay you online.', 'A fee on each payment', 'Only for online payments'],
  ['gift', 'Paid plugins', 'Ready-made extra features from other companies.', 'Once or yearly', 'Only if you choose one'],
  ['headset', 'Messaging services', 'Automated SMS, email or WhatsApp messages.', 'By usage', 'Only if you want them'],
]

/** [what the customer or owner can do, included in Starter] */
const WHY: [string, boolean][] = [
  ['Show your products', true],
  ['Receive WhatsApp enquiries', true],
  ['Let customers add to cart and order', false],
  ['Change prices and stock yourself', false],
  ['Track each order’s status', false],
  ['Help customers search and filter', false],
  ['Start with basic SEO in place', false],
]

const months = (n: number) => `${n} ${n === 1 ? 'month' : 'months'}`

function Section({ id, kicker, title, intro, children }: { id?: string; kicker: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section id={id} className="sv-section wrap">
      <header className="sv-head">
        <p>{kicker}</p>
        <h2>{title}</h2>
        <p>{intro}</p>
      </header>
      {children && <Reveal className="mt-8">{children}</Reveal>}
    </section>
  )
}

export default function Services() {
  useSeo({ title: 'Animesh Ray web development: packages and pricing', description: 'Website packages, optional SEO, Meta Ads and social media services, maintenance terms and a cost calculator.', path: '/web-development' })

  return (
    <div className="sv">
      <div className="sv-hero">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="sv-kicker">Websites, social media and advertising</p>
            <h1>Animesh Ray, web development</h1>
            <p className="mt-4 max-w-prose text-lg">Websites for small businesses, with optional marketing and upkeep. Every cost is listed separately, so you can see what is paid once, monthly, to Meta, or every six months.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn" href={whatsappLink(HELLO)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              <Link className="btn-ghost" to="/web-development#websites">See packages</Link>
            </div>
          </div>
          <aside className="sv-about" aria-labelledby="about">
            <span className="sv-monogram" aria-hidden="true">AR</span>
            <h2 id="about">About Animesh Ray</h2>
            <p>I build websites for small businesses, and can also look after social media, Meta Ads and maintenance if you want that. You choose only what you need.</p>
            <ul>
              <li><Icon name="shield" />Every cost listed separately</li>
              <li><Icon name="grid" />Your accounts stay yours</li>
              <li><Icon name="headset" />WhatsApp: +91 70086 65245</li>
            </ul>
          </aside>
        </div>
      </div>

      <nav className="sv-jump" aria-label="On this page">
        <ul>{JUMPS.map(([id, label]) => <li key={id}><Link to={`/web-development#${id}`} replace>{label}</Link></li>)}</ul>
      </nav>

      <Section id="websites" kicker="Paid once" title="Website development" intro="Scope shown is proposed and to be confirmed in writing before work starts.">
        <div className="mx-auto grid max-w-4xl items-start gap-5 md:grid-cols-2">
          {Object.entries(WEBSITE).map(([key, w]) => (
            // The online shop plan is the recommended one: first on phones, highlighted everywhere.
            <article key={key} className={`sv-plan ${key === 'premium' ? 'sv-plan-feature order-first md:order-none' : ''}`}>
              {key === 'premium' && <p className="sv-ribbon">Recommended for selling online</p>}
              <h3>{w.name}</h3>
              <p className="text-sm">{w.tagline}</p>
              <p className="sv-amount"><strong>{inr(w.price)}</strong> one-time</p>
              <p className="sv-support">{months(w.freeMonths)} of free support</p>
              <p className="sv-when">Working website by week {TIMELINE.workingWeeks}. Full development in {TIMELINE.fullMonths} months.</p>
              <h4>What you get</h4>
              <ul>{w.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              <h4>What you do not get</h4>
              <ul className="sv-no">{w.excludes.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="btn mt-auto" href={whatsappLink(`Hi, I am interested in your ${w.name} website package at ${inr(w.price)}. Please share the details.`)} target="_blank" rel="noopener noreferrer">{key === 'premium' ? 'Get my online shop' : 'Ask about Starter'}</a>
            </article>
          ))}
        </div>

        <div className="sv-why">
          <h3>Why choose Premium E-commerce?</h3>
          <p>For {inr(WEBSITE.premium.price - WEBSITE.starter.price)} more, your website can take orders instead of only showing products.</p>
          <table>
            <thead><tr><th scope="col">What you can do</th><th scope="col">Starter</th><th scope="col">Premium</th></tr></thead>
            <tbody>{WHY.map(([what, starter]) => <tr key={what}><th scope="row">{what}</th><td>{starter ? <span aria-label="Yes">✓</span> : <span className="sv-miss" aria-label="No">×</span>}</td><td><span aria-label="Yes">✓</span></td></tr>)}</tbody>
          </table>
          <p className="text-sm">You can see these features working in <Link to="/shop" className="font-semibold text-pink underline">this demo shop</Link>. Orders and payments in the demo are simulated.</p>
        </div>

        <div className="sv-pay">
          <h3>How you pay for your website</h3>
          <p>In three parts, so you pay as the work moves forward.</p>
          <ol>
            {PAYMENT_STAGES.map((stage, i) => (
              <li key={stage.when}>
                <p className="sv-pay-percent">{stage.percent}%</p>
                <h4>{i + 1}. {stage.when}</h4>
                <p>{stage.detail}</p>
                <dl>{Object.entries(WEBSITE).map(([key, w]) => <div key={key}><dt>{w.name}</dt><dd>{inr(paymentSchedule(w.price)[i].amount)}</dd></div>)}</dl>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <DigitalServices />

      <Section kicker="Optional" title="Marketing services at a glance" intro="None of these are needed to own the website. Monthly services are billed for each month you choose to continue.">
        <ul className="sv-addons">
          {ADDONS.map(([icon, name, price, detail]) => (
            <li key={name}><Icon name={icon} className="size-6" /><h3>{name}</h3><strong>{price}</strong><p>{detail}</p></li>
          ))}
        </ul>
      </Section>

      <Section id="maintenance" kicker="Every six months" title="Website maintenance" intro="Your website stays looked after once it is live. Renewal is your choice every time.">
        <div className="sv-care">
          <div className="sv-care-price">
            <p className="sv-care-amount">{inr(MAINTENANCE_PER_TERM)}</p>
            <p className="font-bold">per six-month maintenance cycle, not per month</p>
            <p>Optional, and renews only if you agree. Two terms in a year cost {inr(MAINTENANCE_PER_TERM * 2)}.</p>
            <a className="btn mt-4" href={whatsappLink(`Hi, I would like to know about website maintenance at ${inr(MAINTENANCE_PER_TERM)} per six months.`)} target="_blank" rel="noopener noreferrer">Ask about maintenance</a>
          </div>
          <ol className="sv-care-steps">
            <li><h3>Website handover</h3><p>Your finished website is handed over to you.</p></li>
            <li><h3>First {months(WEBSITE.premium.freeMonths)}: free support</h3><p>On both Starter and Premium E-commerce, at no charge.</p></li>
            <li><h3>Then, if you choose: 6 months of maintenance</h3><p>{inr(MAINTENANCE_PER_TERM)} covers one six-month term.</p></li>
            <li><h3>Renew or stop</h3><p>Nothing renews without your agreement.</p></li>
          </ol>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="sv-scope sv-scope-yes">
            <h3>Covered</h3>
            <ul className="ds-list"><li>Bug fixes</li><li>Software updates and backups</li><li>Small text and image changes</li></ul>
          </div>
          <div className="sv-scope">
            <h3>Not covered</h3>
            <ul className="ds-list ds-cross"><li>New pages, features or integrations (quoted separately)</li><li>Major redesigns (quoted separately)</li><li>Product photography or content writing</li><li>Hosting, domain and third-party fees</li><li>SEO, social media, ads and ad spend</li></ul>
          </div>
        </div>
      </Section>

      <Section kicker="Charged by providers" title="Hosting, domain and third-party charges" intro="These are paid to outside companies, not to Animesh Ray. None of them are included in any price on this page.">
        <ul className="sv-fees">
          {PROVIDER_FEES.map(([icon, name, what, billed, need]) => (
            <li key={name}>
              <Icon name={icon} className="size-6" />
              <h3>{name}</h3>
              <p>{what}</p>
              <dl>
                <dt>Usually billed</dt><dd>{billed}</dd>
                <dt>Needed</dt><dd>{need}</dd>
              </dl>
            </li>
          ))}
        </ul>
        <div className="sv-quote">
          <div>
            <h3>You get the cost before you pay</h3>
            <p>These charges are quoted once the providers are chosen. Taxes are shown separately, only where applicable and confirmed.</p>
          </div>
          <a className="btn" href={whatsappLink('Hi, what would the domain, hosting and other provider charges be for my website?')} target="_blank" rel="noopener noreferrer">Ask about these charges</a>
        </div>
      </Section>

      <Section id="calculator" kicker="Plan your budget" title="Cost calculator" intro="Choose what you want. The four kinds of cost stay separate.">
        <Calculator />
      </Section>

      <a className="sv-float" href={whatsappLink(HELLO)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Animesh Ray on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 20.500 5 16a8.500 8.500 0 1 1 3.200 3.100z" />
          <path fill="currentColor" stroke="none" d="M9 7.500c.400-.200.800-.100 1 .300l.900 2c.100.300 0 .500-.300.900l-.400.500c.800 1.500 1.900 2.500 3.400 3.200l.700-.800c.200-.300.500-.300.800-.200l1.900.900c.300.200.300.400.200.900-.300 1-1.400 1.600-2.400 1.500-3.700-.500-6.500-3.600-6.700-6 0-1.500.300-2.700.900-3.200Z" />
        </svg>
      </a>
    </div>
  )
}
