const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/health.routes');
const authRoutes = require('./routes/auth.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const itemRoutes = require('./routes/item.routes');
const referenceRoutes = require('./routes/reference.routes');
const transactionRoutes = require('./routes/transaction.routes');
const monitoringRoutes = require('./routes/monitoring.routes');
const reportRoutes = require('./routes/report.routes');
const errorHandler = require('./middleware/errorHandler');
const { sendResponse } = require('./utils/response');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/health', healthRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/items', itemRoutes);
app.use('/api/v1/references', referenceRoutes);
app.use('/api/v1/transactions', transactionRoutes);
app.use('/api/v1/monitoring', monitoringRoutes);
app.use('/api/v1/reports', reportRoutes);

app.use((req, res) => {
  return sendResponse(res, 404, {
    success: false,
    message: `Route ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
});

app.use(errorHandler);

module.exports = app;
