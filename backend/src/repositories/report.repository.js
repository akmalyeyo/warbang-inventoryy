const pool = require('../config/db');

const getInventoryByCategory = async () => {
  const [rows] = await pool.query(`
    SELECT
      category,
      COUNT(*) AS total_sku,
      COALESCE(SUM(stock), 0) AS total_units,
      COALESCE(SUM(stock * price), 0) AS total_value
    FROM items
    GROUP BY category
    ORDER BY total_value DESC
  `);
  return rows;
};

module.exports = { getInventoryByCategory };
