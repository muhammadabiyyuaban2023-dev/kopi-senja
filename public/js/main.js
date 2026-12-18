/**
 * KOPI SENJA — Main JavaScript Utilities & UI Interactions
 */

function formatRupiah(number) {
  if (number === null || number === undefined) return 'Rp 0';
  const val = typeof number === 'string' ? parseFloat(number) : number;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val);
}

function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let icon = 'bi-info-circle';
  if (type === 'success') icon = 'bi-check-circle-fill';
  if (type === 'error') icon = 'bi-exclamation-triangle-fill';

  toast.innerHTML = `
    <i class="bi ${icon}" style="font-size: 1.25rem;"></i>
    <div style="flex: 1;">${message}</div>
    <button style="background:none; border:none; color:inherit; opacity:0.6; cursor:pointer;" onclick="this.parentElement.remove()">
      <i class="bi bi-x"></i>
    </button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

document.addEventListener('DOMContentLoaded', () => {
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '<i class="bi bi-list"></i>';
      }
    });
  }

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.6)';
        header.style.borderBottomColor = 'rgba(197, 160, 89, 0.25)';
      } else {
        header.style.boxShadow = 'none';
        header.style.borderBottomColor = 'rgba(197, 160, 89, 0.15)';
      }
    });
  }

  const featuredContainer = document.getElementById('featuredProductsContainer');
  if (featuredContainer) {
    loadFeaturedProducts(featuredContainer);
  }
});

async function loadFeaturedProducts(container) {
  try {
    const res = await fetch('/api/layanan?aktif=true');
    if (!res.ok) return;
    const result = await res.json();
    if (result.success && Array.isArray(result.data) && result.data.length > 0) {
      const top3 = result.data.slice(0, 3);
      const fallbackImage = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80';
      container.innerHTML = top3.map((item) => `
        <div class="product-card">
          <div class="product-image-container">
            <img src="${item.gambar || fallbackImage}" alt="${item.nama}" onerror="this.src='${fallbackImage}'">
            <span class="product-badge-category">${item.kategori}</span>
            <span class="product-status-tag status-available">Tersedia</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${item.nama}</h3>
            <p class="product-desc">${item.deskripsi}</p>
            <div class="product-footer">
              <span class="product-price">${formatRupiah(item.harga)}</span>
              <a href="layanan.html" class="btn btn-primary btn-sm"><span>Lihat Menu</span> <i class="bi bi-arrow-right"></i></a>
            </div>
          </div>
        </div>
      `).join('');
    }
  } catch (err) {
    console.warn('Featured products dynamic load failed, using fallback.');
  }
}
