const login = document.getElementById('login');
const ganti = document.getElementById('ganti');
const daftar = document.getElementById('daftar');

function tampil() {
  const halaman = location.hash.slice(1);
  ganti.hidden = halaman !== 'ganti';
  daftar.hidden = halaman !== 'daftar';
  login.hidden = (halaman === 'ganti' || halaman === 'daftar');
}

addEventListener('hashchange', tampil);
tampil();

document.querySelectorAll('.lihat').forEach(c => {
  c.addEventListener('change', () => {
    c.form.querySelectorAll('input[name*=password]').forEach(i => {
      i.type = c.checked ? 'text' : 'password';
    });
  });
});

const baru = ganti.elements.new_password;
const ulang = ganti.elements.confirm_password;
ganti.addEventListener('input', () => {
  ulang.setCustomValidity(ulang.value === baru.value ? '' : 'Password baru belum sama');
});

daftar.addEventListener('input', () => {
  const f = daftar.elements;
  f.confirm_password.setCustomValidity(
    f.confirm_password.value === f.password.value ? '' : 'Password belum sama'
  );
});

// Kirim form ke API dan tampilkan balasannya
[
  [login, 'http://localhost/api/login.php'],
  [ganti, 'http://localhost/api/changePassword.php'],
  [daftar, 'http://localhost/api/register.php']
].forEach(([form, url]) => {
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
      info.textContent = hasil.message || hasil.pesan || hasil.status || ('HTTP ' + res.status);
    } catch {
      info.textContent = 'Server tidak bisa dihubungi';
    }
  });
});
