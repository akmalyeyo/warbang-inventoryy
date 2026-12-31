const transactionRepository = require('../repositories/transaction.repository');

const listTransactions = async (filters) => {
  return transactionRepository.findAll(filters);
};

const createTransaction = async (payload, userId) => {
  const { tx_type, item_id, qty, party, tx_date, notes } = payload;

  if (tx_type !== 'Masuk' && tx_type !== 'Keluar') {
    const err = new Error("tx_type harus bernilai 'Masuk' atau 'Keluar'");
    err.statusCode = 400;
    throw err;
  }

  if (!item_id || !qty || Number(qty) <= 0 || !party || !tx_date) {
    const err = new Error('item_id, qty (> 0), party, dan tx_date wajib diisi');
    err.statusCode = 400;
    throw err;
  }

  return transactionRepository.createWithStockUpdate({
    tx_type,
    item_id: Number(item_id),
    qty: Number(qty),
    party: party.trim(),
    tx_date,
    notes: notes ? notes.trim() : '',
    created_by: userId,
  });
};

module.exports = { listTransactions, createTransaction };
