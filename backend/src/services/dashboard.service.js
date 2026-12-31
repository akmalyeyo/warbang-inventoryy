const dashboardRepository = require('../repositories/dashboard.repository');

const getSummary = async () => {
  const row = await dashboardRepository.getSummary();
  return {
    total_sku: Number(row.total_sku),
    total_stock_units: Number(row.total_stock_units),
    total_inventory_value: Number(row.total_inventory_value),
    low_stock_count: Number(row.low_stock_count),
    out_of_stock_count: Number(row.out_of_stock_count),
  };
};

module.exports = { getSummary };
