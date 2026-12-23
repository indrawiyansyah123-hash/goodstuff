import { useState } from 'react'

function SafeImage({ images = [], alt = '', className = '' }) {
  const [failed, setFailed] = useState(false)
  const image = images.find((source) => typeof source === 'string' && source.length > 0)

  if (!image || failed) {
    return (
      <div
        className={`safe-image ${className}`.trim()}
        role="img"
        aria-label={alt ? `Foto ${alt} belum tersedia` : 'Foto belum tersedia'}
      >
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <rect x="25" y="30" width="70" height="62" rx="1" />
          <path d="M25 78l20-20 14 13 12-10 24 22" />
          <circle cx="75" cy="48" r="7" />
        </svg>
        <span>FOTO SEGERA</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={image}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export default SafeImage
