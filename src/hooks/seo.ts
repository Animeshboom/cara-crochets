import { useEffect } from 'react'

export const SITE_URL: string = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || window.location.origin

function tag(selector: string, create: () => HTMLElement) {
  return document.head.querySelector<HTMLElement>(selector) ?? document.head.appendChild(create())
}
function meta(key: 'name' | 'property', id: string, content: string) {
  tag(`meta[${key}="${id}"]`, () => {
    const m = document.createElement('meta')
    m.setAttribute(key, id)
    return m
  }).setAttribute('content', content)
}

export function useSeo({ title, description, path, image = '/images/og.jpg', jsonLd }: { title: string; description: string; path: string; image?: string; jsonLd?: object }) {
  const data = jsonLd ? JSON.stringify(jsonLd) : ''
  useEffect(() => {
    const full = `${title} | Cara Crochets (demo)`
    const url = SITE_URL + path
    document.title = full
    meta('name', 'description', description)
    meta('property', 'og:title', full)
    meta('property', 'og:description', description)
    meta('property', 'og:url', url)
    meta('property', 'og:image', SITE_URL + image)
    tag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).setAttribute('href', url)
    if (!data) return
    const script = Object.assign(document.createElement('script'), { type: 'application/ld+json', textContent: data })
    document.head.appendChild(script)
    return () => script.remove()
  }, [title, description, path, image, data])
}
