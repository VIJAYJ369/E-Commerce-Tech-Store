// TechStore – App-wide utilities

function getRootPath() {
  const path = window.location.pathname;
  if (path.includes('/pages/') || path.includes('/admin/')) return '../';
  return '';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function updateNav() {
  const user = getUser();
  const chip = document.getElementById('userChip');
  if (chip) chip.textContent = user ? 'Hi, ' + user.name.split(' ')[0] : '';

  const navAuth = document.getElementById('navAuth');
  const navLogout = document.getElementById('navLogout');
  const navAdmin = document.getElementById('navAdmin');

  if (navAuth) navAuth.classList.toggle('hidden', !!user);
  if (navLogout) navLogout.classList.toggle('hidden', !user);
  if (navAdmin) navAdmin.style.display = (user && user.admin) ? '' : 'none';
}

function initApp() {
  updateNav();
  updateCartUI();
}
