# 🏭 Teaching Factory – Sistem Pengelolaan Produk Multi-Tenant pada SMK

Teaching Factory (TEFA) merupakan aplikasi berbasis web yang dikembangkan sebagai **Tugas Akhir Program Studi Teknologi Rekayasa Perangkat Lunak, Politeknik Negeri Banyuwangi** dengan judul **Rancang Bangun Sistem Pengelolaan Produk Multi-Tenant pada Sekolah Menengah Kejuruan**.

Sistem ini mengelola **produk** dan **jasa** hasil Teaching Factory di Sekolah Menengah Kejuruan (SMK) dalam satu platform bersama (**multi-tenant**). Setiap SMK dapat mengelola datanya sendiri tanpa pembuatan domain atau deployment baru. Sistem juga dilengkapi fitur **marketplace** yang terhubung dengan **Midtrans** (pembayaran) dan **RajaOngkir** (ongkos kirim dan pelacakan resi), serta **laporan keuangan** yang terbentuk otomatis dari data penjualan sesuai siklus akuntansi.

---

# ✨ Gambaran Sistem

Sistem sebelumnya (tefahub.com) masih bersifat single-tenant dan hanya berfungsi sebagai katalog. Pembelian diarahkan ke e-commerce eksternal, sedangkan pencatatan keuangan dilakukan manual menggunakan spreadsheet. Sistem ini dibangun untuk menyelesaikan masalah tersebut.

TEFA memiliki empat jenis pengguna, yaitu **Super Admin**, **Admin SMK**, **Admin Jurusan**, dan **Pelanggan**.

- **Super Admin** mengelola akun dan pengajuan mitra SMK, konten halaman tentang TEFA, kontak masuk, serta penarikan saldo.
- **Admin SMK** mengelola akun Admin Jurusan, memvalidasi dan mempublikasikan produk/jasa, serta melihat dan mengunduh laporan keuangan seluruh jurusan.
- **Admin Jurusan** mengelola produk, jasa, galeri, pesanan, pengiriman, refund, dan laporan keuangan jurusannya.
- **Pelanggan** mencari produk/jasa, memesan, membayar, melacak pesanan, serta memberikan ulasan.

**Konsep multi-tenant** diterapkan melalui:

1. Relasi tabel **SMK → Jurusan → Produk** sehingga data setiap SMK tetap terpisah.
2. Pembatasan akses berbasis **slug SMK** pada sesi pengguna.
3. Alur **pengajuan mitra** SMK yang diverifikasi **OTP** dan disetujui Super Admin.

**Integrasi penjualan dengan laporan keuangan** diterapkan melalui relasi tabel **Order**, **Order_Detail**, dan **Transaksi**. Jurnal terbentuk otomatis dan laporan disajikan mulai dari Jurnal Umum hingga Arus Kas.

---

# 🚀 Fitur Sistem

## Super Admin

- Login dan Dashboard Super Admin (statistik jumlah SMK dan akun terdaftar)
- Manajemen Akun (ubah role, nonaktifkan akun SMK, lihat detail SMK)
- Verifikasi Pengajuan Mitra SMK
- Pengelolaan Konten Tentang TEFA
- Melihat Kontak Masuk (tandai dibaca dan hapus)
- Pengelolaan Penarikan Saldo
- Kelola Profil

---

## Admin SMK

- Dashboard (jumlah jurusan, produk, jasa, statistik penjualan per jurusan dan per bulan)
- Manajemen Akun Admin Jurusan (tambah, verifikasi, aktivasi)
- Validasi dan Publikasi Produk
- Validasi dan Publikasi Jasa
- Laporan Keuangan Gabungan Seluruh Jurusan (hanya lihat)
- Unduh Laporan Keuangan dalam Format PDF dan Excel
- Kelola Profil SMK

---

## Admin Jurusan

- Dashboard (total produk, jasa, pesanan, pendapatan per bulan)
- Manajemen Produk dan Jasa (tambah, ubah, hapus, varian harga)
- Manajemen Galeri Kegiatan Produksi
- Manajemen Pesanan (verifikasi pembayaran, konfirmasi pesanan)
- Manajemen Pengiriman (aktivasi kurir, input resi, update status)
- Penanganan Komplain dan Refund (setujui atau tolak)
- Laporan Keuangan sesuai Siklus Akuntansi
  - Jurnal Umum
  - Buku Besar
  - Neraca Saldo
  - Jurnal Penyesuaian
  - Neraca Saldo Disesuaikan
  - Laba Rugi
  - Perubahan Ekuitas
  - Neraca
  - Arus Kas
