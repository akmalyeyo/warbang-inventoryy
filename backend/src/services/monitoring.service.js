const itemService = require('../services/item.service');

const getMonitoring = async ({ search = '', category = '', status = '' }) => {
  const items = await itemService.listItems({ search, category });
  if (status && status !== 'Semua Status') {
    return items.filter((item) => item.status === status);
  }
  return items;
};

module.exports = { getMonitoring };
