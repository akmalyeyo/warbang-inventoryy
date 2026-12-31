const pool = require('../config/db');

const getSummary = async () => {
  const [rows] = await pool.query(`
    SELECT
      COUNT(*) AS total_sku,
      COALESCE(SUM(stock), 0) AS total_stock_units,
      COALESCE(SUM(stock * price), 0) AS total_inventory_value,
      COALESCE(SUM(CASE WHEN stock > 0 AND stock <= min_stock THEN 1 ELSE 0 END), 0) AS low_stock_count,
      COALESCE(SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END), 0) AS out_of_stock_count
    FROM items
  `);
  return rows[0];
};

module.exports = { getSummary };
