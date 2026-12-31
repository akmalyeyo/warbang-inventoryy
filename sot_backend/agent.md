# Agent Contract — Backend Warbang Inventory

## 1. Project Identity
- **Nama Proyek**: Warbang Inventory System (Backend REST API)
- **Runtime**: Node.js + Express.js
- **Database**: MySQL 8+ menggunakan driver `mysql2/promise`

## 2. Urutan Prioritas Source of Truth (SOT)
1. `sot_backend/database/demoData.sql` (Skema tabel & nama kolom resmi)
2. `sot_backend/docs/API_SPECH.md` (Kontrak endpoint & format JSON)
3. `sot_backend/docs/prd.md` (Kebutuhan fungsional & non-fungsional)
4. `sot_backend/docs/implementation_plan.md` (Urutan phase & struktur folder)

## 3. Aturan Wajib
- **Parameterized Queries**: Setiap query SQL wajib menggunakan placeholder `?`.
- **Pemisahan Layer**:
  - `routes/` -> hanya routing & middleware.
  - `controllers/` -> hanya membaca `req` dan mengirim `res` menggunakan response envelope.
  - `services/` -> business logic & manajemen transaksi SQL.
  - `repositories/` -> query SQL murni.
- **Phase Gate**: Berhenti setelah menyelesaikan 1 phase, jalankan verifikasi, dan tunggu approval user sebelum lanjut ke phase berikutnya.

## 4. Larangan Keras
- **DILARANG menggunakan ORM** (Sequelize, Prisma, TypeORM, Knex, dll.).
- **DILARANG string concatenation / template literal** untuk menyisipkan nilai input ke dalam query SQL.
- **DILARANG mengembalikan format respons di luar envelope** `{ success, message, data, meta }`.
