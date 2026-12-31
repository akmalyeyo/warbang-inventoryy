# Execution Prompt — Backend Phase 1: Project Foundation & Database Setup

Gunakan dokumen berikut sebagai Source of Truth:
- `sot_backend/agent.md`
- `sot_backend/docs/prd.md`
- `sot_backend/docs/implementation_plan.md`
- `sot_backend/docs/API_SPECH.md`
- `sot_backend/database/demoData.sql`

## Langkah Eksekusi Phase 1
1. **Inspect**: Periksa struktur workspace saat ini dan pastikan folder `backend/` belum memiliki konflik.
2. **Setup `backend/package.json`**:
   - Inisialisasi project Node.js dengan dependencies: `express`, `mysql2`, `dotenv`, `cors`, `bcryptjs`, `jsonwebtoken`.
   - Tambahkan script `start` dan `dev`.
3. **Setup `backend/.env.example`**:
   - Definisikan `PORT=5000`, `DB_HOST=localhost`, `DB_PORT=3306`, `DB_USER=root`, `DB_PASSWORD=`, `DB_NAME=warbang_inventory`, `JWT_SECRET=change_me`.
4. **Setup Database Pool (`backend/src/config/db.js`)**:
   - Buat pool koneksi menggunakan `mysql2/promise`.
5. **Setup Utilities & Middleware Dasar**:
   - `backend/src/utils/response.js` untuk format `{ success, message, data, meta }`.
   - `backend/src/middleware/errorHandler.js` untuk global error handling.
6. **Setup Health Check**:
   - Buat `GET /api/v1/health` yang menguji `SELECT 1` ke MySQL pool dan mengembalikan status `200 OK`.

## Checklist Verifikasi
- [ ] `npm install` di folder `backend/` berjalan sukses.
- [ ] Server Express berjalan tanpa error syntax.
- [ ] `GET /api/v1/health` mengembalikan `{ success: true, data: { status: "ok", database: "connected" } }`.

## Stop Condition
Setelah Phase 1 selesai dan terverifikasi, **BERHENTI** dan laporkan hasil verifikasi kepada user. Tunggu approval sebelum melanjutkan ke Phase 2 (Auth & Dashboard).
