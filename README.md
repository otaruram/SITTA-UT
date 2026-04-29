# 🎓 SITTA-UT - Sistem Informasi Pemesanan Bahan Ajar

**SITTA (Sistem Informasi Pemesanan Bahan Ajar)** adalah prototipe aplikasi Front-End berbasis web yang dirancang untuk memenuhi **Tugas Praktik 1 Mata Kuliah STSI4209 (Universitas Terbuka)**. Aplikasi ini mensimulasikan antarmuka manajemen pemesanan bahan ajar dari proses masuk (login) hingga pelacakan resi secara dinamis tanpa menggunakan *Back-End* nyata.

---

## 🎨 Tema Desain (UI/UX)
Aplikasi ini dibangun dengan menggunakan kombinasi gaya desain:
- **Neobrutalism:** Penggunaan *border* hitam tebal, bayangan (*solid shadow*), dan warna aksen tajam (Hijau *Lime* dan Merah) yang memberikan *feedback* visual interaktif.
- **Minimalist Dark Slate:** Latar belakang berwarna gelap (`#1e1e1e`) untuk menjaga kenyamanan mata (*eye-strain free*) sekaligus menonjolkan elemen data.

---

## 🚀 Fitur Utama & Logika JavaScript

1. **Sistem Login Interaktif (`index.html`)**
   - Menggunakan tag semantik HTML5 `<form>` dan `<dialog>` untuk *Custom Modal Box*.
   - **Logika JS:** Menggunakan fungsi `array.find()` untuk mencocokkan input pengguna dengan *database dummy* (`dataPengguna`). Menyimpan sesi login menggunakan **`localStorage`**.

2. **Dashboard Personalisasi (`dashboard.html`)**
   - Menyajikan informasi navigasi cepat ke halaman lainnya.
   - **Logika JS:** Menggunakan *method* `new Date().getHours()` untuk menentukan sapaan (Pagi/Siang/Sore/Malam) secara dinamis sesuai waktu lokal pengguna, dan merender nama pengguna dari `localStorage`.

3. **Pelacakan Pengiriman / Tracking (`tracking.html`)**
   - Mensimulasikan pengecekan Nomor Delivery Order (DO).
   - **Logika JS:** Saat resi diinput, JS akan merender rincian paket menggunakan manipulasi DOM (`innerText`), kemudian menggunakan `forEach()` untuk me-*looping* array `perjalanan` menjadi bentuk **Timeline Vertikal** yang dinamis berapapun jumlah riwayat lokasinya.

4. **Manajemen Stok Real-Time (`stok.html`)**
   - Menampilkan ketersediaan seluruh bahan ajar dalam bentuk *Grid Card*.
   - **Logika JS:** 
     - **Render Dinamis:** Me-*looping* `dataBahanAjar` menjadi elemen kartu.
     - **Hapus Data (Delete):** Tombol 'X' merah yang mengikat metode `splice()` untuk menghapus indeks spesifik dan me-*re-render* DOM seketika.
     - **Tambah Data (Insert):** Form simulasi penambahan buku menggunakan metode `.push()`. Dilengkapi logika khusus untuk menampilkan gambar spesifik (contoh: *Mikrobiologi Dasar*) jika datanya cocok.

---

## 🛠️ Teknologi yang Digunakan
Sesuai dengan kriteria tugas, proyek ini dibangun secara murni tanpa *framework*:
- **HTML5:** Struktur semantik (`<main>`, `<nav>`, `<dialog>`).
- **CSS3 (Vanilla):** *Styling* khusus, *CSS Variables*, tata letak *Flexbox* & *Grid Layout*.
- **JavaScript (Vanilla):** Manipulasi DOM (*Document Object Model*), Penanganan *Event* (*Event Listeners*), dan manipulasi *Array*.

---

## 📂 Struktur Direktori Proyek

```text
📦 Tugas-UT
 ┣ 📂 css
 ┃ ┗ 📜 style.css             # File styling utama (Neobrutalism)
 ┣ 📂 img
 ┃ ┣ 🖼️ kepemimpinan.jpg      # Aset gambar cover bahan ajar
 ┃ ┣ 🖼️ manajemen_keuangan.jpg
 ┃ ┣ 🖼️ mikrobiologi.jpg
 ┃ ┣ 🖼️ paud_perkembangan.jpg
 ┃ ┗ 🖼️ pengantar_komunikasi.jpg
 ┣ 📂 js
 ┃ ┣ 📜 data.js               # Dummy database (Tidak diubah dari format asli)
 ┃ ┗ 📜 script.js             # Otak aplikasi (Logika JS end-to-end)
 ┣ 📜 index.html              # Halaman Login
 ┣ 📜 dashboard.html          # Halaman Menu Utama
 ┣ 📜 stok.html               # Halaman Daftar Stok
 ┗ 📜 tracking.html           # Halaman Lacak Pengiriman
```

---

## 🖥️ Cara Menjalankan (Uji Coba)

Karena aplikasi menggunakan `localStorage` dan pemanggilan `file:///`, beberapa *browser* akan memblokir fitur jika dijalankan langsung lewat *double-click*. 

Oleh karena itu, sangat disarankan menggunakan **Live Server**:
1. Buka folder proyek ini di **Visual Studio Code (VS Code)**.
2. *Install* ekstensi **Live Server** (oleh Ritwick Dey) jika belum memilikinya.
3. Buka file `index.html`.
4. Klik kanan pada kode HTML, lalu pilih **"Open with Live Server"**.
5. *Browser* akan otomatis terbuka.

### Data Simulasi:
- **Login:** Email `rina@ut.ac.id` / Password `rina123`
- **Cek Resi (Tracking DO):** `2023001234` atau `2023005678`
- **Tambah Stok (Testing Logic Gambar):** Masukkan Kode `BIOL4211` dan Nama `Mikrobiologi Dasar` untuk memicu munculnya *cover* asli.

---
*Dikembangkan oleh: Oki Taruna Ramadhan - Universitas Terbuka.*
