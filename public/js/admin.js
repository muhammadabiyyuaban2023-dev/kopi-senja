/**
 * KOPI SENJA — Admin Dashboard Script
 * Handles CRUD operations for Layanan and Messages with confirmation modals and statistics
 */

let layananList = [];
let pesanList = [];
let itemToDelete = null;

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  loadStats();
  loadLayananAdmin();
  loadPesanAdmin();

  const formLayanan = document.getElementById('formLayanan');
  if (formLayanan) {
    formLayanan.addEventListener('submit', handleSaveLayanan);
  }

  const btnConfirmDelete = document.getElementById('btnConfirmDelete');
  if (btnConfirmDelete) {
    btnConfirmDelete.addEventListener('click', executeDelete);
  }

  const searchAdminInput = document.getElementById('searchLayananAdmin');
  if (searchAdminInput) {
    searchAdminInput.addEventListener('input', () => {
      renderLayananTable();
    });
  }
});

function initTabs() {
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const targetTab = btn.getAttribute('data-tab');
      document.querySelectorAll('.admin-tab-pane').forEach((pane) => {
        pane.style.display = 'none';
      });

      const activePane = document.getElementById(targetTab);
      if (activePane) activePane.style.display = 'block';
    });
  });
}

async function loadStats() {
  try {
    const res = await fetch('/api/stats');
    if (res.ok) {
      const result = await res.json();
      if (result.success && result.data) {
        document.getElementById('statTotalProduk').textContent = result.data.totalLayanan;
        document.getElementById('statProdukAktif').textContent = result.data.activeLayanan;
        document.getElementById('statTotalPesan').textContent = result.data.totalPesan;
      }
    }
  } catch (error) {
    console.error('Failed to load stats:', error);
  }
}

async function loadLayananAdmin() {
  const tbody = document.getElementById('layananTableBody');
  if (!tbody) return;

  tbody.innerHTML = `
    <tr>
      <td colspan="6" style="text-align: center; padding: 2.5rem;">
        <span style="display:inline-block; width: 30px; height: 30px; border: 3px solid rgba(197, 160, 89, 0.2); border-top-color: #c5a059; border-radius: 50%; animation: spin 0.8s linear infinite;"></span>
        <div style="margin-top: 0.5rem; color: var(--text-muted);">Memuat daftar layanan...</div>
      </td>
    </tr>
  `;

  try {
    const res = await fetch('/api/layanan');
    const result = await res.json();
    if (result.success && Array.isArray(result.data)) {
      layananList = result.data;
      renderLayananTable();
      const categories = new Set(layananList.map((i) => i.kategori));
      const catCountElem = document.getElementById('statKategori');
      if (catCountElem) catCountElem.textContent = categories.size;
    }
  } catch (error) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 2rem; color: #f87171;">
          <i class="bi bi-exclamation-triangle"></i> Gagal memuat data: ${error.message}
        </td>
      </tr>
    `;
  }
}

function renderLayananTable() {
  const tbody = document.getElementById('layananTableBody');
  if (!tbody) return;

  const keyword = document.getElementById('searchLayananAdmin')?.value.toLowerCase().trim() || '';
  const filtered = layananList.filter((item) => {
    return item.nama.toLowerCase().includes(keyword) ||
           item.kategori.toLowerCase().includes(keyword) ||
           item.deskripsi.toLowerCase().includes(keyword);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <i class="bi bi-inbox" style="font-size: 2rem; display:block; margin-bottom: 0.5rem; opacity: 0.5;"></i>
          Tidak ada data layanan atau hasil pencarian tidak ditemukan.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map((item, index) => {
    const fallbackImage = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80';
    const imgSrc = item.gambar && item.gambar.trim() !== '' ? item.gambar : fallbackImage;

    return `
      <tr>
        <td style="width: 50px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">${index + 1}</td>
        <td>
          <div style="display: flex; align-items: center; gap: 1rem;">
            <img src="${imgSrc}" class="table-img" alt="${item.nama}" onerror="this.src='${fallbackImage}'">
            <div>
              <div style="font-weight: 600; color: var(--text-light);">${item.nama}</div>
              <div style="font-size: 0.8rem; color: var(--text-muted); max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                ${item.deskripsi}
              </div>
            </div>
          </div>
        </td>
        <td><span class="section-tag" style="font-size: 0.75rem; margin:0; padding: 0.2rem 0.6rem;">${item.kategori}</span></td>
        <td style="font-weight: 600; color: var(--gold-light);">${formatRupiah(item.harga)}</td>
        <td>
          <span class="status-badge ${item.aktif ? 'active' : 'inactive'}">
            ${item.aktif ? 'Aktif' : 'Nonaktif'}
          </span>
        </td>
        <td>
          <div class="table-actions">
            <button class="btn-icon" title="Edit Produk" onclick="openEditLayananModal(${item.id})">
              <i class="bi bi-pencil-square"></i>
            </button>
            <button class="btn-icon delete" title="Hapus Produk" onclick="promptDeleteLayanan(${item.id}, '${item.nama.replace(/'/g, "\\'")}')">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function openAddLayananModal() {
  const form = document.getElementById('formLayanan');
  if (form) form.reset();

  document.getElementById('layananId').value = '';
  document.getElementById('modalLayananTitle').textContent = 'Tambah Layanan Baru';
  document.getElementById('layananAktif').checked = true;

  const modal = document.getElementById('modalLayanan');
  if (modal) modal.classList.add('show');
}

