-- ============================================================================
-- Warbang Inventory System - Database Schema & Demo Seed Data (MySQL 8+)
-- ============================================================================
-- Sumber Data: warbang-inventory/src/data.js
-- Catatan: Menghindari reserved keywords SQL (menggunakan min_stock, tx_type, tx_date)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS warbang_inventory
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE warbang_inventory;

-- 1. Tabel Users (Autentikasi & Role Hak Akses)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  role ENUM('Owner', 'Admin', 'Petugas Gudang') NOT NULL DEFAULT 'Petugas Gudang',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabel Categories (Referensi Kategori Barang)
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabel Units (Referensi Satuan Barang)
CREATE TABLE IF NOT EXISTS units (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(30) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Tabel Items (Master Data Barang)
CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sku VARCHAR(30) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(50) NOT NULL,
  unit VARCHAR(30) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  min_stock INT NOT NULL DEFAULT 0,
  price DECIMAL(15, 0) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_items_category (category),
  INDEX idx_items_stock (stock, min_stock)
) ENGINE=InnoDB;

-- 5. Tabel Transactions (Mutasi Barang Masuk & Barang Keluar)
CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tx_type ENUM('Masuk', 'Keluar') NOT NULL,
  item_id INT NOT NULL,
  item_name VARCHAR(120) NOT NULL,
  qty INT NOT NULL,
  party VARCHAR(120) NOT NULL,
  tx_date DATE NOT NULL,
  notes VARCHAR(255) DEFAULT '',
  created_by INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_transactions_item
    FOREIGN KEY (item_id) REFERENCES items(id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_transactions_user
    FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  INDEX idx_tx_type (tx_type),
  INDEX idx_tx_date (tx_date)
) ENGINE=InnoDB;

-- ============================================================================
-- SEED DATA
-- ============================================================================

-- Seed Users (Password demo: warbang123 & gudang123 dalam format bcrypt placeholder)
INSERT INTO users (id, username, password_hash, full_name, role, is_active) VALUES
  (1, 'admin', '$2b$10$demoHashForWarbang123AdminAccountPlaceholder', 'Administrator', 'Admin', 1),
  (2, 'gudang', '$2b$10$demoHashForGudang123PetugasAccountPlaceholder', 'Petugas Gudang', 'Petugas Gudang', 1),
  (3, 'owner', '$2b$10$demoHashForOwner123OwnerAccountPlaceholder', 'Pemilik Toko', 'Owner', 1)
ON DUPLICATE KEY UPDATE
  full_name = VALUES(full_name),
  role = VALUES(role);

-- Seed Categories
INSERT INTO categories (id, name) VALUES
  (1, 'Minuman'),
  (2, 'Makanan'),
  (3, 'Snack'),
  (4, 'Aksesoris')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Seed Units
INSERT INTO units (id, name) VALUES
  (1, 'Pcs'),
  (2, 'Botol'),
  (3, 'Pack'),
  (4, 'Dus'),
  (5, 'Kg')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Seed Items (Sesuai seedItems di src/data.js)
INSERT INTO items (id, sku, name, category, unit, stock, min_stock, price) VALUES
  (1, 'WBG-001', 'Kopi Susu 250ml', 'Minuman', 'Botol', 128, 30, 8000),
  (2, 'WBG-002', 'Air Mineral 600ml', 'Minuman', 'Botol', 18, 25, 4000),
  (3, 'WBG-003', 'Roti Cokelat', 'Makanan', 'Pcs', 64, 20, 6000),
  (4, 'WBG-004', 'Mi Instan Goreng', 'Makanan', 'Pcs', 0, 24, 3500),
  (5, 'WBG-005', 'Keripik Singkong', 'Snack', 'Pack', 42, 15, 7000),
  (6, 'WBG-006', 'Teh Melati 350ml', 'Minuman', 'Botol', 96, 25, 5000)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  category = VALUES(category),
  unit = VALUES(unit),
  stock = VALUES(stock),
  min_stock = VALUES(min_stock),
  price = VALUES(price);

-- Seed Transactions (Sesuai seedTx di src/data.js)
INSERT INTO transactions (id, tx_type, item_id, item_name, qty, party, tx_date, notes, created_by) VALUES
  (1, 'Masuk', 1, 'Kopi Susu 250ml', 40, 'PT Segar Makmur', '2026-11-11', 'Pengadaan stok mingguan', 1),
  (2, 'Keluar', 3, 'Roti Cokelat', 12, 'Penjualan toko', '2026-11-11', 'Penjualan harian etalase', 2),
  (3, 'Masuk', 5, 'Keripik Singkong', 24, 'CV Camilan Jaya', '2026-11-10', 'Restok camilan reguler', 1),
  (4, 'Keluar', 2, 'Air Mineral 600ml', 8, 'Penjualan toko', '2026-11-10', 'Penjualan kasir utama', 2)
ON DUPLICATE KEY UPDATE
  qty = VALUES(qty),
  party = VALUES(party),
  tx_date = VALUES(tx_date),
  notes = VALUES(notes);
