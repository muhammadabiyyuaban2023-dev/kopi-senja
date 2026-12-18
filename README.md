# KOPI SENJA — Premium Coffee Shop Company Profile

> **"Brewed with Passion, Served with Warmth."**

Website Company Profile resmi **KOPI SENJA** — Full-Stack JavaScript Application yang memadukan desain modern, elegan, responsif, dengan backend Node.js (Express), database MySQL, Prisma ORM, REST API lengkap, dan Dashboard Administrator interaktif.

---

## 🌟 Fitur Utama

1. **Desain Visual Premium & Modern:**
   - Palet warna mewah: Dark Espresso, Warm Mocha, Soft Cream, dan Champagne Gold.
   - Tipografi elegan kombinasi *Playfair Display* & *Plus Jakarta Sans*.
   - Sticky navbar modern dengan blur effect dan navigasi mobile drawer yang responsif.
   - Animasi smooth, efek kartu melayang (hover cards), dan sistem notifikasi toast interaktif.

2. **Halaman Publik Lengkap:**
   - **Beranda (`index.html`):** Hero section dengan visual kopi specialty, highlights keunggulan, cuplikan kisah brand, menu unggulan dinamis dari database, 4 pilar keunggulan, dan testimoni pelanggan.
   - **Tentang Kami (`tentang.html`):** Sejarah KOPI SENJA, filosofi brand, visi, 4 pilar misi, nilai-nilai inti perusahaan (*Passion, Warmth, Authenticity, Sustainability*), dan galeri suasana.
   - **Layanan & Menu (`layanan.html`):** Katalog menu lengkap yang terhubung ke database via `GET /api/layanan`, dilengkapi live search, tab filter kategori (*Signature Coffee, Espresso Based, Cold Brew & Filter, Non-Coffee, Pastry & Bakery*), status ketersediaan, serta modal detail produk.
   - **Kontak & Reservasi (`kontak.html`):** Informasi kontak lengkap, jam operasional, peta lokasi, dan formulir pesan yang terintegrasi dengan `POST /api/pesan` disertai validasi client/server serta notifikasi status.

3. **Dashboard Administrator (`admin.html`):**
   - Kartu statistik ringkasan: Total Produk, Produk Aktif, Total Pesan Masuk, dan Jumlah Kategori.
   - **Manajemen Layanan & Menu (CRUD):**
     - Tabel daftar produk beserta gambar, kategori, harga Rupiah, dan status ketersediaan.
     - Form Tambah Layanan Baru (`POST /api/layanan`).
     - Form Edit Layanan (`PUT /api/layanan/:id`).
     - Hapus Layanan dengan dialog konfirmasi aman (`DELETE /api/layanan/:id`).
     - Fitur pencarian cepat produk di dashboard.
   - **Manajemen Pesan Pengunjung:**
     - Melihat inbox pesan masuk dari formulir kontak (`GET /api/pesan`).
     - Modal baca detail pesan lengkap beserta kontak pengirim.
     - Hapus pesan pengunjung dengan konfirmasi (`DELETE /api/pesan/:id`).

4. **Arsitektur Backend & Keamanan:**
   - Express.js dengan arsitektur MVC yang rapi.
   - Prisma ORM 6 untuk transaksi database MySQL yang aman dan terhindar dari SQL Injection.
   - Custom Logger Middleware: mencatat method, endpoint, waktu, response status, dan durasi request.
   - Global Error Handler Middleware: menangani error Express dan Prisma tanpa mengekspos stack trace pada production.
   - Validasi data input ketat pada setiap controller.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 kustom, Vanilla JavaScript (ES6+), Bootstrap Icons.
- **Backend:** Node.js, Express.js.
- **Database:** MySQL / MariaDB.
- **ORM:** Prisma ORM (v6.19.3).
- **Environment:** Dotenv.

---

## 📂 Struktur Project

