import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seo } from './src/content/seo'
import { personal } from './src/content/personal'
import { socials } from './src/content/socials'

const escape = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]!)
const rawUrl = process.env.PORTFOLIO_URL || seo.canonicalUrl
const canonical = rawUrl ? new URL(rawUrl.replace(/\/?$/, '/')).href : ''
const base = process.env.PORTFOLIO_BASE || (canonical ? new URL(canonical).pathname : '/')
const socialImage = seo.socialImage && canonical ? new URL(seo.socialImage, canonical).href : ''

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-seo',
      transformIndexHtml(html) {
        const meta = (key: string, value: string, attribute = 'name') => value
          ? `<meta ${attribute}="${key}" content="${escape(value)}">` : ''
        const person = {
          '@context': 'https://schema.org', '@type': 'Person',
          name: personal.name, jobTitle: personal.titles, description: seo.description,
          address: { '@type': 'PostalAddress', addressLocality: 'Mysuru', addressRegion: 'Karnataka', addressCountry: 'IN' },
          sameAs: Object.values(socials).filter(Boolean),
          ...(canonical && { url: canonical }),
          ...(socialImage && { image: socialImage }),
          ...(personal.email && { email: personal.email }),
          ...(personal.phone && { telephone: personal.phone }),
        }
        const head = [
          `<title>${escape(seo.title)}</title>`,
          meta('description', seo.description), meta('keywords', seo.keywords),
          meta('og:type', 'profile', 'property'), meta('profile:first_name', 'Manish', 'property'),
          meta('profile:last_name', 'M', 'property'), meta('og:title', seo.title, 'property'),
          meta('og:description', seo.description, 'property'), meta('og:url', canonical, 'property'),
          meta('og:image', socialImage, 'property'), meta('og:image:alt', socialImage ? 'Portrait of Manish M' : '', 'property'),
          meta('twitter:card', socialImage ? 'summary_large_image' : 'summary'),
          meta('twitter:title', seo.title), meta('twitter:description', seo.description), meta('twitter:image', socialImage),
          canonical && `<link rel="canonical" href="${escape(canonical)}">`,
          `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
        ].filter(Boolean).join('\n    ')
        return html.replace('<!-- portfolio-head -->', head)
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n' + (canonical ? `Sitemap: ${canonical}sitemap.xml\n` : '') })
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${canonical ? `<url><loc>${escape(canonical)}</loc></url>` : ''}</urlset>\n` })
      },
    },
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const path = id.replaceAll('\\', '/')
          if (path.includes('/node_modules/three/')) {
            return path.includes('/three/examples/') ? 'three-addons' : 'three-engine'
          }
        },
      },
    },
  },
})
