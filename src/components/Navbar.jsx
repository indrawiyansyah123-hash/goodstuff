const categories = ['All', 'Tees', 'Outer', 'Pants', 'Accessories']

function Navbar({ category, onCategoryChange, searchQuery, onSearchChange }) {
  return (
    <header className="site-header">
      <div className="navbar-top">
        <a className="wordmark" href="/" aria-label="GOODSTUFF beranda">GOODSTUFF</a>
        <label className="search-field">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Cari nama atau kategori barang</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search pieces..."
          />
        </label>
        <span className="header-caption">PRELOVED, PICKED FOR YOU</span>
      </div>
      <nav className="category-nav" aria-label="Kategori produk">
        {categories.map((item) => (
          <button
            className={`category-pill${category === item ? ' is-active' : ''}`}
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => onCategoryChange(item)}
          >
            {item}
          </button>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
