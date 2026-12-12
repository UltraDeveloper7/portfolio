function initializeWorkStudy() {
  const study = document.querySelector('#work-study');
  const links = [...study.querySelectorAll('[data-study-link]')];
  const chapters = [...study.querySelectorAll('.study-chapter')];
  const figures = chapters.map(chapter => chapter.querySelector('.study-figure'));
  const titles = chapters.map(chapter => chapter.querySelector('h3').textContent);
  const camera = study.querySelector('.study-camera');
  const displayName = study.querySelector('.study-display-name');
  const displayCount = study.querySelector('.study-display-count');
  const track = study.querySelector('.study-track span');
  const prev = study.querySelector('#study-prev');
  const next = study.querySelector('#study-next');
  const fitsStage = matchMedia('(min-width: 860px) and (min-height: 640px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => value * value * (3 - 2 * value);
  let layers = [];
  let active = -1;
  let visible = true;
  let frame = 0;

  function createLayers() {
    layers = figures.map(figure => {
      const layer = document.createElement('div');
      layer.className = 'study-layer';
      const image = figure.querySelector('img').cloneNode();
      image.alt = '';
      layer.append(image);
      camera.append(layer);
      return layer;
    });
  }

  function updateActive(index) {
    if (active === index) return;
    active = index;
    links.forEach((link, item) => {
      if (item === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    displayName.textContent = titles[active];
    displayCount.textContent = `${active + 1} / ${chapters.length}`;
    const previousIndex = (active + chapters.length - 1) % chapters.length;
    const nextIndex = (active + 1) % chapters.length;
    prev.href = `#${chapters[previousIndex].id}`;
    prev.setAttribute('aria-label', `Προηγούμενο έργο · ${titles[previousIndex]}`);
    next.href = `#${chapters[nextIndex].id}`;
    next.setAttribute('aria-label', `Επόμενο έργο · ${titles[nextIndex]}`);
  }

  function render() {
    frame = 0;
    if (!visible || document.hidden) return;

    // Measure the chapter boundaries together before writing any frame styles.
    const height = window.innerHeight;
    const focusLine = height * .48;
    const bounds = chapters.map(chapter => chapter.getBoundingClientRect());
    const blend = Math.min(105, height * .14);
    const position = bounds.slice(1).reduce((sum, { top }) => {
      return sum + ease(clamp((focusLine + blend - top) / (blend * 2)));
    }, 0);
    updateActive(Math.round(position));

    if (!study.hasAttribute('data-pinned')) {
      if (reduced.matches) return;
      figures.forEach((figure, index) => {
        const entering = clamp((height - bounds[index].top) / (height * .45));
        const distance = 1 - ease(entering);
        figure.style.setProperty('--study-lift', `${(distance * 15).toFixed(1)}px`);
        figure.style.setProperty('--study-scale', (1 + distance * .045).toFixed(3));
      });
      return;
    }

    // Scrolltide's layered camera keeps a clear hold, then trades depth at the next chapter.
    layers.forEach((layer, index) => {
      const distance = Math.max(-1, Math.min(1, index - position));
      const depth = Math.abs(distance);
      layer.style.opacity = depth < 1 ? '1' : '0';
      layer.style.transform = `translate3d(${(distance * 15).toFixed(2)}%, ${(depth * 5).toFixed(2)}%, 0) rotateY(${(distance * -15).toFixed(2)}deg) scale(${(1 - depth * .13).toFixed(3)})`;
      // Reveal the incoming screen with a clean edge so text never bleeds through from the screen below.
      layer.style.clipPath = distance > 0 ? `inset(0 0 0 ${(depth * 100).toFixed(1)}% round 3px)` : 'none';
      layer.style.zIndex = distance >= 0 ? '1' : '0';
    });

    const last = bounds[bounds.length - 1];
    const progress = clamp((focusLine - bounds[0].top) / Math.max(1, last.bottom - bounds[0].top));
    track.style.transform = `scaleX(${progress.toFixed(3)})`;
    camera.style.setProperty('--study-background', `${(progress * -18).toFixed(1)}px`);
  }

  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render);
  }

  function updateLayout() {
    const pinned = fitsStage.matches && !reduced.matches;
    if (pinned && !layers.length) createLayers();
    study.toggleAttribute('data-pinned', pinned);
    schedule();
  }

  updateLayout();
  fitsStage.addEventListener('change', updateLayout);
  reduced.addEventListener('change', updateLayout);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  document.addEventListener('visibilitychange', schedule);
  document.fonts?.ready.then(schedule);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(study);
  }
}

initializeWorkStudy();
