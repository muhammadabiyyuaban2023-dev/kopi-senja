/**
 * KOPI SENJA — Kontak Form Submission Script
 * Submits form data to POST /api/pesan with client validation and toast notifications
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('btnSubmitPesan');
  const alertContainer = document.getElementById('formAlertContainer');

  if (!contactForm) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nama = document.getElementById('namaInput')?.value.trim();
    const email = document.getElementById('emailInput')?.value.trim();
    const telepon = document.getElementById('teleponInput')?.value.trim();
    const subjek = document.getElementById('subjekInput')?.value.trim();
    const pesan = document.getElementById('pesanInput')?.value.trim();

    if (!nama) {
      showToast('Mohon masukkan nama lengkap Anda.', 'error');
      document.getElementById('namaInput')?.focus();
      return;
    }

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      showToast('Mohon masukkan format email yang valid.', 'error');
      document.getElementById('emailInput')?.focus();
      return;
    }

    if (!telepon || telepon.length < 8) {
      showToast('Mohon masukkan nomor telepon aktif (minimal 8 angka).', 'error');
      document.getElementById('teleponInput')?.focus();
      return;
    }

    if (!subjek) {
      showToast('Mohon masukkan subjek atau perihal pesan Anda.', 'error');
      document.getElementById('subjekInput')?.focus();
      return;
    }

    if (!pesan || pesan.length < 5) {
      showToast('Pesan terlalu singkat (minimal 5 karakter).', 'error');
      document.getElementById('pesanInput')?.focus();
      return;
    }

    const originalBtnContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span style="display:inline-block; width:18px; height:18px; border:2px solid #120d08; border-top-color:transparent; border-radius:50%; animation:spin 0.8s linear infinite;"></span>
      <span>Mengirim Pesan...</span>
    `;

    try {
      const response = await fetch('/api/pesan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nama, email, telepon, subjek, pesan }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        showToast(result.message || 'Pesan Anda berhasil terkirim!', 'success');

        if (alertContainer) {
          alertContainer.innerHTML = `
            <div style="padding: 1.2rem; background: rgba(72, 187, 120, 0.15); border: 1px solid rgba(72, 187, 120, 0.4); border-radius: 8px; color: #68d391; margin-bottom: 1.5rem; display:flex; align-items:center; gap: 0.8rem;">
              <i class="bi bi-check-circle-fill" style="font-size: 1.4rem;"></i>
              <div>
                <strong>Pesan Terkirim!</strong><br>
                Terima kasih, ${nama}. Tim KOPI SENJA akan menghubungi Anda melalui email atau WhatsApp.
              </div>
            </div>
          `;
        }

        contactForm.reset();
      } else {
        throw new Error(result.message || 'Gagal mengirim pesan ke server.');
      }
    } catch (error) {
      console.error('Contact Form Error:', error);
      showToast(error.message || 'Terjadi gangguan koneksi saat mengirim pesan.', 'error');

      if (alertContainer) {
        alertContainer.innerHTML = `
          <div style="padding: 1.2rem; background: rgba(224, 82, 82, 0.15); border: 1px solid rgba(224, 82, 82, 0.4); border-radius: 8px; color: #f87171; margin-bottom: 1.5rem; display:flex; align-items:center; gap: 0.8rem;">
            <i class="bi bi-exclamation-triangle-fill" style="font-size: 1.4rem;"></i>
            <div>
              <strong>Gagal Mengirim Pesan!</strong><br>
              ${error.message}
            </div>
          </div>
        `;
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnContent;
    }
  });
});
