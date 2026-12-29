import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORY_CARDS, HERO_CARDS, HERO_SLIDES } from '../data/homeImages'
import Icon, { type IconName } from './Icons'
import '../styles/showcase.css'

const PROMISES: [IconName, string, string][] = [['leaf', '100%', 'Handmade'], ['heart', 'Unique', 'Designs'], ['gift', 'Perfect', 'for Gifting']]
/** [icon, first line, second line, detail] */
const SERVICES: [IconName, string, string, string][] = [
  ['truck', 'Shipping', 'across India', 'Sent from Bhubaneswar'],
  ['returns', 'Easy', 'returns', 'Ask us before you order'],
  ['shield', 'Secure', 'checkout', 'Demo: no payment taken'],
  ['headset', 'Support when', 'you need it', 'Call 7846948818'],
]

/** The top of the homepage, laid out to the client's mock-up. */
export default function Showcase() {
  const [slide, setSlide] = useState(0)
  const photo = HERO_SLIDES[slide]
  return (
    <>
      <section className="sc-hero" aria-labelledby="hero-title">
        <div className="sc-stage">
          <div className="sc-copy">
            <p className="sc-label">Handmade crochet collection</p>
            <h1 id="hero-title" className="sc-title">
              <span>Handcrafted with Love.</span> <em>Made to Last.</em>
            </h1>
            <p className="sc-text">Discover beautiful crochet creations, thoughtfully <br />handmade for life&rsquo;s special moments.</p>
            <div className="sc-actions">
              <Link to="/shop" className="sc-btn sc-btn-fill"><Icon name="cart" className="sc-btn-icon" />Shop Collection</Link>
              <Link to="/#story" className="sc-btn sc-btn-line"><Icon name="play" className="sc-btn-icon" />Our Story</Link>
            </div>
            <ul className="sc-promises">
              {PROMISES.map(([icon, a, b]) => <li key={a}><Icon name={icon} className="sc-promise-icon" /><span>{a}<br />{b}</span></li>)}
            </ul>
          </div>

          <div className="sc-art">
            <svg className="sc-layer" viewBox="394 0 532 300" preserveAspectRatio="none" aria-hidden="true">
              <path fill="#efe8e7" d="M617 0C590 55 565 95 535 170S490 275 465 300H600V0Z" />
            </svg>
            <img key={photo.src} src={photo.src} alt={photo.alt} fetchPriority="high" className="sc-photo" style={{ objectPosition: photo.position }} />
            <svg className="sc-layer" viewBox="394 0 532 300" preserveAspectRatio="none" aria-hidden="true">
              <path fill="#fbd3e6" d="M581 0C545 50 515 90 480 160S425 265 394 300H465C490 275 505 240 535 170S590 55 617 0Z" />
              <path stroke="#e90078" strokeWidth="2.6" strokeLinecap="round" d="M461 27l9 3M466 17l8 7M477 12l3 8" />
            </svg>
            <Link to="/shop?collection=flowers" className="sc-card sc-card-roses"><img {...HERO_CARDS.roses} /></Link>
            <Link to="/shop?collection=accessories" className="sc-card sc-card-blanket"><img {...HERO_CARDS.blanket} /></Link>
            <div className="sc-dots" role="group" aria-label="Choose hero photo">
              {HERO_SLIDES.map((s, i) => <button key={s.src} type="button" aria-label={`Show photo ${i + 1}`} aria-pressed={slide === i} onClick={() => setSlide(i)} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="sc-cats" aria-label="Shop by category">
        <ul className="sc-stage">
          {CATEGORY_CARDS.map((c) => (
            <li key={c.slug}>
              <Link to={`/shop?collection=${c.slug}`} className="sc-cat">
                <img src={c.src} alt="" />
                <span>
                  {c.lines.map((line, i) => <span key={line} className="block">{line}{i === c.lines.length - 1 && <b aria-hidden="true"> ›</b>}</span>)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sc-tags" aria-label="Service highlights">
        <ul>
          {SERVICES.map(([icon, a, b, detail]) => (
            <li key={a}>
              <span className="sc-tag">
                <Icon name={icon} className="sc-tag-icon" />
                <strong>{a} {b}</strong>
                <small>{detail}</small>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