function openEditLayananModal(id) {
  const item = layananList.find((p) => p.id === id);
  if (!item) return;

  document.getElementById('layananId').value = item.id;
  document.getElementById('layananNama').value = item.nama;
  document.getElementById('layananKategori').value = item.kategori;
  document.getElementById('layananHarga').value = item.harga;
  document.getElementById('layananGambar').value = item.gambar || '';
  document.getElementById('layananDeskripsi').value = item.deskripsi;
  document.getElementById('layananAktif').checked = item.aktif;

  document.getElementById('modalLayananTitle').textContent = 'Edit Layanan';
  const modal = document.getElementById('modalLayanan');
  if (modal) modal.classList.add('show');
}

function closeLayananModal() {
  const modal = document.getElementById('modalLayanan');
  if (modal) modal.classList.remove('show');
}

async function handleSaveLayanan(e) {
  e.preventDefault();

  const id = document.getElementById('layananId').value;
  const nama = document.getElementById('layananNama').value.trim();
  const kategori = document.getElementById('layananKategori').value.trim();
  const harga = parseFloat(document.getElementById('layananHarga').value);
  const gambar = document.getElementById('layananGambar').value.trim();
  const deskripsi = document.getElementById('layananDeskripsi').value.trim();
  const aktif = document.getElementById('layananAktif').checked;

  if (!nama || !kategori || isNaN(harga) || !deskripsi) {
    showToast('Mohon lengkapi semua kolom yang wajib diisi.', 'error');
    return;
  }

  const payload = {
    nama,
    kategori,
    harga,
    gambar: gambar || null,
    deskripsi,
    aktif,
  };

  const isEdit = Boolean(id);
  const endpoint = isEdit ? `/api/layanan/${id}` : '/api/layanan';
  const method = isEdit ? 'PUT' : 'POST';

  try {
    const res = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const result = await res.json();
    if (res.ok && result.success) {
      showToast(result.message || 'Layanan berhasil disimpan!', 'success');
      closeLayananModal();
      loadLayananAdmin();
      loadStats();
    } else {
      throw new Error(result.message || 'Gagal menyimpan data layanan.');
    }
  } catch (error) {
    console.error('Save layanan error:', error);
    showToast(error.message, 'error');
  }
}

