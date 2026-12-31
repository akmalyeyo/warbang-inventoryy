const itemService = require('../services/item.service');
const { sendResponse } = require('../utils/response');

const list = async (req, res, next) => {
  try {
    const { search = '', category = '' } = req.query;
    const items = await itemService.listItems({ search, category });
    return sendResponse(res, 200, {
      success: true,
      message: 'Daftar barang berhasil diambil',
      data: items,
      meta: { total: items.length },
    });
  } catch (err) {
    return next(err);
  }
};

const detail = async (req, res, next) => {
  try {
    const item = await itemService.getItem(req.params.id);
    return sendResponse(res, 200, {
      success: true,
      message: 'Detail barang berhasil diambil',
      data: item,
    });
  } catch (err) {
    return next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const item = await itemService.createItem(req.body);
    return sendResponse(res, 201, {
      success: true,
      message: 'Barang berhasil ditambahkan',
      data: item,
    });
  } catch (err) {
    return next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const item = await itemService.updateItem(req.params.id, req.body);
    return sendResponse(res, 200, {
      success: true,
      message: 'Barang berhasil diperbarui',
      data: item,
    });
  } catch (err) {
    return next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const result = await itemService.deleteItem(req.params.id);
    return sendResponse(res, 200, {
      success: true,
      message: 'Barang berhasil dihapus',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
};

const references = async (req, res, next) => {
  try {
    const data = await itemService.getReferences();
    return sendResponse(res, 200, {
      success: true,
      message: 'Referensi kategori dan satuan berhasil diambil',
      data,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { list, detail, create, update, remove, references };
