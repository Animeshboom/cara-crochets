import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { PRODUCTS } from './src/data/products.ts'

/**
 * Writes robots.txt and sitemap.xml at build time.
 * The demo stays hidden from search engines. To launch, set both:
 *   VITE_SITE_URL=https://your-domain  VITE_INDEXABLE=true
 */
function seoFiles(site: string | undefined, indexable: boolean): Plugin {
  const base = site?.replace(/\/$/, '') || 'https://example.com' // placeholder until a domain exists
  const paths = ['/', '/shop', '/web-development', ...PRODUCTS.map((p) => `/product/${p.id}`)]
  return {
    name: 'seo-files',
    transformIndexHtml: (html) => (indexable ? html.replace(/\s*<meta name="robots"[^>]*>/, '') : html),
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: indexable ? `User-agent: *\nDisallow: /admin\nDisallow: /cart\nDisallow: /checkout\nDisallow: /order\nSitemap: ${base}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n' })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n` })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return { plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL, env.VITE_INDEXABLE === 'true' && !!env.VITE_SITE_URL)] }
})
