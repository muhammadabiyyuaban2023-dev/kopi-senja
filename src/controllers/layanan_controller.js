const prisma = require('../config/prisma');

// GET /api/layanan - Ambil semua layanan/produk
const getAllLayanan = async (req, res, next) => {
  try {
    const { kategori, aktif, search } = req.query;
    const where = {};

    if (kategori && kategori.trim() !== '' && kategori !== 'all') {
      where.kategori = kategori;
    }

    if (aktif !== undefined) {
      where.aktif = aktif === 'true' || aktif === '1';
    }

    if (search && search.trim() !== '') {
      where.OR = [
        { nama: { contains: search } },
        { deskripsi: { contains: search } },
      ];
    }

    const data = await prisma.layanan.findMany({
      where,
      orderBy: { id: 'desc' },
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

// GET /api/layanan/:id - Detail layanan
const getLayananById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Parameter ID harus berupa angka bulat yang valid.',
      });
    }

    const item = await prisma.layanan.findUnique({
      where: { id },
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Layanan dengan ID ${id} tidak ditemukan.`,
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/layanan - Tambah layanan baru
const createLayanan = async (req, res, next) => {
  try {
    const { nama, deskripsi, harga, kategori, gambar, aktif } = req.body;

    if (!nama || typeof nama !== 'string' || nama.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Nama layanan wajib diisi.',
      });
    }

    if (!deskripsi || typeof deskripsi !== 'string' || deskripsi.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Deskripsi layanan wajib diisi.',
      });
    }

    const parsedHarga = parseFloat(harga);
    if (isNaN(parsedHarga) || parsedHarga < 0) {
      return res.status(400).json({
        success: false,
        message: 'Harga layanan harus berupa angka positif yang valid.',
      });
    }

    if (!kategori || typeof kategori !== 'string' || kategori.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Kategori layanan wajib diisi.',
      });
    }

    const newLayanan = await prisma.layanan.create({
      data: {
        nama: nama.trim(),
        deskripsi: deskripsi.trim(),
        harga: parsedHarga,
        kategori: kategori.trim(),
        gambar: gambar && typeof gambar === 'string' && gambar.trim() !== '' ? gambar.trim() : null,
        aktif: aktif !== undefined ? Boolean(aktif) : true,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Layanan baru berhasil ditambahkan.',
      data: newLayanan,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/layanan/:id - Update data layanan
const updateLayanan = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Parameter ID harus berupa angka bulat yang valid.',
      });
    }

    const existing = await prisma.layanan.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Layanan dengan ID ${id} tidak ditemukan.`,
      });
    }

    const { nama, deskripsi, harga, kategori, gambar, aktif } = req.body;
    const updateData = {};

    if (nama !== undefined) {
      if (typeof nama !== 'string' || nama.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Nama layanan tidak boleh kosong.',
        });
      }
      updateData.nama = nama.trim();
    }

    if (deskripsi !== undefined) {
      if (typeof deskripsi !== 'string' || deskripsi.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Deskripsi layanan tidak boleh kosong.',
        });
      }
      updateData.deskripsi = deskripsi.trim();
    }

    if (harga !== undefined) {
      const parsedHarga = parseFloat(harga);
      if (isNaN(parsedHarga) || parsedHarga < 0) {
        return res.status(400).json({
          success: false,
          message: 'Harga layanan harus berupa angka positif yang valid.',
        });
      }
      updateData.harga = parsedHarga;
    }

    if (kategori !== undefined) {
      if (typeof kategori !== 'string' || kategori.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Kategori layanan tidak boleh kosong.',
        });
      }
      updateData.kategori = kategori.trim();
    }

    if (gambar !== undefined) {
      updateData.gambar = gambar && typeof gambar === 'string' && gambar.trim() !== '' ? gambar.trim() : null;
    }

    if (aktif !== undefined) {
      updateData.aktif = Boolean(aktif);
    }

    const updated = await prisma.layanan.update({
      where: { id },
      data: updateData,
    });

    res.status(200).json({
      success: true,
      message: 'Data layanan berhasil diperbarui.',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/layanan/:id - Hapus layanan
const deleteLayanan = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Parameter ID harus berupa angka bulat yang valid.',
      });
    }

    const existing = await prisma.layanan.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Layanan dengan ID ${id} tidak ditemukan.`,
      });
    }

    await prisma.layanan.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: `Layanan "${existing.nama}" berhasil dihapus.`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllLayanan,
  getLayananById,
  createLayanan,
  updateLayanan,
  deleteLayanan,
};
