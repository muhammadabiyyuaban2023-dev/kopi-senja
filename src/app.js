require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');

const logger = require('./middleware/logger');
const { errorHandler, notFoundHandler } = require('./middleware/error_handler');
const layananRoutes = require('./routes/layanan_routes');
const pesanRoutes = require('./routes/pesan_routes');
const prisma = require('./config/prisma');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Static assets
app.use(express.static(path.join(__dirname, '../public')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    app: 'KOPI SENJA Backend API',
    timestamp: new Date().toISOString(),
  });
});

// Admin stats summary endpoint
app.get('/api/stats', async (req, res, next) => {
  try {
    const totalLayanan = await prisma.layanan.count();
    const activeLayanan = await prisma.layanan.count({ where: { aktif: true } });
    const totalPesan = await prisma.pesan.count();

    res.status(200).json({
      success: true,
      data: {
        totalLayanan,
        activeLayanan,
        totalPesan,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Mount API routes
app.use('/api/layanan', layananRoutes);
app.use('/api/pesan', pesanRoutes);

// 404 for unmatched API routes
app.use('/api', notFoundHandler);

// Fallback to 404
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

// Start server
if (require.main === module) {
  const server = app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`☕ KOPI SENJA Server running at http://localhost:${PORT}`);
    console.log(`🌐 Public Web: http://localhost:${PORT}`);
    console.log(`📋 Layanan API: http://localhost:${PORT}/api/layanan`);
    console.log(`✉️  Pesan API:   http://localhost:${PORT}/api/pesan`);
    console.log(`⚙️  Admin Page: http://localhost:${PORT}/admin.html`);
    console.log(`===============================================`);
  });

  const shutdown = async () => {
    console.log('\nShutting down server gracefully...');
    server.close(async () => {
      await prisma.$disconnect();
      console.log('Database disconnected. Process exited.');
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

module.exports = app;
