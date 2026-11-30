import { useEffect, useRef, useState } from 'react'
import { useShop } from '../Shop.jsx'
import { products } from '../products.js'
import { Modal } from '../widgets.jsx'

function SwatchGroup({ options, selected, onSelect }) {
  return (
    <div className="swatch-row">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={selected === option ? 'swatch on' : 'swatch'}
          aria-pressed={selected === option}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export function ProductDetail() {
  const { add } = useShop()
  const [color, setColor] = useState('Trắng')
  const [size, setSize] = useState('M')
  const [sizeOpen, setSizeOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const panel = useRef(null)
  const { name, price } = products[0]

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) =>
      setSticky(!entry.isIntersecting),
    )
    observer.observe(panel.current)
    return () => observer.disconnect()
  }, [])

  function addSelected() {
    add({ name: `${name} (${color}, ${size})`, price })
  }

  return (
    <>
      {' '}
      <div className="page-h">
        <div className="container">
          <h1>Áo sơ mi linen trắng</h1>
          <p>Món cốt lõi bán chạy nhất của Lụa Là, 690.000₫.</p>
        </div>
      </div>
      <div className="container" style={{ paddingTop: '24px' }}>
        <div className="hero-grid">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&amp;fit=crop&amp;w=1200&amp;q=70"
            alt="Sơ mi linen"
            style={{ width: '100%' }}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width="1200"
            height="675"
          />
          <div className="panel" ref={panel}>
            <h3>Chi tiết sản phẩm</h3>
            <p>
              Linen 100% đã qua xử lý mềm, ít nhăn hơn linen thường. Form
              regular, tà bầu nhẹ, cúc xà cừ thật. Phối cùng quần tây, jeans hay
              chân váy đều hợp.
            </p>
            <p>
              <b>Size:</b> S · M · L · XL · <b>Màu:</b> Trắng / Be / Đen ·{' '}
              <b>Đổi size:</b> Miễn phí 14 ngày
            </p>
            <div className="price" style={{ fontSize: '22px' }}>
              690.000₫
            </div>
            <div style={{ marginTop: '16px' }}>
              <b>Màu</b>
              <SwatchGroup
                options={['Trắng', 'Be', 'Đen']}
                selected={color}
                onSelect={setColor}
              />
              <b>Size</b>
              <SwatchGroup
                options={['S', 'M', 'L', 'XL']}
                selected={size}
                onSelect={setSize}
              />
              <button
                type="button"
                className="btn ghost"
                id="sizeBtn"
                onClick={() => setSizeOpen(true)}
              >
                Bảng size
              </button>
            </div>
            <div style={{ marginTop: '14px' }}>
              <button className="btn" type="button" onClick={addSelected}>
                Thêm vào giỏ
              </button>
            </div>
            <p
              style={{
                marginTop: '12px',
                fontSize: '13.5px',
                color: 'var(--muted)',
              }}
            >
              Phân vân size? Nhắn shop qua bong bóng Chat Facebook ở góc trái
              nhé.
            </p>
          </div>
        </div>
      </div>
      <div className={sticky ? 'sticky-buy show' : 'sticky-buy'} id="stickyBuy">
        <span>Áo sơ mi linen trắng</span>
        <b>690.000₫</b>
        <button type="button" className="btn" onClick={addSelected}>
          Thêm vào giỏ
        </button>
      </div>
      {sizeOpen && (
        <Modal
          title="Bảng size áo sơ mi"
          className="size-modal"
          boxClass="size-box"
          closeClass="qv-close"
          closeLabel="Đóng bảng size"
          close={() => setSizeOpen(false)}
        >
          <h3 style={{ margin: '0 0 12px' }}>Bảng size áo sơ mi linen</h3>
          <table>
            <tbody>
              <tr>
                <th>Size</th>
                <th>Ngực (cm)</th>
                <th>Dài áo (cm)</th>
                <th>Vai (cm)</th>
              </tr>
              <tr>
                <td>S</td>
                <td>92</td>
                <td>66</td>
                <td>38</td>
              </tr>
              <tr>
                <td>M</td>
                <td>96</td>
                <td>68</td>
                <td>39</td>
              </tr>
              <tr>
                <td>L</td>
                <td>100</td>
                <td>70</td>
                <td>40</td>
              </tr>
              <tr>
                <td>XL</td>
                <td>104</td>
                <td>72</td>
                <td>41</td>
              </tr>
            </tbody>
          </table>
          <p
            style={{
              color: 'var(--muted)',
              marginTop: '12px',
              lineHeight: '1.65',
            }}
          >
            Form regular mặc thoải mái; nếu bạn ở giữa hai size, shop khuyên
            chọn size lớn hơn. Đổi size miễn phí trong 14 ngày.
          </p>
        </Modal>
      )}
    </>
  )
}
