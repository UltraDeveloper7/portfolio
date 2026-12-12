const selected = new URLSearchParams(location.search).get('site');
const concept = demoProjects.find(project => project.id === selected) || demoProjects[0];
const isTopos = concept.id === 'topos';
const returnLink = 'index.html#lab';
const find = (selector) => document.querySelector(selector);
document.title = concept.name + ' · Διαδραστικό πρωτότυπο';
document.body.dataset.concept = concept.id;

function add(parent, tag, content = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = content;
  element.className = className;
  parent.append(element);
  return element;
}

function section(id, heading, content = '') {
  const root = add(find('#demo-body'), 'section', '', 'slice');
  root.id = id;
  const inner = add(root, 'div', '', 'shell slice-inner');
  add(inner, 'h2', heading);
  if (content) add(inner, 'p', content, 'section-copy');
  return inner;
}

function navigation(title, url) {
  const link = add(find('#clinic-nav'), 'a', title);
  link.href = url;
}

function choiceGroup(form, title, name, choices) {
  const group = add(form, 'fieldset');
  add(group, 'legend', title);
  const items = add(group, 'div', '', 'choices');
  choices.forEach((value, position) => {
    const label = add(items, 'label');
    const radio = add(label, 'input');
    radio.type = 'radio';
    radio.name = name;
    radio.value = value;
    radio.required = position === 0;
    add(label, 'span', value);
  });
}

function demoForm(root, groups, actionLabel, resultText) {
  const form = add(root, 'form', '', 'demo-form');
  groups.forEach(group => choiceGroup(form, ...group));
  const result = add(form, 'p', '', 'form-message');
  result.setAttribute('role', 'status');
  result.hidden = true;
  const controls = add(form, 'div', '', 'form-controls');
  const submit = add(controls, 'button', actionLabel, 'cta');
  submit.type = 'submit';
  const reset = add(controls, 'button', 'Νέα επιλογή', 'secondary');
  reset.type = 'reset';
  reset.hidden = true;
  form.addEventListener('submit', event => {
    event.preventDefault();
    result.textContent = resultText(new FormData(form));
    result.hidden = false;
    reset.hidden = false;
  });
  form.addEventListener('change', () => { result.hidden = true; });
  form.addEventListener('reset', () => {
    result.hidden = true;
    reset.hidden = true;
    submit.focus();
  });
}

function renderArchitecture() {
  navigation('Έργα', '#action');
  navigation('Το γραφείο', '#about');
  const works = section('action', 'Επιλεγμένα έργα');
  const filters = add(works, 'div', '', 'choices filter-controls');
  const records = add(works, 'div', '', 'architecture-grid');
  const projects = concept.items.map(([label, title, image, copy]) => {
    const card = add(records, 'article', '', 'architecture-card');
    const figure = add(card, 'figure');
    const photo = add(figure, 'img');
    photo.src = image;
    photo.alt = title;
    photo.loading = 'lazy';
    photo.width = 750;
    photo.height = 600;
    add(figure, 'figcaption', title);
    add(card, 'p', copy, 'architecture-note');
    return { label, card };
  });
  const filterButtons = ['Όλα', ...concept.items.map(item => item[0])].map((label, index) => {
    const button = add(filters, 'button', label, 'secondary');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => {
      filterButtons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
      projects.forEach(item => { item.card.hidden = index !== 0 && item.label !== label; });
    });
    return button;
  });
  section('about', 'Το γραφείο', 'Το TOPOS παρουσιάζει μια προσέγγιση στη μεσογειακή αρχιτεκτονική με απλές μορφές, φυσικά υλικά και ανοιχτούς χώρους.');
}

function renderRetreat() {
  navigation('Διαμονή', '#rooms');
  navigation('Επιλογή', '#action');
  const rooms = section('rooms', 'Δύο τρόποι να μείνετε');
  const grid = add(rooms, 'div', '', 'services');
  concept.items.forEach(([title, copy]) => {
    const card = add(grid, 'div', '', 'service room');
    add(card, 'h3', title);
    add(card, 'p', copy);
    const choose = add(card, 'a', 'Επιλογή δωματίου', 'room-link');
    choose.href = '#action';
    choose.addEventListener('click', () => {
      const option = [...document.querySelectorAll('input[name="room"]')].find(input => input.value === title);
      if (option) {
        option.checked = true;
        option.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });
  const booking = section('action', 'Σχεδιάστε μια διαμονή', 'Επιλέξτε δωμάτιο και διάρκεια για να δείτε μια σύνοψη της επιλογής.');
  demoForm(booking, [
    ['Τύπος διαμονής', 'room', concept.items.map(item => item[0])],
    ['Διάρκεια', 'nights', ['2 νύχτες', '3 νύχτες', '5 νύχτες']]
  ], 'Προεπισκόπηση διαμονής', values => values.get('room') + ' · ' + values.get('nights') + '. Η δοκιμή ολοκληρώθηκε. Καμία κράτηση δεν καταχωρίστηκε.');
}

find('#back').href = returnLink;
find('#footer-back').href = returnLink;
find('#clinic-brand').textContent = concept.name;
find('#demo-title').textContent = concept.title;
find('#demo-intro').textContent = concept.intro;
find('#image').src = concept.image;
find('#image').alt = concept.alt;
find('#footer-name').textContent = concept.name;
find('#footer-note').textContent = 'Φανταστική επωνυμία και φωτογραφικό υλικό για την επίδειξη.';
const action = isTopos ? 'Δείτε τα έργα' : 'Επιλέξτε διαμονή';
find('#nav-cta').textContent = action;
find('#hero-cta').textContent = action;
if (isTopos) renderArchitecture();
else renderRetreat();
