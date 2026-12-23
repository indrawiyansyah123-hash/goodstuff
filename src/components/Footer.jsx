const socials = [
  { label: 'WhatsApp', href: 'https://wa.me/6281234567890' },
  { label: 'Instagram', href: 'https://instagram.com/goodstuff.thrift' },
  { label: 'Shopee', href: 'https://shopee.co.id/goodstuff.thrift' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <a className="wordmark" href="/" aria-label="GOODSTUFF beranda">GOODSTUFF</a>
        <p>Curated 1-of-1 thrift &amp; preloved pieces. Simple order via WhatsApp.</p>
        <nav className="social-links" aria-label="Ikuti GOODSTUFF">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label}<span aria-hidden="true"> ↗</span>
            </a>
          ))}
        </nav>
        <p className="copyright">© 2026 GOODSTUFF</p>
      </div>
      <div className="footer-links">
        <nav aria-label="Tentang GOODSTUFF">
          <h2>GOODSTUFF</h2>
          <a href="#koleksi">Tentang Kami</a>
          <a href="https://wa.me/6281234567890">Cara Order</a>
          <a href="https://wa.me/6281234567890">Info Pengiriman</a>
        </nav>
        <nav aria-label="Bantuan">
          <h2>Bantuan</h2>
          <a href="https://wa.me/6281234567890">Kontak WhatsApp</a>
          <a href="https://instagram.com/goodstuff.thrift">Instagram</a>
          <a href="https://shopee.co.id/goodstuff.thrift">Shopee</a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
