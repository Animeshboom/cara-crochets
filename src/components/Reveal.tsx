import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** Fades content up once it scrolls into view. Without IntersectionObserver it simply shows. */
export default function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight) return // already visible: never hide it
    el.classList.add('reveal-pending')
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.classList.remove('reveal-pending')
      io.disconnect()
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => { io.disconnect(); el.classList.remove('reveal-pending') }
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>{children}</div>
}
