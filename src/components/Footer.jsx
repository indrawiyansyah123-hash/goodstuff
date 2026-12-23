const whatsappUrl = 'https://wa.me/628992568172'
const instagramUrl = 'https://www.instagram.com/goodstufff.sm'
const shopeeUrl = 'https://shopee.co.id/goodstuff.sm'

const socials = [
  { label: 'WhatsApp', href: whatsappUrl },
  { label: 'Instagram', href: instagramUrl },
  { label: 'Shopee', href: shopeeUrl },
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
          <a href={whatsappUrl}>Cara Order</a>
          <a href={whatsappUrl}>Info Pengiriman</a>
        </nav>
        <nav aria-label="Bantuan">
          <h2>Bantuan</h2>
          <a href={whatsappUrl}>Kontak WhatsApp</a>
          <a href={instagramUrl}>Instagram</a>
          <a href={shopeeUrl}>Shopee</a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
