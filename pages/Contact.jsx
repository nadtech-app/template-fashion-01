import { DemoForm } from '../widgets.jsx'

export function Contact() {
  return (
    <>
      {' '}
      <div className="page-h">
        <div className="container">
          <h1>Liên hệ Lụa Là</h1>
          <p>
            Nhắn qua form, email hoặc bong bóng Chat Facebook trên mọi trang.
          </p>
        </div>
      </div>
      <div className="container" style={{ paddingTop: '24px' }}>
        <div className="hero-grid">
          <DemoForm className="panel cform">
            <h3>Form liên hệ</h3>
            <label>Họ tên</label>
            <input aria-label="Họ tên" required placeholder="Họ tên của bạn" />
            <label>Email</label>
            <input
              aria-label="Email"
              type="email"
              required
              placeholder="Email của bạn"
            />
            <label>Nội dung</label>
            <textarea
              aria-label="Nội dung"
              rows="4"
              placeholder="Bạn cần hỗ trợ điều gì?"
            />
            <button className="btn" type="submit">
              Gửi liên hệ
            </button>
            <p className="form-ok">Đã gửi! Lụa Là sẽ phản hồi trong 24 giờ.</p>
          </DemoForm>
          <div>
            <div className="panel">
              <h3>Cửa hàng Lụa Là</h3>
              <p>
                <b>Địa chỉ:</b> 48 Street 13, Lakeview City, TP. Hồ Chí Minh
              </p>
              <p>
                <b>Hotline:</b> 0979 584 728 · <b>Email:</b> sales@heysoft.vn
              </p>
              <p>
                <b>Giờ mở cửa:</b> 9:30 đến 21:30 mỗi ngày.
              </p>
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
                Lụa Là gửi lookbook, ngày mở bán bộ sưu tập mới và mã ưu đãi
                riêng cho thành viên, không spam, huỷ đăng ký bất cứ lúc nào.
              </p>
              <DemoForm
                style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
              >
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
        </div>
      </div>{' '}
    </>
  )
}
