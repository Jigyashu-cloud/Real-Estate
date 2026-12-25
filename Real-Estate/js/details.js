/* ============================================================
   details.js — Property Details page (property-details.html?id=…)
   Dynamic rendering, image gallery, agent card, schedule-visit
   modal with validation + localStorage save + WhatsApp send.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('details-root');
  if (!root) return;

  const id = new URLSearchParams(location.search).get('id');
  const p = getProperty(id);

  /* ----- Invalid / missing id ----- */
  if (!p) {
    root.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-house-circle-exclamation"></i>
        <h3>Property not found</h3>
        <p>This listing may have been sold or the link is incorrect.</p>
        <a class="btn" href="properties.html"><i class="fa-solid fa-building"></i> Browse All Properties</a>
      </div>`;
    document.getElementById('similar-section').style.display = 'none';
    return;
  }

  const agent = getAgent(p.agentId);
  document.title = `${p.title} — ${CONFIG.agencyName}`;
  const wished = Wishlist.has(p.id);
  const mapQ = encodeURIComponent(p.location);

  root.innerHTML = `
  <div class="details-layout">
    <div>
      <!-- Gallery -->
      <div class="gallery">
        <div class="gallery-main">
          <img id="gal-img" src="${p.images[0]}" alt="${p.title}"
               onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
          <span class="purpose-badge ${p.purpose}">${p.purpose === 'buy' ? 'For Sale' : 'For Rent'}</span>
          <button class="gal-btn gal-prev" id="gal-prev" aria-label="Previous photo"><i class="fa-solid fa-chevron-left"></i></button>
          <button class="gal-btn gal-next" id="gal-next" aria-label="Next photo"><i class="fa-solid fa-chevron-right"></i></button>
          <span class="gal-counter" id="gal-counter">1 / ${p.images.length}</span>
        </div>
      </div>
      <div class="thumbs" id="gal-thumbs">
        ${p.images.map((src, i) => `
          <button class="${i === 0 ? 'active' : ''}" data-idx="${i}" aria-label="Photo ${i + 1}">
            <img src="${src}" alt="${p.title} photo ${i + 1}" loading="lazy"
                 onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
          </button>`).join('')}
      </div>

      <!-- Overview -->
      <div class="panel" style="margin-top:26px">
        <div class="details-head">
          <div>
            <h1>${p.title}</h1>
            <p class="card-loc" style="margin-top:6px"><i class="fa-solid fa-location-dot"></i>${p.location} · ${p.type}</p>
          </div>
          <div class="details-price">${formatPrice(p)}</div>
        </div>
        <div class="spec-row">
          <div class="spec-box"><i class="fa-solid fa-bed"></i><b>${p.beds || '—'}</b><span>Bedrooms</span></div>
          <div class="spec-box"><i class="fa-solid fa-bath"></i><b>${p.baths || '—'}</b><span>Bathrooms</span></div>
          <div class="spec-box"><i class="fa-solid fa-ruler-combined"></i><b>${p.area.toLocaleString('en-IN')}</b><span>Area (sq. ft.)</span></div>
          <div class="spec-box"><i class="fa-solid fa-tag"></i><b>${p.purpose === 'buy' ? 'For Sale' : 'For Rent'}</b><span>${p.type}</span></div>
        </div>
        <h3>About This Property</h3>
        <p style="color:var(--muted)">${p.description}</p>
        <p style="color:var(--muted);margin-top:12px">Listed by ${CONFIG.agencyName}. Site visits are available
        7 days a week — schedule a visit or contact the agent for pricing, loan assistance and documentation support.</p>
      </div>

      <!-- Amenities -->
      <div class="panel">
        <h3>Amenities &amp; Features</h3>
        <ul class="amenities">
          ${p.amenities.map((a) => `<li><i class="fa-solid fa-circle-check"></i>${a}</li>`).join('')}
        </ul>
      </div>

      <!-- Map -->
      <div class="panel">
        <h3>Location</h3>
        <iframe class="map-frame" loading="lazy" title="Map of ${p.location}"
          src="https://maps.google.com/maps?q=${mapQ}&z=14&output=embed"></iframe>
        <a class="btn btn-outline btn-sm" style="margin-top:16px" target="_blank" rel="noopener"
           href="https://www.google.com/maps/search/?api=1&query=${mapQ}">
           <i class="fa-solid fa-map-location-dot"></i> Open in Google Maps</a>
      </div>
    </div>

    <!-- Sidebar: agent + actions -->
    <aside class="sticky-side">
      <div class="panel agent-card">
        <img src="${agent.photo}" alt="${agent.name}" loading="lazy" style="object-position:${agent.pos || 'top'}"
             onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
        <h3>${agent.name}</h3>
        <div class="role">${agent.position}</div>
        <p class="meta">${agent.experience} years experience · ${agent.deals}+ deals closed<br>
          <i class="fa-solid fa-phone"></i> ${agent.phone}<br>
          <i class="fa-solid fa-envelope"></i> ${agent.email}</p>
        <a class="btn btn-wa btn-block" target="_blank" rel="noopener"
           href="https://wa.me/${agent.whatsapp}?text=${encodeURIComponent('Hello ' + agent.name + ', I am interested in "' + p.title + '" (' + formatPriceText(p) + ') at ' + p.location + '. Please share more details.')}">
           <i class="fa-brands fa-whatsapp"></i> Contact Agent on WhatsApp</a>
        <a class="btn btn-navy btn-block" href="tel:${agent.phone.replace(/\s/g, '')}">
           <i class="fa-solid fa-phone"></i> Call Agent</a>
        <button class="btn btn-block" id="open-visit">
           <i class="fa-solid fa-calendar-check"></i> Schedule a Visit</button>
        <button class="btn btn-outline btn-block" data-wish="${p.id}" id="details-wish"
                style="justify-content:center">
           <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
           <span>${wished ? 'Saved to Wishlist' : 'Add to Wishlist'}</span></button>
      </div>
      <div class="panel" style="text-align:center">
        <h3 style="font-size:1.2rem">Need a Home Loan?</h3>
        <p style="color:var(--muted);font-size:.93rem;margin-bottom:16px">
          Our team helps with bank loans, legal verification and registration — end to end.</p>
        <a class="btn btn-outline btn-sm" href="contact.html?subject=${encodeURIComponent('Home loan help for ' + p.title)}">
          Talk to Our Team</a>
      </div>
    </aside>
  </div>`;

  /* ----- Gallery controls ----- */
  let idx = 0;
  const img = document.getElementById('gal-img');
  const counter = document.getElementById('gal-counter');
  const thumbs = [...document.querySelectorAll('#gal-thumbs button')];
  function show(i) {
    idx = (i + p.images.length) % p.images.length;
    img.src = p.images[idx];
    counter.textContent = `${idx + 1} / ${p.images.length}`;
    thumbs.forEach((t, j) => t.classList.toggle('active', j === idx));
  }
  document.getElementById('gal-next').addEventListener('click', () => show(idx + 1));
  document.getElementById('gal-prev').addEventListener('click', () => show(idx - 1));
  thumbs.forEach((t) => t.addEventListener('click', () => show(+t.dataset.idx)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
  // Touch swipe
  let touchX = null;
  img.addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
  img.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* ----- Wishlist button label sync ----- */
  Wishlist.bindHearts(root);
  const wishBtn = document.getElementById('details-wish');
  wishBtn.addEventListener('click', () => {
    setTimeout(() => {
      wishBtn.querySelector('span').textContent =
        Wishlist.has(p.id) ? 'Saved to Wishlist' : 'Add to Wishlist';
    }, 0);
  });

  /* ----- Similar properties ----- */
  const similar = PROPERTIES
    .filter((x) => x.id !== p.id && (x.city === p.city || x.type === p.type || x.purpose === p.purpose))
    .slice(0, 3);
  const simGrid = document.getElementById('similar-grid');
  if (simGrid && similar.length) {
    simGrid.innerHTML = similar.map(propertyCard).join('');
    Wishlist.bindHearts(simGrid);
    observeReveals(simGrid);
  } else {
    document.getElementById('similar-section').style.display = 'none';
  }

  /* ============================================================
     Schedule a Visit modal
     ============================================================ */
  const overlay = document.getElementById('visit-modal');
  const form = document.getElementById('visit-form');
  const success = document.getElementById('visit-success');
  document.getElementById('visit-property').textContent = `${p.title} · ${p.location}`;

  const openModal = () => { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeModal = () => { overlay.classList.remove('open'); document.body.style.overflow = ''; };
  document.getElementById('open-visit').addEventListener('click', openModal);
  document.getElementById('visit-close').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  const v = {
    name: document.getElementById('v-name'), phone: document.getElementById('v-phone'),
    date: document.getElementById('v-date'), time: document.getElementById('v-time'),
    note: document.getElementById('v-note'),
  };
  // Date cannot be in the past
  v.date.min = new Date().toISOString().split('T')[0];
  Object.values(v).forEach((el) => el.addEventListener('input', () =>
    el.closest('.field')?.classList.remove('invalid')));

  function checkVisit() {
    return [
      validateField(v.name, (x) => x.length >= 3, 'Please enter your full name.'),
      validateField(v.phone, isPhone, 'Please enter a valid 10-digit phone number.'),
      validateField(v.date, (x) => !!x && x >= new Date().toISOString().split('T')[0],
                    'Please choose today or a future date.'),
      validateField(v.time, (x) => !!x, 'Please choose a time slot.'),
    ].every(Boolean);
  }

  function saveVisit() {
    const list = JSON.parse(localStorage.getItem('prestige_visits') || '[]');
    const entry = {
      id: 'VISIT-' + Date.now().toString(36).toUpperCase(),
      propertyId: p.id, property: p.title, location: p.location,
      agent: agent.name, name: v.name.value.trim(), phone: v.phone.value.trim(),
      date: v.date.value, time: v.time.value, note: v.note.value.trim(),
      at: new Date().toISOString(),
    };
    list.push(entry);
    localStorage.setItem('prestige_visits', JSON.stringify(list));
    return entry;
  }

  function showVisitSuccess(entry) {
    form.style.display = 'none';
    success.style.display = 'block';
    document.getElementById('visit-id').textContent = entry.id;
    document.getElementById('visit-summary').textContent =
      `${entry.property} on ${new Date(entry.date + 'T00:00').toLocaleDateString('en-IN',
        { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} at ${entry.time}. ` +
      `${agent.name} will call ${entry.phone} to confirm.`;
    const msg = `Hello ${agent.name}, I have scheduled a visit.\nProperty: ${p.title} (${p.location})\n` +
                `Date: ${entry.date} · Time: ${entry.time}\nName: ${entry.name}\nPhone: ${entry.phone}\n` +
                `Visit ID: ${entry.id}${entry.note ? '\nNote: ' + entry.note : ''}`;
    document.getElementById('visit-whatsapp').href =
      `https://wa.me/${agent.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!checkVisit()) { showToast('Please fix the highlighted fields.', 'error'); return; }
    const entry = saveVisit();
    showVisitSuccess(entry);
    showToast('Visit scheduled successfully!', 'success');
  });

  document.getElementById('visit-done').addEventListener('click', () => {
    closeModal();
    setTimeout(() => { form.reset(); form.style.display = ''; success.style.display = 'none'; }, 350);
  });
});
