// Project images form the deck. Move the camera, not the contents of the screenshots.
function initializeExhibit() {
  const selector = (id) => document.getElementById(id);
  const projects = ['unc', 'foodies', 'marathonio', 'logismos'].map(id => portfolioProjects.find(project => project.id === id));
  const exhibit = selector('project-exhibit');
  const stage = selector('exhibit-stage');
  const rig = selector('exhibit-rig');
  const choices = selector('exhibit-choices');
  const title = selector('exhibit-title');
  const kind = selector('exhibit-kind');
  const label = selector('exhibit-label');
  const position = selector('exhibit-position');
  const link = selector('exhibit-link');
  const zoom = selector('exhibit-zoom');
  const dialog = selector('exhibit-dialog');
  const rotation = selector('exhibit-rotation');
  const rotationLabel = selector('exhibit-rotation-label');
  const timingBar = selector('exhibit-timing-bar');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const rotationDelay = 5000;
  let selected = 0;
  let autoRotate = false;
  let rotationTimer = 0;
  let timingAnimation = null;
  let pointerOverStage = false;
  let touchStart = null;
  let inView = !('IntersectionObserver' in window);

  const panels = projects.map((project, index) => {
    if (index === 0) return rig.querySelector('.exhibit-panel');
    const panel = document.createElement('div');
    panel.className = 'exhibit-panel';
    const image = document.createElement('img');
    image.src = project.image;
    image.alt = '';
    image.decoding = 'async';
    panel.append(image);
    rig.append(panel);
    return panel;
  });

  const tabs = projects.map((project, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'exhibit-choice';
    button.textContent = project.name;
    button.addEventListener('click', () => selectProject(index));
    choices.append(button);
    return button;
  });

  function show(index) {
    selected = (index + projects.length) % projects.length;
    const project = projects[selected];
    const slots = ['front', 'right', 'back', 'left'];
    panels.forEach((panel, item) => {
      panel.dataset.slot = slots[(item - selected + slots.length) % slots.length];
    });
    tabs.forEach((button, item) => button.setAttribute('aria-pressed', String(item === selected)));
    title.textContent = project.name;
    kind.textContent = project.status;
    position.textContent = (selected + 1) + ' / ' + projects.length;
    link.href = project.url;
    link.setAttribute('aria-label', 'Άνοιγμα έργου · ' + project.name);
  }

  // Schedule from the last change so returning to the gallery gives the current project a full turn.
  function scheduleRotation() {
    clearTimeout(rotationTimer);
    timingAnimation?.cancel();
    timingAnimation = null;
    if (!autoRotate || !inView || document.hidden || pointerOverStage || touchStart) return;
    if (!reduced.matches && typeof timingBar.animate === 'function') {
      timingAnimation = timingBar.animate(
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: rotationDelay, fill: 'forwards' }
      );
    }
    rotationTimer = setTimeout(() => {
      show(selected + 1);
      scheduleRotation();
    }, rotationDelay);
  }

  function setRotation(enabled) {
    autoRotate = enabled;
    rotation.dataset.playing = String(enabled);
    rotationLabel.textContent = enabled ? 'Παύση' : 'Συνέχεια';
    rotation.setAttribute('aria-label', rotationLabel.textContent + ' αυτόματης περιστροφής');
    label.setAttribute('aria-live', enabled ? 'off' : 'polite');
    scheduleRotation();
  }

  function selectProject(index) {
    setRotation(false);
    show(index);
  }

  rotation.addEventListener('click', () => setRotation(!autoRotate));
  exhibit.addEventListener('focusin', (event) => {
    if (event.target !== rotation && event.target.matches(':focus-visible')) setRotation(false);
  });
  stage.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointerOverStage = true;
    scheduleRotation();
  });
  stage.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointerOverStage = false;
    scheduleRotation();
  });
  selector('exhibit-prev').addEventListener('click', () => selectProject(selected - 1));
  selector('exhibit-next').addEventListener('click', () => selectProject(selected + 1));
  stage.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
    scheduleRotation();
  }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    const start = touchStart;
    touchStart = null;
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.5) selectProject(selected + (dx < 0 ? 1 : -1));
    else scheduleRotation();
  }, { passive: true });
  stage.addEventListener('touchcancel', () => {
    touchStart = null;
    scheduleRotation();
  });
  exhibit.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    selectProject(selected + (event.key === 'ArrowRight' ? 1 : -1));
  });
  if (typeof dialog.showModal === 'function') {
    zoom.hidden = false;
    zoom.addEventListener('click', () => {
      setRotation(false);
      const project = projects[selected];
      selector('exhibit-dialog-title').textContent = project.name;
      const image = selector('exhibit-dialog-image');
      image.src = project.image;
      image.alt = 'Στιγμιότυπο του έργου ' + project.name;
      selector('exhibit-dialog-copy').textContent = project.description;
      selector('exhibit-dialog-link').href = project.url;
      dialog.showModal();
    });
    selector('exhibit-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => zoom.focus());
  }
  show(0);
  selector('exhibit-navigation').hidden = false;
  setRotation(!reduced.matches);
  rotation.hidden = false;

  // Scrolltide's layered camera uses two tilt springs and a slower depth spring.
  // Native scrolling stays in control. The frame loop stops once the camera settles.
  const wide = matchMedia('(min-width: 720px)');
  const angles = [
    { key: '--exhibit-pitch', value: 0, target: 0, velocity: 0, unit: 'deg' },
    { key: '--exhibit-yaw', value: 0, target: 0, velocity: 0, unit: 'deg' },
    { key: '--exhibit-travel', value: 0, target: 0, velocity: 0, unit: 'px' },
  ];
  let frame = 0;
  let previous = 0;
  let measure = true;

  function canMove() {
    return inView && !document.hidden && !reduced.matches && wide.matches;
  }

  function wake() {
    if (!frame && canMove()) frame = requestAnimationFrame(tick);
  }

  function tick(time) {
    frame = 0;
    if (!canMove()) return;
    const dt = previous ? Math.min((time - previous) / 1000, 0.032) : 1 / 60;
    previous = time;
    if (measure) {
      measure = false;
      const rect = stage.getBoundingClientRect();
      const depth = Math.max(0, Math.min(1, (160 - rect.top) / Math.max(260, rect.height)));
      angles[2].target = depth * -32;
    }
    let moving = false;
    for (const axis of angles) {
      for (let remaining = dt; remaining > 0.00001;) {
        const step = Math.min(remaining, 1 / 240);
        axis.velocity += (-170 * (axis.value - axis.target) - 20 * axis.velocity) * step;
        axis.value += axis.velocity * step;
        remaining -= step;
      }
      if (Math.abs(axis.value - axis.target) > 0.015 || Math.abs(axis.velocity) > 0.015) {
        moving = true;
      } else {
        axis.value = axis.target;
        axis.velocity = 0;
      }
      stage.style.setProperty(axis.key, axis.value.toFixed(2) + axis.unit);
    }
    if (moving) wake();
    else previous = 0;
  }

  function resetPointer() {
    angles[0].target = 0;
    angles[1].target = 0;
    wake();
  }

  function stopMotion() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    angles.forEach(axis => {
      axis.value = axis.target = axis.velocity = 0;
      stage.style.removeProperty(axis.key);
    });
  }

  function measureScroll() {
    measure = true;
    wake();
  }

  stage.addEventListener('pointermove', (event) => {
    if (!canMove() || !hover.matches || event.pointerType !== 'mouse') return;
    const rect = stage.getBoundingClientRect();
    angles[0].target = (0.5 - (event.clientY - rect.top) / rect.height) * 11;
    angles[1].target = ((event.clientX - rect.left) / rect.width - 0.5) * 17;
    wake();
  }, { passive: true });
  stage.addEventListener('pointerleave', resetPointer);
  window.addEventListener('scroll', measureScroll, { passive: true });
  window.addEventListener('resize', measureScroll, { passive: true });
  function syncMotion() {
    if (canMove()) measureScroll();
    else stopMotion();
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) setRotation(false);
    syncMotion();
  });
  wide.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', () => {
    syncMotion();
    scheduleRotation();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncMotion();
      scheduleRotation();
    });
    observer.observe(stage);
  }
  syncMotion();
}
initializeExhibit();
