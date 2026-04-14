# 📸 Panduan Menambahkan Gambar

## Struktur Folder

```
images/
├── berita/     → Gambar untuk artikel berita
├── galeri/     → Foto-foto dokumentasi kegiatan
├── tentang/    → Gambar untuk halaman tentang (profil, sejarah)
└── logo/       → Logo organisasi
```

## Cara Menambahkan Gambar

### 1. Gambar Berita
Taruh file gambar di `images/berita/`, lalu edit `js/data.js`:

```js
// SEBELUM:
image: null,

// SESUDAH:
image: "images/berita/pengajian-akbar.jpg",
```

### 2. Gambar Galeri
Taruh file gambar di `images/galeri/`, lalu edit `js/data.js` bagian GALLERY_DATA:

```js
// SEBELUM:
image: null,

// SESUDAH:
image: "images/galeri/pengajian-akbar-1.jpg",
```

### 3. Gambar Halaman Tentang
Taruh file di `images/tentang/`, lalu edit `js/pages.js` pada baris yang menggunakan `generatePlaceholderImage()`.

### Tips Format Gambar
- **Format**: Gunakan .jpg atau .webp untuk foto, .png untuk logo/ikon
- **Ukuran berita**: Disarankan 800x400 piksel (rasio 2:1)
- **Ukuran galeri**: Disarankan 600x450 piksel (rasio 4:3)
- **Ukuran**: Kompres gambar agar ukuran file < 500KB per gambar
- **Penamaan**: Gunakan huruf kecil, tanpa spasi, gunakan strip (-)
  - ✅ `pengajian-akbar-2026.jpg`
  - ❌ `Pengajian Akbar 2026.JPG`
