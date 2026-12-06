# Ngekos Yuk: Website Pengelolaan Kos

Ngekos Yuk merupakan website berbasis web yang dirancang untuk membantu pengelolaan usaha kos. Pengunjung dapat melihat informasi kamar dan mengajukan pemesanan tanpa harus memiliki akun. Pemilik dan penghuni memiliki dashboard masing-masing dengan hak akses sesuai perannya.

## Link Hosting

- **Frontend:** `https://ngekos-yuk-project-lab-pemweb-bd.vercel.app/`
- **Backend (API):** `https://adventurous-truth-production-5629d1ea.up.railway.app/api/rooms`

## Teknologi yang Digunakan

- **Frontend:** HTML, CSS, JavaScript, React, Vite, Tailwind CSS
- **Backend:** Node.js dan Express.js
- **Database:** PostgreSQL (Supabase)
- **Pengujian API:** Postman

## Struktur Proyek

```text
ngekos-yuk/
├── database/
│   └── schema.sql
├── backend/
├── frontend/
├── postman/
│   └── ngekos-yuk.postman_collection.json
└── README.md
```

## Fitur Utama

### 1. Pengunjung
- Melihat daftar dan informasi kamar.
- Melihat fasilitas dan harga kamar.
- Mengajukan pemesanan kamar tanpa login.

### 2. Pemilik
- Melihat ringkasan informasi kos melalui dashboard.
- Mengelola data kamar (tambah, tampil, ubah, dan hapus).
- Mengelola pemesanan kamar.
- Mengelola data penghuni.
- Membuat dan mengelola tagihan bulanan.
- Memverifikasi pembayaran penghuni.
- Mengelola keluhan penghuni.
- Melihat laporan pemasukan dan analitik.

### 3. Penghuni
- Melihat informasi kamar yang ditempati.
- Melihat tagihan bulanan.
- Melakukan pembayaran dan mengunggah bukti pembayaran.
- Melihat riwayat pembayaran.
- Mengajukan keluhan.
- Mengelola profil.

## Akun Uji

Akun berikut dapat digunakan untuk mencoba fitur website:

| Peran | Email | Kata Sandi |
|---|---|---|
| Pemilik | `ownerku1@gmail.com` | `owner123` |
| Penghuni | `budisantosoo@gmail.com` | `tenant123` |
| Penghuni lain | `siti.nur@mail.com`, `ahmad.fauzi@mail.com`, dan lainnya | `tenant123` |

Akun tersebut merupakan akun dummy untuk keperluan demonstrasi dan pengujian.

## Data Dummy

Data awal yang tersedia dalam database meliputi:
- 1 akun pemilik.
- 10 data penghuni.
- 12 data kamar.
- 50 data pemesanan.
- 23 data tagihan periode Oktober–Desember 2026.
- Data pembayaran beserta bukti pembayaran.
- 6 data keluhan.

**Kategori dan harga kamar:**

| Tipe Kamar | Harga Sewa |
|---|---:|
| Standar | Rp1.000.000 |
| Deluxe | Rp1.500.000 |
| Premium | Rp2.000.000 |

## Sistem Pembayaran

Website menyediakan tiga metode pembayaran:
- Transfer Bank.
- QRIS.
- Tunai.

Ketentuan pembayaran:
- Pembayaran diverifikasi secara manual oleh pemilik.
- Penghuni harus membayar tagihan secara berurutan mulai dari bulan terlama.
- Bukti pembayaran dapat berupa gambar atau PDF dengan ukuran maksimal 5 MB.
- Bukti pembayaran disimpan di folder `backend/uploads/`.
- Akses bukti pembayaran dibatasi untuk pemilik dan penghuni yang bersangkutan.

Informasi rekening dan gambar QRIS diatur melalui konstanta `INFO_PEMBAYARAN` pada `frontend/src/pages/Tenant.jsx`. Gambar QRIS tersedia di `frontend/public/images/`.

**Catatan penyimpanan:** Pada layanan hosting yang menggunakan penyimpanan sementara, file bukti pembayaran dapat hilang ketika aplikasi di-deploy ulang. Untuk penggunaan jangka panjang, diperlukan penyimpanan file permanen.

## Integrasi API

Aplikasi menggunakan REST API untuk menghubungkan frontend dengan backend. Backend menggunakan Express.js untuk memproses permintaan, sedangkan PostgreSQL pada Supabase digunakan untuk menyimpan data.

Pengujian API dapat dilakukan menggunakan Postman melalui koleksi:

`postman/ngekos-yuk.postman_collection.json`

**Endpoint utama:**

| Akses | Endpoint | Fungsi |
|---|---|---|
| Publik | `GET /api/rooms` | Menampilkan daftar kamar |
| Publik | `POST /api/bookings` | Mengajukan pemesanan |
| Publik | `/api/auth/register` | Registrasi akun |
| Publik | `/api/auth/login` | Login |
| Pemilik | `/api/owner/rooms` | Pengelolaan kamar |
| Pemilik | `/api/owner/bookings` | Pengelolaan pemesanan |
| Pemilik | `/api/owner/tenants` | Pengelolaan penghuni |
| Pemilik | `/api/owner/invoices` | Pengelolaan tagihan |
| Pemilik | `/api/owner/payments` | Verifikasi pembayaran |
| Pemilik | `/api/owner/complaints` | Pengelolaan keluhan |
| Pemilik | `/api/owner/reports/*` | Laporan |
| Pemilik | `/api/owner/analytics` | Analitik |
| Penghuni | `/api/tenant/dashboard` | Dashboard penghuni |
| Penghuni | `/api/tenant/room` | Informasi kamar |
| Penghuni | `/api/tenant/invoices` | Informasi tagihan |
| Penghuni | `/api/tenant/payments` | Pembayaran |
| Penghuni | `/api/tenant/complaints` | Keluhan |
| Penghuni | `/api/tenant/profile` | Profil |
| Terbatas | `GET /api/bukti/:file` | Akses bukti pembayaran |

Daftar endpoint dan request selengkapnya tersedia pada koleksi Postman.

## Keamanan Sistem

- Password pengguna disimpan dalam bentuk hash.
- Autentikasi menggunakan JSON Web Token (JWT).
- Hak akses pengguna dibatasi berdasarkan peran, yaitu pemilik dan penghuni.
- Endpoint tertentu hanya dapat diakses oleh pengguna yang memiliki autentikasi dan izin sesuai.
- Akses bukti pembayaran dibatasi untuk pemilik dan penghuni terkait.
- File konfigurasi rahasia seperti `.env` tidak disertakan dalam repository GitHub. Gunakan `.env.example` sebagai template konfigurasi.

## Ketentuan Sistem

- Biaya listrik dan air sudah termasuk dalam harga sewa kamar.
- Total tagihan mengikuti harga sewa kamar.
- Pemesanan kamar dapat dilakukan oleh pengunjung tanpa login.
- Pengelolaan data pemilik dan penghuni dilakukan melalui dashboard masing-masing.
- Data dummy digunakan untuk keperluan demonstrasi dan pengujian.
