const pool = require('../config/db');

const findAll = async ({ tx_type = '' }) => {
  let sql = `
    SELECT id, tx_type, item_id, item_name, qty, party, tx_date, notes, created_by, created_at
    FROM transactions
    WHERE 1=1
  `;
  const params = [];

  if (tx_type === 'Masuk' || tx_type === 'Keluar') {
    sql += ' AND tx_type = ?';
    params.push(tx_type);
  }

  sql += ' ORDER BY tx_date DESC, id DESC';
  const [rows] = await pool.query(sql, params);
  return rows;
};

const createWithStockUpdate = async ({ tx_type, item_id, qty, party, tx_date, notes, created_by }) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [items] = await connection.query(
      'SELECT id, name, stock FROM items WHERE id = ? FOR UPDATE',
      [item_id]
    );
    const item = items[0];
    if (!item) {
      const err = new Error('Barang tidak ditemukan');
      err.statusCode = 404;
      throw err;
    }

    const currentStock = Number(item.stock);
    const delta = Number(qty);

    if (tx_type === 'Keluar' && currentStock < delta) {
      const err = new Error(`Stok tidak mencukupi. Stok tersedia: ${currentStock}`);
      err.statusCode = 400;
      throw err;
    }

    const newStock = tx_type === 'Masuk' ? currentStock + delta : currentStock - delta;

    await connection.query('UPDATE items SET stock = ? WHERE id = ?', [newStock, item_id]);

    const [insertResult] = await connection.query(
      `INSERT INTO transactions (tx_type, item_id, item_name, qty, party, tx_date, notes, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [tx_type, item_id, item.name, delta, party, tx_date, notes || '', created_by || null]
    );

    const [createdRows] = await connection.query(
      'SELECT id, tx_type, item_id, item_name, qty, party, tx_date, notes, created_by, created_at FROM transactions WHERE id = ? LIMIT 1',
      [insertResult.insertId]
    );

    await connection.commit();
    return {
      transaction: createdRows[0],
      updated_stock: newStock,
    };
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
};

module.exports = { findAll, createWithStockUpdate };
