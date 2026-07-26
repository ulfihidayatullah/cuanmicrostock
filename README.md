# CuanMicrostock — Static Multi-page Website

Website ini 100% statis: HTML + CSS + JavaScript, tanpa database dan tanpa backend.

## Cara paling penting: pasang link affiliate Anda
Buka `assets/js/main.js`, cari objek `AFFILIATE_LINKS`, lalu ganti URL setiap produk dengan link tracking affiliate Anda. Saat ini URL masih diarahkan ke halaman resmi produk karena link affiliate pribadi belum diberikan.

## Ubah domain
Saat ini canonical URL dan sitemap menggunakan `https://cuanmicrostock.id`. Jika domain berbeda, ganti nilai `BASE` pada file hasil HTML atau lakukan find/replace pada seluruh folder, kemudian ubah `robots.txt` dan `sitemap.xml`.

## Upload
Upload seluruh isi folder ini ke `public_html` hosting. Pastikan struktur folder tidak berubah. `index.html` harus berada di root.

## Testimoni
File ada di `assets/images/testimonials/`. Testimoni ditampilkan sebagai screenshot dan dilengkapi disclaimer bahwa hasil tiap pengguna berbeda.

## Catatan
Ringkasan produk diparafrase dari halaman resmi Asisten Eko pada 26 Juli 2026. Karena harga, fitur, bonus dan kompatibilitas dapat berubah, website sengaja tidak mengunci harga pada kartu produk.
