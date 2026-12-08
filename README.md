# Rumah Samudra Kopi

Website statis untuk memperkenalkan Rumah Samudra Kopi, UMKM kopi lokal di Pekalongan. Situs ini berisi informasi usaha, katalog produk, galeri, dan halaman kontak.

## Fitur

- Halaman beranda, tentang, produk, galeri, dan kontak.
- Katalog produk dimuat dari `data/products.json` menggunakan Fetch API.
- Filter kategori dan tampilan status stok.
- Form kontak dengan validasi aksesibel dan preview lokal.
- Penyimpanan preferensi paket dan topik secara lokal di browser.
- Galeri foto dan audio.
- Layout responsif dengan CSS.

## Struktur Proyek

```text
.
├── assets/
│   ├── audio/
│   └── images/
├── css/
│   └── style.css
├── data/
│   └── products.json
├── js/
│   ├── app.js
│   ├── catalog-api.js
│   ├── form.js
│   ├── newsletter.js
│   └── script.js
├── galeri.html
├── index.html
├── kontak.html
├── produk.html
└── tentang.html
```

## Menjalankan Secara Lokal

Karena katalog memakai Fetch API untuk membaca file JSON, jalankan situs melalui server lokal, bukan dengan membuka HTML menggunakan `file://`.

1. Buka folder proyek di Visual Studio Code.
2. Jalankan Live Server dari `index.html` atau `produk.html`.
3. Buka URL lokal yang disediakan Live Server.

## Live Website

[https://frixeevender.github.io/website-umkm/](https://frixeevender.github.io/website-umkm/)

## QA

Hasil pemeriksaan aktual pada 9 Desember 2026:

- Git: commit terakhir yang diperiksa adalah `a3e06f9`; README ini merupakan perubahan P15 yang belum di-commit.
- Live site: katalog produk dimuat dari `data/products.json` dengan HTTP 200.
- Filter kategori Kopi menampilkan 2 produk; kategori Makanan menampilkan empty state.
- Console pada halaman produk tidak menunjukkan error JavaScript saat pemeriksaan.
- Lighthouse, HTML validator, keyboard, dan responsive audit belum dijalankan untuk milestone P15; catat hasilnya setelah pengujian.

## Catatan Implementasi

- HTML, CSS, dan JavaScript disajikan sebagai file statis tanpa proses build.
- Katalog memakai modul ES `js/catalog-api.js`.
- Preferensi kontak hanya menyimpan paket dan topik; data kontak dan isi pesan tidak disimpan ke `localStorage`.
