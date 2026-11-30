import { defineConfig } from 'vite'
import { pageMetadata } from './page-metadata.js'

const aliases = Object.keys(pageMetadata).filter((page) => page !== 'index')
const routeByPath = Object.fromEntries(
  aliases.map((page) => [`/${page}.html`, page]),
)

function applyMetadata(html, page) {
  const { title, description } = pageMetadata[page]
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${description}"`)
}

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  plugins: [
    {
      name: 'fashion-html-routes',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          const pathname = request.url?.split('?')[0]
          if (Object.hasOwn(routeByPath, pathname)) request.url = '/index.html'
          next()
        })
      },
      transformIndexHtml(html, { originalUrl }) {
        const page = routeByPath[originalUrl?.split('?')[0]]
        return page ? applyMetadata(html, page) : html
      },
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          const html = bundle['index.html'].source
          for (const page of aliases) {
            this.emitFile({
              type: 'asset',
              fileName: `${page}.html`,
              source: applyMetadata(html, page),
            })
          }
        },
      },
    },
  ],
})
