import { createContext, useContext, useEffect, useState } from 'react'
import {
  formatPrice,
  makeCode,
  readStored,
  saveRecord,
  writeStored,
} from './storage.js'
import { Modal, useEscape } from './widgets.jsx'

const ShopContext = createContext(null)
export const useShop = () => useContext(ShopContext)

const promos = {
  GIAM10: { rate: 0.1, label: 'Giảm 10% toàn đơn' },
  WELCOME15: { rate: 0.15, label: 'Giảm 15% khách hàng mới' },
  NGON20: { rate: 0.2, label: 'Giảm 20% đơn đồ ăn' },
  FREESHIP: { rate: 0, freeShipping: true, label: 'Miễn phí vận chuyển' },
}
const freeShippingAt = 500000

function useStoredList(key) {
  const [list, setList] = useState(() => {
    const stored = readStored(key, [])
    return Array.isArray(stored) ? stored : []
  })
  useEffect(() => writeStored(key, list), [key, list])
  return [list, setList]
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useStoredList('cart')
  const [wish, setWish] = useStoredList('wish')
  const [cartOpen, setCartOpen] = useState(false)
  const [wishOpen, setWishOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  function notify(message) {
    setToast({ message })
  }

  function add({ name, price }) {
    setCart((items) => {
      const existing = items.find((item) => item.name === name)
      return existing
        ? items.map((item) =>
            item === existing ? { ...item, qty: item.qty + 1 } : item,
          )
        : [...items, { name, price, qty: 1 }]
    })
    setCartOpen(true)
    notify(`Đã thêm “${name}” vào giỏ`)
  }

  function toggleWish({ name, price }) {
    const saved = wish.some((item) => item.name === name)
    setWish((items) =>
      saved
        ? items.filter((item) => item.name !== name)
        : [...items, { name, price }],
    )
    notify(
      saved
        ? 'Đã bỏ khỏi danh sách yêu thích'
        : `Đã lưu “${name}” vào yêu thích`,
    )
  }

  function changeQuantity(name, delta) {
    setCart((items) =>
      items
        .map((item) =>
          item.name === name ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    )
  }

  const cartCount = cart.reduce((count, item) => count + item.qty, 0)
  const state = {
    add,
    cart,
    cartCount,
    cartOpen,
    changeQuantity,
    notify,
    setCart,
    setCartOpen,
    setQuickView,
    setWishOpen,
    toggleWish,
    wish,
  }
  return (
    <ShopContext.Provider value={state}>
      {children}
      <Cart />
      {wishOpen && <Wishlist close={() => setWishOpen(false)} />}
      {quickView && (
        <QuickView product={quickView} close={() => setQuickView(null)} />
      )}
      <div className={toast ? 'se-toast show' : 'se-toast'} role="status">
        {toast?.message}
      </div>
    </ShopContext.Provider>
  )
}

function Cart() {
  const { cart, cartOpen, changeQuantity, notify, setCart, setCartOpen } =
    useShop()
  const [promoCode, setPromoCode] = useState(() => readStored('promo', ''))
  const [promoInput, setPromoInput] = useState(promoCode)
  const [promoMessage, setPromoMessage] = useState('')
  const [order, setOrder] = useState(null)
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  )
  const promo = Object.hasOwn(promos, promoCode) ? promos[promoCode] : null
  const discount = Math.round(subtotal * (promo?.rate ?? 0))
  const shipsFree =
    !subtotal || subtotal >= freeShippingAt || promo?.freeShipping
  const total = subtotal - discount + (shipsFree ? 0 : 30000)

  useEscape(cartOpen, () => setCartOpen(false))

  function applyPromo() {
    const code = promoInput.trim().toUpperCase()
    if (code && !Object.hasOwn(promos, code)) {
      setPromoMessage('Mã chưa đúng. Thử GIAM10, WELCOME15 hoặc FREESHIP.')
      return
    }
    setPromoCode(code)
    writeStored('promo', code)
    setPromoMessage(code ? `✓ Đã áp mã ${code}: ${promos[code].label}` : '')
    if (code) notify(`Áp dụng mã ${code} thành công!`)
  }

  function checkout(event) {
    event.preventDefault()
    if (!cart.length) {
      notify('Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước.')
      return
    }
    const form = event.currentTarget
    const code = makeCode('DH')
    saveRecord(
      'orders',
      {
        code,
        items: cart,
        total,
        customer: Object.fromEntries(new FormData(form)),
        status: 'Đã xác nhận',
        at: new Date().toLocaleString('vi-VN'),
      },
      20,
    )
    setCart([])
    setOrder({ code, total })
    notify(`Đặt hàng thành công! ${code}`)
    form.reset()
  }

  return (
    <>
      <div
        className={cartOpen ? 'cart-overlay open' : 'cart-overlay'}
        id="cartOverlay"
        onClick={() => setCartOpen(false)}
      />
      <aside
        className={cartOpen ? 'cart-drawer open' : 'cart-drawer'}
        id="cartDrawer"
        aria-label="Giỏ hàng của bạn"
        inert={!cartOpen}
      >
        <div className="cart-h">
          <h3>Giỏ hàng của bạn</h3>
          <button
            type="button"
            aria-label="Đóng"
            onClick={() => setCartOpen(false)}
          >
            ✕
          </button>
        </div>
        <div className="cart-items" id="cartItems">
          {!cart.length && (
            <p className="cart-empty">
              Giỏ hàng đang trống. Chọn sản phẩm bạn thích để thêm vào giỏ nhé!
            </p>
          )}
          {cart.map((item) => (
            <div className="se-ci-row" key={item.name}>
              <div className="se-ci-info">
                <span className="se-ci-name">{item.name}</span>
                <span className="se-ci-price">
                  {formatPrice(item.price)} × {item.qty} ={' '}
                  <b>{formatPrice(item.price * item.qty)}</b>
                </span>
              </div>
              <div className="se-qty">
                <button
                  type="button"
                  aria-label="Giảm"
                  onClick={() => changeQuantity(item.name, -1)}
                >
                  −
                </button>
                <span>{item.qty}</span>
                <button
                  type="button"
                  aria-label="Tăng"
                  onClick={() => changeQuantity(item.name, 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="se-ci-del"
                aria-label="Xóa"
                onClick={() => changeQuantity(item.name, -item.qty)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="se-promo-wrap">
          {subtotal > 0 && (
            <div className="se-ship-bar" id="seShipBar">
              {shipsFree ? (
                <>
                  ✓ Đơn hàng được <b>Miễn phí vận chuyển</b>
                </>
              ) : (
                <>
                  Mua thêm <b>{formatPrice(freeShippingAt - subtotal)}</b> để
                  được miễn phí vận chuyển
                </>
              )}
              <div className="se-ship-track">
                <i
                  style={{
                    width: `${shipsFree ? 100 : (subtotal / freeShippingAt) * 100}%`,
                  }}
                />
              </div>
            </div>
          )}
          <form
            className="se-promo-row"
            onSubmit={(event) => {
              event.preventDefault()
              applyPromo()
            }}
          >
            <input
              id="sePromoIn"
              aria-label="Mã giảm giá"
              placeholder="Mã giảm giá (GIAM10, WELCOME15...)"
              value={promoInput}
              onChange={(event) => setPromoInput(event.target.value)}
            />
            <button type="submit" id="sePromoBtn">
              Áp dụng
            </button>
          </form>
          <div
            id="sePromoMsg"
            role="status"
            style={{ minHeight: 16, fontSize: 12 }}
          >
            {promoMessage}
          </div>
        </div>
        <div className="cart-f">
          <div className="cart-total">
            Tổng cộng:{' '}
            <b id="cartTotal">
              {formatPrice(total)}
              {discount ? ` (đã giảm ${formatPrice(discount)})` : ''}
            </b>
          </div>
          <form className="checkout" onSubmit={checkout}>
            <input
              name="Họ tên"
              aria-label="Họ tên"
              required
              placeholder="Họ tên"
            />
            <input
              name="Số điện thoại"
              aria-label="Số điện thoại"
              required
              type="tel"
              placeholder="Số điện thoại"
            />
            <button className="btn block" type="submit">
              Thanh toán
            </button>
            {order && !cart.length && (
              <p className="form-ok" style={{ display: 'block' }} role="status">
                ✓ Đơn hàng demo đã được ghi nhận. Mã đơn <b>{order.code}</b> ·
                Tổng <b>{formatPrice(order.total)}</b>.
              </p>
            )}
          </form>
        </div>
      </aside>
    </>
  )
}

function Wishlist({ close }) {
  const { add, toggleWish, wish } = useShop()
  return (
    <Modal
      title="Danh sách yêu thích"
      className="se-modal"
      boxClass="se-modal-box"
      closeClass="se-modal-x"
      close={close}
    >
      <h3>Danh sách yêu thích ({wish.length})</h3>
      {!wish.length && (
        <p>
          Chưa có sản phẩm yêu thích nào. Hãy bấm biểu tượng trái tim trên sản
          phẩm để lưu lại nhé.
        </p>
      )}
      {wish.map((item) => (
        <div className="se-ci-row" key={item.name}>
          <div className="se-ci-info">
            <span className="se-ci-name">{item.name}</span>
            {item.price > 0 && (
              <span className="se-ci-price">{formatPrice(item.price)}</span>
            )}
          </div>
          <button
            type="button"
            className="se-btn sm"
            onClick={() => {
              add(item)
              close()
            }}
          >
            Thêm giỏ
          </button>
          <button
            type="button"
            className="se-ci-del"
            aria-label={`Bỏ yêu thích ${item.name}`}
            onClick={() => toggleWish(item)}
          >
            ✕
          </button>
        </div>
      ))}
    </Modal>
  )
}

function QuickView({ product, close }) {
  const { add } = useShop()
  return (
    <Modal
      title="Xem nhanh sản phẩm"
      className="qv-modal"
      boxClass="qv-box"
      closeClass="qv-close"
      closeLabel="Đóng xem nhanh"
      close={close}
    >
      <ProductImage src={product.image} alt={product.name} />
      <h3 style={{ margin: '12px 0 4px' }}>{product.name}</h3>
      <ProductPrice product={product} />
      <p style={{ color: 'var(--muted)', lineHeight: '1.65' }}>
        Thiết kế cốt lõi của Lụa Là: chất liệu tốt, form chuẩn, phối được nhiều
        set đồ mỗi ngày. Đổi size miễn phí trong 14 ngày.
      </p>
      <button
        type="button"
        className="btn block"
        onClick={() => {
          add(product)
          close()
        }}
      >
        Thêm vào giỏ
      </button>
    </Modal>
  )
}

const swatches = {
  Trắng: '#FFFFFF',
  Be: '#D8C7A8',
  Đen: '#1A1A1A',
  Xám: '#9A958C',
  Kem: '#EFE6D4',
}
const colorOptions = [
  ['Trắng', 'Be', 'Đen'],
  ['Be', 'Đen', 'Xám'],
  ['Đen', 'Trắng'],
  ['Đen', 'Xám', 'Be'],
  ['Kem', 'Đen'],
  ['Xám', 'Đen'],
  ['Be', 'Trắng'],
  ['Trắng', 'Be'],
]

function ProductPrice({ product }) {
  return (
    <div className="price">
      {product.oldPrice && (
        <>
          <s>{formatPrice(product.oldPrice)}</s>{' '}
        </>
      )}
      {formatPrice(product.price)}
    </div>
  )
}

function ProductImage(props) {
  return <img {...props} onError={imageFallback} />
}

export function imageFallback(event) {
  const image = event.target
  if (image.tagName !== 'IMG' || image.dataset.fallback) return
  image.dataset.fallback = 'true'
  const label = (image.alt || 'Lụa Là Fashion')
    .slice(0, 32)
    .replace(/[<>&"]/g, '')
  image.src =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="100%" height="100%" fill="#eceff3"/><text x="400" y="255" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#6b7280">${label}</text></svg>`,
    )
}

export function ProductCard({ product }) {
  const { add, wish, toggleWish, setQuickView } = useShop()
  const options = colorOptions[product.swatchIndex]
  const [color, setColor] = useState(options[0])
  const wished = wish.some((item) => item.name === product.name)

  return (
    <article className="card">
      {product.discount && (
        <span className="sale-badge">{product.discount}</span>
      )}
      <img
        src={product.image}
        alt={product.name}
        loading={product.eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={product.eager ? 'high' : undefined}
        width={product.width}
        height={product.height}
      />
      {product.caption && <p className="ds-cap">{product.caption}</p>}
      <div className="cb">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="sw-row">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              className={color === option ? 'sw-dot on' : 'sw-dot'}
              style={{ background: swatches[option] }}
              aria-label={`Màu ${option}`}
              aria-pressed={color === option}
              onClick={() => setColor(option)}
            />
          ))}
        </div>
        <ProductPrice product={product} />
        {product.rating && (
          <div className="stars">
            {product.rating} <span>{product.reviews}</span>
          </div>
        )}
        <div className="row">
          <button type="button" className="btn" onClick={() => add(product)}>
            Thêm vào giỏ
          </button>
          <a className="btn ghost" href="chi-tiet.html">
            Chi tiết
          </a>
          <button
            type="button"
            className="btn ghost qv-btn"
            style={{ marginTop: 8 }}
            onClick={() => setQuickView(product)}
          >
            Xem nhanh
          </button>
        </div>
      </div>
      <button
        type="button"
        className={wished ? 'wish-btn on' : 'wish-btn'}
        aria-label={`Yêu thích ${product.name}`}
        aria-pressed={wished}
        onClick={() => toggleWish(product)}
      >
        ♥
      </button>
    </article>
  )
}
