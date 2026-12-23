import { useEffect, useMemo, useState } from 'react'
import SafeImage from './SafeImage.jsx'
import { formatPriceIDR } from '../utils/format.js'
import { fetchDrops } from '../services/dropsService.js'

const sizes = ['All', 'S', 'M', 'L', 'XL', 'One Size']

function CatalogGrid({ category, searchQuery, onSelectItem }) {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [size, setSize] = useState('All')
  const [hideSold, setHideSold] = useState(false)

  useEffect(() => {
    let active = true

    fetchDrops()
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((loadError) => {
        if (active) setError(loadError.message)
      })

    return () => {
      active = false
    }
  }, [])

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('id')

    return items.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category
      const matchesSize = size === 'All'
        || item.size?.toLocaleLowerCase('id') === size.toLocaleLowerCase('id')
      const matchesSold = !hideSold || item.status !== 'SOLD'
      const matchesSearch = !query
        || `${item.title} ${item.category}`.toLocaleLowerCase('id').includes(query)

      return matchesCategory && matchesSize && matchesSold && matchesSearch
    })
  }, [category, hideSold, items, searchQuery, size])

  return (
    <section className="collection" id="koleksi" aria-labelledby="collection-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE LATEST DROP</p>
          <h2 id="collection-title">Find your good stuff.</h2>
        </div>
        {!error && (
          <p className="item-count">
            {String(filteredItems.length).padStart(2, '0')} PIECES
            <span aria-hidden="true"> ✳</span>
          </p>
        )}
      </div>

      <div className="catalog-controls">
        <fieldset className="size-filter">
          <legend>Size</legend>
          <div className="size-options">
            {sizes.map((itemSize) => (
              <button
                className={`size-option${size === itemSize ? ' is-active' : ''}`}
                key={itemSize}
                type="button"
                aria-pressed={size === itemSize}
                onClick={() => setSize(itemSize)}
              >
                {itemSize}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="sold-filter">
          <input
            type="checkbox"
            checked={hideSold}
            onChange={(event) => setHideSold(event.target.checked)}
          />
          <span className="custom-checkbox" aria-hidden="true" />
          Sembunyikan SOLD
        </label>
      </div>

      {error ? (
        <p className="notice" role="alert">{error}</p>
      ) : items.length === 0 ? (
        <p className="notice" role="status">Memuat koleksi...</p>
      ) : filteredItems.length === 0 ? (
        <p className="notice" role="status">Tidak ada item yang cocok. Coba ubah filter.</p>
      ) : (
        <div className="product-grid">
          {filteredItems.map((item) => (
            <button
              className={`product-card${item.status === 'SOLD' ? ' is-sold' : ''}`}
              key={item.id}
              type="button"
              aria-label={`${item.title}, ukuran ${item.size}, ${formatPriceIDR(item.price)}${item.status === 'SOLD' ? ', terjual' : ''}`}
              onClick={() => onSelectItem(item)}
            >
              <span className="product-image">
                <SafeImage images={item.images} alt={item.title} />
                {item.status === 'SOLD' && <span className="sold-badge">SOLD</span>}
              </span>
              <span className="product-info">
                <span className="product-heading">
                  <span className="product-title">{item.title}</span>
                  <span className="product-price">{formatPriceIDR(item.price)}</span>
                </span>
                <span className="product-meta">{item.size} <span aria-hidden="true">·</span> {item.condition}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

export default CatalogGrid
