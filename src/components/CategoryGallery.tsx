import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import cards from '../data/categoryGallery.json'
import Reveal from './Reveal'
import '../styles/categories.css'

/*
 * Card positions come from the approved mock-up, in its own pixels. Each card is a slightly
 * tilted rounded quadrilateral; the images are temporary cuts from the same mock-up.
 */
const RADIUS = 21

function shape(quad: number[][]) {
  const xs = quad.map((p) => p[0]), ys = quad.map((p) => p[1])
  const left = Math.min(...xs), top = Math.min(...ys), w = Math.max(...xs) - left, h = Math.max(...ys) - top
  const points = quad.flatMap(([x, y], i) => {
    const towards = ([px, py]: number[]) => {
      const t = RADIUS / Math.hypot(px - x, py - y)
      return [x + (px - x) * t - left, y + (py - y) * t - top]
    }
    const a = towards(quad[(i + 3) % 4]), b = towards(quad[(i + 1) % 4]), c = [x - left, y - top]
    return [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * c[k] + t ** 2 * b[k]))
  })
  return {
    left, top, w, h,
    clip: `polygon(${points.map(([x, y]) => `${((x / w) * 100).toFixed(2)}% ${((y / h) * 100).toFixed(2)}%`).join(', ')})`,
    path: `M${points.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`,
  }
}

function Decor() {
  return (
    <svg className="cg-decor" viewBox="23 10 1042 140" aria-hidden="true">
      <defs>
        <radialGradient id="cg-ball" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ff6aa8" /><stop offset=".6" stopColor="#e11d6c" /><stop offset="1" stopColor="#a80f50" />
        </radialGradient>
        <radialGradient id="cg-shade"><stop offset="0" stopColor="#4b102d" stopOpacity=".22" /><stop offset="1" stopColor="#4b102d" stopOpacity="0" /></radialGradient>
      </defs>
      <g fill="none" stroke="#ee3f84" strokeWidth="2.2" strokeLinecap="round">
        <path d="M70 146C92 126 118 103 150 93C166 88 179 89 188 93C172 80 146 66 144 54C143 42 160 38 170 52C176 40 196 40 196 55C196 72 168 82 158 92M188 93C225 108 275 90 345 78" />
        <path d="M752 93C790 78 830 104 874 97" />
      </g>
      <ellipse cx="914" cy="118" rx="44" ry="8" fill="url(#cg-shade)" />
      <circle cx="910" cy="79" r="37" fill="url(#cg-ball)" />
      <g fill="none" stroke="#ff8fbd" strokeWidth="1.6" strokeLinecap="round" opacity=".75">
        <path d="M878 64C900 70 925 92 934 108M884 54C910 60 938 82 945 93M895 45C918 50 940 66 946 77M874 80C888 85 904 100 910 115M875 93C884 97 892 105 896 112" />
        <path d="M940 60C920 62 888 90 882 104M930 49C906 56 880 76 874 88M915 42C900 46 882 58 877 66M946 82C934 82 916 98 908 114" />
      </g>
    </svg>
  )
}

export default function CategoryGallery() {
  return (
    <section className="cg" aria-labelledby="categories-title">
      <div className="cg-stage">
        <Reveal className="cg-head">
          <Decor />
          <p className="cg-eyebrow">Explore our collections</p>
          <h2 id="categories-title" className="cg-title">Shop by <em>Category</em></h2>
          <p className="cg-sub">Discover our handmade crochet creations for every style and occasion.</p>
        </Reveal>
        <ul className="cg-grid">
          {cards.map((card, i) => {
            const s = shape(card.quad)
            const [tx, ty, size, squeeze] = card.title
            const style = {
              '--ratio': `${s.w} / ${s.h}`, '--squeeze': squeeze,
              '--x': `${((tx - s.left) / s.w) * 100}cqw`, '--y': `${((ty - s.top) / s.w) * 100}cqw`, '--size': `${(size / s.w) * 100}cqw`,
              '--dx': `${((card.dash[0] - s.left) / s.w) * 100}cqw`, '--dy': `${((card.dash[1] - s.top) / s.w) * 100}cqw`,
              '--ax': `${((card.arrow[0] - s.left) / s.w) * 100}cqw`, '--ay': `${((card.arrow[1] - s.top) / s.w) * 100}cqw`, '--u': `${100 / s.w}cqw`,
            } as CSSProperties
            return (
              <li key={card.slug} className={`cg-${card.slug}`}>
                <Reveal delay={i * 90}>
                  <Link to={`/shop?collection=${card.slug}`} className="cg-card" style={style}>
                    <span className="cg-face" style={{ clipPath: s.clip }}>
                      <img src={`/images/reference/shop-${card.image}.webp`} alt="" loading="lazy" width={s.w * 2} height={s.h * 2} />
                      <svg viewBox={`0 0 ${s.w} ${s.h}`} preserveAspectRatio="none" aria-hidden="true">
                        <path d={s.path} className="cg-rim" /><path d={s.path} className="cg-line" />
                      </svg>
                    </span>
                    <span className="cg-name">{card.lines.map((line) => <span key={line}>{line} </span>)}</span>
                    <span className="cg-dash" aria-hidden="true" />
                    <span className="cg-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
