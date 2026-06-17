// ============================================================
// admin.js — Admin panel logic
// ============================================================

// --- AUTH ---
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const user = document.getElementById('a-user').value.trim();
  const pass = document.getElementById('a-pass').value.trim();
  const err  = document.getElementById('login-error');

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    document.getElementById('login-wrap').style.display = 'none';
    document.getElementById('admin-layout').classList.add('show');
    loadDashboard();
    showTab('dashboard');
  } else {
    err.textContent = 'Invalid username or password.';
    err.style.display = 'block';
  }
});

document.getElementById('btn-logout').addEventListener('click', function() {
  document.getElementById('admin-layout').classList.remove('show');
  document.getElementById('login-wrap').style.display = 'flex';
  document.getElementById('a-user').value = '';
  document.getElementById('a-pass').value = '';
});

// --- TABS ---
function showTab(id) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-item[data-tab]').forEach(i => i.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  document.querySelector(`.sidebar-item[data-tab="${id}"]`).classList.add('active');
  document.getElementById('admin-page-title').textContent =
    { dashboard:'Dashboard', reservations:'Reservations', menu:'Menu Items', chefs:'Chefs', database:'Database Schema' }[id];

  if (id === 'dashboard')    loadDashboard();
  if (id === 'reservations') loadReservations();
  if (id === 'menu')         loadMenu();
  if (id === 'chefs')        loadChefs();
}

document.querySelectorAll('.sidebar-item[data-tab]').forEach(item => {
  item.addEventListener('click', () => showTab(item.dataset.tab));
});

// --- DASHBOARD ---
function loadDashboard() {
  const res  = DB.getReservations();
  const menu = DB.getMenu();
  document.getElementById('stat-total').textContent    = res.length;
  document.getElementById('stat-confirmed').textContent= res.filter(r => r.status === 'confirmed').length;
  document.getElementById('stat-pending').textContent  = res.filter(r => r.status === 'pending').length;
  document.getElementById('stat-guests').textContent   = res.reduce((s,r) => s + (r.seatcount||0), 0);
  document.getElementById('stat-menu').textContent     = menu.length;
  document.getElementById('stat-chefs').textContent    = DB.getChefs().length;

  const tbody = document.getElementById('dash-recent');
  tbody.innerHTML = [...res].reverse().slice(0, 5).map(r => `
    <tr>
      <td>${r.name}</td>
      <td>${r.date}</td>
      <td>${r.time}</td>
      <td>${r.seatcount}</td>
      <td><span class="status-badge status-${r.status}">${r.status}</span></td>
    </tr>
  `).join('') || '<tr class="empty-row"><td colspan="5">No reservations yet.</td></tr>';
}

// --- RESERVATIONS ---
function loadReservations(filter = 'all') {
  let res = DB.getReservations();
  if (filter !== 'all') res = res.filter(r => r.status === filter);
  document.getElementById('res-count').textContent = `(${res.length})`;
  const tbody = document.getElementById('res-tbody');
  tbody.innerHTML = res.map(r => `
    <tr>
      <td>#${r.seatid}</td>
      <td><strong>${r.name}</strong>${r.message ? `<br><small style="color:#999">${r.message}</small>` : ''}</td>
      <td>${r.email}</td>
      <td>${r.phone}</td>
      <td>${r.date}<br><small style="color:#999">${r.time}</small></td>
      <td>${r.seatcount}</td>
      <td><span class="status-badge status-${r.status}">${r.status}</span></td>
      <td>
        ${r.status !== 'confirmed' ? `<button class="btn-confirm" onclick="updateRes(${r.seatid},'confirmed')">Confirm</button>` : ''}
        ${r.status !== 'cancelled' ? `<button class="btn-cancel"  onclick="updateRes(${r.seatid},'cancelled')">Cancel</button>` : ''}
        <button class="btn-delete" onclick="deleteRes(${r.seatid})">Delete</button>
      </td>
    </tr>
  `).join('') || '<tr class="empty-row"><td colspan="8">No reservations found.</td></tr>';
}

function updateRes(id, status) {
  const res = DB.getReservations().map(r => r.seatid === id ? {...r, status} : r);
  DB.saveReservations(res);
  loadReservations(document.getElementById('res-filter').value);
  loadDashboard();
}
function deleteRes(id) {
  if (!confirm('Delete this reservation?')) return;
  DB.saveReservations(DB.getReservations().filter(r => r.seatid !== id));
  loadReservations(document.getElementById('res-filter').value);
  loadDashboard();
}

document.getElementById('res-filter').addEventListener('change', function() {
  loadReservations(this.value);
});

// --- MENU ---
function loadMenu() {
  const items = DB.getMenu();
  document.getElementById('menu-count').textContent = `(${items.length})`;
  document.getElementById('menu-tbody').innerHTML = items.map(item => `
    <tr>
      <td>${item.id}</td>
      <td><strong>${item.name}</strong></td>
      <td><span class="badge badge-${item.category.toLowerCase()}">${item.category}</span></td>
      <td>&#8377;${item.price}</td>
      <td>${item.description}</td>
      <td><button class="btn-delete" onclick="deleteMenuItem(${item.id})">Delete</button></td>
    </tr>
  `).join('') || '<tr class="empty-row"><td colspan="6">No menu items.</td></tr>';
}

function deleteMenuItem(id) {
  DB.saveMenu(DB.getMenu().filter(m => m.id !== id));
  loadMenu();
}

document.getElementById('btn-show-add-menu').addEventListener('click', function() {
  const form = document.getElementById('add-menu-form');
  form.style.display = form.style.display === 'none' ? 'grid' : 'none';
});

document.getElementById('btn-save-menu').addEventListener('click', function() {
  const name  = document.getElementById('m-name').value.trim();
  const cat   = document.getElementById('m-cat').value;
  const price = document.getElementById('m-price').value;
  const desc  = document.getElementById('m-desc').value.trim();
  if (!name || !cat || !price) { alert('Name, category and price are required.'); return; }
  const menu = DB.getMenu();
  const id   = menu.length ? Math.max(...menu.map(m => m.id)) + 1 : 1;
  menu.push({ id, name, category: cat, price: parseInt(price), description: desc });
  DB.saveMenu(menu);
  document.getElementById('m-name').value = '';
  document.getElementById('m-price').value = '';
  document.getElementById('m-desc').value = '';
  document.getElementById('add-menu-form').style.display = 'none';
  loadMenu();
});

// --- CHEFS ---
function loadChefs() {
  document.getElementById('chefs-tbody').innerHTML = DB.getChefs().map(c => `
    <tr>
      <td>${c.id}</td>
      <td><strong>${c.name}</strong></td>
      <td>${c.specialty}</td>
      <td>${c.experience}</td>
    </tr>
  `).join('');
}