- Kelola Profil Jurusan

---

## Pelanggan

- Register dan Login (verifikasi OTP melalui email, login dengan Google)
- Pencarian dan Filter Produk, Jasa, serta SMK
- Detail Produk dan Jasa (ulasan dan rating)
- Favorit
- Keranjang dan Checkout
- Manajemen Alamat dengan Peta
- Cek Ongkos Kirim dan Pilih Kurir
- Pembayaran melalui Midtrans
- Pemesanan Jasa dengan Form Kebutuhan
- Melihat Status, Riwayat, dan Tracking Pesanan
- Konfirmasi Pesanan Diterima
- Rating dan Review
- Pengajuan Komplain dan Refund dengan Upload Bukti
- Unduh Invoice dalam Format PDF

---

# 🛠️ Teknologi yang Digunakan

| Kategori                | Teknologi                                                        |
| ----------------------- | ---------------------------------------------------------------- |
| Framework dan Bahasa    | Next.js 16 (App Router dan API Routes), React 19, TypeScript     |
| Antarmuka               | Tailwind CSS 4, shadcn/ui (Radix UI), Recharts, Leaflet, Sonner, SweetAlert2 |
| Basis Data              | PostgreSQL, Prisma ORM 7                                         |
| Autentikasi dan Validasi| NextAuth.js (Credentials dan Google), bcryptjs, Zod, React Hook Form |
| Layanan Terintegrasi    | Midtrans, RajaOngkir (Komerce), Cloudinary, Nodemailer (SMTP) / Resend |
| Laporan                 | @react-pdf/renderer (PDF), ExcelJS (Excel)                       |
| Pengujian               | Vitest, React Testing Library                                    |
| Deployment              | Docker, OpenNext dan Wrangler (konfigurasi Cloudflare)           |

---

# 📋 Prasyarat

Sebelum melakukan instalasi, pastikan sistem sudah memiliki:

- Node.js 22 atau lebih baru
- npm
- PostgreSQL 14 atau lebih baru
- Git

Layanan pihak ketiga yang dibutuhkan:

- Akun Midtrans (Sandbox) untuk pembayaran
- API Key RajaOngkir (Komerce) untuk ongkos kirim dan tracking resi
- Akun Cloudinary untuk penyimpanan gambar
- Akun SMTP atau Resend untuk pengiriman email OTP
- Google OAuth Client (opsional, untuk login Google)

---

# 📥 Instalasi

## 1. Clone Repository

```bash
git clone <URL-REPOSITORY>
cd teaching_factory_project
```

## 2. Install Dependency

```bash
npm install
```

## 3. Buat Database PostgreSQL

Masuk ke PostgreSQL.

```bash
psql -U postgres
```

Buat database baru.

```sql
CREATE DATABASE teaching_factory;
```

Keluar dari psql.

```sql
\q
```

> Jika menggunakan pgAdmin atau DBeaver, cukup buat database kosong bernama `teaching_factory` melalui antarmuka tersebut.

## 4. Buat File Environment

Buat file `.env` pada root proyek, lalu isi sesuai konfigurasi berikut.

```ini
# Database
DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/teaching_factory"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="isi-dengan-string-acak"

# Login Google (opsional)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

# Midtrans
MIDTRANS_SERVER_KEY=""
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=""
MIDTRANS_IS_PRODUCTION="false"
NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION="false"

# RajaOngkir (Komerce)
RAJAONGKIR_API_KEY=""

# Cloudinary
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""

# Email (pilih SMTP atau Resend)
MAIL_PROVIDER="smtp"
EMAIL_FROM=""
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASS=""
RESEND_API_KEY=""

# Akun Super Admin awal (seed)
SEED_SUPERADMIN_EMAIL="superadmin@gmail.com"
SEED_SUPERADMIN_PASSWORD="ganti-password-ini"

# Opsional
CRON_SECRET=""
CLEANUP_INTERVAL_MINUTES="60"
UNVERIFIED_MAX_AGE_HOURS=""
```

Sesuaikan `PASSWORD` pada `DATABASE_URL` dengan password PostgreSQL lokal Anda.

