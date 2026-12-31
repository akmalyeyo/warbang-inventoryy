# API Specification — Warbang Inventory (`/api/v1`)

## 1. Standard Response Envelope
Seluruh endpoint mengembalikan format JSON berikut:
```json
{
  "success": true,
  "message": "Pesan deskriptif",
  "data": {},
  "meta": null
}
```

## 2. HTTP Status Codes
- `200 OK`: Permintaan berhasil.
- `201 Created`: Resource baru berhasil dibuat.
- `400 Bad Request`: Validasi gagal atau stok tidak mencukupi.
- `401 Unauthorized`: Token tidak ada / tidak valid / kredensial salah.
- `403 Forbidden`: Role pengguna tidak memiliki hak akses.
- `404 Not Found`: Resource tidak ditemukan.
- `409 Conflict`: Duplikasi data (misal `sku` atau `username` sudah ada).
- `500 Internal Server Error`: Kesalahan tak terduga pada server.

## 3. Authentication
Gunakan header `Authorization: Bearer <token>` untuk seluruh endpoint selain `/health`, `/auth/login`, dan `/auth/forgot-password`.

---

## 4. Endpoints

### A. Health Check
- **GET `/api/v1/health`**
  - **Response `200`**:
    ```json
    {
      "success": true,
      "message": "Service healthy",
      "data": { "status": "ok", "database": "connected" },
      "meta": null
    }
    ```

### B. Auth
- **POST `/api/v1/auth/login`**
  - **Request**:
    ```json
    { "username": "admin", "password": "warbang123" }
    ```
  - **Response `200`**:
    ```json
    {
      "success": true,
      "message": "Login berhasil",
      "data": {
        "token": "eyJhbGciOiJIUzI1NiIs...",
        "user": { "id": 1, "username": "admin", "full_name": "Administrator", "role": "Admin" }
      },
      "meta": null
    }
    ```

- **POST `/api/v1/auth/forgot-password`**
  - **Request**:
    ```json
    { "username": "admin" }
    ```
  - **Response `200`**:
    ```json
    {
      "success": true,
      "message": "Instruksi reset password untuk username admin telah diproses.",
      "data": { "username": "admin" },
      "meta": null
    }
    ```

- **GET `/api/v1/auth/me`** *(Auth Required)*
  - **Response `200`**: Mengembalikan profil user yang sedang login.

### C. Dashboard & Referensi
- **GET `/api/v1/dashboard/summary`** *(Auth Required)*
  - **Response `200`**:
    ```json
    {
      "success": true,
      "message": "Ringkasan dashboard berhasil diambil",
      "data": {
        "total_sku": 6,
        "total_stock_units": 348,
        "total_inventory_value": 2128000,
        "low_stock_count": 1,
        "out_of_stock_count": 1
      },
      "meta": null
    }
    ```

- **GET `/api/v1/references`** *(Auth Required)*
  - **Response `200`**: Mengembalikan daftar `categories` dan `units`.

### D. Master Data Barang (`/api/v1/items`)
- **GET `/api/v1/items?search=&category=`** *(Auth Required)*
  - Mengembalikan daftar barang beserta `status` (`Aman` | `Menipis` | `Habis`).
- **POST `/api/v1/items`** *(Admin & Petugas Gudang)*
  - **Request**:
    ```json
    {
      "sku": "WBG-007",
      "name": "Gula Pasir 1kg",
      "category": "Makanan",
      "unit": "Pack",
      "stock": 20,
      "min_stock": 10,
      "price": 16000
    }
    ```
- **PUT `/api/v1/items/:id`** *(Admin & Petugas Gudang)*
- **DELETE `/api/v1/items/:id`** *(Admin Only)*

### E. Transaksi Barang Masuk & Keluar (`/api/v1/transactions`)
- **GET `/api/v1/transactions?tx_type=Masuk|Keluar`** *(Auth Required)*
- **POST `/api/v1/transactions`** *(Admin & Petugas Gudang)*
  - **Request**:
    ```json
    {
      "tx_type": "Masuk",
      "item_id": 1,
      "qty": 25,
      "party": "PT Segar Makmur",
      "tx_date": "2026-12-18",
      "notes": "Restok mingguan"
    }
    ```
  - **Response `201`**: Mengembalikan detail transaksi dan stok terbaru item.

### F. Monitoring & Laporan
- **GET `/api/v1/monitoring?status=Aman|Menipis|Habis&category=&search=`** *(Auth Required)*
- **GET `/api/v1/reports/inventory`** *(Admin Only)*
  - Mengembalikan agregasi nilai persediaan per kategori dan daftar item untuk ekspor CSV.
