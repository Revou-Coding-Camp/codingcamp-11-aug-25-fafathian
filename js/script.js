// js/script.js

// Setelah halaman siap
document.addEventListener('DOMContentLoaded', function () {
  const userNameEl = document.getElementById('userName');
  const storedName = localStorage.getItem('site_user_name');

  // Jika sebelumnya ada nama di localStorage, gunakan itu
  if (storedName) {
    userNameEl.textContent = storedName;
  } else {
    // Bisa diisi lewat prompt pertama kali (opsional)
    // const firstName = prompt('Masukkan namamu untuk sapaan (boleh kosong)');
    // if (firstName) { userNameEl.textContent = firstName; localStorage.setItem('site_user_name', firstName); }
    userNameEl.textContent = 'Pengunjung';
  }

  // Form handling
  const form = document.getElementById('contactForm');
  const resultPanel = document.getElementById('resultPanel');
  const resultContent = document.getElementById('resultContent');
  const currentTimeEl = document.getElementById('currentTime');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Gunakan constraint validation API untuk validasi HTML5
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Ambil nilai
    const name = form.name.value.trim();
    const dob = form.dob.value;
    const gender = form.gender.value || '';
    const message = form.message.value.trim();

    // Simpan nama ke localStorage dan update greeting
    if (name) {
      localStorage.setItem('site_user_name', name);
      document.getElementById('userName').textContent = name;
    }

    // Tampilkan waktu sekarang
    const now = new Date();
    const nowString = now.toString(); // bisa diformat sesuai kebutuhan
    currentTimeEl.textContent = 'Current time: ' + nowString;

    // Tampilkan isi form di panel
    resultContent.innerHTML = `
      <p><strong>Nama :</strong> ${escapeHtml(name || '-')}</p>
      <p><strong>Tanggal Lahir :</strong> ${escapeHtml(dob || '-')}</p>
      <p><strong>Jenis Kelamin :</strong> ${escapeHtml(gender || '-')}</p>
      <p><strong>Pesan :</strong> ${escapeHtml(message || '-')}</p>
    `;

    // Opsional: reset form setelah submit
    // form.reset();
  });

  // Simple helper to avoid XSS (escape)
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function (m) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m];
    });
  }
});
