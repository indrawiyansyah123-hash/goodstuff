import { useEffect, useRef, useState } from 'react'
import SafeImage from './SafeImage.jsx'
import { buildWhatsAppUrl, formatPriceIDR } from '../utils/format.js'

function ProductModal({ item, onClose }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const closeButtonRef = useRef(null)
  const images = Array.isArray(item.images)
    ? item.images.filter((image) => typeof image === 'string' && image.length > 0)
    : []
  const isSold = item.status === 'SOLD'

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  const activeImage = images[activeImageIndex]

  return (
    <div
      className="product-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button
          ref={closeButtonRef}
          className="product-modal-close"
          type="button"
          aria-label="Tutup detail produk"
          onClick={onClose}
        >
          ×
        </button>

        <div className="product-modal-gallery">
          <div className="product-modal-main-image">
            <SafeImage images={activeImage ? [activeImage] : []} alt={item.title} />
            {isSold && <span className="sold-badge">SOLD</span>}
          </div>
          {images.length > 1 && (
            <div className="product-modal-thumbnails" aria-label="Galeri foto produk">
              {images.map((image, index) => (
                <button
                  className={`product-modal-thumbnail${index === activeImageIndex ? ' is-active' : ''}`}
                  key={`${image}-${index}`}
                  type="button"
                  aria-label={`Tampilkan foto ${index + 1}`}
                  aria-pressed={index === activeImageIndex}
                  onClick={() => setActiveImageIndex(index)}
                >
                  <SafeImage images={[image]} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-modal-details">
          <p className="eyebrow">{item.category}</p>
          <h2 id="product-modal-title">{item.title}</h2>
          <p className="product-modal-price">{formatPriceIDR(item.price)}</p>

          <dl className="product-detail-list">
            <div><dt>ID</dt><dd>{item.id}</dd></div>
            <div><dt>Kategori</dt><dd>{item.category}</dd></div>
            <div><dt>Ukuran</dt><dd>{item.size}</dd></div>
            <div><dt>Pengukuran</dt><dd>{item.measurements || 'Belum tersedia'}</dd></div>
            <div><dt>Kondisi</dt><dd>{item.condition || 'Belum tersedia'}</dd></div>
            <div><dt>Catatan cacat</dt><dd>{item.defectNote || 'Tidak ada'}</dd></div>
            <div>
              <dt>Status</dt>
              <dd className={isSold ? 'product-status is-sold' : 'product-status'}>
                {isSold ? 'SOLD' : 'AVAILABLE'}
              </dd>
            </div>
          </dl>

          {isSold ? (
            <button className="whatsapp-order is-disabled" type="button" disabled>
              Produk sudah terjual
            </button>
          ) : (
            <a className="whatsapp-order" href={buildWhatsAppUrl(item)} target="_blank" rel="noreferrer">
              Pesan via WhatsApp
            </a>
          )}
        </div>
      </section>
    </div>
  )
}

export default ProductModal
