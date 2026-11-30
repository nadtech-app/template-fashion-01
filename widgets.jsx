import {
  Children,
  cloneElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { products } from './products.js'
import {
  makeCode,
  normalize,
  readStored,
  saveRecord,
  writeStored,
} from './storage.js'

export const tones = [
  {
    name: 'Mặc định gốc',
    primary: '#111111',
    dark: '#000000',
    light: '#F6F7F6',
  },
  {
    name: 'Be trung tính',
    primary: '#7F684D',
    dark: '#7D6949',
    light: '#F3EDE2',
  },
  { name: 'Xanh navy', primary: '#1E3A5F', dark: '#14293F', light: '#E8EEF4' },
  { name: 'Hồng đất', primary: '#A95461', dark: '#96525E', light: '#FBEEEF' },
  { name: 'Xanh olive', primary: '#5B6B4F', dark: '#44523B', light: '#EBEFE7' },
  {
    name: 'Xanh HeySoft',
    primary: '#03814E',
    dark: '#02814B',
    light: '#E6FAF3',
  },
]

export function useTone() {
  const [tone, setTone] = useState(() => {
    const saved = readStored('tone', 0)
    return Number.isInteger(saved) && tones[saved] ? saved : 0
  })
  useLayoutEffect(() => {
    const { primary, dark, light } = tones[tone]
    document.documentElement.style.setProperty('--primary', primary)
    document.documentElement.style.setProperty('--primary-dark', dark)
    document.documentElement.style.setProperty('--primary-light', light)
    writeStored('tone', tone)
  }, [tone])
  return [tone, setTone]
}

export function HeaderSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const searchTerm = normalize(query)
  const matches = searchTerm
    ? products.filter(({ name }) => normalize(name).includes(searchTerm))
    : []
  return (
    <form
      className="hd-search"
      action="san-pham.html"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <label
        htmlFor="hdSearch"
        style={{ position: 'absolute', left: '-9999px' }}
      >
        Tìm kiếm sản phẩm
      </label>
      <input
        id="hdSearch"
        name="q"
        type="search"
        placeholder="Tìm áo, quần, đầm…"
        autoComplete="off"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      />
      <div className={open && searchTerm ? 'sug open' : 'sug'} id="hdSug">
        {matches.map(({ name }) => (
          <a
            key={name}
            href={
              name === products[0].name
                ? 'chi-tiet.html'
                : `san-pham.html?q=${encodeURIComponent(name)}`
            }
          >
            {name}
          </a>
        ))}
        {!matches.length && (
          <a href="san-pham.html">Không thấy sản phẩm, xem tất cả</a>
        )}
      </div>
    </form>
  )
}

export function HeroSlider({ children }) {
  const slides = Children.toArray(children)
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(
      () => setCurrent((current + 1) % slides.length),
      5000,
    )
    return () => clearTimeout(timer)
  }, [current, slides.length])
  return (
    <section className="hero-slider">
      <div
        className="hs-track"
        id="hsTrack"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) =>
          cloneElement(slide, { inert: index !== current }),
        )}
      </div>
      <button
        type="button"
        className="hs-arrow hs-prev"
        id="hsPrev"
        aria-label="Slide trước"
        onClick={() =>
          setCurrent((current + slides.length - 1) % slides.length)
        }
      >
        ‹
      </button>
      <button
        type="button"
        className="hs-arrow hs-next"
        id="hsNext"
        aria-label="Slide sau"
        onClick={() => setCurrent((current + 1) % slides.length)}
      >
        ›
      </button>
      <div className="hs-nav" id="hsDots">
        {slides.map((slide, index) => (
          <button
            key={slide.key}
            type="button"
            className={current === index ? 'hs-dot on' : 'hs-dot'}
            aria-label={`Tới slide ${index + 1}`}
            aria-current={current === index}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  )
}

export function CookieNotice() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    try {
      if (sessionStorage.getItem('enai_cookie')) return
    } catch {}
    const timer = setTimeout(() => setOpen(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  function accept() {
    try {
      sessionStorage.setItem('enai_cookie', '1')
    } catch {}
    setOpen(false)
  }

  return (
    <div
      className={open ? 'cookie-pop open' : 'cookie-pop'}
      id="cookiePop"
      role="dialog"
      aria-label="Thông báo cookie"
    >
      <p>
        Lụa Là dùng cookie để nhớ giỏ hàng và gợi ý phối đồ hợp với bạn. Bấm
        Đồng ý để tiếp tục trải nghiệm mua sắm liền mạch.
      </p>
      <button type="button" className="btn" id="cookieOk" onClick={accept}>
        Đồng ý
      </button>
    </div>
  )
}

export function DemoForm({ children, ...props }) {
  const [result, setResult] = useState(null)

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.querySelector('input[type="email"]')
    const inputs = [...form.querySelectorAll('input, select, textarea')]
    if (email && inputs.length <= 2) {
      setResult(
        <>
          ✓ Đã đăng ký nhận bản tin với email <b>{email.value}</b>. Cảm ơn bạn
          đã theo dõi Lụa Là Fashion!
        </>,
      )
    } else {
      const code = makeCode('YC')
      const fields = Object.fromEntries(
        inputs
          .filter((field) => field.value)
          .map((field) => [
            field.getAttribute('aria-label') || field.name || field.placeholder,
            field.value,
          ]),
      )
      const page = location.pathname.split('/').pop() || 'index.html'
      saveRecord(
        'submissions',
        { code, page, fields, at: new Date().toLocaleString('vi-VN') },
        20,
      )
      setResult(
        <>
          ✓ Đã tiếp nhận yêu cầu <b>{code}</b>! Đội ngũ Lụa Là Fashion sẽ liên
          hệ phản hồi trong thời gian sớm nhất.
        </>,
      )
    }
    form.reset()
  }

  return (
    <form {...props} data-demo="" onSubmit={submit}>
      {Children.map(children, (child) =>
        result && child?.props?.className === 'form-ok'
          ? cloneElement(
              child,
              {
                role: 'status',
                style: { ...child.props.style, display: 'block' },
              },
              result,
            )
          : child,
      )}
    </form>
  )
}

export function useEscape(active, close) {
  useEffect(() => {
    if (!active) return
    function onKeyDown(event) {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [active, close])
}

export function Modal({
  title,
  className,
  boxClass,
  closeClass,
  closeLabel = 'Đóng',
  close,
  children,
}) {
  const closeButton = useRef(null)
  useEffect(() => {
    const trigger = document.activeElement
    closeButton.current.focus()
    return () => trigger?.focus()
  }, [])
  useEscape(true, close)
  return (
    <div
      className={`${className} open`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className={boxClass}>
        <button
          ref={closeButton}
          type="button"
          className={closeClass}
          aria-label={closeLabel}
          onClick={close}
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  )
}

export function CountUp({ value, suffix = '' }) {
  const element = useRef(null)
  const [number, setNumber] = useState(value)

  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        function animate(now) {
          const progress = Math.min((now - start) / 1400, 1)
          setNumber(Math.round(value * (1 - (1 - progress) ** 3)))
          if (progress < 1) frame = requestAnimationFrame(animate)
        }
        frame = requestAnimationFrame(animate)
      },
      { threshold: 0.35 },
    )
    observer.observe(element.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <b ref={element}>
      {number}
      {suffix}
    </b>
  )
}
