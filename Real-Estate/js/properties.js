/* ============================================================
   properties.js — Sample data (agents + properties),
   property card builder, and Properties page search/filters.
   Edit AGENTS / PROPERTIES below to use real listings.
   Prices are in INR (₹). Rent prices are per month.
   ============================================================ */

/* ---------- Image helper (Unsplash CDN, lazy + fallback) ---------- */
const IMG = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const FALLBACK_IMG = IMG('1568605114967-8130f3a36994');

/* ---------- Agents (shared by Agents, About & Details pages) ----------
   DEMO DATA: replace names, photos, phone and email with real agents. */
const AGENTS = [
  { id: 'agent-1', name: 'Aarav Mehta', position: 'Senior Property Consultant',
    experience: 12, phone: '+91 98765 43210', whatsapp: '919876543210',
    email: 'aarav@prestigeestates.in', deals: 340,
    photo: IMG('1519085360753-af0119f7cbe7', 600), pos: 'center 20%',
    bio: 'Luxury homes and investment properties across Bengaluru and Hyderabad.' },
  { id: 'agent-2', name: 'Priya Sharma', position: 'Luxury Homes Specialist',
    experience: 9, phone: '+91 98765 43211', whatsapp: '919876543211',
    email: 'priya@prestigeestates.in', deals: 265,
    photo: IMG('1567532939604-b6b5b0db2604', 600), pos: 'center 68%',
    bio: 'Premium apartments and penthouses in Mumbai and Pune.' },
  { id: 'agent-3', name: 'Rohan Kapoor', position: 'Commercial Property Expert',
    experience: 10, phone: '+91 98765 43212', whatsapp: '919876543212',
    email: 'rohan@prestigeestates.in', deals: 198,
    photo: IMG('1547425260-76bcadfb4f2c', 600), pos: 'center 25%',
    bio: 'Office spaces, retail and commercial leasing for growing businesses.' },
  { id: 'agent-4', name: 'Sneha Iyer', position: 'Residential Sales Advisor',
    experience: 7, phone: '+91 98765 43213', whatsapp: '919876543213',
    email: 'sneha@prestigeestates.in', deals: 176,
    photo: IMG('1580489944761-15a19d654956', 600), pos: 'center 25%',
    bio: 'Family homes and first-time buyers in Chennai, Kolkata and Delhi NCR.' },
];
const getAgent = (id) => AGENTS.find((a) => a.id === id) || AGENTS[0];

/* ---------- Properties (14 demo listings) ----------
   purpose: 'buy' | 'rent' · type: Villa/Apartment/Penthouse/House/
   Duplex/Commercial/Plot · beds/baths 0 for plot & commercial. */
