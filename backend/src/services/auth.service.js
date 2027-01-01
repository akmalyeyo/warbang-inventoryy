const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authRepository = require('../repositories/auth.repository');

const JWT_SECRET = process.env.JWT_SECRET || 'warbang_dev_secret_change_me';

const verifyDemoOrBcrypt = async (username, password, passwordHash) => {
  if (passwordHash && passwordHash.includes('Placeholder')) {
    return (
      (username === 'owner' && password === 'owner123') ||
      (username === 'admin' && password === 'warbang123') ||
      (username === 'gudang' && password === 'gudang123')
    );
  }
  return bcrypt.compare(password, passwordHash);
};

const login = async (username, password) => {
  if (!username || !password) {
    const err = new Error('Username dan password wajib diisi');
    err.statusCode = 400;
    throw err;
  }

  const user = await authRepository.findByUsername(username);
  if (!user || !user.is_active) {
    const err = new Error('Username atau password salah');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await verifyDemoOrBcrypt(user.username, password, user.password_hash);
  if (!isMatch) {
    const err = new Error('Username atau password salah');
    err.statusCode = 401;
    throw err;
  }

  const payload = {
    id: user.id,
    username: user.username,
    full_name: user.full_name,
    role: user.role,
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
  return { token, user: payload };
};

const forgotPassword = async (username) => {
  if (!username || !username.trim()) {
    const err = new Error('Username wajib diisi');
    err.statusCode = 400;
    throw err;
  }

  const user = await authRepository.findByUsername(username.trim());
  if (!user) {
    const err = new Error('Username tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }

  return { username: user.username };
};

const getProfile = async (userId) => {
  const user = await authRepository.findById(userId);
  if (!user) {
    const err = new Error('User tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }
  return user;
};

module.exports = { login, forgotPassword, getProfile };
