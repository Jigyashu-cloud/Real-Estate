/* ============================================================
   wishlist.js — Wishlist stored in localStorage.
   Persists after refresh; heart state syncs across pages;
   navbar count + slide-in drawer to view/remove saved homes.
   ============================================================ */
const Wishlist = (() => {
  const KEY = 'prestige_wishlist';
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { items = []; }

  const save = () => localStorage.setItem(KEY, JSON.stringify(items));
  const has = (id) => items.includes(id);

  function syncUI() {
    // Navbar count badge(s)
    document.querySelectorAll('.wishlist-count').forEach((el) => {
      el.textContent = items.length;
      el.style.display = items.length ? 'grid' : 'none';
    });
    // Every heart button on the page
    document.querySelectorAll('[data-wish]').forEach((btn) => {
      const on = has(btn.dataset.wish);
      btn.classList.toggle('active', on);
      const icon = btn.querySelector('i');
      if (icon) icon.className = `${on ? 'fa-solid' : 'fa-regular'} fa-heart`;
    });
    renderDrawer();
  }

  function toggle(id) {
    const p = getProperty(id);
    if (has(id)) {
      items = items.filter((x) => x !== id);
      showToast(`Removed from wishlist${p ? ': ' + p.title : ''}.`);
    } else {
      items.push(id);
      showToast(`Saved to wishlist${p ? ': ' + p.title : ''}.`, 'success');
    }
    save();
    syncUI();
  }

  function remove(id) { items = items.filter((x) => x !== id); save(); syncUI(); }
  function clear() { items = []; save(); syncUI(); showToast('Wishlist cleared.'); }

  /* Attach click handlers to heart buttons inside a container */
  function bindHearts(scope = document) {
    scope.querySelectorAll('[data-wish]').forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', (e) => { e.preventDefault(); toggle(btn.dataset.wish); });
    });
  }

  /* ---------- Drawer ---------- */
  function renderDrawer() {
    const body = document.getElementById('wishlist-items');
    if (!body) return;
    const saved = items.map(getProperty).filter(Boolean);
    if (!saved.length) {
      body.innerHTML = `<div style="text-align:center;padding:44px 10px;color:var(--muted)">
        <i class="fa-regular fa-heart" style="font-size:2.6rem;color:var(--gold);display:block;margin-bottom:14px"></i>
        Your wishlist is empty.<br>Tap the heart on any property to save it here.</div>`;
      return;
    }
    body.innerHTML = saved.map((p) => `
      <div class="wish-item">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy"
             onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
        <div>
          <h4>${p.title}</h4>
          <div class="wp">${formatPriceText(p)}</div>
          <div class="wl"><i class="fa-solid fa-location-dot"></i> ${p.location}</div>
        </div>
        <div class="wi-actions">
          <a href="property-details.html?id=${p.id}" title="View details"><i class="fa-solid fa-eye"></i></a>
          <button data-wish-remove="${p.id}" title="Remove"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`).join('');
    body.querySelectorAll('[data-wish-remove]').forEach((b) =>
      b.addEventListener('click', () => { remove(b.dataset.wishRemove); showToast('Removed from wishlist.'); }));
  }

  function openDrawer() {
    document.getElementById('wishlist-drawer')?.classList.add('open');
    document.getElementById('drawer-overlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    document.getElementById('wishlist-drawer')?.classList.remove('open');
    document.getElementById('drawer-overlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindHearts();
    syncUI();
    document.querySelectorAll('[data-open-wishlist]').forEach((b) =>
      b.addEventListener('click', (e) => { e.preventDefault(); openDrawer(); }));
    document.getElementById('drawer-close')?.addEventListener('click', closeDrawer);
    document.getElementById('drawer-overlay')?.addEventListener('click', closeDrawer);
    document.getElementById('wishlist-clear')?.addEventListener('click', clear);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
  });

  return { has, toggle, remove, clear, bindHearts, syncUI, openDrawer, closeDrawer,
           get items() { return [...items]; } };
})();
window.Wishlist = Wishlist;
