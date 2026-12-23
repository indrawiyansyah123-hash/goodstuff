import { useEffect, useState } from 'react'
import { createDrop, deleteDrop, fetchDrops, updateDropStatus, uploadThriftImage } from '../services/dropsService.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import { formatPriceIDR } from '../utils/format.js'

const categories = ['Tees', 'Outer', 'Pants', 'Accessories']
const initialForm = {
  title: '',
  category: 'Tees',
  size: '',
  measurements: '',
  condition: '',
  defectNote: '',
  price: '',
  status: 'AVAILABLE',
}

function AdminPage() {
  const [session, setSession] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [form, setForm] = useState(initialForm)
  const [items, setItems] = useState([])
  const [itemsSession, setItemsSession] = useState(null)
  const [loginLoading, setLoginLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [pendingItemId, setPendingItemId] = useState('')
  const [message, setMessage] = useState('')
  const [messageIsError, setMessageIsError] = useState(false)
  const itemsLoading = Boolean(session && itemsSession !== session)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return undefined
    }

    let active = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) {
        setSession(nextSession)
        setAuthLoading(false)
      }
    })

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (error) throw error
        if (active) setSession(data.session)
      })
      .catch((error) => {
        if (active) {
          setMessage(`Sesi Supabase gagal diperiksa: ${error.message}`)
          setMessageIsError(true)
        }
      })
      .finally(() => {
        if (active) setAuthLoading(false)
      })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!session) return undefined

    let active = true
    fetchDrops()
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((error) => {
        if (active) {
          setMessage(error.message)
          setMessageIsError(true)
        }
      })
      .finally(() => {
        if (active) setItemsSession(session)
      })

    return () => {
      active = false
    }
  }, [session])

  function showMessage(text, isError = false) {
    setMessage(text)
    setMessageIsError(isError)
  }

  function updateForm(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleLogin(event) {
    event.preventDefault()
    if (!supabase) return

    setLoginLoading(true)
    showMessage('')
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      setSession(data.session)
      setPassword('')
    } catch (error) {
      showMessage(`Login gagal: ${error.message}`, true)
    } finally {
      setLoginLoading(false)
    }
  }

  async function handleLogout() {
    if (!supabase) return

    showMessage('')
    const { error } = await supabase.auth.signOut()
    if (error) {
      showMessage(`Logout gagal: ${error.message}`, true)
      return
    }
    setSession(null)
    setItems([])
  }

  async function handleCreateItem(event) {
    event.preventDefault()
    const formElement = event.currentTarget
    const files = Array.from(formElement.elements.images.files)
    const invalidFile = files.find((file) => !file.type.startsWith('image/'))
    if (invalidFile) {
      showMessage(`${invalidFile.name} bukan file foto yang valid.`, true)
      return
    }

    setSaving(true)
    showMessage('')
    try {
      const images = await Promise.all(files.map((file) => uploadThriftImage(file)))
      const newItem = await createDrop({
        id: crypto.randomUUID(),
        title: form.title.trim(),
        category: form.category,
        size: form.size.trim(),
        measurements: form.measurements.trim(),
        condition: form.condition.trim(),
        defect_note: form.defectNote.trim(),
        price: Number(form.price),
        status: form.status,
        images,
      })
      setItems((current) => [newItem, ...current])
      setForm(initialForm)
      formElement.reset()
      showMessage('Barang berhasil ditambahkan.')
    } catch (error) {
      showMessage(error.message, true)
    } finally {
      setSaving(false)
    }
  }

  async function handleStatusToggle(item) {
    const status = item.status === 'AVAILABLE' ? 'SOLD' : 'AVAILABLE'
    setPendingItemId(item.id)
    showMessage('')
    try {
      await updateDropStatus(item.id, status)
      setItems((current) => current.map((entry) => (
        entry.id === item.id ? { ...entry, status } : entry
      )))
    } catch (error) {
      showMessage(error.message, true)
    } finally {
      setPendingItemId('')
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Hapus "${item.title}" dari katalog?`)) return

    setPendingItemId(item.id)
    showMessage('')
    try {
      await deleteDrop(item.id)
      setItems((current) => current.filter((entry) => entry.id !== item.id))
      showMessage('Barang berhasil dihapus.')
    } catch (error) {
      showMessage(error.message, true)
    } finally {
      setPendingItemId('')
    }
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <a className="wordmark" href="/">GOODSTUFF</a>
        <a className="admin-back-link" href="/">Kembali ke katalog</a>
      </header>

      <section className="admin-content" aria-labelledby="admin-title">
        <p className="eyebrow">GOODSTUFF · ADMIN</p>
        <div className="admin-title-row">
          <div>
            <h1 id="admin-title">Kelola koleksi.</h1>
            <p className="admin-description">Tambahkan barang baru dan atur ketersediaan katalog.</p>
          </div>
          {session && (
            <button className="admin-button admin-button-secondary" type="button" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>

        {!isSupabaseConfigured ? (
          <div className="admin-alert" role="alert">
            Supabase belum dikonfigurasi. Isi <code>VITE_SUPABASE_URL</code> dan{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> di file <code>.env.local</code>, lalu mulai ulang server Vite.
          </div>
        ) : authLoading ? (
          <p className="admin-notice" role="status">Memeriksa sesi...</p>
        ) : !session ? (
          <form className="admin-panel admin-login-form" onSubmit={handleLogin}>
            <h2>Masuk ke admin</h2>
            <label className="admin-field">
              <span>Email</span>
              <input
                autoComplete="username"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label className="admin-field">
              <span>Password</span>
              <input
                autoComplete="current-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <button className="admin-button" type="submit" disabled={loginLoading}>
              {loginLoading ? 'Memproses...' : 'Login'}
            </button>
          </form>
        ) : (
          <>
            <form className="admin-panel admin-item-form" onSubmit={handleCreateItem}>
              <h2>Tambah barang</h2>
              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Judul</span>
                  <input name="title" value={form.title} onChange={updateForm} required />
                </label>
                <label className="admin-field">
                  <span>Kategori</span>
                  <select name="category" value={form.category} onChange={updateForm} required>
                    {categories.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </label>
                <label className="admin-field">
                  <span>Ukuran</span>
                  <input name="size" value={form.size} onChange={updateForm} required />
                </label>
                <label className="admin-field">
                  <span>Measurements (cm)</span>
                  <input name="measurements" value={form.measurements} onChange={updateForm} />
                </label>
                <label className="admin-field">
                  <span>Condition</span>
                  <input name="condition" value={form.condition} onChange={updateForm} required />
                </label>
                <label className="admin-field">
                  <span>Defect note</span>
                  <input name="defectNote" value={form.defectNote} onChange={updateForm} />
                </label>
                <label className="admin-field">
                  <span>Harga (IDR)</span>
                  <input
                    name="price"
                    type="number"
                    min="0"
                    step="1"
                    value={form.price}
                    onChange={updateForm}
                    required
                  />
                </label>
                <label className="admin-field">
                  <span>Status</span>
                  <select name="status" value={form.status} onChange={updateForm}>
                    <option value="AVAILABLE">AVAILABLE</option>
                    <option value="SOLD">SOLD</option>
                  </select>
                </label>
                <label className="admin-field admin-field-full">
                  <span>Foto barang</span>
                  <input name="images" type="file" accept="image/*" multiple />
                </label>
              </div>
              <button className="admin-button" type="submit" disabled={saving}>
                {saving ? 'Menyimpan barang...' : 'Simpan barang'}
              </button>
            </form>

            <section className="admin-inventory" aria-labelledby="inventory-title">
              <div className="admin-inventory-heading">
                <h2 id="inventory-title">Barang di katalog</h2>
                <span>{items.length} ITEM</span>
              </div>
              {itemsLoading ? (
                <p className="admin-notice" role="status">Memuat barang...</p>
              ) : items.length === 0 ? (
                <p className="admin-notice" role="status">Belum ada barang di katalog.</p>
              ) : (
                <div className="admin-item-list">
                  {items.map((item) => (
                    <article className="admin-item" key={item.id}>
                      {item.images?.[0] ? (
                        <img className="admin-item-image" src={item.images[0]} alt="" />
                      ) : (
                        <div className="admin-item-image admin-item-placeholder" aria-hidden="true">GS</div>
                      )}
                      <div className="admin-item-details">
                        <h3>{item.title}</h3>
                        <p>{item.category} · {item.size} · {formatPriceIDR(item.price)}</p>
                        <span className={`admin-status${item.status === 'SOLD' ? ' is-sold' : ''}`}>
                          {item.status}
                        </span>
                      </div>
                      <div className="admin-item-actions">
                        <button
                          className="admin-button admin-button-secondary"
                          type="button"
                          disabled={pendingItemId === item.id}
                          onClick={() => handleStatusToggle(item)}
                        >
                          Tandai {item.status === 'AVAILABLE' ? 'SOLD' : 'AVAILABLE'}
                        </button>
                        <button
                          className="admin-button admin-button-danger"
                          type="button"
                          disabled={pendingItemId === item.id}
                          onClick={() => handleDelete(item)}
                        >
                          Hapus
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {message && (
          <p className={`admin-message${messageIsError ? ' is-error' : ''}`} role={messageIsError ? 'alert' : 'status'}>
            {message}
          </p>
        )}
      </section>
    </main>
  )
}

export default AdminPage
