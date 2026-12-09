# Rafli UMKM Store

## Identitas Mahasiswa
- **Nama:** Muhamad Rafliudin
- **NIM:** 241091700486
- **Nomor absensi:** 21
- **Mata kuliah:** Pemrograman Web 1
- **Paket soal:** G
- **Tema:** Website Katalog Produk UMKM

## Deskripsi
Rafli UMKM Store adalah website katalog produk UMKM yang menampilkan daftar produk makanan, minuman, dan camilan lokal. Pengunjung dapat mencari produk, memfilter kategori, memilih produk, serta membuat simulasi pesanan melalui formulir.

## Tujuan
Menerapkan HTML, CSS, JavaScript, DOM, event handling, jQuery, dan AJAX sesuai ketentuan UAS Pemrograman Web 1.

## Fitur
1. Halaman utama dan navigasi.
2. Katalog produk dengan kategori, harga, deskripsi, dan ilustrasi.
3. Pencarian produk dan filter kategori.
4. Formulir pemesanan dengan validasi nama, email, nomor telepon, dan jumlah.
5. Penambahan dan penghapusan data pesanan.
6. Penyimpanan simulasi pesanan menggunakan localStorage.
7. AJAX jQuery untuk mengambil data dari `products.json`.
8. Desain responsif untuk komputer dan smartphone.

## Teknologi
- HTML5 semantik
- CSS3 dan media query
- JavaScript (array, fungsi, percabangan, perulangan, DOM, event)
- jQuery 3.7.1
- AJAX (`$.getJSON`)
- JSON
- localStorage

## Struktur Folder
```text
Rafli-UMKM-Store/
├── index.html
├── style.css
├── script.js
├── products.json
├── README.md
└── assets/
```

## Cara Menjalankan
1. Ekstrak folder proyek.
2. Buka folder `Rafli-UMKM-Store` menggunakan Visual Studio Code.
3. Pastikan komputer terhubung ke internet agar CDN jQuery dapat dimuat.
4. Pasang ekstensi **Live Server** di VS Code jika belum ada.
5. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
6. Website akan terbuka di browser. AJAX membaca `products.json` melalui server lokal.

> Jangan hanya membuka `index.html` dengan klik dua kali (`file://`), karena permintaan AJAX ke file JSON dapat diblokir browser.

## Pengujian
- Cari kata `kopi` pada kolom pencarian.
- Pilih filter kategori Makanan/Minuman/Camilan.
- Coba kirim formulir kosong untuk melihat validasi.
- Isi data valid: nama, email, nomor telepon dengan awalan 08, produk, dan jumlah.
- Pastikan pesanan muncul pada tabel.
- Klik Hapus dan pastikan pesanan terhapus.
- Muat ulang halaman untuk memeriksa penyimpanan localStorage.

## Publikasi
- **Link website:** https://github.com/rafliudin49-cmd/projek-UMKM-uas
- **Link video tutorial:** https://youtu.be/ROiRgSNMRDw

## Screenshot
![halaman beranda](<Screenshot 2026-12-08 222653.png>)
![produk makanan](<Screenshot 2026-12-08 222854.png>)
![produk minuman](<Screenshot 2026-12-08 222912.png>)
![produk camilan](<Screenshot 2026-12-08 222948.png>)
![tentang kami](<Screenshot 2026-12-08 223013.png>)
![pesanan produk](<Screenshot 2026-12-08 223030.png>)
![daftar pesanan](<Screenshot 2026-12-08 223202.png>)
