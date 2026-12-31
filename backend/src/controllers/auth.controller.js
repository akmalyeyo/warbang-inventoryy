const authService = require('../services/auth.service');
const { sendResponse } = require('../utils/response');

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const result = await authService.login(username, password);
    return sendResponse(res, 200, {
      success: true,
      message: 'Login berhasil',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { username } = req.body;
    const result = await authService.forgotPassword(username);
    return sendResponse(res, 200, {
      success: true,
      message: `Instruksi reset password untuk username ${result.username} telah diproses.`,
      data: result,
    });
  } catch (err) {
    return next(err);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user.id);
    return sendResponse(res, 200, {
      success: true,
      message: 'Profil pengguna berhasil diambil',
      data: user,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { login, forgotPassword, me };
