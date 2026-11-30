import { DemoForm, HeroSlider } from '../widgets.jsx'
import { ProductCard } from '../Shop.jsx'
import { featuredProducts } from '../products.js'
export function Home() {
  return (
    <>
      {' '}
      <HeroSlider>
        <div
          className="hs-slide"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=70')",
          }}
        >
          <div className="container">
            <div className="hs-in">
              <span className="hs-eyebrow">Bộ sưu tập cốt lõi 2026</span>
              <h1>
                42 thiết kế cốt lõi, làm mới theo mùa,{' '}
                <i>ít món, phối được mỗi ngày</i>
              </h1>
              <p>
                Lụa Là thiết kế những món cơ bản chất lượng cao, phối lẫn nhau
                được trong mọi hoàn cảnh: đi làm, đi chơi, đi tiệc nhẹ.
              </p>
              <p>
                <a
                  className="btn"
                  href="san-pham.html"
                  style={{
                    background: 'transparent',
                    color: '#111',
                    borderColor: '#111',
                  }}
                >
                  Khám phá bộ sưu tập
                </a>
              </p>
            </div>
          </div>
        </div>
        <div
          className="hs-slide"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=70')",
          }}
        >
          <div className="container">
            <div className="hs-in">
              <span className="hs-eyebrow">Bán chạy nhất</span>
              <p className="hs-t">Sơ mi linen trắng, thoáng cả ngày dài</p>
              <p>
                Linen 100% đã xử lý mềm, form regular dễ phối. Giá 690.000₫, đổi
                size miễn phí 14 ngày.
              </p>
              <p>
                <a
                  className="btn"
                  href="chi-tiet.html"
                  style={{
                    background: 'transparent',
                    color: '#111',
                    borderColor: '#111',
                  }}
                >
                  Xem sơ mi linen
                </a>
              </p>
            </div>
          </div>
        </div>
        <div
          className="hs-slide"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1600&q=70')",
          }}
        >
          <div className="container">
            <div className="hs-in">
              <span className="hs-eyebrow">Thiết kế mới</span>
              <p className="hs-t">Blazer tối giản, một lớp vai mềm</p>
              <p>
                Phối cùng quần tây hay chân váy đều gọn gàng. Giá 1.290.000₫.
              </p>
              <p>
                <a
                  className="btn"
                  href="san-pham.html"
                  style={{
                    background: 'transparent',
                    color: '#111',
                    borderColor: '#111',
                  }}
                >
                  Xem blazer
                </a>
              </p>
            </div>
          </div>
        </div>
      </HeroSlider>
      <div className="container">
        <div className="trust-strip">
          <div>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h13v9H3z" />
              <path d="M16 11h3l2 3v3h-5" />
              <circle cx="7" cy="19" r="1.6" />
              <circle cx="18" cy="19" r="1.6" />
            </svg>
            Giao hàng toàn quốc
          </div>
          <div>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2" />
              <path d="M20 4v4h-4M4 20v-4h4" />
            </svg>
            Đổi trả dễ dàng
          </div>
          <div>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="5" width="16" height="13" rx="2" />
              <path d="M4 10h16" />
            </svg>
            Thanh toán an toàn
          </div>
          <div>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l2.5 5.3 5.5.7-4 4 1 5.5L12 15.9 7 18.5 8 13 4 9l5.5-.7z" />
            </svg>
            Hàng chính hãng
          </div>
        </div>
      </div>
      <section className="editorial">
        <div className="container">
          <div className="ed-grid">
            <div
              className="ed-img"
              role="img"
              aria-label="Blazer tối giản đen trắng"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=70')",
              }}
            />
            <div className="ed-tx">
              <span className="ed-eyebrow">Editorial</span>
              <h2>Đường nét đen trắng, tối giản và có cấu trúc</h2>
              <p>
                Lụa Là xây tủ đồ cốt lõi trên hai gam đen và trắng: đường cắt
                gọn, phom đứng và bề mặt vải sạch, để mỗi món đồ tự nói lên cấu
                trúc của nó thay vì chạy theo chi tiết trang trí. Nhờ vậy, một
                chiếc blazer có thể đi cùng quần tây đến văn phòng, khoác ngoài
                đầm midi cho buổi tiệc nhẹ, hay phối với sơ mi linen trong ngày
                thường mà vẫn giữ được vẻ chỉn chu.
              </p>
              <a className="btn ghost" href="gioi-thieu.html">
                Tìm hiểu thêm
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="sec-t">
          <h2>
            Sản phẩm <i>mới về</i>
          </h2>
          <a href="san-pham.html">Xem tất cả →</a>
        </div>
        <div className="grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
        <div className="sec-t" style={{ marginTop: '34px' }}>
          <h2>
            Lookbook <i>phối đồ mỗi ngày</i>
          </h2>
        </div>
        <div className="look-grid">
          <a
            className="look-cell"
            href="chi-tiet.html"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=70')",
            }}
          >
            <span className="lc-in">
              <h3>Set công sở: sơ mi linen + quần tây be</h3>
              <span
                className="btn"
                style={{
                  background: '#fff',
                  color: '#111',
                  borderColor: '#fff',
                }}
              >
                Mua theo set
              </span>
            </span>
          </a>
          <a
            className="look-cell"
            href="san-pham.html"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=70')",
            }}
          >
            <span className="lc-in">
              <h3>Set dạo phố: đầm midi + blazer mỏng</h3>
              <span
                className="btn"
                style={{
                  background: '#fff',
                  color: '#111',
                  borderColor: '#fff',
                }}
              >
                Mua theo set
              </span>
            </span>
          </a>
          <a
            className="look-cell"
            href="san-pham.html"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=70')",
            }}
          >
            <span className="lc-in">
              <h3>Set tiệc nhẹ: đầm hai dây đen</h3>
              <span
                className="btn"
                style={{
                  background: '#fff',
                  color: '#111',
                  borderColor: '#fff',
                }}
              >
                Mua theo set
              </span>
            </span>
          </a>
        </div>
        <div style={{ margin: '20px 0' }}>
          <div className="news-box">
            <h3 style={{ color: '#fff' }}>
              <svg
                className="ds-ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>{' '}
              Nhận lookbook Lụa Là mỗi tháng
            </h3>
            <p style={{ fontSize: '14px', margin: '8px 0 14px' }}>
              Lụa Là gửi lookbook, ngày mở bán bộ sưu tập mới và mã ưu đãi riêng
              cho thành viên, không spam, huỷ đăng ký bất cứ lúc nào.
            </p>
            <DemoForm style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input
                aria-label="Email của bạn"
                type="email"
                required
                placeholder="Email của bạn"
                style={{
                  flex: '1',
                  minWidth: '220px',
                  borderRadius: '8px',
                  border: '0',
                  padding: '12px',
                  fontFamily: 'var(--font-body)',
                }}
              />
              <button
                className="btn"
                type="submit"
                style={{ background: '#fff', color: '#111' }}
              >
                Đăng ký nhận bản tin
              </button>
              <p className="form-ok" style={{ flexBasis: '100%' }}>
                Đăng ký thành công! Lookbook tháng này sẽ đến hộp thư của bạn.
              </p>
            </DemoForm>
          </div>
        </div>
        <p
          style={{
            textAlign: 'center',
            color: 'var(--muted)',
            fontSize: '14px',
          }}
        >
          Cần tư vấn size? Bấm bong bóng <b>Chat Facebook</b> ở góc trái dưới
          màn hình nhé.
        </p>
      </div>
      <div className="container">
        <div className="sec-t">
          <h2>
            Khách hàng <i>nói gì</i>
          </h2>
        </div>
        <div className="quote-band">
          <p>
            “Sơ mi linen mặc cả ngày vẫn thoáng, form đứng mà không cứng. Mình
            đã mua thêm hai màu nữa cho tủ đồ công sở.”
          </p>
          <b>Đỗ Phương Anh</b>
          <br />
          <small style={{ color: 'var(--muted)' }}>
            Nhân viên văn phòng, Hà Nội
          </small>
        </div>
      </div>
      <div className="container">
        <div className="sec-t">
          <h2>
            Đã xem <i>gần đây</i>
          </h2>
        </div>
        <div className="recent-strip">
          <div className="rc">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&amp;fit=crop&amp;w=500&amp;q=70"
              alt="Áo sơ mi linen trắng"
            />
            <b>Áo sơ mi linen trắng</b>
            <div className="price">690.000₫</div>
            <a className="mini-btn" href="chi-tiet.html">
              Xem lại
            </a>
          </div>
          <div className="rc">
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&amp;fit=crop&amp;w=500&amp;q=70"
              alt="Quần tây ống đứng be"
            />
            <b>Quần tây ống đứng be</b>
            <div className="price">790.000₫</div>
            <a className="mini-btn" href="san-pham.html">
              Xem lại
            </a>
          </div>
          <div className="rc">
            <img
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&amp;fit=crop&amp;w=500&amp;q=70"
              alt="Đầm midi hai dây đen"
            />
            <b>Đầm midi hai dây đen</b>
            <div className="price">890.000₫</div>
            <a className="mini-btn" href="san-pham.html">
              Xem lại
            </a>
          </div>
          <div className="rc">
            <img
              src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&amp;fit=crop&amp;w=500&amp;q=70"
              alt="Áo khoác blazer tối giản"
            />
            <b>Áo khoác blazer tối giản</b>
            <div className="price">1.290.000₫</div>
            <a className="mini-btn" href="san-pham.html">
              Xem lại
            </a>
          </div>
        </div>
      </div>{' '}
    </>
  )
}
