const express = require('express');
const pool = require('../config/db');
const { sendResponse } = require('../utils/response');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    await pool.query('SELECT 1');
    return sendResponse(res, 200, {
      success: true,
      message: 'Service healthy',
      data: { status: 'ok', database: 'connected' },
    });
  } catch (err) {
    return sendResponse(res, 503, {
      success: false,
      message: 'Database connection failed',
      data: { status: 'error', database: 'disconnected', detail: err.message },
    });
  }
});

module.exports = router;
