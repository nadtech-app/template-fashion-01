import { createRoot } from 'react-dom/client'
import { Header, Footer, Chat, ThemePicker, MobileNav } from './Layout.jsx'
import { ShopProvider, imageFallback } from './Shop.jsx'
import { CookieNotice } from './widgets.jsx'
import { pageMetadata } from './page-metadata.js'
import { Home } from './pages/Home.jsx'
import { About } from './pages/About.jsx'
import { Catalog } from './pages/Catalog.jsx'
import { ProductDetail } from './pages/ProductDetail.jsx'
import { Contact } from './pages/Contact.jsx'
import './site.css'

const pages = {
  index: Home,
  'gioi-thieu': About,
  'san-pham': Catalog,
  'chi-tiet': ProductDetail,
  'lien-he': Contact,
}
const slug =
  location.pathname
    .split('/')
    .pop()
    .replace(/\.html$/i, '') || 'index'
const page = Object.hasOwn(pages, slug) ? slug : 'index'
const Page = pages[page]

document.title = pageMetadata[page].title
document.querySelector('meta[name="description"]').content =
  pageMetadata[page].description

createRoot(document.getElementById('root')).render(
  <ShopProvider>
    <Header page={page} />
    <main onError={imageFallback}>
      <Page />
    </main>
    <Footer />
    <Chat />
    <ThemePicker />
    <MobileNav page={page} />
    <CookieNotice />
  </ShopProvider>,
)
