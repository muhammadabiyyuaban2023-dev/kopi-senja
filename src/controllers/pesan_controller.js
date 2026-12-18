const prisma = require('../config/prisma');

// POST /api/pesan - Menyimpan pesan baru dari formulir kontak
const createPesan = async (req, res, next) => {
  try {
    const { nama, email, telepon, subjek, pesan } = req.body;

    if (!nama || typeof nama !== 'string' || nama.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Nama lengkap wajib diisi.',
      });
    }

    if (!email || typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Format email tidak valid.',
      });
    }

    if (!telepon || typeof telepon !== 'string' || telepon.trim().length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Nomor telepon wajib diisi dan minimal 8 karakter.',
      });
    }

    if (!subjek || typeof subjek !== 'string' || subjek.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Subjek pesan wajib diisi.',
      });
    }

    if (!pesan || typeof pesan !== 'string' || pesan.trim().length < 5) {
      return res.status(400).json({
        success: false,
        message: 'Isi pesan wajib diisi dan minimal 5 karakter.',
      });
    }

    const newPesan = await prisma.pesan.create({
      data: {
        nama: nama.trim(),
        email: email.trim().toLowerCase(),
        telepon: telepon.trim(),
        subjek: subjek.trim(),
        pesan: pesan.trim(),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Pesan Anda berhasil dikirim! Tim KOPI SENJA akan segera merespons.',
      data: newPesan,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/pesan - Mengambil semua pesan untuk admin dashboard
const getAllPesan = async (req, res, next) => {
  try {
    const data = await prisma.pesan.findMany({
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/pesan/:id - Menghapus pesan berdasarkan ID
const deletePesan = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Parameter ID harus berupa angka bulat yang valid.',
      });
    }

    const existing = await prisma.pesan.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Pesan dengan ID ${id} tidak ditemukan.`,
      });
    }

    await prisma.pesan.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: `Pesan dari "${existing.nama}" berhasil dihapus.`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPesan,
  getAllPesan,
  deletePesan,
};
