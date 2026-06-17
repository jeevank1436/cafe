// ============================================================
// main.js — Public website logic
// ============================================================

// --- NAV ---
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  const link = document.querySelector(`.nav-links a[data-page="${id}"]`);
  if (link) link.classList.add('active');
  window.scrollTo(0, 0);
}

// --- RENDER MENU ---
function renderMenu() {
  const items = DB.getMenu();
  const container = document.getElementById('menu-container');
  const categories = [...new Set(items.map(i => i.category))];
  container.innerHTML = categories.map(cat => `
    <h3 class="menu-cat-title">${cat}</h3>
    <div class="grid-2">
      ${items.filter(i => i.category === cat).map(item => `
        <div class="menu-item">
          <div class="menu-item-info">
            <span class="badge badge-${item.category.toLowerCase()}">${item.category}</span>
            <h4>${item.name}</h4>
            <p>${item.description}</p>
          </div>
          <div class="menu-price">&#8377;${item.price}</div>
        </div>
      `).join('')}
    </div>
  `).join('');
}

// --- RENDER CHEFS ---
function renderChefs() {
  const chefs = DB.getChefs();
  document.getElementById('chefs-container').innerHTML = chefs.map(c => `
    <div class="chef-card">
      <div class="chef-avatar">&#128104;&#8205;&#127859;</div>
      <h3>${c.name}</h3>
      <p class="chef-specialty">${c.specialty}</p>
      <p class="chef-exp">${c.experience} experience</p>
    </div>
  `).join('');
}

// --- RESERVATION FORM ---
document.getElementById('reservation-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name     = document.getElementById('r-name').value.trim();
  const email    = document.getElementById('r-email').value.trim();
  const phone    = document.getElementById('r-phone').value.trim();
  const date     = document.getElementById('r-date').value;
  const seatcount= document.getElementById('r-seats').value;
  const time     = document.getElementById('r-time').value;
  const message  = document.getElementById('r-message').value.trim();

  const alertBox = document.getElementById('res-alert');
  if (!name || !email || !phone || !date || !seatcount || !time) {
    alertBox.className = 'alert alert-error';
    alertBox.textContent = 'Please fill in all required fields.';
    alertBox.style.display = 'block';
    return;
  }

  const reservations = DB.getReservations();
  reservations.push({ seatid: DB.nextId(), name, email, phone, date, seatcount: parseInt(seatcount), time, message, status: 'pending' });
  DB.saveReservations(reservations);

  alertBox.className = 'alert alert-success';
  alertBox.textContent = '✅ Reservation submitted! We will confirm shortly to ' + email;
  alertBox.style.display = 'block';
  e.target.reset();
  setTimeout(() => { alertBox.style.display = 'none'; }, 6000);
});

// --- CHECK STATUS ---
document.getElementById('check-btn').addEventListener('click', function() {
  const email = document.getElementById('check-email').value.trim().toLowerCase();
  const resultBox = document.getElementById('check-result');
  if (!email) { resultBox.innerHTML = '<p style="color:#922B21;font-family:Arial,sans-serif;font-size:14px;">Please enter your email.</p>'; return; }

  const found = DB.getReservations().filter(r => r.email.toLowerCase() === email);
  if (found.length === 0) {
    resultBox.innerHTML = '<p style="color:#922B21;font-family:Arial,sans-serif;font-size:14px;">No reservations found for this email.</p>';
    return;
  }
  resultBox.innerHTML = found.map(r => `
    <div class="status-result">
      <div class="status-result-header">
        ${r.name}
        <span class="status-badge status-${r.status}">${r.status}</span>
      </div>
      <div class="status-result-detail">&#128197; ${r.date} at ${r.time} &nbsp;|&nbsp; &#128101; ${r.seatcount} guest(s)</div>
      ${r.message ? `<div class="status-result-detail" style="margin-top:4px;">&#128172; ${r.message}</div>` : ''}
    </div>
  `).join('');
});

// --- INIT ---
renderMenu();
renderChefs();
showPage('home');

window.addEventListener('load', () => {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;
  setTimeout(() => {
    overlay.classList.add('intro-hidden');
  }, 2600);
  overlay.addEventListener('transitionend', () => {
    overlay.style.display = 'none';
  });
});
