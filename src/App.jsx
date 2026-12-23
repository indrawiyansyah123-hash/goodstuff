import { useCallback, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import CatalogGrid from './components/CatalogGrid.jsx'
import Footer from './components/Footer.jsx'
import ProductModal from './components/ProductModal.jsx'
import AdminPage from './components/AdminPage.jsx'
import './App.css'

function App() {
  const [category, setCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)
  const closeProductModal = useCallback(() => setSelectedItem(null), [])

  if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
    return <AdminPage />
  }

  return (
    <div className="site-shell">
      <Navbar
        category={category}
        onCategoryChange={setCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main>
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">THRIFT FINDS · ONE OF A KIND</p>
          <h1 id="page-title">Good things,<br />found again.</h1>
          <p className="intro-copy">
            Curated preloved pieces, ready for a new story.
            <span> One of one. Always good stuff.</span>
          </p>
        </section>
        <CatalogGrid
          category={category}
          searchQuery={searchQuery}
          onSelectItem={setSelectedItem}
        />
      </main>
      <Footer />
      {selectedItem && (
        <ProductModal key={selectedItem.id} item={selectedItem} onClose={closeProductModal} />
      )}
    </div>
  )
}

export default App