const PROPERTIES = [
  { id: 'prop-1', title: 'Skyline Luxury Villa with Private Pool', price: 38500000,
    purpose: 'buy', type: 'Villa', location: 'Whitefield, Bengaluru', city: 'Bengaluru',
    beds: 5, baths: 6, area: 5200, featured: true, agentId: 'agent-1',
    images: [IMG('1613490493576-7fde63acd811', 1200), IMG('1600607687939-ce8a6c25118c', 1200), IMG('1600566752355-35792bedcfea', 1200), IMG('1616594039964-ae9021a400a0', 1200)],
    description: 'A stunning 5 BHK luxury villa in a gated Whitefield community with a private pool, double-height living room, Italian marble flooring and a landscaped garden. Minutes from ITPL, top schools and hospitals.',
    amenities: ['Private Pool', 'Home Theatre', 'Modular Kitchen', '3-Car Parking', 'Power Backup', '24x7 Security', 'Clubhouse', 'Garden'] },
  { id: 'prop-2', title: 'Palm Grove Sea-Facing Penthouse', price: 65000000,
    purpose: 'buy', type: 'Penthouse', location: 'Bandra West, Mumbai', city: 'Mumbai',
    beds: 4, baths: 5, area: 3800, featured: true, agentId: 'agent-2',
    images: [IMG('1600210492486-724fe5c67fb0', 1200), IMG('1600121848594-d8644e57abab', 1200), IMG('1616486338812-3dadae4b4ace', 1200), IMG('1545324418-cc1a3fa10c00', 1200)],
    description: 'An exclusive sea-facing penthouse with a private terrace, floor-to-ceiling glass and designer interiors in the heart of Bandra West. Two reserved car parks and full concierge service included.',
    amenities: ['Sea View', 'Private Terrace', 'Concierge', '2-Car Parking', 'Gym & Spa', 'Smart Home', 'Servant Room', 'High-Speed Lift'] },
  { id: 'prop-3', title: 'Greenview 3 BHK Smart Apartment', price: 11500000,
    purpose: 'buy', type: 'Apartment', location: 'Hinjewadi, Pune', city: 'Pune',
    beds: 3, baths: 3, area: 1450, featured: true, agentId: 'agent-2',
    images: [IMG('1560448204-e02f11c3d0e2', 1200), IMG('1493809842364-78817add7ffb', 1200), IMG('1556912167-f556f1f39fdf', 1200), IMG('1545324418-cc1a3fa10c00', 1200)],
    description: 'A bright, vastu-compliant 3 BHK in a premium Hinjewadi township with clubhouse, pool and metro connectivity. Ideal for IT professionals and growing families.',
    amenities: ['Swimming Pool', 'Clubhouse', 'Kids Play Area', 'Covered Parking', 'Power Backup', 'Jogging Track', 'CCTV Security', 'Rainwater Harvesting'] },
  { id: 'prop-4', title: 'Lakeview Elegant Family Home', price: 24000000,
    purpose: 'buy', type: 'House', location: 'Jubilee Hills, Hyderabad', city: 'Hyderabad',
    beds: 4, baths: 4, area: 3600, featured: false, agentId: 'agent-1',
    images: [IMG('1600596542815-ffad4c1539a9', 1200), IMG('1600607687920-4e2a09cf159d', 1200), IMG('1616594039964-ae9021a400a0', 1200), IMG('1600566753086-00f18fb6b3ea', 1200)],
    description: 'A graceful 4 BHK independent home overlooking the lake in Jubilee Hills, with a sunlit courtyard, premium woodwork and a rooftop sit-out. Clear title, ready to move in.',
    amenities: ['Lake View', 'Rooftop Sit-out', 'Modular Kitchen', '2-Car Parking', 'Borewell + Municipal Water', 'Vaastu Compliant', 'Store Room', 'Balcony'] },
  { id: 'prop-5', title: 'City Centre Premium Office Space', price: 42000000,
    purpose: 'buy', type: 'Commercial', location: 'Connaught Place, Delhi', city: 'Delhi',
    beds: 0, baths: 4, area: 4200, featured: false, agentId: 'agent-3',
    images: [IMG('1497366216548-37526070297c', 1200), IMG('1497366811353-6870744d04b2', 1200), IMG('1486406146926-c627a92ad1ab', 1200), IMG('1554469384-e58fac16e23a', 1200)],
    description: 'A Grade-A office floor in Connaught Place with 60+ workstations, boardroom, cabins and pantry. High rental yield location, ideal for investors and expanding companies.',
    amenities: ['60+ Workstations', 'Boardroom', 'Central AC', '100% Power Backup', 'Basement Parking', 'Fire Safety Systems', 'Reception Lobby', 'Metro Nearby'] },
  { id: 'prop-6', title: 'Cozy 2 BHK Apartment near Metro', price: 65000,
    purpose: 'rent', type: 'Apartment', location: 'Andheri West, Mumbai', city: 'Mumbai',
    beds: 2, baths: 2, area: 950, featured: true, agentId: 'agent-2',
    images: [IMG('1522708323590-d24dbb6b0267', 1200), IMG('1502672260266-1c1ef2d93688', 1200), IMG('1560185127-6ed189bf02f4', 1200), IMG('1556912167-f556f1f39fdf', 1200)],
    description: 'A fully furnished 2 BHK just 5 minutes from the metro station. Perfect for working couples — includes ACs, wardrobes, modular kitchen and one covered parking.',
    amenities: ['Fully Furnished', 'AC in All Rooms', 'Covered Parking', 'Lift', '24x7 Water', 'Security', 'Washing Machine', 'Wi-Fi Ready'] },
  { id: 'prop-7', title: 'Royal Heritage Villa with Courtyard', price: 57500000,
    purpose: 'buy', type: 'Villa', location: 'Alwarpet, Chennai', city: 'Chennai',
    beds: 5, baths: 6, area: 6100, featured: true, agentId: 'agent-4',
    images: [IMG('1512917774080-9991f1c4c750', 1200), IMG('1600121848594-d8644e57abab', 1200), IMG('1600607687939-ce8a6c25118c', 1200), IMG('1600566752355-35792bedcfea', 1200)],
    description: 'A palatial heritage-style villa in Alwarpet blending classic architecture with modern luxury — private pool, home office, puja room and staff quarters on a quiet tree-lined street.',
    amenities: ['Private Pool', 'Home Office', 'Puja Room', 'Staff Quarters', '4-Car Parking', 'Generator Backup', 'Landscaped Garden', 'CCTV'] },
  { id: 'prop-8', title: 'Modern 4 BHK Duplex with Terrace', price: 18500000,
    purpose: 'buy', type: 'Duplex', location: 'Sector 62, Noida', city: 'Noida',
    beds: 4, baths: 4, area: 2800, featured: false, agentId: 'agent-4',
    images: [IMG('1600585154340-be6161a56a0c', 1200), IMG('1600210492486-724fe5c67fb0', 1200), IMG('1616486338812-3dadae4b4ace', 1200), IMG('1616594039964-ae9021a400a0', 1200)],
    description: 'A contemporary duplex with a private terrace, double-height windows and a family lounge on the upper floor. Gated society with clubhouse, near Sector 62 metro and IT parks.',
    amenities: ['Private Terrace', 'Family Lounge', 'Clubhouse', '2-Car Parking', 'Power Backup', 'Park Facing', 'Modular Kitchen', 'Security'] },
  { id: 'prop-9', title: 'Sunrise 2 BHK Family Apartment', price: 28000,
    purpose: 'rent', type: 'Apartment', location: 'Salt Lake, Kolkata', city: 'Kolkata',
    beds: 2, baths: 2, area: 1050, featured: false, agentId: 'agent-4',
    images: [IMG('1502672260266-1c1ef2d93688', 1200), IMG('1493809842364-78817add7ffb', 1200), IMG('1560185009-5bf9f2849488', 1200), IMG('1556912167-f556f1f39fdf', 1200)],
    description: 'A well-ventilated east-facing 2 BHK in Salt Lake Sector V, close to offices, schools and markets. Semi-furnished with wardrobes, fans, lights and geysers.',
    amenities: ['Semi-Furnished', 'East Facing', 'Lift', 'Covered Parking', '24x7 Water', 'Security', 'Balcony', 'Market Nearby'] },
  { id: 'prop-10', title: 'Premium Residential Plot near Airport', price: 9500000,
    purpose: 'buy', type: 'Plot', location: 'Devanahalli, Bengaluru', city: 'Bengaluru',
    beds: 0, baths: 0, area: 2400, featured: false, agentId: 'agent-1',
    images: [IMG('1500382017468-9049fed747ef', 1200), IMG('1605146769289-440113cc3d00', 1200), IMG('1568605114967-8130f3a36994', 1200), IMG('1448630360428-65456885c650', 1200)],
    description: 'A clear-title 2,400 sq. ft. residential plot in a gated layout near Kempegowda International Airport. BDA-approved, with underground utilities and wide internal roads — strong appreciation potential.',
    amenities: ['Clear Title', 'Gated Layout', 'Underground Utilities', 'Wide Roads', 'Park & Clubhouse', 'Near Airport', 'Bank Loan Approved', 'Immediate Registration'] },
  { id: 'prop-11', title: 'Gardenia 4 BHK Luxury Apartment', price: 95000,
    purpose: 'rent', type: 'Apartment', location: 'Koregaon Park, Pune', city: 'Pune',
    beds: 4, baths: 4, area: 2600, featured: false, agentId: 'agent-2',
    images: [IMG('1600607687644-c7171b42498f', 1200), IMG('1616486338812-3dadae4b4ace', 1200), IMG('1600210492486-724fe5c67fb0', 1200), IMG('1600566752355-35792bedcfea', 1200)],
    description: 'A spacious, fully furnished 4 BHK in leafy Koregaon Park with a large deck balcony, servant room and two car parks. Walking distance to cafes, schools and the Osho garden.',
    amenities: ['Fully Furnished', 'Deck Balcony', 'Servant Room', '2-Car Parking', 'Pool & Gym', 'Power Backup', 'Concierge', 'Pet Friendly'] },
  { id: 'prop-12', title: 'Classic Independent House with Garden', price: 29500000,
    purpose: 'buy', type: 'House', location: 'Indiranagar, Bengaluru', city: 'Bengaluru',
    beds: 4, baths: 4, area: 3400, featured: true, agentId: 'agent-1',
    images: [IMG('1564013799919-ab600027ffc6', 1200), IMG('1600607687920-4e2a09cf159d', 1200), IMG('1556912167-f556f1f39fdf', 1200), IMG('1616594039964-ae9021a400a0', 1200)],
    description: 'A charming independent house on a quiet Indiranagar street with a mature garden, teak woodwork and a home office. Walk to 100 Ft Road cafes, metro and top schools.',
    amenities: ['Private Garden', 'Home Office', 'Teak Woodwork', '2-Car Parking', 'Solar Water Heater', 'Borewell', 'Store Room', 'Terrace'] },
  { id: 'prop-13', title: 'Business Hub Furnished Office', price: 180000,
    purpose: 'rent', type: 'Commercial', location: 'HITEC City, Hyderabad', city: 'Hyderabad',
    beds: 0, baths: 3, area: 3000, featured: false, agentId: 'agent-3',
    images: [IMG('1497366811353-6870744d04b2', 1200), IMG('1497366216548-37526070297c', 1200), IMG('1486406146926-c627a92ad1ab', 1200), IMG('1460317442991-0ec209397118', 1200)],
    description: 'A plug-and-play furnished office for 40 seats in HITEC City with meeting rooms, cafeteria access and ample parking. Flexible lease terms for startups and IT teams.',
    amenities: ['40 Workstations', 'Meeting Rooms', 'Plug & Play', 'Cafeteria Access', 'Ample Parking', '24x7 Access', 'High-Speed Internet', 'Housekeeping'] },
  { id: 'prop-14', title: 'Serene 3 BHK Lake-View Apartment', price: 26500000,
    purpose: 'buy', type: 'Apartment', location: 'Powai, Mumbai', city: 'Mumbai',
    beds: 3, baths: 3, area: 1750, featured: false, agentId: 'agent-2',
    images: [IMG('1545324418-cc1a3fa10c00', 1200), IMG('1560448204-e02f11c3d0e2', 1200), IMG('1493809842364-78817add7ffb', 1200), IMG('1600566752355-35792bedcfea', 1200)],
    description: 'A serene lake-view 3 BHK in a premium Powai tower with resort-style amenities, jogging track and excellent schools nearby. Higher floor, abundant natural light.',
    amenities: ['Lake View', 'Resort Amenities', 'Jogging Track', '2-Car Parking', 'Pool & Gym', 'Kids Zone', 'Power Backup', 'Security'] },
];
const getProperty = (id) => PROPERTIES.find((p) => p.id === id);

