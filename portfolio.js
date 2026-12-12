function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}

function demoUrl(project) {
  return project.url || 'concept.html?site=' + project.id;
}

function projectCard(project, demo = false) {
  const card = node('article', demo ? 'mini-card' : 'work-card');
  const url = demo ? demoUrl(project) : project.url;
  const external = url?.startsWith('https://');
  const art = node(url ? 'a' : 'div', demo ? 'mini-art' : 'work-art');
  if (url) {
    art.href = url;
    art.setAttribute('aria-label', 'Άνοιγμα ' + project.name);
    if (external) { art.target = '_blank'; art.rel = 'noopener'; }
  }
  const image = demo ? 'assets/demo-' + project.id + '.webp' : project.image;
  if (image) {
    const photo = node('img');
    photo.src = image;
    photo.loading = 'lazy';
    photo.decoding = 'async';
    photo.alt = url ? '' : project.name;
    photo.width = 1200;
    photo.height = 768;
    art.append(photo);
  } else {
    art.append(node('span', 'work-art-placeholder', project.name));
  }
  if (url) {
    const arrow = node('span', 'art-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    art.append(arrow);
  }
  const meta = node('div', 'card-meta');
  meta.append(node('span', '', project.label), node('span', '', project.status || 'Πρωτότυπο'));
  card.append(art, meta, node('h3', 'card-title', project.name), node('p', 'card-note', project.description));
  if (url) {
    const label = project.action || (demo ? 'Άνοιγμα demo ↗' : 'Επίσκεψη στην ιστοσελίδα ↗');
    const link = node('a', 'text-link', label);
    link.href = url;
    link.setAttribute('aria-label', label.replace(/\s*↗$/, '') + ' · ' + project.name);
    if (external) { link.target = '_blank'; link.rel = 'noopener'; }
    card.append(link);
  }
  if (project.repository) {
    const repository = node('a', 'text-link repository', 'Κώδικας στο GitHub ↗');
    repository.setAttribute('aria-label', 'Κώδικας στο GitHub · ' + project.name);
    repository.href = project.repository;
    repository.target = '_blank';
    repository.rel = 'noopener';
    card.append(repository);
  }
  return card;
}

const workCards = portfolioProjects.map(project => ({ group: project.group, item: projectCard(project) }));
document.querySelector('#work-grid').append(...workCards.map(record => record.item));
document.querySelector('#estate-grid').append(...estateProjects.map(project => projectCard(project, true)));
document.querySelector('#lab-grid').append(...demoProjects.map(project => projectCard(project, true)));

const workTools = document.querySelector('#work-tools');
const workFilterButtons = [...workTools.querySelectorAll('button[data-work-filter]')];
const workCount = document.querySelector('#work-count');

function filterWorks(group) {
  let visible = 0;
  workCards.forEach(record => {
    const show = group === 'all' || record.group === group;
    record.item.hidden = !show;
    if (show) visible += 1;
  });
  workFilterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.workFilter === group)));
  workCount.textContent = visible === 1 ? '1 έργο' : visible + ' έργα';
}

workFilterButtons.forEach(button => button.addEventListener('click', () => filterWorks(button.dataset.workFilter)));
filterWorks('all');
workTools.hidden = false;
