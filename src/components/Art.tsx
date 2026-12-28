import type { CSSProperties } from 'react'

/** Decorative crochet-style flower: petals drawn as dashed "stitches". */
export function Flower({ className = '', color = '#e90078', style }: { className?: string; color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <ellipse cx="50" cy="24" rx="15" ry="21" fill={color} />
          <ellipse cx="50" cy="24" rx="9" ry="15" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" opacity=".75" />
        </g>
      ))}
      <circle cx="50" cy="50" r="15" fill="#ffc933" />
      <circle cx="50" cy="50" r="9" fill="none" stroke="#8a5a00" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  )
}

/** A loose strand of yarn that draws itself once. */
export function Yarn({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path className="yarn" pathLength={1} fill="none" stroke="#e90078" strokeWidth="3" strokeLinecap="round"
        d="M0 70 C120 10 210 120 330 66 S470 8 500 54 440 104 470 62 600 30 720 74 900 110 990 52 1110 30 1200 62" />
    </svg>
  )
}

export function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 20S3 14.6 3 8.6C3 5.9 5 4 7.5 4c1.9 0 3.6 1.1 4.5 2.8C12.9 5.1 14.6 4 16.5 4 19 4 21 5.9 21 8.6 21 14.6 12 20 12 20Z" />
    </svg>
  )
}
