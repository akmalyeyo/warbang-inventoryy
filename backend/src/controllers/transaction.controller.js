const transactionService = require('../services/transaction.service');
const { sendResponse } = require('../utils/response');

const list = async (req, res, next) => {
  try {
    const { tx_type = '' } = req.query;
    const data = await transactionService.listTransactions({ tx_type });
    return sendResponse(res, 200, {
      success: true,
      message: 'Riwayat transaksi berhasil diambil',
      data,
      meta: { total: data.length },
    });
  } catch (err) {
    return next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const result = await transactionService.createTransaction(req.body, req.user.id);
    return sendResponse(res, 201, {
      success: true,
      message: `Transaksi barang ${req.body.tx_type.toLowerCase()} berhasil dicatat`,
      data: result,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { list, create };