Untuk membuat nilai acak pada `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

## 5. Generate Prisma Client

```bash
npx prisma generate
```

Prisma Client akan dibuat pada folder `generated/prisma`. Folder ini tidak ikut di repository sehingga perintah ini wajib dijalankan setelah `npm install`.

## 6. Buat Tabel Database

```bash
npx prisma db push
```

Perintah ini membuat seluruh tabel sesuai `prisma/schema.prisma` pada database `teaching_factory`.

> **Catatan:** Gunakan `db push` untuk database baru. Folder `prisma/migrations` belum memuat seluruh tabel pada skema terbaru (misalnya tabel varian, jurnal manual, dan pengajuan mitra), sehingga `prisma migrate deploy` pada database kosong menghasilkan tabel yang tidak lengkap.

## 7. Isi Data Awal (Seed)

```bash
npx prisma db seed
```

Seed membuat akun **Super Admin** dengan email dan password dari `SEED_SUPERADMIN_EMAIL` dan `SEED_SUPERADMIN_PASSWORD`.

## 8. Jalankan Aplikasi

```bash
npm run dev
```

Aplikasi dapat diakses melalui:

```
http://localhost:3000
```

## 9. Lihat Isi Database (Opsional)

```bash
npx prisma studio
```

Prisma Studio dapat diakses melalui `http://localhost:5555`.

---

# 🔐 Akun Awal

Setelah seed dijalankan, login sebagai Super Admin menggunakan email dan password dari `SEED_SUPERADMIN_EMAIL` dan `SEED_SUPERADMIN_PASSWORD`.

Akun Admin SMK dibuat melalui alur **pengajuan mitra** (registrasi SMK, verifikasi OTP, persetujuan Super Admin). Akun Admin Jurusan dibuat oleh Admin SMK dari dashboard.

> **Catatan:** Pada mode produksi, `SEED_SUPERADMIN_PASSWORD` wajib diisi. Password bawaan tidak diizinkan.

---

# 💳 Pengujian Pembayaran dan Ongkir

- Gunakan **Midtrans Sandbox** dengan `MIDTRANS_IS_PRODUCTION="false"`.
- Midtrans mengirim notifikasi pembayaran ke `/api/midtrans/notification`. Saat berjalan di localhost, URL ini harus bisa diakses dari internet. Gunakan tunnel seperti **cloudflared** atau **ngrok**, lalu daftarkan URL-nya pada pengaturan *Payment Notification URL* di dashboard Midtrans.
- Ongkos kirim dan tracking resi memakai RajaOngkir (Komerce). API key disimpan di server dan hanya dipanggil melalui route `/api/ongkir/*`.

---

# 🐳 Menjalankan dengan Docker

Pastikan file `.env` sudah dibuat, lalu jalankan:

```bash
docker build -t teaching-factory .
docker run -p 3000:3000 --env-file .env teaching-factory
```

Jika PostgreSQL berjalan di komputer yang sama, gunakan `host.docker.internal` sebagai host pada `DATABASE_URL` agar container dapat mengakses database.

---

# 🧪 Pengujian

Menjalankan unit test.

```bash
npm run test
```

Menjalankan lint.

```bash
npm run lint
```

---

# 🔧 Perintah yang Sering Digunakan

| Perintah                   | Fungsi                                          |
| -------------------------- | ----------------------------------------------- |
| `npm run dev`              | Menjalankan mode development                    |
| `npm run build`            | Build untuk production                          |
| `npm run start`            | Menjalankan hasil build                         |
| `npx prisma generate`      | Membuat ulang Prisma Client                     |
| `npx prisma db push`       | Menyinkronkan skema ke database                 |
| `npx prisma db seed`       | Mengisi data awal (Super Admin)                 |
| `npx prisma studio`        | Membuka antarmuka untuk melihat isi database    |
| `npx prisma validate`      | Memeriksa kesalahan pada `schema.prisma`        |

---

# 🌐 Deployment

Untuk production, pastikan konfigurasi `.env` menggunakan:

```ini
NODE_ENV=production
NEXTAUTH_URL="https://domain-anda.com"
MIDTRANS_IS_PRODUCTION="true"
NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION="true"
SEED_SUPERADMIN_PASSWORD="password-yang-kuat"
```

