const reportService = require('../services/report.service');
const { sendResponse } = require('../utils/response');

const inventory = async (req, res, next) => {
  try {
    const data = await reportService.getInventoryReport();
    return sendResponse(res, 200, {
      success: true,
      message: 'Laporan persediaan berhasil diambil',
      data,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { inventory };
