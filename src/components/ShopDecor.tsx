import { Flower } from './Art'

/** A small drawn yarn ball, used to dress the shop page. */
export function YarnBall({ className = '', color = '#e5487f' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill={color} />
      <g fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".45">
        <path d="M14 30C44 34 74 58 82 82M24 17C58 22 86 46 93 62M40 6C68 12 86 26 91 38M7 46C32 50 58 70 64 93M5 62C20 64 38 78 44 92" />
        <path d="M84 22C58 28 22 56 14 76M94 42C74 48 46 70 36 91M70 9C46 16 16 38 8 56" />
      </g>
    </svg>
  )
}

export default function ShopDecor() {
  return (
    <div className="sp-decor" aria-hidden="true">
      <span className="sp-lace sp-lace-l" /><span className="sp-lace sp-lace-r" />
      <YarnBall className="sp-d1" /><YarnBall className="sp-d2" color="#ecd3b0" />
      <Flower className="sp-d3" color="#f6c02c" /><Flower className="sp-d4" color="#e5487f" />
      <Flower className="sp-d5" color="#f49ac0" /><Flower className="sp-d6" color="#f49ac0" />
      <YarnBall className="sp-d7" />
    </div>
  )
}