```
company_profile/
├── public/
│   ├── index.html            # Halaman Beranda
│   ├── tentang.html          # Halaman Tentang Kami
│   ├── layanan.html          # Halaman Katalog Layanan & Menu
│   ├── kontak.html           # Halaman Kontak & Reservasi
│   ├── admin.html            # Dashboard Admin & Manajemen
│   ├── css/
│   │   └── style.css         # Stylesheet utama bertema kopi premium
│   ├── js/
│   │   ├── main.js           # Utilitas umum, navbar, format Rupiah, toast
│   │   ├── layanan.js        # Integrasi katalog menu & filter kategori
│   │   ├── kontak.js         # Penanganan formulir kirim pesan
│   │   └── admin.js          # Logika CRUD Layanan & Pesan di Admin
│   └── images/
│       └── logo.svg          # Logo SVG KOPI SENJA
├── src/
│   ├── app.js                # Entry point server Express
│   ├── config/
│   │   └── prisma.js         # Inisialisasi Prisma Client
│   ├── routes/
│   │   ├── layanan_routes.js # Router endpoint /api/layanan
│   │   └── pesan_routes.js   # Router endpoint /api/pesan
│   ├── controllers/
│   │   ├── layanan_controller.js # Logika bisnis CRUD Layanan
│   │   └── pesan_controller.js   # Logika bisnis Pesan masuk
│   └── middleware/
│       ├── logger.js         # Custom HTTP request logger
│       └── error_handler.js  # Global error & 404 handler
├── prisma/
│   └── schema.prisma         # Definisi model database Layanan & Pesan
├── database/
│   └── seed.js               # Script seeding data menu & pesan awal
├── .env.example              # Template variabel lingkungan
├── .env                      # Variabel lingkungan lokal
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Panduan Menjalankan Project di Terminal Fedora Linux

Ikuti langkah-langkah berikut pada Terminal Fedora Linux:

### 1. Prasyarat Sistem
Pastikan Node.js (v18+), npm, dan MariaDB/MySQL telah terinstal di sistem Fedora:

```bash
# Update repository Fedora
sudo dnf update -y

# Instal Node.js dan MariaDB Server (jika belum terpasang)
sudo dnf install -y nodejs npm mariadb-server mariadb

# Jalankan dan aktifkan service MariaDB
sudo systemctl start mariadb
sudo systemctl enable mariadb
```

### 2. Konfigurasi Database MySQL
Masuk ke MariaDB dan buat database bernama `company_profile`:

```bash
# Masuk ke MySQL shell
sudo mysql -u root

# Di dalam MySQL prompt, jalankan:
CREATE DATABASE IF NOT EXISTS company_profile;
GRANT ALL PRIVILEGES ON company_profile.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 3. Clone / Buka Direktori Project
Masuk ke folder project:

```bash
cd /home/abiyyu17/company_profile
```

### 4. Instalasi Dependensi
Instal seluruh package Node.js:

```bash
npm install
```

### 5. Konfigurasi File `.env`
Salin template konfigurasi dan sesuaikan kredensial database Anda:

```bash
cp .env.example .env
```

Contoh konfigurasi `.env`:
```env
PORT=3000
NODE_ENV=development
DATABASE_URL="mysql://root:password@localhost:3306/company_profile"
```

### 6. Sinkronisasi Skema Database & Seeding Data
Jalankan migrasi skema Prisma untuk membuat tabel `layanan` dan `pesan`, lalu masukkan data sampel menu awal:

```bash
# Sinkronkan skema ke MySQL
npx prisma db push

# Masukkan data sampel menu kopi & pesan awal
npm run db:seed
```

### 7. Jalankan Server Aplikasi
Jalankan server Node.js:

```bash
# Mode Production
npm start

# Atau Mode Development (Auto-reload)
npm run dev
```

Server akan aktif dan siap diakses pada:
- **Website Utama:** `http://localhost:3000`
- **Tentang Kami:** `http://localhost:3000/tentang.html`
- **Menu & Layanan:** `http://localhost:3000/layanan.html`
- **Kontak:** `http://localhost:3000/kontak.html`
- **Dashboard Admin:** `http://localhost:3000/admin.html`

---

## 📡 Dokumentasi Endpoint REST API

Semua endpoint dapat diuji menggunakan **Postman**, **Thunder Client**, atau `curl`:

### A. Layanan API (`/api/layanan`)

| Method | Endpoint | Deskripsi | Query / Body Params |
|---|---|---|---|
| **GET** | `/api/layanan` | Mengambil seluruh data menu layanan | `?kategori=...` & `?search=...` |
| **GET** | `/api/layanan/:id` | Mengambil detail 1 layanan berdasarkan ID | Param `:id` |
| **POST** | `/api/layanan` | Menambahkan layanan baru | JSON: `nama`, `deskripsi`, `harga`, `kategori`, `gambar`, `aktif` |
| **PUT** | `/api/layanan/:id` | Memperbarui data layanan | JSON: field yang ingin diupdate |
| **DELETE**| `/api/layanan/:id` | Menghapus layanan dari database | Param `:id` |

### B. Pesan API (`/api/pesan`)

| Method | Endpoint | Deskripsi | Body Params |
|---|---|---|---|
| **POST** | `/api/pesan` | Menyimpan pesan kontak pengunjung | JSON: `nama`, `email`, `telepon`, `subjek`, `pesan` |
| **GET** | `/api/pesan` | Mengambil seluruh pesan untuk admin | - |
| **DELETE**| `/api/pesan/:id` | Menghapus pesan pengunjung | Param `:id` |

### C. Statistik & Health Check

| Method | Endpoint | Deskripsi |
|---|---|---|
| **GET** | `/api/stats` | Ringkasan statistik produk dan pesan untuk dashboard |
| **GET** | `/api/health` | Health check status server |
