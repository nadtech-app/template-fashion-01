import { useState } from 'react'
import { DemoForm, HeaderSearch, tones, useTone } from './widgets.jsx'
import { useShop } from './Shop.jsx'
import nadLogo from './nad-logo.webp'
export function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartCount, wish, setCartOpen, setWishOpen } = useShop()
  return (
    <>
      {' '}
      <div className="hdwrap">
        <header className="hd">
          <div className="container">
            <nav className={menuOpen ? 'nav open' : 'nav'} id="mainNav">
              <div className="container">
                <a
                  href="index.html"
                  className={page === 'index' ? 'on' : undefined}
                  aria-current={page === 'index' ? 'page' : undefined}
                >
                  Trang chủ
                </a>
                <a
                  href="gioi-thieu.html"
                  className={page === 'gioi-thieu' ? 'on' : undefined}
                  aria-current={page === 'gioi-thieu' ? 'page' : undefined}
                >
                  Giới thiệu
                </a>
                <span className="has-mega">
                  <a
                    href="san-pham.html"
                    className={page === 'san-pham' ? 'on' : undefined}
                    aria-current={page === 'san-pham' ? 'page' : undefined}
                  >
                    Sản phẩm
                  </a>
                  <span className="mega">
                    <span>
                      <h5>Áo</h5>
                      <a href="san-pham.html?cat=S%C6%A1%20mi%20linen">
                        Sơ mi linen
                      </a>
                      <a href="san-pham.html?cat=Blazer%20t%E1%BB%91i%20gi%E1%BA%A3n">
                        Blazer tối giản
                      </a>
                    </span>
                    <span>
                      <h5>Quần</h5>
                      <a href="san-pham.html?cat=Qu%E1%BA%A7n%20t%C3%A2y%20%E1%BB%91ng%20%C4%91%E1%BB%A9ng">
                        Quần tây ống đứng
                      </a>
                      <a href="san-pham.html?cat=Qu%E1%BA%A7n%20short%20kaki">
                        Quần short kaki
                      </a>
                    </span>
                    <span>
                      <h5>Đầm và Váy</h5>
                      <a href="san-pham.html?cat=%C4%90%E1%BA%A7m%20midi%20hai%20d%C3%A2y">
                        Đầm midi hai dây
                      </a>
                      <a href="san-pham.html?cat=%C4%90%E1%BA%A7m%20su%C3%B4ng">
                        Đầm suông
                      </a>
                    </span>
                    <span>
                      <h5>Áo khoác</h5>
                      <a href="san-pham.html?cat=Blazer">Blazer</a>
                      <a href="san-pham.html?cat=%C3%81o%20len%20c%E1%BB%95%20l%E1%BB%8D">
                        Áo len cổ lọ
                      </a>
                    </span>
                    <span className="mega-banner">
                      42 thiết kế cốt lõi, phối lẫn nhau được mỗi ngày.
                    </span>
                  </span>
                </span>
                <a
                  href="chi-tiet.html"
                  className={page === 'chi-tiet' ? 'on' : undefined}
                  aria-current={page === 'chi-tiet' ? 'page' : undefined}
                >
                  Chi tiết
                </a>
                <a
                  href="lien-he.html"
                  className={page === 'lien-he' ? 'on' : undefined}
                  aria-current={page === 'lien-he' ? 'page' : undefined}
                >
                  Liên hệ
                </a>
              </div>
            </nav>
            <a className="logo" href="index.html">
              <img className="lg2-mono" src={nadLogo} alt="" aria-hidden="true" />
              <span className="lg-wm">
                LỤA LÀ<small>MINIMAL FASHION STORE</small>
              </span>
            </a>
            <div className="hd-actions">
              <HeaderSearch />
              <a className="hd-ic" href="lien-he.html" aria-label="Tài khoản">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1.5-4 4.5-5.5 8-5.5s6.5 1.5 8 5.5" />
                </svg>
              </a>
              <button
                type="button"
                className="hd-ic"
                id="wishBtn"
                onClick={() => setWishOpen(true)}
                aria-label="Danh sách yêu thích"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 20.7C6 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3 7-9 10.8z" />
                </svg>
                <span className="bdg" data-wish-count="">
                  {wish.length}
                </span>
              </button>
              <button
                className="hd-ic"
                onClick={() => setCartOpen(true)}
                aria-label="Giỏ hàng"
              >
                <svg
                  className="ds-ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 4h2l2.4 12.2A2 2 0 0 0 9.4 18h8.9a2 2 0 0 0 2-1.6L22 8H6" />
                  <circle cx="10" cy="21" r="1" fill="currentColor" />
                  <circle cx="18" cy="21" r="1" fill="currentColor" />
                </svg>
                <span className="cart-count">{cartCount}</span>
              </button>
              <button
                className="burger"
                id="burger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-controls="mainNav"
                aria-label="Mở menu"
              >
                ☰
              </button>
            </div>
          </div>
        </header>
      </div>{' '}
    </>
  )
}
export function Footer() {
  return (
    <>
      {' '}
      <footer>
        <div className="ft">
          <div>
            <div className="logo" style={{ color: '#fff' }}>
              <img className="lg2-mono" src={nadLogo} alt="" aria-hidden="true" />
              <span className="lg-wm">Lụa Là</span>
            </div>
            <p style={{ marginTop: '10px' }}>
              Thời trang tối giản cho tủ đồ bền vững, ít món, chất tốt, phối
              được với nhau mỗi ngày.
            </p>
          </div>
          <div>
            <h4>Khám phá</h4>
            <ul>
              <li>
                <a href="index.html">Trang chủ</a>
              </li>
              <li>
                <a href="gioi-thieu.html">Giới thiệu</a>
              </li>
              <li>
                <a href="san-pham.html">Sản phẩm</a>
              </li>
              <li>
                <a href="chi-tiet.html">Chi tiết</a>
              </li>
              <li>
                <a href="lien-he.html">Liên hệ</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Hỗ trợ khách hàng</h4>
            <ul>
              <li>Đổi trả trong 14 ngày</li>
              <li>Giao hàng toàn quốc</li>
              <li>Thanh toán linh hoạt</li>
              <li>Đổi trả &amp; hỗ trợ khách hàng</li>
            </ul>
          </div>
          <div>
            <h4>Liên hệ</h4>
            <p>
              Cửa hàng: 48 Street 13, Lakeview City, TP. Hồ Chí Minh
              <br />
              Giờ mở cửa: 9:30 đến 21:30 mỗi ngày
              <br />
              Email: sales@heysoft.vn
              <br />
              Hotline: 0979 584 728
            </p>
          </div>
        </div>
        <div className="fbot">
          © <span id="year">{new Date().getFullYear()}</span> Lụa Là Fashion
          (website demo do HeySoft dựng, nội dung mẫu, thương hiệu giả lập) ·
          Liên hệ HeySoft: sales@heysoft.vn · 0979 584 728 / 0344 057 017 · 48
          Street 13, Lakeview City, TP. Hồ Chí Minh.
        </div>
      <p style={{ padding: "12px 16px", textAlign: "center", fontSize: 14 }}><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>
      </footer>{' '}
    </>
  )
}
export function Chat() {
  const [open, setOpen] = useState(false)
  return (
    <>
      {' '}
      <button
        className="fb-chat-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="fbChatPanel"
        aria-label="Chat Facebook"
      >
        <svg
          className="ds-ic"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.5 8.5 0 0 1-12.4 8.5L3 21l1.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
      </button>
      <div className={open ? 'fb-chat open' : 'fb-chat'} id="fbChatPanel">
        <div className="fh">
          <svg
            className="ds-ic"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.5 8.5 0 0 1-12.4 8.5L3 21l1.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
          </svg>{' '}
          Chat Facebook, Lụa Là Fashion
        </div>
        <div className="fb2">
          <div className="bubble">
            Xin chào! Lụa Là có thể giúp bạn chọn size hoặc kiểm tra đơn hàng.
            Nhắn cho shop nhé, thường trả lời trong 5 phút.
          </div>
          <DemoForm>
            <input
              aria-label="Nhập tin nhắn của bạn"
              required
              placeholder="Nhập tin nhắn của bạn…"
              style={{
                width: '100%',
                border: '1.5px solid var(--border)',
                borderRadius: '8px',
                padding: '11px',
                fontFamily: 'var(--font-body)',
                marginBottom: '8px',
              }}
            />
            <button className="btn block" type="submit">
              Gửi qua Facebook Chat
            </button>
            <p className="form-ok">
              Đã gửi tin nhắn demo! Lụa Là sẽ trả lời qua Facebook.
            </p>
          </DemoForm>
        </div>
      </div>{' '}
    </>
  )
}
export function ThemePicker() {
  const [open, setOpen] = useState(false)
  const [tone, setTone] = useTone()
  return (
    <>
      {' '}
      <button
        className="sw-fab"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="swPanel"
      >
        <svg
          className="ds-ic"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-.8-.6-1.3-.6-2.1 0-.9.7-1.6 1.7-1.6H17a4.5 4.5 0 0 0 4.5-4.5C21.5 6.6 17.2 3 12 3z" />
          <circle cx="7.5" cy="10.5" r="1" fill="currentColor" />
          <circle cx="12" cy="7.5" r="1" fill="currentColor" />
          <circle cx="16.5" cy="10.5" r="1" fill="currentColor" />
        </svg>{' '}
        Đổi màu
      </button>
      <div className={open ? 'sw-panel open' : 'sw-panel'} id="swPanel">
        <h5>Đổi tông màu giao diện</h5>
        <p>
          Chọn tông màu hợp với thương hiệu của bạn: bấm vào một màu, toàn bộ
          trang đổi ngay, không cần tải lại.
        </p>
        <div className="sw-row">
          <button
            className={tone === 0 ? 'sw-dot on' : 'sw-dot'}
            style={{ background: '#111111' }}
            onClick={() => setTone(0)}
            aria-pressed={tone === 0}
            aria-label="Mặc định gốc"
          />
          <button
            className={tone === 1 ? 'sw-dot on' : 'sw-dot'}
            style={{ background: '#7F684D' }}
            onClick={() => setTone(1)}
            aria-pressed={tone === 1}
            aria-label="Be trung tính"
          />
          <button
            className={tone === 2 ? 'sw-dot on' : 'sw-dot'}
            style={{ background: '#1E3A5F' }}
            onClick={() => setTone(2)}
            aria-pressed={tone === 2}
            aria-label="Xanh navy"
          />
          <button
            className={tone === 3 ? 'sw-dot on' : 'sw-dot'}
            style={{ background: '#A95461' }}
            onClick={() => setTone(3)}
            aria-pressed={tone === 3}
            aria-label="Hồng đất"
          />
          <button
            className={tone === 4 ? 'sw-dot on' : 'sw-dot'}
            style={{ background: '#5B6B4F' }}
            onClick={() => setTone(4)}
            aria-pressed={tone === 4}
            aria-label="Xanh olive"
          />
          <button
            className={tone === 5 ? 'sw-dot on' : 'sw-dot'}
            style={{ background: '#03814E' }}
            onClick={() => setTone(5)}
            aria-pressed={tone === 5}
            aria-label="Xanh HeySoft"
          />
        </div>
        <p id="swName">Tông hiện tại: {tones[tone].name}</p>
      </div>{' '}
    </>
  )
}
export function MobileNav({ page }) {
  const { wish, setCartOpen, setWishOpen } = useShop()
  return (
    <>
      {' '}
      <nav className="m-toolbar" aria-label="Thanh công cụ di động">
        <a
          href="index.html"
          className={page === 'index' ? 'on' : undefined}
          aria-current={page === 'index' ? 'page' : undefined}
        >
          Trang chủ
        </a>
        <a
          href="san-pham.html"
          className={page === 'san-pham' ? 'on' : undefined}
          aria-current={page === 'san-pham' ? 'page' : undefined}
        >
          Tìm kiếm
        </a>
        <button type="button" data-mt-wish="" onClick={() => setWishOpen(true)}>
          Yêu thích <span data-wish-count="">{wish.length}</span>
        </button>
        <button type="button" onClick={() => setCartOpen(true)}>
          Giỏ hàng
        </button>
      </nav>{' '}
    </>
  )
}
