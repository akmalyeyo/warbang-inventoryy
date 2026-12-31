const jwt = require('jsonwebtoken');
const { sendResponse } = require('../utils/response');

const JWT_SECRET = process.env.JWT_SECRET || 'warbang_dev_secret_change_me';

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendResponse(res, 401, {
      success: false,
      message: 'Token autentikasi tidak ditemukan',
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (err) {
    return sendResponse(res, 401, {
      success: false,
      message: 'Token tidak valid atau sudah kedaluwarsa',
    });
  }
};

const authorizeRoles = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return sendResponse(res, 403, {
      success: false,
      message: 'Anda tidak memiliki hak akses untuk fitur ini',
    });
  }
  return next();
};

module.exports = { authenticateJWT, authorizeRoles };
