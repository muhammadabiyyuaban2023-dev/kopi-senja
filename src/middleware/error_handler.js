const { Prisma } = require('@prisma/client');

const errorHandler = (err, req, res, next) => {
  console.error('[Error caught in middleware]:', err.name || 'Error', err.message);

  const isProduction = process.env.NODE_ENV === 'production';
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Terjadi kesalahan internal pada server.';
  let errors = null;

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case 'P2002':
        statusCode = 409;
        message = 'Terdapat data duplikat pada data yang Anda kirimkan.';
        break;
      case 'P2025':
        statusCode = 404;
        message = 'Data yang diminta tidak ditemukan.';
        break;
      case 'P2003':
        statusCode = 400;
        message = 'Gagal menyimpan relasi data.';
        break;
      default:
        statusCode = 400;
        message = isProduction ? 'Terjadi kesalahan pada query database.' : `Prisma Error: ${err.message}`;
    }
  } else if (err instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400;
    message = 'Format data yang dikirim tidak valid untuk database.';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.message || 'Validasi data gagal.';
    errors = err.errors;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
    ...(!isProduction && { stack: err.stack }),
  });
};

const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
  });
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
