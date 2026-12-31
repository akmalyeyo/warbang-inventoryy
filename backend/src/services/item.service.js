const itemRepository = require('../repositories/item.repository');

const computeStatus = (item) => {
  if (Number(item.stock) === 0) return 'Habis';
  if (Number(item.stock) <= Number(item.min_stock)) return 'Menipis';
  return 'Aman';
};

const withStatus = (item) => ({
  ...item,
  stock: Number(item.stock),
  min_stock: Number(item.min_stock),
  price: Number(item.price),
  status: computeStatus(item),
});

const listItems = async (filters) => {
  const rows = await itemRepository.findAll(filters);
  return rows.map(withStatus);
};

const getItem = async (id) => {
  const item = await itemRepository.findById(id);
  if (!item) {
    const err = new Error('Barang tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }
  return withStatus(item);
};

const createItem = async (payload) => {
  const { sku, name, category, unit, stock = 0, min_stock = 0, price = 0 } = payload;
  if (!sku || !name || !category || !unit) {
    const err = new Error('SKU, nama, kategori, dan satuan wajib diisi');
    err.statusCode = 400;
    throw err;
  }

  const existing = await itemRepository.findBySku(sku);
  if (existing) {
    const err = new Error(`SKU ${sku} sudah terdaftar`);
    err.statusCode = 409;
    throw err;
  }

  const created = await itemRepository.create({
    sku,
    name,
    category,
    unit,
    stock: Number(stock),
    min_stock: Number(min_stock),
    price: Number(price),
  });
  return withStatus(created);
};

const updateItem = async (id, payload) => {
  const existing = await itemRepository.findById(id);
  if (!existing) {
    const err = new Error('Barang tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }

  const sku = payload.sku ?? existing.sku;
  if (sku !== existing.sku) {
    const duplicate = await itemRepository.findBySku(sku);
    if (duplicate) {
      const err = new Error(`SKU ${sku} sudah digunakan barang lain`);
      err.statusCode = 409;
      throw err;
    }
  }

  const updated = await itemRepository.update(id, {
    sku,
    name: payload.name ?? existing.name,
    category: payload.category ?? existing.category,
    unit: payload.unit ?? existing.unit,
    stock: payload.stock !== undefined ? Number(payload.stock) : existing.stock,
    min_stock: payload.min_stock !== undefined ? Number(payload.min_stock) : existing.min_stock,
    price: payload.price !== undefined ? Number(payload.price) : existing.price,
  });
  return withStatus(updated);
};

const deleteItem = async (id) => {
  const existing = await itemRepository.findById(id);
  if (!existing) {
    const err = new Error('Barang tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }

  try {
    await itemRepository.remove(id);
    return { id: Number(id) };
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      const fkErr = new Error('Barang tidak dapat dihapus karena memiliki riwayat transaksi');
      fkErr.statusCode = 409;
      throw fkErr;
    }
    throw err;
  }
};

const getReferences = async () => itemRepository.getReferences();

module.exports = {
  computeStatus,
  withStatus,
  listItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
  getReferences,
};
