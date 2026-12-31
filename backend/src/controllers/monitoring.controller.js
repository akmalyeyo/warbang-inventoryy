const monitoringService = require('../services/monitoring.service');
const { sendResponse } = require('../utils/response');

const list = async (req, res, next) => {
  try {
    const { search = '', category = '', status = '' } = req.query;
    const data = await monitoringService.getMonitoring({ search, category, status });
    return sendResponse(res, 200, {
      success: true,
      message: 'Data monitoring stok berhasil diambil',
      data,
      meta: { total: data.length },
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { list };
