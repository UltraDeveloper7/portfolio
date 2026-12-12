const assets = 'assets/';
const properties = [
  {
    id: 'pagkrati', title: 'Διαμέρισμα με παρκέ στο Παγκράτι', place: 'Παγκράτι, Αθήνα', city: 'athens', deal: 'sale', type: 'Διαμέρισμα',
    area: 82, beds: 2, price: 245000,
    copy: 'Το καθιστικό και η τραπεζαρία μοιράζονται το μεγάλο άνοιγμα προς το μπαλκόνι. Στο πίσω μέρος βρίσκονται τα δύο υπνοδωμάτια και η ανεξάρτητη κουζίνα.',
    photos: [['estate-pangrati.webp', 'Καθιστικό με ξύλινο παρκέ και μπαλκονόπορτες']]
  },
  {
    id: 'thessaloniki', title: 'Διαμέρισμα στον έκτο όροφο', place: 'Κέντρο, Θεσσαλονίκη', city: 'thessaloniki', deal: 'rent', type: 'Διαμέρισμα',
    area: 66, beds: 1, price: 690,
    copy: 'Το επιπλωμένο καθιστικό βλέπει προς την πόλη. Η κάτοψη περιλαμβάνει ένα υπνοδωμάτιο, κουζίνα και χώρο εργασίας δίπλα στο παράθυρο.',
    photos: [['estate-thessaloniki.webp', 'Καθιστικό με ξύλινα έπιπλα και θέα στην πόλη']]
  },
  {
    id: 'smyrni', title: 'Διώροφη κατοικία με αυλή', place: 'Νέα Σμύρνη, Αθήνα', city: 'athens', deal: 'sale', type: 'Μονοκατοικία',
    area: 122, beds: 3, price: 345000,
    copy: 'Οι κοινόχρηστοι χώροι ανοίγουν στην αυλή του ισογείου. Στον επάνω όροφο βρίσκονται τα υπνοδωμάτια και ένα μπαλκόνι προς τον δρόμο.',
    photos: [['estate-townhouse.webp', 'Διώροφη λευκή κατοικία με μπαλκόνι σε ήσυχο δρόμο']]
  },
  {
    id: 'paros', title: 'Πέτρινη κατοικία στην Πάρο', place: 'Πάρος, Κυκλάδες', city: 'cyclades', deal: 'sale', type: 'Μονοκατοικία',
    area: 146, beds: 3, price: 890000,
    copy: 'Η κατοικία ακολουθεί την κλίση του εδάφους. Η βεράντα συνεχίζει το καθιστικό προς τη θάλασσα, ενώ η πέτρα και το ξύλο επαναλαμβάνονται μέσα και έξω.',
    photos: [['estate-coast.webp', 'Πέτρινη κατοικία με βεράντα και θέα προς το Αιγαίο'], ['estate-stone.webp', 'Καθιστικό από φυσική πέτρα με τοξωτό άνοιγμα προς τη θάλασσα']]
  },
  {
    id: 'olive', title: 'Κατοικία στον ελαιώνα', place: 'Αίγινα, Αργοσαρωνικός', city: 'aegina', deal: 'sale', type: 'Μονοκατοικία',
    area: 164, beds: 3, price: 735000,
    copy: 'Ένας χαμηλός όγκος στη σκιά των ελιών. Οι κύριοι χώροι βλέπουν στον κήπο μέσα από μεγάλα ανοίγματα, με υπαίθριο καθιστικό δίπλα στην κουζίνα.',
    photos: [['house.webp', 'Σύγχρονη πετρόχτιστη κατοικία σε μεσογειακό τοπίο']]
  }
];

