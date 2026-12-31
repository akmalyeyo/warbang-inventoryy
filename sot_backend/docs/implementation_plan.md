# Implementation Plan — Backend Warbang Inventory

## Arsitektur Folder Modular
```text
backend/
├── src/
│   ├── config/          # Konfigurasi env & mysql2/promise connection pool
│   ├── middleware/      # Auth JWT, Role guard, Error handler, Request validator
│   ├── repositories/    # Query SQL murni (parameterized) ke MySQL
│   ├── services/        # Business logic, transaksi SQL, kalkulasi status/laporan
│   ├── controllers/     # Parsing req/res & memanggil service
│   ├── routes/          # Definisi endpoint /api/v1/*
│   ├── utils/           # Response envelope helper, logger, custom error
│   └── app.js           # Inisialisasi Express & mounting routes
├── .env.example
├── package.json
└── server.js            # Entry point server
```

## Rencana Implementasi Phase-Gated

### Phase 0: Source of Truth (SOT) Approval
- Membuat `demoData.sql`, `prd.md`, `implementation_plan.md`, `API_SPECH.md`, `agent.md`, dan `EXECUTION_PROMPT_BACKEND_PHASE_1.md`.
- **Gate**: Menunggu approval user sebelum menulis kode backend.

### Phase 1: Project Foundation & Database Setup
- Inisialisasi `package.json` (Express, `mysql2`, `dotenv`, `cors`, `bcryptjs`, `jsonwebtoken`).
- Setup `config/db.js` dengan `mysql2/promise` pool.
- Setup `utils/response.js` dan `middleware/errorHandler.js`.
- Implementasi `GET /api/v1/health`.
- **Gate**: Verifikasi koneksi DB & `/api/v1/health` mengembalikan `200 OK`, lalu berhenti menunggu approval.

### Phase 2: Authentication & Dashboard Summary
- Implementasi `POST /api/v1/auth/login`, `POST /api/v1/auth/forgot-password`, dan `GET /api/v1/auth/me`.
- Implementasi middleware `authenticateJWT` dan `authorizeRoles`.
- Implementasi `GET /api/v1/dashboard/summary`.
- **Gate**: Verifikasi login `admin` & `gudang`, token JWT, serta dashboard summary.

### Phase 3: Master Data Barang & Referensi
- Implementasi CRUD `/api/v1/items` (`GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`).
- Implementasi `GET /api/v1/references` (daftar `categories` dan `units`).
- **Gate**: Verifikasi seluruh operasi CRUD dan validasi SKU unik.

### Phase 4: Transaksi Barang Masuk/Keluar, Monitoring & Laporan
- Implementasi `GET /api/v1/transactions` dan `POST /api/v1/transactions` dengan transaksi SQL atomik (`FOR UPDATE` pada row item).
- Implementasi `GET /api/v1/monitoring` (filter status `Aman`, `Menipis`, `Habis`).
- Implementasi `GET /api/v1/reports/inventory`.
- **Gate**: Verifikasi stok bertambah/berkurang akurat dan stok minus ditolak (`400`).

### Phase 5: Final Verification & Integrasi Frontend
- Uji end-to-end seluruh endpoint terhadap `demoData.sql`.
- Dokumentasi panduan koneksi frontend ke `http://localhost:5000/api/v1`.
