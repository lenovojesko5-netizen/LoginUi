const login = document.getElementById('login'), ganti = document.getElementById('ganti');
  function tampil() {
    const g = location.hash === '#ganti';
    ganti.hidden = !g;
    login.hidden = g;
  }
  addEventListener('hashchange', tampil);
  tampil();

  document.querySelectorAll('.lihat').forEach(c => c.addEventListener('change', () => {
    c.form.querySelectorAll('input[name*=password]').forEach(i => i.type = c.checked ? 'text' : 'password');
  }));

  const baru = ganti.elements.new_password, ulang = ganti.elements.confirm_password;
  ganti.addEventListener('input', () => {
    ulang.setCustomValidity(ulang.value === baru.value ? '' : 'Password baru belum sama');
  });

// Kirim form ke API dan tampilkan balasannya
[[login, 'http://localhost/api/login.php'], [ganti, 'http://localhost/api/changePassword.php']].forEach(([form, url]) => {
  const info = form.appendChild(document.createElement('p'));
  info.setAttribute('role', 'status');
  info.style.textAlign = 'center';
  form.addEventListener('submit', async e => {
    e.preventDefault();
    info.textContent = 'Memproses...';
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const hasil = await res.json();
      info.textContent = hasil.pesan || hasil.message || hasil.status || "HTTP " + res.status + ": " + JSON.stringify(hasil);
    } catch {
      info.textContent = 'Server tidak bisa dihubungi';
    }
  });
});