Gunakan **Server Key** dan **Client Key** Midtrans mode production, serta database PostgreSQL production yang terpisah dari database development.

Aplikasi dapat dijalankan pada VPS menggunakan `npm run build` dan `npm run start` (atau Docker). Repository juga menyertakan konfigurasi `wrangler.jsonc` dan `open-next.config.ts` untuk deployment ke Cloudflare.

---

# 🔒 Keamanan

- Jangan commit file `.env` ke repository. File `.env*` sudah masuk `.gitignore`.
- Jangan memasukkan password database, API key, Server Key Midtrans, `NEXTAUTH_SECRET`, atau credential lainnya ke repository publik.
- Ganti password Super Admin bawaan setelah login pertama.
- Folder `public/uploads/` tidak ikut di repository. Gambar yang diunggah disimpan melalui Cloudinary.

---

# 📈 Evaluasi Sistem

Evaluasi sistem dilakukan menggunakan:

- Black Box Testing
- Unit Testing
- User Acceptance Testing (UAT) dengan skala Likert

Hasil pengujian:

| Pengujian         | Hasil                          |
| ----------------- | ------------------------------ |
| Black Box Testing | 52 skenario, seluruhnya Sesuai |
| Unit Testing      | 64 skenario, seluruhnya Sesuai |

Hasil UAT:

| Pengguna      | Tingkat Penerimaan | Kategori    |
| ------------- | ------------------ | ----------- |
| Super Admin   | 92,2%              | Sangat Baik |
| Admin SMK     | 90,4%              | Sangat Baik |
| Admin Jurusan | 92,0%              | Sangat Baik |
| Pelanggan     | 87,7%              | Sangat Baik |

---

# 📂 Struktur Repository

```
teaching_factory_project
│
├── README.md
├── Dockerfile
├── package.json
├── next.config.ts
├── prisma.config.ts
├── wrangler.jsonc
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── public/
│
├── scripts/
│
└── src/
    ├── app/
    │   ├── (guestSelection)/     # Halaman publik dan pelanggan
    │   ├── auth/                 # Login, register, OTP
    │   ├── dashboard/
    │   │   ├── superAdmin/
    │   │   ├── adminSMK/[smkSlug]/
    │   │   └── adminJurusan/[smkSlug]/[jurusanSlug]/
    │   └── api/                  # API Routes
    ├── components/
    ├── lib/
    │   ├── akuntansi/            # Mesin jurnal dan laporan keuangan
    │   ├── midtrans/
    │   ├── ongkir/
    │   ├── pdf/
    │   ├── upload/
    │   └── jobs/
    └── types/
```

---

# 🧯 Troubleshooting

**`Cannot find module '@/generated/prisma/client'`**
Prisma Client belum dibuat. Jalankan `npx prisma generate`.

**`Can't reach database server` atau `ECONNREFUSED`**
PostgreSQL belum berjalan, atau `DATABASE_URL` salah (host, port, user, password, nama database).

**`relation "..." does not exist`**
Tabel belum dibuat. Jalankan `npx prisma db push`.

**Pembayaran sukses di Midtrans tetapi status pesanan belum berubah**
Notifikasi Midtrans belum sampai ke aplikasi. Pastikan *Payment Notification URL* mengarah ke URL publik (tunnel) yang menuju `/api/midtrans/notification`.

**Email OTP tidak terkirim**
Periksa `MAIL_PROVIDER` serta kredensial SMTP atau `RESEND_API_KEY`.

---

# 👨‍💻 Pengembang

| Informasi         | Detail                                          |
| ----------------- | ----------------------------------------------- |
| **Nama**          | Moh. Kosim                                      |
| **NIM**           | 362258302007                                    |
| **Program Studi** | Teknologi Rekayasa Perangkat Lunak              |
| **Institusi**     | Politeknik Negeri Banyuwangi                    |
| **Email**         | mohkosim8014@gmail.com                          |
| **GitHub**        | https://github.com/Mohkosim                     |

---

# 📄 Lisensi

Repository ini dikembangkan sebagai bagian dari penelitian **Tugas Akhir Program Studi Teknologi Rekayasa Perangkat Lunak, Politeknik Negeri Banyuwangi** dan digunakan untuk keperluan akademik.

Apabila source code ini digunakan sebagai referensi penelitian atau pengembangan lebih lanjut, harap mencantumkan sumber sesuai dengan etika akademik.