const dashboardService = require('../services/dashboard.service');
const { sendResponse } = require('../utils/response');

const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getSummary();
    return sendResponse(res, 200, {
      success: true,
      message: 'Ringkasan dashboard berhasil diambil',
      data: summary,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { getSummary };
