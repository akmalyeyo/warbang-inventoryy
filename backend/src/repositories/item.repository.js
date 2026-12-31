const pool = require('../config/db');

const findAll = async ({ search = '', category = '' }) => {
  let sql = 'SELECT id, sku, name, category, unit, stock, min_stock, price, created_at, updated_at FROM items WHERE 1=1';
  const params = [];

  if (search) {
    sql += ' AND (sku LIKE ? OR name LIKE ?)';
    const like = `%${search}%`;
    params.push(like, like);
  }

  if (category && category !== 'Semua Kategori') {
    sql += ' AND category = ?';
    params.push(category);
  }

  sql += ' ORDER BY id ASC';
  const [rows] = await pool.query(sql, params);
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query(
    'SELECT id, sku, name, category, unit, stock, min_stock, price, created_at, updated_at FROM items WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
};

const findBySku = async (sku) => {
  const [rows] = await pool.query('SELECT id, sku FROM items WHERE sku = ? LIMIT 1', [sku]);
  return rows[0] || null;
};

const create = async ({ sku, name, category, unit, stock, min_stock, price }) => {
  const [result] = await pool.query(
    'INSERT INTO items (sku, name, category, unit, stock, min_stock, price) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [sku, name, category, unit, stock, min_stock, price]
  );
  return findById(result.insertId);
};

const update = async (id, { sku, name, category, unit, stock, min_stock, price }) => {
  await pool.query(
    'UPDATE items SET sku = ?, name = ?, category = ?, unit = ?, stock = ?, min_stock = ?, price = ? WHERE id = ?',
    [sku, name, category, unit, stock, min_stock, price, id]
  );
  return findById(id);
};

const remove = async (id) => {
  const [result] = await pool.query('DELETE FROM items WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

const getReferences = async () => {
  const [categories] = await pool.query('SELECT id, name FROM categories ORDER BY id ASC');
  const [units] = await pool.query('SELECT id, name FROM units ORDER BY id ASC');
  return {
    categories: categories.map((c) => c.name),
    units: units.map((u) => u.name),
  };
};

module.exports = { findAll, findById, findBySku, create, update, remove, getReferences };
