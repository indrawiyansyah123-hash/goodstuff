# GOODSTUFF — Curated 1-of-1 Thrift & Preloved

Katalog web minimalis dan *mobile-friendly* untuk *thrift store* **GOODSTUFF**, dirancang khusus untuk menampilkan koleksi barang *1-of-1* dengan alur pemesanan cepat via WhatsApp serta panel admin terintegrasi **Supabase** untuk manajemen stok secara *real-time*.

## Gambaran Proyek

Proyek ini dibuat untuk menggantikan proses katalog manual (seperti *post* berulang di Instagram/chat) menjadi satu web katalog yang rapi, mudah diakses lewat HP, dan mudah dikelola oleh pemilik toko tanpa harus mengedit kode setiap kali ada barang baru atau terjual.

## Fitur Utama

### Katalog Publik
- **Tampilan Editorial Minimalis:** Fokus pada visual produk dengan layout bersih dan responsif di berbagai ukuran layar (desktop & mobile).
- **Modal Detail Produk:** Menampilkan galeri foto, kategori, ukuran, *measurements* (cm), kondisi barang, catatan *defect* secara transparan, harga, serta status ketersediaan (`AVAILABLE` / `SOLD`).
- **Checkout via WhatsApp:** Tombol pemesanan langsung mengarahkan pembeli ke WhatsApp dengan format pesan yang praktis untuk mempercepat transaksi.

### Panel Admin (`/admin`)
- **Autentikasi Admin:** Dilindungi sistem login dan logout menggunakan **Supabase Auth**.
- **Manajemen Produk:** Form tambah barang baru lengkap dengan input detail produk dan *upload* banyak foto sekaligus ke **Supabase Storage**.
- **Kontrol Stok Cepat:** Ubah status barang (`AVAILABLE` ↔ `SOLD`) dan hapus item langsung dari daftar barang di halaman admin.

## Tech Stack

- **Frontend:** React, Vite, JavaScript (ES Modules / JSX)
- **Styling & Markup:** CSS, HTML
- **Backend-as-a-Service:** Supabase
  - **PostgreSQL Database:** Menyimpan data produk (`public.drops`)
  - **Storage:** Menyimpan dan menyajikan foto produk (`thrift-images`)
  - **Auth:** Proteksi akses halaman admin
- **Keamanan Data:** Row Level Security (RLS) membatasi akses tulis hanya untuk admin yang terautentikasi, sementara katalog publik hanya memiliki akses baca.

## Alur Kerja Aplikasi

1. Pengunjung membuka halaman utama untuk melihat daftar *drop* barang terbaru.
2. Pengunjung memilih produk untuk melihat detail, *measurements*, kondisi, dan catatan *defect* di dalam modal.
3. Jika berminat, pengunjung menekan tombol pesan untuk melanjutkan transaksi ke WhatsApp.
4. Admin masuk ke `/admin` untuk menambahkan stok baru, mengunggah foto, mengubah status menjadi `SOLD` setelah terjual, atau menghapus item.

## Struktur Utama Proyek

```text
goodstuff/
├── index.html                  # Kerangka HTML & metadata
├── public/
│   └── data/drops.json         # Fallback data katalog lokal
└── src/
    ├── components/             # Komponen UI (Navbar, CatalogGrid, ProductModal, AdminPage, dll.)
    ├── lib/                    # Konfigurasi & inisialisasi Supabase client
    └── services/               # Logika pengambilan data & upload foto (dropsService.js)