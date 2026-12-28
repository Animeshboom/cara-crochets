const PATHS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" /></>,
  heart: <path d="M12 20S3 14.6 3 8.6C3 5.9 5 4 7.5 4c1.9 0 3.6 1.1 4.5 2.8C12.9 5.1 14.6 4 16.5 4 19 4 21 5.9 21 8.6 21 14.6 12 20 12 20Z" />,
  cart: <><path d="M3 4h2.5l2.2 10.5h10l2.3-7.5H6.3" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
  play: <path d="M7 5v14l11-7z" />,
  leaf: <><path d="M5 19C3 9 10 4 20 4c0 10-5 17-15 15Z" /><path d="M5 19c3-5 6-7 10-9" /></>,
  gift: <><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" /><path d="M12 7C9 7 7 6 7 4.5S9 3 10 4s2 3 2 3 1-2 2-3 3-1 3 .5S15 7 12 7Z" /></>,
  filter: <path d="M3 5h18l-7 8v6l-4-2v-4z" />,
  grid: <><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></>,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  flower: <><circle cx="12" cy="12" r="2.5" /><path d="M12 9.5C9 7 10 3 12 3s3 4 0 6.5ZM12 14.5c3 2.500 2 6.500 0 6.500s-3-4 0-6.500ZM9.500 12C7 15 3 14 3 12s4-3 6.500 0ZM14.500 12c2.500-3 6.500-2 6.500 0s-4 3-6.500 0Z" /></>,
  shirt: <path d="M8 4 3 7l2 5 2-1v9h10v-9l2 1 2-5-5-3c-1 3-7 3-8 0Z" />,
  cardigan: <path d="M8 4 3 8l1 11h3l.500-8V20h9v-9l.500 8h3l1-11-5-4-4 8zM12 12v8" />,
  ring: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></>,
  truck: <><path d="M2 6h12v11H2zM14 10h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  returns: <><path d="M20 11a8 8 0 1 0-2.3 6.3" /><path d="M20 5v6h-6" /><path d="M12 9v4l2.5 1.5" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 7.8 8 9 4.5-1.2 8-4 8-9V6z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  headset: <><path d="M4 15v-3a8 8 0 0 1 16 0v3" /><path d="M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z" /></>,
}
export type IconName = keyof typeof PATHS

export default function Icon({ name, className = 'size-5', filled = false }: { name: IconName; className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}
