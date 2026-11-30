import { CountUp, DemoForm } from '../widgets.jsx'

export function About() {
  return (
    <>
      {' '}
      <div className="page-h">
        <div className="container">
          <h1>Giới thiệu Lụa Là</h1>
          <p>Thương hiệu thời trang tối giản Việt Nam, thành lập 2020.</p>
        </div>
      </div>
      <div className="container" style={{ paddingTop: '24px' }}>
        <div className="panel">
          <h3>Triết lý thiết kế của Lụa Là</h3>
          <p>
            Lụa Là tin rằng một tủ đồ tốt không cần nhiều món, chỉ cần đúng món.
            Mỗi thiết kế trải qua 3 vòng thử form trên người thật trước khi sản
            xuất, và chỉ dùng vải có nguồn gốc rõ ràng.
          </p>
          <div className="stats">
            <div className="st">
              <CountUp value={42} />
              <span>Thiết kế cốt lõi</span>
            </div>
            <div className="st">
              <CountUp value={3} suffix=" vòng" />
              <span>Thử form mỗi mẫu</span>
            </div>
            <div className="st">
              <b>2020</b>
              <span>Năm thành lập</span>
            </div>
          </div>
        </div>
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
      <div className="container">
        <div className="partners">
          <span className="plogo plogo--v0">
            <span className="pl-ic">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="4" width="32" height="32" rx="3" />
                <rect x="9.5" y="9.5" width="21" height="21" rx="2" />
                <text
                  x="20"
                  y="25"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="currentColor"
                  stroke="none"
                >
                  AN
                </text>
              </svg>
            </span>
            <span className="plogo-name">Atelier Nord</span>
          </span>
          <span className="plogo plogo--v1">
            <span className="pl-ic">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="5" width="30" height="30" rx="3" />
                <text
                  x="20"
                  y="25"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="currentColor"
                  stroke="none"
                >
                  MK
                </text>
              </svg>
            </span>
            <span className="plogo-name">MAISON K</span>
          </span>
          <span className="plogo plogo--v2">
            <span className="pl-ic">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 4.5 33.5 12.25v15.5L20 35.5 6.5 27.75v-15.5z" />
                <text
                  x="20"
                  y="25"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="currentColor"
                  stroke="none"
                >
                  SL
                </text>
              </svg>
            </span>
            <span className="plogo-name">Studio Linen</span>
          </span>
          <span className="plogo plogo--v3">
            <span className="pl-ic">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 35V21a14 14 0 0 1 28 0v14z" />
                <text
                  x="20"
                  y="25"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="currentColor"
                  stroke="none"
                >
                  VE
                </text>
              </svg>
            </span>
            <span className="plogo-name">VESTA</span>
          </span>
          <span className="plogo plogo--v4">
            <span className="pl-ic">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 4.5 35.5 20 20 35.5 4.5 20z" />
                <text
                  x="20"
                  y="25"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="currentColor"
                  stroke="none"
                >
                  DD
                </text>
              </svg>
            </span>
            <span className="plogo-name">Đông Dương Silk</span>
          </span>
          <span className="plogo plogo--v0">
            <span className="pl-ic">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="20" cy="20" r="15" />
                <text
                  x="20"
                  y="25"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="currentColor"
                  stroke="none"
                >
                  FO
                </text>
              </svg>
            </span>
            <span className="plogo-name">Forme</span>
          </span>
        </div>
      </div>{' '}
    </>
  )
}
