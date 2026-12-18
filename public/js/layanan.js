/**
 * KOPI SENJA — Layanan & Menu Products Script
 * Fetches products from GET /api/layanan and manages category filtering, search, and detail modal
 */

let allProducts = [];
let currentFilter = 'all';

async function fetchLayanan() {
  const container = document.getElementById('productsContainer');
  if (!container) return;

  container.innerHTML = `
    <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
      <div style="display:inline-block; width: 40px; height: 40px; border: 3px solid rgba(197, 160, 89, 0.2); border-top-color: #c5a059; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
      <p style="margin-top: 1rem; color: var(--text-muted);">Memuat sajian menu istimewa KOPI SENJA...</p>
    </div>
  `;

  try {
    const res = await fetch('/api/layanan');
    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}: Gagal memuat data menu.`);
    }

    const result = await res.json();
    if (result.success && Array.isArray(result.data)) {
      allProducts = result.data;
      renderProducts();
    } else {
      throw new Error(result.message || 'Format data dari server tidak sesuai.');
    }
  } catch (error) {
    console.error('Fetch error:', error);
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: var(--bg-card); border-radius: 12px; border: 1px solid rgba(224, 82, 82, 0.3);">
        <i class="bi bi-exclamation-triangle" style="font-size: 2.5rem; color: #f87171;"></i>
        <h3 style="margin: 1rem 0 0.5rem 0;">Gagal Menghubungkan ke Database</h3>
        <p style="color: var(--text-muted); max-width: 500px; margin: 0 auto 1.5rem auto;">${error.message}</p>
        <button class="btn btn-secondary btn-sm" onclick="fetchLayanan()">
          <i class="bi bi-arrow-clockwise"></i> Coba Muat Ulang
        </button>
      </div>
    `;
  }
}

function renderProducts() {
  const container = document.getElementById('productsContainer');
  if (!container) return;

  const searchInput = document.getElementById('searchMenuInput');
  const searchKeyword = searchInput ? searchInput.value.toLowerCase().trim() : '';

  let filtered = allProducts.filter((item) => {
    const matchCat = (currentFilter === 'all') || (item.kategori.toLowerCase() === currentFilter.toLowerCase());
    const matchSearch = item.nama.toLowerCase().includes(searchKeyword) ||
                        item.deskripsi.toLowerCase().includes(searchKeyword) ||
                        item.kategori.toLowerCase().includes(searchKeyword);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
        <i class="bi bi-cup-hot" style="font-size: 3rem; color: var(--gold-primary); opacity: 0.6;"></i>
        <h3 style="margin-top: 1rem; color: var(--text-light);">Menu Tidak Ditemukan</h3>
        <p style="color: var(--text-muted);">Tidak ada sajian yang sesuai dengan kriteria filter atau pencarian Anda.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((item) => {
    const isAvailable = item.aktif;
    const fallbackImage = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80';
    const imgSrc = item.gambar && item.gambar.trim() !== '' ? item.gambar : fallbackImage;

    return `
      <div class="product-card">
        <div class="product-image-container">
          <img src="${imgSrc}" alt="${item.nama}" loading="lazy" onerror="this.src='${fallbackImage}'">
          <span class="product-badge-category">${item.kategori}</span>
          <span class="product-status-tag ${isAvailable ? 'status-available' : 'status-unavailable'}">
            ${isAvailable ? 'Tersedia' : 'Habis'}
          </span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${item.nama}</h3>
          <p class="product-desc">${item.deskripsi}</p>
          <div class="product-footer">
            <span class="product-price">${formatRupiah(item.harga)}</span>
            <button class="btn btn-primary btn-sm" onclick="openProductDetail(${item.id})">
              <span>Detail</span> <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openProductDetail(id) {
  const product = allProducts.find((p) => p.id === id);
  if (!product) return;

  const modal = document.getElementById('productDetailModal');
  const title = document.getElementById('modalDetailTitle');
  const body = document.getElementById('modalDetailBody');

  if (modal && title && body) {
    title.textContent = product.nama;
    const fallbackImage = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80';
    const imgSrc = product.gambar && product.gambar.trim() !== '' ? product.gambar : fallbackImage;

    body.innerHTML = `
      <div style="margin-bottom: 1.5rem; border-radius: 12px; overflow: hidden; height: 260px; border: 1px solid var(--border-subtle);">
        <img src="${imgSrc}" alt="${product.nama}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='${fallbackImage}'">
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
        <span class="section-tag" style="margin: 0;">${product.kategori}</span>
        <span class="product-price" style="font-size: 1.5rem;">${formatRupiah(product.harga)}</span>
      </div>
      <p style="color: var(--text-body); font-size: 1.05rem; line-height: 1.7; margin-bottom: 1.5rem;">${product.deskripsi}</p>
      <div style="padding: 1rem; background: var(--bg-secondary); border-radius: 8px; border: 1px solid var(--border-subtle); display:flex; align-items:center; gap: 0.8rem;">
        <i class="bi bi-patch-check-fill" style="color: var(--gold-primary); font-size: 1.4rem;"></i>
        <div style="font-size: 0.88rem; color: var(--text-muted);">
          Disajikan segar setiap hari oleh barista bersertifikasi dengan biji kopi 100% Arabika pilihan.
        </div>
      </div>
    `;

    modal.classList.add('show');
  }
}

function closeProductDetail() {
  const modal = document.getElementById('productDetailModal');
  if (modal) modal.classList.remove('show');
}

document.addEventListener('DOMContentLoaded', () => {
  fetchLayanan();

  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter') || 'all';
      renderProducts();
    });
  });

  const searchInput = document.getElementById('searchMenuInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderProducts();
    });
  }

  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductDetail();
    });
  }
});
