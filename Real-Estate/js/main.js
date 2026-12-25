/* ============================================================
   main.js — Site configuration + shared behaviour:
   header/nav, dark mode, loader, toasts, back-to-top,
   reveal animations, counters, home search & featured,
   agents/team rendering, contact form.
   ============================================================ */

/* ★★★ EDIT YOUR AGENCY DETAILS HERE (single place) ★★★
   All values below are DEMO placeholders — replace with the
   real agency name, phone/WhatsApp, email and address.     */
const CONFIG = {
  agencyName: 'Prestige Estates',               // DEMO name
  tagline: 'Luxury Homes · Trusted Advice',
  phoneDisplay: '+91 98765 43210',              // DEMO phone
  phoneHref: '+919876543210',
  whatsapp: '919876543210',                     // DEMO WhatsApp (country code + number, digits only)
  email: 'hello@prestigeestates.in',            // DEMO email
  address: 'Prestige Tower, MG Road, Bengaluru – 560001', // DEMO address
  hours: 'Mon–Sat: 9:30 AM – 7:30 PM · Sun: 10 AM – 2 PM',
};
const waLink = (msg) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- Toast notifications ---------- */
function showToast(message, type = 'info') {
  let wrap = document.getElementById('toast-wrap');
  if (!wrap) { wrap = document.createElement('div'); wrap.id = 'toast-wrap'; document.body.appendChild(wrap); }
  const icons = { info: 'fa-circle-info', success: 'fa-circle-check', error: 'fa-circle-exclamation' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${message}</span>`;
  wrap.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = '.4s';
    setTimeout(() => toast.remove(), 420); }, 3400);
}
window.showToast = showToast;

/* ---------- Form validation helper ---------- */
function validateField(input, test, message) {
  const field = input.closest('.field');
  const ok = test(input.value.trim());
  if (field) {
    field.classList.toggle('invalid', !ok);
    const err = field.querySelector('.error-msg');
    if (err && message) err.textContent = message;
  }
  return ok;
}
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v) => /^[+\d][\d\s-]{9,14}$/.test(v) && v.replace(/\D/g, '').length >= 10;
window.validateField = validateField; window.isEmail = isEmail; window.isPhone = isPhone;

/* ---------- Reveal-on-scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.12 });
function observeReveals(scope = document) {
  scope.querySelectorAll('.reveal:not(.visible)').forEach((el) => revealObserver.observe(el));
}
window.observeReveals = observeReveals;

/* ---------- Animated counters ---------- */
function animateCounters(scope = document) {
  scope.querySelectorAll('[data-count]').forEach((el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1600;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
  });
}

/* ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ----- Inject CONFIG values (phone/email/address/WhatsApp) ----- */
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.dataset.config;
    if (CONFIG[key]) el.textContent = CONFIG[key];
  });
  document.querySelectorAll('[data-config-href]').forEach((el) => {
    const kind = el.dataset.configHref;
    if (kind === 'tel') el.href = `tel:${CONFIG.phoneHref}`;
    if (kind === 'mail') el.href = `mailto:${CONFIG.email}`;
    if (kind === 'wa') el.href = waLink(`Hello ${CONFIG.agencyName}, I want to enquire about a property.`);
  });

  /* ----- Loader (never blocks longer than ~1s) ----- */
  const loader = document.getElementById('loader');
  const hideLoader = () => loader && loader.classList.add('done');
  window.addEventListener('load', () => setTimeout(hideLoader, 350));
  setTimeout(hideLoader, 1100);

  /* ----- Header scroll state + back-to-top ----- */
  const header = document.querySelector('.header');
  const toTop = document.getElementById('to-top');
  const onScroll = () => {
    header && header.classList.toggle('scrolled', window.scrollY > 40);
    toTop && toTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ----- Mobile navigation ----- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('main-nav');
  hamburger && hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.innerHTML = `<i class="fa-solid fa-${open ? 'xmark' : 'bars'}"></i>`;
    hamburger.setAttribute('aria-expanded', open);
  });
  nav && nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    if (hamburger) hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));

  /* ----- Dark / light mode (persisted) ----- */
  const themeBtn = document.getElementById('theme-toggle');
  const applyTheme = (t) => {
    document.documentElement.dataset.theme = t;
    localStorage.setItem('prestige_theme', t);
    if (themeBtn) themeBtn.innerHTML =
      `<i class="fa-solid fa-${t === 'dark' ? 'sun' : 'moon'}"></i>`;
  };
  applyTheme(localStorage.getItem('prestige_theme') || 'light');
  themeBtn && themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(`${next === 'dark' ? 'Dark' : 'Light'} mode on.`);
  });

  /* ----- Footer year ----- */
  document.querySelectorAll('.year').forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ----- Newsletter (footer) ----- */
  const newsForm = document.getElementById('newsletter-form');
  newsForm && newsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsForm.querySelector('input[type="email"]');
    if (!isEmail(input.value.trim())) { showToast('Please enter a valid email address.', 'error'); input.focus(); return; }
    const list = JSON.parse(localStorage.getItem('prestige_newsletter') || '[]');
    list.push({ email: input.value.trim(), at: new Date().toISOString() });
    localStorage.setItem('prestige_newsletter', JSON.stringify(list));
    input.value = '';
    showToast('Subscribed! New listings will reach your inbox.', 'success');
  });

  observeReveals();
  animateCounters();

  /* ================= HOME PAGE ================= */
  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    featuredGrid.innerHTML = PROPERTIES.filter((p) => p.featured).slice(0, 6).map(propertyCard).join('');
    Wishlist.bindHearts(featuredGrid);
    observeReveals(featuredGrid);
  }

  const searchForm = document.getElementById('home-search');
  if (searchForm) {
    // Populate location + type from data
    const locSel = document.getElementById('s-location');
    [...new Set(PROPERTIES.map((p) => p.city))].sort().forEach((c) =>
      locSel.insertAdjacentHTML('beforeend', `<option value="${c}">${c}</option>`));
    const typeSel = document.getElementById('s-type');
    [...new Set(PROPERTIES.map((p) => p.type))].sort().forEach((t) =>
      typeSel.insertAdjacentHTML('beforeend', `<option value="${t}">${t}</option>`));

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const min = document.getElementById('s-min').value;
      const max = document.getElementById('s-max').value;
      if (min && max && +min > +max) {
        showToast('Minimum price cannot be more than maximum price.', 'error');
        return;
      }
      const params = new URLSearchParams();
      if (locSel.value) params.set('location', locSel.value);
      if (typeSel.value) params.set('type', typeSel.value);
      const purpose = document.getElementById('s-purpose').value;
      if (purpose) params.set('purpose', purpose);
      if (min) params.set('min', min);
      if (max) params.set('max', max);
      location.href = `properties.html${params.toString() ? '?' + params : ''}`;
    });
  }

  /* ================= AGENTS + ABOUT TEAM ================= */
  const agentCard = (a) => `
    <article class="agent reveal">
      <div class="agent-photo"><img src="${a.photo}" alt="${a.name}" loading="lazy" style="object-position:${a.pos || 'top'}"
        onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"></div>
      <div class="agent-body">
        <h3>${a.name}</h3>
        <div class="role">${a.position}</div>
        <p class="meta"><i class="fa-solid fa-briefcase"></i>${a.experience} years experience · ${a.deals}+ deals closed</p>
        <p class="meta"><i class="fa-solid fa-phone"></i><a href="tel:${a.phone.replace(/\s/g, '')}">${a.phone}</a></p>
        <p class="meta"><i class="fa-solid fa-envelope"></i><a href="mailto:${a.email}">${a.email}</a></p>
        <div class="agent-actions">
          <a class="btn btn-wa" target="_blank" rel="noopener"
             href="https://wa.me/${a.whatsapp}?text=${encodeURIComponent('Hello ' + a.name + ', I want to enquire about a property.')}">
             <i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
          <a class="btn btn-outline" href="tel:${a.phone.replace(/\s/g, '')}"><i class="fa-solid fa-phone"></i> Call</a>
        </div>
      </div>
    </article>`;
  const agentsGrid = document.getElementById('agents-grid');
  if (agentsGrid) { agentsGrid.innerHTML = AGENTS.map(agentCard).join(''); observeReveals(agentsGrid); }
  const teamGrid = document.getElementById('team-grid');
  if (teamGrid) { teamGrid.innerHTML = AGENTS.map(agentCard).join(''); observeReveals(teamGrid); }

  /* ================= CONTACT PAGE ================= */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const f = {
      name: document.getElementById('c-name'), email: document.getElementById('c-email'),
      phone: document.getElementById('c-phone'), subject: document.getElementById('c-subject'),
      message: document.getElementById('c-message'),
    };
    // Pre-fill subject from ?subject= (e.g. Sell / Rent enquiry buttons)
    const subj = new URLSearchParams(location.search).get('subject');
    if (subj) f.subject.value = subj;

    const check = () => [
      validateField(f.name, (v) => v.length >= 3, 'Please enter your full name.'),
      validateField(f.email, isEmail, 'Please enter a valid email address.'),
      validateField(f.phone, isPhone, 'Please enter a valid 10-digit phone number.'),
      validateField(f.subject, (v) => v.length >= 3, 'Please enter a subject.'),
      validateField(f.message, (v) => v.length >= 10, 'Please write at least 10 characters.'),
    ].every(Boolean);
    Object.values(f).forEach((el) => el.addEventListener('input', () =>
      el.closest('.field')?.classList.remove('invalid')));

    const saveEnquiry = () => {
      const list = JSON.parse(localStorage.getItem('prestige_enquiries') || '[]');
      const entry = { id: 'ENQ-' + Date.now().toString(36).toUpperCase(),
        name: f.name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
        subject: f.subject.value.trim(), message: f.message.value.trim(),
        at: new Date().toISOString() };
      list.push(entry);
      localStorage.setItem('prestige_enquiries', JSON.stringify(list));
      return entry;
    };
    const showSuccess = (entry) => {
      document.getElementById('contact-success').style.display = 'block';
      document.getElementById('contact-success').scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('enquiry-id').textContent = entry.id;
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!check()) { showToast('Please fix the highlighted fields.', 'error'); return; }
      const entry = saveEnquiry();
      showSuccess(entry);
      showToast('Enquiry sent successfully. We will contact you soon!', 'success');
      contactForm.reset();
    });

    document.getElementById('contact-whatsapp').addEventListener('click', () => {
      if (!check()) { showToast('Please fix the highlighted fields first.', 'error'); return; }
      const entry = saveEnquiry();
      const msg = `Hello ${CONFIG.agencyName},\nName: ${entry.name}\nPhone: ${entry.phone}\n` +
                  `Subject: ${entry.subject}\nMessage: ${entry.message}\n(Enquiry ID: ${entry.id})`;
      window.open(waLink(msg), '_blank');
      showSuccess(entry);
      contactForm.reset();
    });
  }
});