const params = new URLSearchParams(location.search);
const site = params.get('site') === 'thea' ? 'thea' : 'tetragona';
const curated = site === 'thea';
const inventory = properties.filter(property => curated ? ['paros', 'olive'].includes(property.id) : property.city === 'athens' || property.city === 'thessaloniki');
const property = inventory.find(entry => entry.id === params.get('property'));
const name = curated ? 'Θέα' : 'Τετράγωνα';
const root = document.querySelector('#estate-main');
const nav = document.querySelector('#estate-nav');
const filters = ['deal', 'city', 'limit', 'sort', 'saved'];
const currency = new Intl.NumberFormat('el-GR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const favoriteKey = 'portfolio-estate-favorites';
let favorites = loadFavorites();

function add(parent, tag, content = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = content;
  element.className = className;
  parent.append(element);
  return element;
}

function link(parent, text, href, className = '') {
  const element = add(parent, 'a', text, className);
  element.href = href;
  return element;
}

function photo(parent, [path, alt], eager = false) {
  const image = add(parent, 'img');
  image.src = assets + path;
  image.alt = alt;
  image.width = 1200;
  image.height = 800;
  if (eager) image.fetchPriority = 'high';
  else image.loading = 'lazy';
  return image;
}

function url(id, keep = true) {
  const query = new URLSearchParams({ site });
  if (id) query.set('property', id);
  if (keep && !curated) {
    filters.forEach(key => {
      if (params.get(key)) query.set(key, params.get(key));
    });
  }
  return 'estate.html?' + query.toString();
}

function loadFavorites() {
  try {
    const list = JSON.parse(localStorage.getItem(favoriteKey) || '[]');
    return new Set(Array.isArray(list) ? list.filter(value => typeof value === 'string') : []);
  } catch {
    return new Set();
  }
}

function favorite(parent, record, onToggle = () => {}) {
  const button = add(parent, 'button', '', 'estate-button secondary favorite');
  button.type = 'button';
  const display = () => {
    const saved = favorites.has(record.id);
    button.textContent = saved ? 'Αποθηκευμένο' : 'Αποθήκευση';
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', 'Αποθήκευση ακινήτου ' + record.title);
  };
  display();
  button.addEventListener('click', () => {
    if (favorites.has(record.id)) favorites.delete(record.id);
    else favorites.add(record.id);
    try {
      localStorage.setItem(favoriteKey, JSON.stringify([...favorites]));
    } catch {
      // The current page still supports favorites when browser storage is unavailable.
    }
    display();
    onToggle();
  });
}

function price(record) {
  return currency.format(record.price) + (record.deal === 'rent' ? ' / μήνα' : '');
}

function dealName(record) {
  return record.deal === 'rent' ? 'Ενοικίαση' : 'Πώληση';
}

function card(parent, record, redraw) {
  const item = add(parent, 'article', '', 'property-card');
  const cover = link(item, '', url(record.id), 'property-cover');
  cover.setAttribute('aria-label', 'Προβολή ' + record.title);
  photo(cover, record.photos[0]);
  const content = add(item, 'div', '', 'property-copy');
  add(content, 'p', record.place + ' · ' + dealName(record), 'property-place');
  const title = add(content, 'h3');
  link(title, record.title, url(record.id));
  add(content, 'p', record.area + ' τ.μ. · ' + record.beds + (record.beds === 1 ? ' υπνοδωμάτιο' : ' υπνοδωμάτια'), 'property-facts');
  const bottom = add(content, 'div', '', 'property-bottom');
  add(bottom, 'strong', price(record));
  favorite(bottom, record, redraw);
}

function select(parent, text, key, values) {
  const group = add(parent, 'label', text);
  const control = add(group, 'select');
  const selected = params.get(key) || '';
  control.name = key;
  values.forEach(([value, name]) => control.add(new Option(name, value, false, value === selected)));
  return control;
}

function renderSearch() {
  link(nav, 'Ακίνητα', '#listings');
  const favoritesToggle = add(nav, 'button', 'Αποθηκευμένα', 'nav-button');
  favoritesToggle.type = 'button';
  favoritesToggle.setAttribute('aria-controls', 'listings');
  const hero = add(root, 'section', '', 'search-hero');
  const inner = add(hero, 'div', '', 'frame');
  add(inner, 'h1', 'Βρείτε κατοικία');
  add(inner, 'p', 'Αγορά ή ενοικίαση σε Αθήνα και Θεσσαλονίκη.', 'search-intro');
  const form = add(inner, 'form', '', 'property-filters');
  const deal = select(form, 'Συναλλαγή', 'deal', [['','Όλες'],['sale','Αγορά'],['rent','Ενοικίαση']]);
  select(form, 'Περιοχή', 'city', [['','Όλες'],['athens','Αθήνα'],['thessaloniki','Θεσσαλονίκη']]);
  const budgetLabel = add(form, 'label');
  const budgetText = add(budgetLabel, 'span', 'Μέγιστη τιμή (€)');
  const budget = add(budgetLabel, 'input');
  budget.name = 'limit';
  budget.type = 'number';
  budget.min = '0';
  budget.inputMode = 'numeric';
  budget.value = params.get('limit') || '';
  budget.placeholder = 'Χωρίς όριο';
  const submit = add(form, 'button', 'Αναζήτηση', 'estate-button');
  submit.type = 'submit';

  const listing = add(root, 'section', '', 'frame listings');
  listing.id = 'listings';
  const heading = add(listing, 'div', '', 'listing-heading');
  const titles = add(heading, 'div');
  add(titles, 'h2', 'Αποτελέσματα');
  const status = add(titles, 'p', '', 'listing-status');
  status.setAttribute('role', 'status');
  const sorting = add(heading, 'div', '', 'sort-controls');
  const sort = select(sorting, 'Ταξινόμηση', 'sort', [['','Προτεινόμενα'],['price','Χαμηλότερη τιμή'],['area','Μεγαλύτερο εμβαδόν']]);
  sort.setAttribute('form', 'estate-filters');
  form.id = 'estate-filters';
  const reset = add(sorting, 'button', 'Καθαρισμός φίλτρων', 'estate-button secondary');
  reset.type = 'button';
  const grid = add(listing, 'div', '', 'property-grid');

  function syncBudgetLabel() {
    budget.disabled = !deal.value;
    budgetText.textContent = deal.value === 'rent' ? 'Μέγιστο μίσθωμα (€/μήνα)' : 'Μέγιστη τιμή (€)';
    budget.placeholder = deal.value ? 'Χωρίς όριο' : 'Πρώτα συναλλαγή';
  }

  function refresh(redirectFocus = false) {
    const current = new FormData(form);
    const saved = params.get('saved') === '1';
    ['deal', 'city', 'limit', 'sort'].forEach(key => {
      const value = current.get(key);
      if (value) params.set(key, value);
      else params.delete(key);
    });
    try {
      history.replaceState(null, '', url());
    } catch {
      // Browser-local files can still use the controls if history updates are denied.
    }
    const selected = inventory.filter(record =>
      (!current.get('deal') || record.deal === current.get('deal')) &&
      (!current.get('city') || record.city === current.get('city')) &&
      (!current.get('limit') || record.price <= Number(current.get('limit'))) &&
      (!saved || favorites.has(record.id))
    );
    if (current.get('sort') === 'price') {
      // Group rents and sales separately so unlike price units are never ranked together.
      selected.sort((a, b) => a.deal.localeCompare(b.deal) || a.price - b.price);
    }
    if (current.get('sort') === 'area') selected.sort((a, b) => b.area - a.area);
    grid.replaceChildren();
    favoritesToggle.setAttribute('aria-pressed', String(saved));
    status.textContent = selected.length === 1 ? '1 ενδεικτικό ακίνητο' : selected.length + ' ενδεικτικά ακίνητα';
    if (saved) status.textContent = 'Αποθηκευμένα · ' + status.textContent;
    selected.forEach(record => card(grid, record, () => {
      if (saved) refresh(true);
    }));
    if (!selected.length) {
      add(grid, 'p', saved ? 'Δεν υπάρχουν αποθηκευμένα ακίνητα με αυτά τα φίλτρα.' : 'Δεν βρέθηκε ακίνητο με αυτά τα φίλτρα. Δοκιμάστε άλλη περιοχή ή τιμή.', 'empty-list');
    }
    if (redirectFocus) favoritesToggle.focus();
  }

  deal.addEventListener('change', () => {
    budget.value = '';
    syncBudgetLabel();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    refresh();
    listing.scrollIntoView();
  });
  sort.addEventListener('change', () => refresh());
  reset.addEventListener('click', () => {
    [...form.elements].forEach(field => {
      if (field.matches('select,input')) field.value = '';
    });
    syncBudgetLabel();
    refresh();
  });
  favoritesToggle.addEventListener('click', () => {
    if (params.get('saved')) params.delete('saved');
    else params.set('saved', '1');
    refresh();
    listing.scrollIntoView();
  });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    favorites = loadFavorites();
    refresh();
  });
  syncBudgetLabel();
  refresh();
}

