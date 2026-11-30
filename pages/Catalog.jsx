import { useState } from 'react'
import { DemoForm } from '../widgets.jsx'
import { ProductCard } from '../Shop.jsx'
import { products } from '../products.js'
import { formatPrice, normalize } from '../storage.js'

const categories = [...new Set(products.map((product) => product.category))]
const colors = ['Trắng', 'Be', 'Đen', 'Xám', 'Kem']
const maximumPrice = 1500000

function FilterSelect({ label, id, value, options, onChange }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Tất cả</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

function ProductListing() {
  const [initial] = useState(() => {
    const params = new URLSearchParams(location.search)
    const category = params.get('cat') || ''
    return {
      category:
        categories.find((item) => normalize(item) === normalize(category)) ||
        '',
      query:
        params.get('q') ||
        (categories.some((item) => normalize(item) === normalize(category))
          ? ''
          : category),
      showAll: !!(params.get('q') || category),
    }
  })
  const [query, setQuery] = useState(initial.query)
  const [category, setCategory] = useState(initial.category)
  const [color, setColor] = useState('')
  const [size, setSize] = useState('')
  const [max, setMax] = useState(maximumPrice)
  const [sort, setSort] = useState('default')
  const [showAll, setShowAll] = useState(initial.showAll)
  const [listView, setListView] = useState(false)
  const search = normalize(query)
  const hasFilters = !!(
    search ||
    category ||
    color ||
    size ||
    max < maximumPrice ||
    sort !== 'default'
  )
  const visible = products.filter(
    (product) =>
      (showAll || hasFilters || !product.extra) &&
      (!category || product.category === category) &&
      (!color || product.color === color) &&
      (!size || product.sizes.includes(size)) &&
      product.price <= max &&
      normalize(
        `${product.name} ${product.description} ${product.category} ${product.color}`,
      ).includes(search),
  )
  if (sort === 'asc') visible.sort((a, b) => a.price - b.price)
  if (sort === 'desc') visible.sort((a, b) => b.price - a.price)
  if (sort === 'az') visible.sort((a, b) => a.name.localeCompare(b.name, 'vi'))

  function reset() {
    setQuery('')
    setCategory('')
    setColor('')
    setSize('')
    setMax(maximumPrice)
    setSort('default')
  }

  return (
    <>
      <div className="sp-toolbar">
        <FilterSelect
          label="Danh mục"
          id="spCat"
          value={category}
          options={categories}
          onChange={setCategory}
        />
        <FilterSelect
          label="Màu"
          id="spColor"
          value={color}
          options={colors}
          onChange={setColor}
        />
        <FilterSelect
          label="Size"
          id="spSize"
          value={size}
          options={['S', 'M', 'L']}
          onChange={setSize}
        />
        <div>
          <label htmlFor="spMax">
            Giá tối đa: <span id="spMaxVal">{formatPrice(max)}</span>
          </label>
          <input
            id="spMax"
            type="range"
            min="400000"
            max={maximumPrice}
            step="10000"
            value={max}
            onChange={(event) => setMax(Number(event.target.value))}
          />
        </div>
        <div className="vt">
          <button
            type="button"
            id="vtGrid"
            className={listView ? '' : 'on'}
            aria-pressed={!listView}
            onClick={() => setListView(false)}
          >
            Lưới
          </button>
          <button
            type="button"
            id="vtList"
            className={listView ? 'on' : ''}
            aria-pressed={listView}
            onClick={() => setListView(true)}
          >
            Danh sách
          </button>
        </div>
      </div>
      <p
        id="spCount"
        style={{ fontWeight: 600, margin: '0 0 12px' }}
        aria-live="polite"
      >
        Hiển thị {visible.length} sản phẩm
      </p>
      <div className="se-toolbar">
        <input
          type="search"
          id="seListQ"
          placeholder="Tìm nhanh theo tên, từ khóa..."
          aria-label="Tìm nhanh"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          id="seListSort"
          aria-label="Sắp xếp"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="default">Sắp xếp: Mặc định</option>
          <option value="asc">Giá: Thấp → Cao</option>
          <option value="desc">Giá: Cao → Thấp</option>
          <option value="az">Tên: A → Z</option>
        </select>
        {hasFilters && (
          <button className="se-reset" type="button" onClick={reset}>
            Xóa lọc
          </button>
        )}
      </div>
      <div className={listView ? 'grid list-view' : 'grid'}>
        {visible.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
        {!visible.length && (
          <div className="se-empty-msg">Không tìm thấy sản phẩm phù hợp.</div>
        )}
      </div>
      {!showAll && !hasFilters && (
        <div style={{ textAlign: 'center', marginTop: '18px' }}>
          <button
            type="button"
            className="btn ghost"
            id="loadMore"
            onClick={() => setShowAll(true)}
          >
            Tải thêm sản phẩm
          </button>
        </div>
      )}
    </>
  )
}

export function Catalog() {
  return (
    <>
      {' '}
      <div className="page-h">
        <div className="container">
          <h1>Cửa hàng Lụa Là</h1>
          <p>
            Toàn bộ thiết kế cốt lõi, mua online, đổi size miễn phí trong 14
            ngày.
          </p>
        </div>
      </div>
      <div className="container" style={{ paddingTop: '24px' }}>
        <ProductListing />
        <p className="ds-note">
          Hiển thị 4 mẫu tiêu biểu trong bộ sưu tập tối giản 42 thiết kế.
        </p>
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
      </div>{' '}
    </>
  )
}
