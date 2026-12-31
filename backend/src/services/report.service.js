const reportRepository = require('../repositories/report.repository');
const itemService = require('../services/item.service');

const getInventoryReport = async () => {
  const [byCategory, items] = await Promise.all([
    reportRepository.getInventoryByCategory(),
    itemService.listItems({}),
  ]);

  return {
    summary_by_category: byCategory.map((row) => ({
      category: row.category,
      total_sku: Number(row.total_sku),
      total_units: Number(row.total_units),
      total_value: Number(row.total_value),
    })),
    items,
  };
};

module.exports = { getInventoryReport };