function renderCollection() {
  link(nav, 'Η συλλογή', '#listings');
  const hero = add(root, 'section', '', 'curated-hero frame');
  const copy = add(hero, 'div', '', 'curated-copy');
  add(copy, 'h1', 'Κατοικίες με χαρακτήρα');
  add(copy, 'p', 'Δύο κατοικίες στο Αιγαίο, μέσα από τον χώρο, τα υλικά και το τοπίο.');
  link(copy, 'Περιήγηση στη συλλογή', '#listings', 'estate-button');
  const featured = inventory[0];
  const figure = add(hero, 'figure');
  const cover = link(figure, '', url(featured.id), 'curated-cover');
  cover.setAttribute('aria-label', 'Προβολή ' + featured.title);
  photo(cover, featured.photos[0], true);
  add(figure, 'figcaption', featured.title);
  const collection = add(root, 'section', '', 'frame collection');
  collection.id = 'listings';
  add(collection, 'h2', 'Η συλλογή');
  const grid = add(collection, 'div', '', 'property-grid');
  inventory.forEach(record => card(grid, record));
}

function renderProperty(record) {
  link(nav, curated ? 'Η συλλογή' : 'Όλα τα ακίνητα', url(null) + '#listings');
  const detail = add(root, 'article', '', 'frame property-detail');
  link(detail, '← Επιστροφή στα ακίνητα', url(null) + '#listings', 'back-link');
  add(detail, 'p', record.place + ' · ' + dealName(record), 'property-place');
  add(detail, 'h1', record.title);
  const grid = add(detail, 'div', '', 'detail-grid');
  const gallery = add(grid, 'figure', '', 'property-gallery');
  let active = 0;
  const image = photo(gallery, record.photos[0], true);
  const caption = add(gallery, 'figcaption', record.photos[0][1]);
  if (record.photos.length > 1) {
    const controls = add(gallery, 'div', '', 'gallery-controls');
    const previous = add(controls, 'button', '← Προηγούμενη', 'estate-button secondary');
    const index = add(controls, 'span', '1 / ' + record.photos.length);
    index.setAttribute('role', 'status');
    const next = add(controls, 'button', 'Επόμενη →', 'estate-button secondary');
    function show(offset) {
      active = (active + offset + record.photos.length) % record.photos.length;
      const [path, alt] = record.photos[active];
      image.src = assets + path;
      image.alt = alt;
      caption.textContent = alt;
      index.textContent = active + 1 + ' / ' + record.photos.length;
    }
    previous.type = next.type = 'button';
    previous.addEventListener('click', () => show(-1));
    next.addEventListener('click', () => show(1));
  }
  const summary = add(grid, 'aside', '', 'property-summary');
  add(summary, 'strong', price(record), 'asking-price');
  const info = add(summary, 'dl');
  [['Τύπος', record.type], ['Εμβαδόν', record.area + ' τ.μ.'], ['Υπνοδωμάτια', String(record.beds)]].forEach(([label, value]) => {
    add(info, 'dt', label);
    add(info, 'dd', value);
  });
  add(summary, 'p', record.copy);
  favorite(summary, record);
}

document.body.dataset.estate = site;
document.title = (property ? property.title + ' · ' : '') + name + ' · Μεσιτικό πρωτότυπο';
const brand = document.querySelector('#estate-brand');
brand.href = url(null, false);
brand.textContent = name;
if (curated) add(brand, 'span', 'Ιδιωτικές κατοικίες');
if (property) renderProperty(property);
else if (curated) renderCollection();
else renderSearch();