async function loadPesanAdmin() {
  const tbody = document.getElementById('pesanTableBody');
  if (!tbody) return;

  tbody.innerHTML = `
    <tr>
      <td colspan="6" style="text-align: center; padding: 2.5rem;">
        <span style="display:inline-block; width: 30px; height: 30px; border: 3px solid rgba(197, 160, 89, 0.2); border-top-color: #c5a059; border-radius: 50%; animation: spin 0.8s linear infinite;"></span>
        <div style="margin-top: 0.5rem; color: var(--text-muted);">Memuat pesan pengunjung...</div>
      </td>
    </tr>
  `;

  try {
    const res = await fetch('/api/pesan');
    const result = await res.json();
    if (result.success && Array.isArray(result.data)) {
      pesanList = result.data;
      renderPesanTable();
      document.getElementById('statTotalPesan').textContent = pesanList.length;
    }
  } catch (error) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 2rem; color: #f87171;">
          <i class="bi bi-exclamation-triangle"></i> Gagal memuat pesan: ${error.message}
        </td>
      </tr>
    `;
  }
}

function renderPesanTable() {
  const tbody = document.getElementById('pesanTableBody');
  if (!tbody) return;

  if (pesanList.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <i class="bi bi-envelope-open" style="font-size: 2rem; display:block; margin-bottom: 0.5rem; opacity: 0.5;"></i>
          Belum ada pesan masuk dari pengunjung.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = pesanList.map((msg, index) => {
    const dateFormatted = new Date(msg.createdAt).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    return `
      <tr>
        <td style="width: 50px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">${index + 1}</td>
        <td>
          <div style="font-weight: 600; color: var(--text-light);">${msg.nama}</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">${dateFormatted}</div>
        </td>
        <td>
          <div style="font-size: 0.88rem;">${msg.email}</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">${msg.telepon}</div>
        </td>
        <td style="font-weight: 500; color: var(--gold-light);">${msg.subjek}</td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="viewPesanDetail(${msg.id})">
            <i class="bi bi-eye"></i> Baca Pesan
          </button>
        </td>
        <td>
          <button class="btn-icon delete" title="Hapus Pesan" onclick="promptDeletePesan(${msg.id}, '${msg.nama.replace(/'/g, "\\'")}')">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function viewPesanDetail(id) {
  const msg = pesanList.find((m) => m.id === id);
  if (!msg) return;

  const modal = document.getElementById('modalViewPesan');
  const body = document.getElementById('modalViewPesanBody');

  const dateFormatted = new Date(msg.createdAt).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  body.innerHTML = `
    <div style="margin-bottom: 1.2rem; padding-bottom: 1.2rem; border-bottom: 1px solid var(--border-subtle);">
      <h4 style="font-size: 1.25rem; color: var(--gold-light); margin-bottom: 0.5rem;">${msg.subjek}</h4>
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; font-size: 0.88rem; color: var(--text-muted);">
        <div><strong>Pengirim:</strong> ${msg.nama}</div>
        <div><strong>Waktu:</strong> ${dateFormatted}</div>
        <div><strong>Email:</strong> <a href="mailto:${msg.email}" style="color:var(--gold-primary);">${msg.email}</a></div>
        <div><strong>Telepon:</strong> <a href="https://wa.me/${msg.telepon.replace(/\D/g, '')}" target="_blank" style="color:var(--gold-primary);">${msg.telepon}</a></div>
      </div>
    </div>
    <div>
      <h5 style="font-size: 0.95rem; color: var(--text-light); margin-bottom: 0.5rem;">Isi Pesan:</h5>
      <div style="background: var(--bg-secondary); padding: 1.2rem; border-radius: 8px; border: 1px solid var(--border-subtle); color: var(--text-body); white-space: pre-wrap; line-height: 1.7;">
        ${msg.pesan}
      </div>
    </div>
  `;

  modal.classList.add('show');
}

function closeViewPesanModal() {
  const modal = document.getElementById('modalViewPesan');
  if (modal) modal.classList.remove('show');
}

function promptDeleteLayanan(id, name) {
  itemToDelete = { type: 'layanan', id, name };
  document.getElementById('deleteItemName').textContent = `Layanan "${name}"`;
  document.getElementById('modalConfirmDelete').classList.add('show');
}

function promptDeletePesan(id, name) {
  itemToDelete = { type: 'pesan', id, name };
  document.getElementById('deleteItemName').textContent = `Pesan dari "${name}"`;
  document.getElementById('modalConfirmDelete').classList.add('show');
}

function closeDeleteModal() {
  itemToDelete = null;
  const modal = document.getElementById('modalConfirmDelete');
  if (modal) modal.classList.remove('show');
}

async function executeDelete() {
  if (!itemToDelete) return;

  const { type, id } = itemToDelete;
  const endpoint = type === 'layanan' ? `/api/layanan/${id}` : `/api/pesan/${id}`;

  try {
    const res = await fetch(endpoint, {
      method: 'DELETE',
    });

    const result = await res.json();
    if (res.ok && result.success) {
      showToast(result.message || 'Data berhasil dihapus.', 'success');
      closeDeleteModal();

      if (type === 'layanan') {
        loadLayananAdmin();
      } else {
        loadPesanAdmin();
      }
      loadStats();
    } else {
      throw new Error(result.message || 'Gagal menghapus data.');
    }
  } catch (error) {
    console.error('Delete error:', error);
    showToast(error.message, 'error');
  }
}