/* ---------- Price formatting: ₹ Crore / Lakh / per month ---------- */
function formatPrice(p) {
  if (p.purpose === 'rent')
    return `₹${p.price.toLocaleString('en-IN')}<small> / month</small>`;
  if (p.price >= 10000000) return `₹${(p.price / 10000000).toFixed(2).replace(/\.?0+$/, '')} Crore`;
  if (p.price >= 100000) return `₹${(p.price / 100000).toFixed(1).replace(/\.0$/, '')} Lakh`;
  return `₹${p.price.toLocaleString('en-IN')}`;
}
const formatPriceText = (p) => formatPrice(p).replace(/<[^>]+>/g, '');

/* ---------- Reusable property card ---------- */
function propertyCard(p) {
  const wished = window.Wishlist && Wishlist.has(p.id);
  const specs = [
    p.beds ? `<span><i class="fa-solid fa-bed"></i>${p.beds} Beds</span>` : '',
    p.baths ? `<span><i class="fa-solid fa-bath"></i>${p.baths} Baths</span>` : '',
    `<span><i class="fa-solid fa-ruler-combined"></i>${p.area.toLocaleString('en-IN')} sq. ft.</span>`,
  ].join('');
  return `
  <article class="card reveal">
    <div class="card-media">
      <img src="${p.images[0]}" alt="${p.title}" loading="lazy"
           onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
      <span class="purpose-badge ${p.purpose}">${p.purpose === 'buy' ? 'For Sale' : 'For Rent'}</span>
      <span class="type-badge">${p.type}</span>
      <button class="heart-btn ${wished ? 'active' : ''}" data-wish="${p.id}"
              aria-label="Add ${p.title} to wishlist" title="Wishlist">
        <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
      </button>
    </div>
    <div class="card-body">
      <div class="card-price">${formatPrice(p)}</div>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-loc"><i class="fa-solid fa-location-dot"></i>${p.location}</p>
      <div class="card-specs">${specs}</div>
      <div class="card-actions">
        <a class="btn btn-sm" href="property-details.html?id=${p.id}">View Details</a>
        <a class="btn btn-sm btn-outline" target="_blank" rel="noopener"
           href="https://wa.me/${getAgent(p.agentId).whatsapp}?text=${encodeURIComponent('Hello, I am interested in "' + p.title + '" (' + formatPriceText(p) + ') at ' + p.location + '. Please share more details.')}">
          <i class="fa-brands fa-whatsapp"></i> Enquire</a>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   Properties page: filters + sorting + query-param search
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('properties-grid');
  if (!grid) return; // not the properties page

  const els = {
    location: document.getElementById('f-location'),
    type: document.getElementById('f-type'),
    beds: document.getElementById('f-beds'),
    min: document.getElementById('f-min'),
    max: document.getElementById('f-max'),
    sort: document.getElementById('f-sort'),
    count: document.getElementById('result-count'),
    empty: document.getElementById('empty-state'),
    purposeBtns: document.querySelectorAll('.purpose-toggle button'),
  };
  let purpose = 'all';

  // Fill location + type dropdowns from data
  [...new Set(PROPERTIES.map((p) => p.city))].sort().forEach((c) =>
    els.location.insertAdjacentHTML('beforeend', `<option value="${c}">${c}</option>`));
  [...new Set(PROPERTIES.map((p) => p.type))].sort().forEach((t) =>
    els.type.insertAdjacentHTML('beforeend', `<option value="${t}">${t}</option>`));

  // Apply home-page search params (?location=&type=&purpose=&min=&max=)
  const q = new URLSearchParams(location.search);
  if (q.get('location')) {
    const match = [...els.location.options].find((o) =>
      o.value.toLowerCase() === q.get('location').toLowerCase());
    if (match) els.location.value = match.value;
  }
  if (q.get('type')) els.type.value = q.get('type');
  if (q.get('min')) els.min.value = q.get('min');
  if (q.get('max')) els.max.value = q.get('max');
  if (q.get('purpose')) setPurpose(q.get('purpose'));

  function setPurpose(v) {
    purpose = ['buy', 'rent'].includes(v) ? v : 'all';
    els.purposeBtns.forEach((b) => b.classList.toggle('active', b.dataset.purpose === purpose));
  }
  els.purposeBtns.forEach((b) => b.addEventListener('click', () => { setPurpose(b.dataset.purpose); render(); }));

  function filtered() {
    let list = PROPERTIES.filter((p) => {
      if (purpose !== 'all' && p.purpose !== purpose) return false;
      if (els.location.value && p.city !== els.location.value) return false;
      if (els.type.value && p.type !== els.type.value) return false;
      if (els.beds.value && p.beds < +els.beds.value) return false;
      if (els.min.value && p.price < +els.min.value) return false;
      if (els.max.value && p.price > +els.max.value) return false;
      return true;
    });
    const s = els.sort.value;
    if (s === 'price-low') list.sort((a, b) => a.price - b.price);
    if (s === 'price-high') list.sort((a, b) => b.price - a.price);
    if (s === 'area') list.sort((a, b) => b.area - a.area);
    if (s === 'featured') list.sort((a, b) => (b.featured === true) - (a.featured === true));
    return list;
  }

  function render() {
    const list = filtered();
    grid.innerHTML = list.map(propertyCard).join('');
    els.count.innerHTML = `Showing <b>${list.length}</b> of <b>${PROPERTIES.length}</b> properties`;
    els.empty.style.display = list.length ? 'none' : 'block';
    grid.style.display = list.length ? 'grid' : 'none';
    if (window.Wishlist) Wishlist.bindHearts(grid);
    if (window.observeReveals) observeReveals(grid);
  }

  [els.location, els.type, els.beds, els.sort].forEach((el) => el.addEventListener('change', render));
  [els.min, els.max].forEach((el) => el.addEventListener('input', render));

  window.resetFilters = () => {
    els.location.value = els.type.value = els.beds.value = '';
    els.min.value = els.max.value = '';
    els.sort.value = 'featured';
    setPurpose('all');
    render();
    showToast('Filters cleared — showing all properties.', 'success');
  };
  document.getElementById('reset-filters').addEventListener('click', resetFilters);
  document.getElementById('empty-reset').addEventListener('click', resetFilters);

  render();
});
