# Product Requirements Document (PRD) — Backend Warbang Inventory

## 1. Product Vision
Menyediakan layanan REST API yang andal, aman, dan terstruktur untuk **Warbang Inventory System** agar seluruh operasional pencatatan barang, mutasi stok masuk/keluar, monitoring stok minimum, serta pelaporan persediaan Toko Warbang berjalan secara persisten di atas database MySQL 8+.

## 2. Problem Statement
Saat ini aplikasi frontend Warbang Inventory masih berjalan menggunakan state lokal *in-memory* (`src/data.js`). Setiap kali halaman di-refresh, perubahan data hilang. Selain itu, autentikasi dan validasi stok belum memiliki persistensi maupun kontrol transaksi database yang atomik.

## 3. Goals & Non-Goals
### Goals
- Menyediakan REST API `/api/v1/*` yang 100% selaras dengan kontrak data frontend.
- Menjamin integritas stok melalui transaksi SQL (`BEGIN` / `COMMIT` / `ROLLBACK`) sehingga stok tidak pernah menjadi negatif.
- Mendukung autentikasi berbasis **Username + Password** dengan JWT Bearer Token serta Role-Based Access Control (`Admin` dan `Petugas Gudang`).
- Mendukung fitur Lupa Password berbasis `username`.

### Non-Goals
- Integrasi payment gateway atau kasir POS eksternal.
- Multi-gudang / multi-cabang pada fase awal.
- Pengiriman email SMTP nyata untuk fitur lupa password (cukup simulasi/reset terkelola di backend).

## 4. Target Consumer / Actor
1. **Admin**: Akses penuh ke seluruh modul (Dashboard, Data Barang CRUD, Barang Masuk, Barang Keluar, Monitoring Stok, Laporan Persediaan & Ekspor CSV).
2. **Petugas Gudang**: Akses operasional (Dashboard, Data Barang, Barang Masuk, Barang Keluar, Monitoring Stok).

## 5. Database Schema Overview
Mengacu pada `sot_backend/database/demoData.sql`:
- `users`: Menyimpan kredensial login (`username`, `password_hash`, `full_name`, `role`, `is_active`).
- `categories`: Referensi kategori barang (`Minuman`, `Makanan`, `Snack`, `Aksesoris`).
- `units`: Referensi satuan barang (`Pcs`, `Botol`, `Pack`, `Dus`, `Kg`).
- `items`: Master data barang (`sku`, `name`, `category`, `unit`, `stock`, `min_stock`, `price`).
- `transactions`: Riwayat mutasi barang (`tx_type` = `Masuk`/`Keluar`, `item_id`, `item_name`, `qty`, `party`, `tx_date`, `notes`, `created_by`).

## 6. Functional Requirements
- **FR-01 (Health Check)**: `GET /api/v1/health` untuk memverifikasi status server dan koneksi pool MySQL.
- **FR-02 (Auth & Forgot Password)**: Login menggunakan `username` & `password` mengembalikan JWT token, endpoint `/auth/me`, dan endpoint `/auth/forgot-password` berbasis `username`.
- **FR-03 (Dashboard Summary)**: Mengembalikan ringkasan KPI (total SKU, total unit stok, nilai persediaan, stok menipis/habis, serta tren grafik barang masuk vs keluar).
- **FR-04 (Master Data Barang)**: CRUD `items` dengan pencarian SKU/nama, filter kategori, dan validasi SKU unik.
- **FR-05 (Transaksi Barang Masuk & Keluar)**: Mencatat mutasi `Masuk` (menambah `items.stock`) dan `Keluar` (mengurangi `items.stock` dengan validasi stok mencukupi) secara atomik dalam transaksi SQL.
- **FR-06 (Monitoring Stok)**: Menampilkan daftar barang beserta status otomatis (`Aman`, `Menipis`, `Habis`) berdasarkan perbandingan `stock` dan `min_stock`.
- **FR-07 (Laporan Persediaan)**: Ringkasan nilai persediaan per kategori dan data siap ekspor CSV.

## 7. Non-Functional Requirements
- **Keamanan**: Seluruh query SQL wajib menggunakan *parameterized queries* (`?` placeholders) via `mysql2/promise`. Dilarang keras string concatenation pada SQL.
- **Transaksi Atomik**: Operasi mutasi stok wajib menggunakan `connection.beginTransaction()`, `commit()`, dan `rollback()`.
- **Format Respons Seragam**: Semua endpoint mengembalikan envelope `{ success, message, data, meta }`.
- **Error Handling**: Centralized error handler middleware dengan HTTP status code standar (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`).
