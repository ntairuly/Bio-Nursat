import { assets, stages, locations, pointers, areaImages, ownerPhoto, webp, plates, plateSize, boardGalleries, cloudBanks } from './data/locations.js?v=18';
import { fetchDictionary, translator, locales } from './i18n.js?v=19';
import { createRouter } from './router.js?v=18';

const toolbar = document.querySelector('.toolbar');
const stage = document.querySelector('#map-stage');
const paths = document.querySelector('#stage-paths');
const board = document.querySelector('#notice-board');
const boardTitle = document.querySelector('#board-title');
const boardContent = document.querySelector('#board-content');
const back = document.querySelector('[data-action="back"]');
const home = document.querySelector('[data-action="home"]');
const contact = document.querySelector('[data-action="contact"]');
const language = document.querySelector('#language-toggle');
const languagePanel = document.querySelector('#language-panel');
const languageOptions = languagePanel.querySelectorAll('[data-locale]');
function element(tag, copy) {
  const node = document.createElement(tag);
  if (copy !== undefined) node.textContent = copy;
  return node;
}

function link(label, href) {
  const anchor = element('a', label);
  anchor.href = href;
  anchor.rel = 'noopener noreferrer';
  anchor.setAttribute('aria-label', label);
  connectHighlight(anchor);
  return anchor;
}

function localize(root, t) {
  for (const node of root.querySelectorAll('[data-text]')) {
    node.textContent = t(node.dataset.text, node.textContent);
  }
  for (const node of root.querySelectorAll('[data-label]')) {
    node.setAttribute('aria-label', t(node.dataset.label, node.textContent.trim()));
  }
}

function setLanguagePanel(open) {
  languagePanel.hidden = !open;
  language.setAttribute('aria-expanded', String(open));
}

const boardEmblems = {
  education: 'M2 9 12 4l10 5-10 5z M6 11v5q6 5 12 0v-5 M22 9v7',
  courses: 'M12 6v14 M12 7Q7 3 3 5v13q5-2 9 2 4-4 9-2V5q-4-2-9 2',
  skills: 'M6 8H3V5h18v3h-4l-3 4v4l4 2v2H6v-2l4-2v-4z',
  projects: 'M5 3h14v18H5z M8 8h8v5H8z M8 17h5',
  career: 'M12 2v3m0 14v3M2 12h3m14 0h3 M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M15 9l-2 5-4 1 2-5z',
  tavern: 'M5 5h14v14H5z M8 8h.1m7.9 0h.1m-4.1 4h.1m-4.1 4h.1m7.9 0h.1',
  tower: 'M5 4h14v16H6a2 2 0 0 1 0-4h13 M5 4a2 2 0 0 0-2 2v12 M9 8h6m-6 4h6',
  pond: 'M2 9q4 3 8 0t8 0q2 2 4 0 M2 14q4 3 8 0t8 0q2 2 4 0 M2 19q4 3 8 0t8 0q2 2 4 0',
  arena: 'M12 3l8 3v6q-1 5-8 9-7-4-8-9V6z M8 12l3 3 5-6',
  contact: 'M8 15l-2 6 6-2 6 2-2-6 M5 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0 M9 10l2 2 4-4',
};

function boardHeading(heading, route) {
  const title = element('h3');
  const icon = document.createElementNS(svgNamespace, 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  const path = document.createElementNS(svgNamespace, 'path');
  path.setAttribute('d', boardEmblems[route]);
  icon.append(path);
  title.append(icon, element('span', heading));
  return title;
}

function questCard({ label, href, text }) {
  const card = element('li');
  card.className = 'quest-card';
  const category = /\s+\(([^()]+)\)$/.exec(text);
  card.append(element('h4', label));
  if (category) {
    const badge = element('span', category[1]);
    badge.className = 'quest-category';
    card.append(badge);
  }
  card.append(element('p', category ? text.slice(0, category.index) : text));
  const action = link('GitHub ↗', href);
  action.setAttribute('aria-label', label + ' — GitHub');
  action.className = 'board-action';
  card.append(action);
  return card;
}

let activePreview;

function imageCredit(photo, t) {
  const credit = element('span');
  credit.className = 'image-credit';
  credit.append(element('span', t(`ui.gallery.alt.${photo.id}`) + ' — '));
  credit.append(link(photo.author, photo.source), document.createTextNode(' · '),
    link(photo.license, photo.deed), document.createTextNode(' · ' + t('ui.gallery.prepared')));
  return credit;
}

function boardImage(photo, t, lazy = false) {
  const image = element('img');
  if (lazy) image.loading = 'lazy';
  image.decoding = 'async';
  image.alt = t(`ui.gallery.alt.${photo.id}`);
  image.src = decoded.get(photo.src) || photo.src;
  return image;
}

function closePreview(restoreFocus = true) {
  if (!activePreview) return;
  const { dialog, trigger } = activePreview;
  activePreview = null;
  dialog.close();
  dialog.remove();
  board.inert = false;
  if (restoreFocus && trigger.isConnected) trigger.focus();
}

function openPreview(photo, trigger, t) {
  const dialog = element('dialog');
  dialog.className = 'board-lightbox';
  const image = boardImage(photo, t);
  dialog.setAttribute('aria-label', image.alt);
  const close = element('button', t('ui.close'));
  close.type = 'button';
  close.className = 'board-action';
  close.setAttribute('aria-label', close.textContent);
  close.addEventListener('click', () => closePreview());
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closePreview();
  });
  dialog.append(close, image);
  document.body.append(dialog);
  activePreview = { dialog, trigger, photo };
  board.inert = true;
  dialog.show();
  close.focus();
}

function boardGallery(photos, t) {
  const gallery = element('div');
  gallery.className = 'board-gallery';
  const strip = element('div');
  strip.className = 'gallery-strip';
  for (const photo of photos) {
    const thumbnail = element('button');
    thumbnail.dataset.photo = photo.id;
    thumbnail.type = 'button';
    const image = boardImage(photo, t, true);
    thumbnail.setAttribute('aria-label', t('ui.gallery.preview').replace('{image}', () => image.alt));
    thumbnail.append(image);
    thumbnail.addEventListener('click', () => openPreview(photo, thumbnail, t));
    strip.append(thumbnail);
  }
  gallery.append(strip);
  return gallery;
}

function boardCredits(t) {
  const details = element('details');
  details.className = 'board-section board-credits';
  const summary = element('summary', t('ui.gallery.credits'));
  summary.setAttribute('aria-label', summary.textContent);
  const list = element('ul');
  for (const photo of Object.values(boardGalleries).flat()) {
    const entry = element('li');
    entry.append(imageCredit(photo, t));
    list.append(entry);
  }
  details.append(summary, list);
  return details;
}

function addSections(sections, route, t) {
  for (const [index, { heading, items, text }] of sections.entries()) {
    const section = element('section');
    section.className = route === 'contact' ? 'board-section sealed-note' : 'board-section';
    section.append(boardHeading(heading, route));
    if (route === 'skills') {
      const list = element('ul');
      list.className = 'skill-pills';
      for (const skill of text.split(',')) list.append(element('li', skill.trim()));
      section.append(list);
    } else if (text) {
      const [lead, ...details] = text.split('\n\n');
      const paragraph = element('p');
      paragraph.append(element('strong', lead));
      section.append(paragraph);
      if (details.length) {
        const list = element('ul');
        list.className = 'board-list board-facts';
        for (const detail of details) {
          const fact = element('li', detail);
          if (route === 'pond' && detail.startsWith('◆ ')) {
            fact.className = 'board-stat';
            fact.textContent = detail.slice(2);
          }
          list.append(fact);
        }
        section.append(list);
      }
    }
    if (items) {
      const list = element('ul');
      list.className = route === 'projects' ? 'quest-list' : 'board-list';
      for (const item of items) list.append(route === 'projects' ? questCard(item) : element('li', item));
      section.append(list);
    }
    if (index === 0 && boardGalleries[route]) section.append(boardGallery(boardGalleries[route], t));
    boardContent.append(section);
  }
}

function renderBoard(route, t) {
  closePreview(false);
  boardContent.replaceChildren();
  boardTitle.textContent = route === 'contact' ? t('ui.contact') : t(`routes.${route}.title`);
  paper.setAttribute('aria-label', boardTitle.textContent);
  if (route === 'contact') {
    const dossier = element('section');
    dossier.className = 'board-section contact-dossier';
    const portrait = element('div');
    portrait.className = 'portrait';
    portrait.append(element('span', t('contact.initials')));
    addPhoto(portrait);
    dossier.append(portrait);
    const links = element('ul');
    links.className = 'contact-links';
    for (const { label, href } of t('contact.links', [])) {
      const item = element('li');
      const medallion = link(label, href);
      medallion.className = 'board-action';
      item.append(medallion);
      links.append(item);
    }
    dossier.append(links);
    boardContent.append(dossier);
    addSections(t('contact.sections', []), route, t);
    boardContent.append(boardCredits(t));
    return;
  }

  addSections(t(`routes.${route}.sections`, []), route, t);
}

const loader = document.querySelector('#loader');
const startScreen = document.querySelector('#start-screen');
const startButton = document.querySelector('#start-button');
const mapControls = document.querySelector('.map-controls');
const loadingError = document.querySelector('#loading-error');
const loadingStatus = document.querySelector('#loading-line');
const percent = document.querySelector('#percent');
const paper = board.querySelector('.board-paper');
const backdrop = document.querySelector('#board-backdrop');
const clouds = document.querySelector('.startup-clouds');
const progress = loader.querySelector('[role=progressbar]');
const decoded = new Map();
const imageWidths = new Map();
const development = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
let locale = 'en';
let t = translator(locale);
const availableLocales = new Set();
let loadingLine = 0;
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

function addPhoto(slot) {
  const photo = element('img');
  photo.alt = t('contact.portraitAlt', 'Portrait of Tairuly Nursat');
  photo.width = photo.height = 320;
  photo.dataset.ownerPortrait = '';
  photo.addEventListener('error', () => {
    photo.addEventListener('error', () => photo.remove(), { once: true });
    photo.src = ownerPhoto.replace(/\.webp$/, '.png');
  }, { once: true });
  slot.append(photo);
  photo.src = ownerPhoto;
}

function showLoadingError() {
  loadingError.textContent = t('loader.error', 'Could not load this area. Try again.');
  loadingError.hidden = false;
}

async function travel(route) {
  loadingError.hidden = true;
  const target = areaImages(route);
  if (route === 'start' && target.every(url => decoded.has(url))) return true;

  const trigger = document.activeElement;
  loader.hidden = false;
  toolbar.inert = stage.inert = startScreen.inert = true;
  setLanguagePanel(false);
  const started = performance.now();
  let ready = 0;
  let frame;
  function updateProgress() {
    const elapsed = performance.now() - started;
    const value = Math.floor(100 * Math.min(ready / target.length, elapsed / 1000, .99));
    progress.style.setProperty('--progress', value + '%');
    progress.setAttribute('aria-valuenow', value);
    percent.textContent = value + '%';
    const line = Math.floor(elapsed / 900) % 3;
    if (line !== loadingLine || !loadingStatus.textContent) {
      loadingLine = line;
      localizeLoadingStatus();
    }
    frame = requestAnimationFrame(updateProgress);
  }
  loadingLine = -1;
  updateProgress();

  try {
    const destination = Promise.allSettled(target.map(async url => {
      await loadImage(url);
      ready++;
    }));
    const loaderArt = Promise.allSettled([loadImage(assets.loading), loadImage(assets.runners)]);
    const [results] = await Promise.all([destination, loaderArt, delay(1000)]);
    if (results.some(result => result.status === 'rejected')) {
      showLoadingError();
      return false;
    }
    progress.style.setProperty('--progress', '100%');
    progress.setAttribute('aria-valuenow', 100);
    percent.textContent = '100%';
    return true;
  } finally {
    cancelAnimationFrame(frame);
    loader.hidden = true;
    toolbar.inert = stage.inert = startScreen.inert = false;
    if (!loadingError.hidden && trigger?.isConnected) trigger.focus();
  }
}
const router = createRouter(render, travel);

function routeLabel(id) { return t('routes.' + id + (id === 'hobby' ? '.label' : '.title')); }
function translatePaths() {
  for (const button of paths.children) {
    const label = routeLabel(button.dataset.route);
    button.querySelector('.pointer-label').textContent = label;
    const ariaLabel = t('ui.openPath').replace('{label}', label);
    button.setAttribute('aria-label', ariaLabel);

    button.querySelector('img').alt = t('ui.pointerAlt.' + stages[router.current().route].kind);
  }
}
const svgNamespace = 'http://www.w3.org/2000/svg';
let outlineLayer;
let districtObject;
let outlineBindings;

function showOutlines(fork) {
  outlineBindings?.abort();
  outlineLayer?.remove();
  outlineLayer = null;
  districtObject = null;
  outlineBindings = new AbortController();
  if (!fork?.outlineSize) return;

  outlineLayer = document.createElementNS(svgNamespace, 'svg');
  outlineLayer.classList.add('building-outlines');
  outlineLayer.setAttribute('viewBox', '0 0 ' + fork.outlineSize.join(' '));
  outlineLayer.setAttribute('preserveAspectRatio', 'none');
  if (fork.objectControl) outlineLayer.classList.add('district-outlines');
  else outlineLayer.setAttribute('aria-hidden', 'true');
  outlineLayer.setAttribute('focusable', 'false');
  const [width, height] = fork.outlineSize;
  outlineLayer.style.setProperty('--outline-width', width);
  outlineLayer.style.setProperty('--outline-height', height);
  paths.before(outlineLayer);
}

// A target can be activated by its real button or by its optional scenery shape.
function connectHighlight(control, activate, outline) {
  const shape = outlineLayer && outline ? document.createElementNS(svgNamespace, 'path') : null;
  const signal = outline ? outlineBindings.signal : undefined;

  if (shape) {
    shape.setAttribute('d', outline);
    shape.setAttribute('tabindex', '-1');
    shape.setAttribute('aria-hidden', 'true');
    shape.setAttribute('focusable', 'false');
    shape.setAttribute('vector-effect', 'non-scaling-stroke');
    outlineLayer.append(shape);

    const mouseOnly = event => event.pointerType !== 'touch' && matchMedia('(hover: hover)').matches;
    control.addEventListener('pointerenter', event => {
      if (mouseOnly(event)) shape.classList.add('is-linked');
    }, { signal });
    control.addEventListener('pointerleave', () => shape.classList.remove('is-linked'), { signal });
    control.addEventListener('focus', () => {
      shape.classList.toggle('is-focused', control.matches(':focus-visible'));
    }, { signal });
    control.addEventListener('blur', () => shape.classList.remove('is-focused'), { signal });
    shape.addEventListener('pointerenter', event => {
      if (mouseOnly(event)) control.classList.add('is-linked');
    });
    shape.addEventListener('pointerleave', () => control.classList.remove('is-linked'));
    shape.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse') event.preventDefault();
    });
    signal.addEventListener('abort', () => control.classList.remove('is-linked', 'is-tapped'));
  }

  let tapping = false;
  async function run(event) {
    if (tapping) {
      if (event.pointerType === 'touch' && !activate) event.preventDefault();
      return;
    }
    if (event.pointerType === 'touch') {
      if (!activate) event.preventDefault();
      tapping = true;
      control.classList.add('is-tapped');
      shape?.classList.add('is-tapped');
      try {
        await delay(180);
        if (!control.isConnected || signal?.aborted || control.disabled) return;
        if (activate) activate();
        else control.click();
      } finally {
        control.classList.remove('is-tapped');
        shape?.classList.remove('is-tapped');
        tapping = false;
      }
    } else {
      activate?.();
    }
  }
  if (shape) shape.addEventListener('click', run);
  control.addEventListener('click', run, { signal });
}

function showDistrictObject(outline) {
  const shape = document.createElementNS(svgNamespace, 'path');
  shape.setAttribute('d', outline);
  shape.setAttribute('vector-effect', 'non-scaling-stroke');

  shape.setAttribute('role', 'button');
  shape.setAttribute('tabindex', '0');
  shape.classList.add('district-object');
  outlineLayer.append(shape);
  districtObject = shape;
  shape.addEventListener('click', () => router.openBoard());
  shape.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat) router.openBoard();
  });
}

function showPaths(fork) {
  paths.replaceChildren();
  for (const id of fork.paths) {
    const point = pointers[id];
    const button = element('button');
    button.type = 'button';
    button.className = 'signpost signpost--' + fork.kind;
    button.classList.toggle('sign-left', !!point.left);
    button.dataset.route = id;
    const size = plates[fork.kind] ? plateSize : fork;
    const props = {width:size.width,'mobile-width':size.portraitWidth,'pointer-x':point.at[0],
      'pointer-y':point.at[1],'mobile-x':point.mobile[0],'mobile-y':point.mobile[1]};
    for (const [key,value] of Object.entries(props)) button.style.setProperty('--'+key,value+'%');
    button.style.setProperty('--sign-angle',(point.angle || 0)+'deg');
    const art = element('span');
    art.className = 'pointer-art';
    const img = element('img');
    const source = decoded.get(assets[fork.kind]);
    if (source) img.src = source;
    else img.hidden = true;
    const label = element('span');
    label.className = 'pointer-label';
    const plate = plates[fork.kind];
    if (plate) {
      const [x, y, bodyWidth, bodyHeight] = plate.body;
      const [imageWidth, imageHeight] = plate.image;
      const [, , referenceWidth] = plates.mech.body;
      const [, , panelWidth, panelHeight] = plates.mech.panel;
      art.style.aspectRatio = bodyWidth + ' / ' + bodyHeight;
      art.style.setProperty('--art-width', 100 * imageWidth / bodyWidth + '%');
      art.style.setProperty('--art-ratio', imageWidth + ' / ' + imageHeight);
      art.style.setProperty('--art-left', -100 * x / bodyWidth + '%');
      art.style.setProperty('--art-top', -100 * y / bodyHeight + '%');
      art.style.setProperty('--panel-width', 100 * panelWidth / referenceWidth + '%');
      art.style.setProperty('--panel-ratio', panelWidth + ' / ' + panelHeight);
    }
    art.append(img,label);
    button.append(art);
    paths.append(button);
    connectHighlight(button, () => router.navigateTo(id), point.outline);
  }
}
function localizeScene() {
  const {route} = router.current();
  stage.setAttribute('aria-label', t('routes.' + route + '.title'));
  if (districtObject) {
    districtObject.setAttribute('aria-label', t('ui.openBoard').replace('{name}', routeLabel(route)));
    return;
  }
  translatePaths();
}
function sweepClouds(open) {
  const banks = new Set(clouds.querySelectorAll('.startup-cloud'));
  clouds.classList.toggle('is-closing', !open);
  clouds.classList.add('is-moving');
  clouds.hidden = false;
  // Flush the off-screen starting position after unhiding for a return sweep.
  void clouds.offsetWidth;

  return new Promise(resolve => {
    const timer = setTimeout(finish, open ? 1300 : 1000);
    function finish() {
      clearTimeout(timer);
      clouds.removeEventListener('transitionend', onEnd);
      clouds.classList.remove('is-moving', 'is-closing');
      clouds.hidden = open;
      resolve();
    }
    function onEnd(event) {
      if (event.propertyName === 'transform' && banks.delete(event.target) && !banks.size) finish();
    }
    clouds.addEventListener('transitionend', onEnd);
    clouds.classList.toggle('is-open', open);
  });
}

function render(state, previous) {
  const {route} = state;
  const routeChanged = previous?.route !== route;
  const welcome = route === 'welcome';
  document.body.classList.toggle('is-welcome', welcome);
  mapControls.hidden = welcome;
  if (welcome) {
    closePreview(false);
    if (board.open) board.close();
    backdrop.hidden = true;
    stage.inert = true;
    loadingError.hidden = true;
    setLanguagePanel(false);
    if (previous) {
      toolbar.hidden = true;
      sweepClouds(false).then(() => {
        stage.hidden = true;
        startScreen.hidden = startScreen.inert = false;
        void startScreen.offsetWidth;
        startScreen.classList.remove('is-leaving');
        toolbar.hidden = false;
        startButton.focus();
      });
    }
    return;
  }

  stage.hidden = false;
  if (routeChanged) {
    const fork = stages[route];
    const scene = fork || locations[route];
    const src = decoded.get(scene.scene);
    stage.style.setProperty('--scene-art', src ? 'url("' + src + '")' : 'linear-gradient(140deg,#293f45,#172a35 50%,#8a603a)');
    const width = imageWidths.get(scene.scene);
    stage.style.setProperty('--scene-width', width ? width + 'px' : 'none');
    stage.dataset.route = route;
    paths.hidden = !fork;
    showOutlines(scene);
    if (fork) showPaths(fork);
    else showDistrictObject(scene.outline);
    localizeScene();
  }
  back.disabled = home.disabled = !state.canGoBack;
  setLanguagePanel(false);
  backdrop.hidden = !state.boardOpen;
  stage.inert = state.boardOpen;
  if (previous?.route === 'welcome') {
    toolbar.hidden = true;
    stage.inert = startScreen.inert = true;
    startScreen.classList.add('is-leaving');
    sweepClouds(true).then(() => {
      startScreen.hidden = true;
      stage.inert = toolbar.hidden = false;
      stage.focus();
    });
    return;
  }
  if (state.boardOpen) {
    renderBoard(state.board,t);
    if (!board.open) board.show();
    paper.scrollTop = 0;
    boardTitle.focus();
  } else {
    closePreview(false);
    if (board.open) board.close();
    if (previous) {
      const origin = districtObject || contact;
      const target = routeChanged ? paths.querySelector('[data-route="'+previous.route+'"]') || stage : origin;
      target.focus();
    }
  }
}
function localizeView() {
  t = translator(locale);
  document.documentElement.lang = locale === 'kz' ? 'kk' : locale;
  document.title = t('ui.title', document.title);
  localize(document,t);
  for (const img of toolbar.querySelectorAll('[data-image]')) img.alt = t('ui.icons.'+img.dataset.image);
  for (const option of languageOptions) option.setAttribute('aria-pressed',String(option.dataset.locale === locale));
  if (!loader.hidden) localizeLoadingStatus();
  if (!loadingError.hidden) showLoadingError();
  for (const photo of document.querySelectorAll("[data-owner-portrait]")) photo.alt = t('contact.portraitAlt', photo.alt);
  if (router.current().route === "welcome") return;
  localizeScene();
  const {board:page} = router.current();
  if (page) {
    const scroll = paper.scrollTop;
    const photo = activePreview?.photo;
    const creditsOpen = boardContent.querySelector('details')?.open;
    renderBoard(page,t);
    if (creditsOpen) boardContent.querySelector('details').open = true;
    if (photo) openPreview(photo, boardContent.querySelector('[data-photo="' + photo.id + '"]'), t);
    paper.scrollTop = scroll;
  }
}
for (const option of languageOptions) connectHighlight(option, () => {
  if (!availableLocales.has(option.dataset.locale)) return;
  locale = option.dataset.locale;
  localizeView();
  setLanguagePanel(false);
  language.focus();
});
connectHighlight(language, () => setLanguagePanel(languagePanel.hidden));
connectHighlight(back, router.goBack);
connectHighlight(home, router.goHome);
connectHighlight(contact, async () => {
  const { route, board: currentBoard } = router.current();
  try {
    await loadImage(assets.board);
    const current = router.current();
    if (current.route === route && current.board === currentBoard) router.openBoard(true);
  } catch {
    showLoadingError();
  }
});
startButton.addEventListener('click', () => router.navigateTo('start'));
document.addEventListener('keydown',event => {
  if (event.key === ' ' && event.target.closest('a[href]')) {
    event.preventDefault();
    if (!event.repeat) event.target.closest('a[href]').click();
    return;
  }
  if (event.key === 'Tab' && board.open) {
    // Keep navigation and language controls available alongside the active dialog.
    const dialog = activePreview?.dialog || board;
    const controls = [...document.querySelectorAll('button:not(:disabled), a[href], summary, [tabindex="0"]')]
      .filter(node => (toolbar.contains(node) || dialog.contains(node)) && node.checkVisibility() && !node.closest('[inert]'));
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first || !event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }
  if (event.key === 'Escape' && activePreview) {
    event.preventDefault();
    closePreview();
  } else if (event.key === 'Escape' && !languagePanel.hidden) {
    event.preventDefault();
    setLanguagePanel(false);
    language.focus();
  } else if (event.key === 'Escape' && board.open) {
    event.preventDefault();
    router.goBack();
  }
});

if (development) {
  const inspectBitmaps = () => {
    const scene = stages[router.current().route] || locations[router.current().route];
    const renderedWidth = stage.querySelector('.stage').getBoundingClientRect().width;
    if (!scene) return;
    const naturalWidth = imageWidths.get(scene.scene);
    if (naturalWidth && naturalWidth < renderedWidth) {
      console.warn('Bitmap upscaled:', scene.scene, naturalWidth, renderedWidth);
    }
    for (const image of document.images) {
      const width = image.getBoundingClientRect().width;
      if (image.naturalWidth && image.naturalWidth < width) {
        console.warn('Bitmap upscaled:', image.src, image.naturalWidth, width);
      }
    }
  };
  new ResizeObserver(inspectBitmaps).observe(stage);
  if (document.fonts) document.fonts.ready.then(inspectBitmaps);
}

const pendingImages = new Map();

function loadImage(url) {
  if (decoded.has(url)) return Promise.resolve();
  if (pendingImages.has(url)) return pendingImages.get(url);
  const job = decodeImage(url).finally(() => pendingImages.delete(url));
  pendingImages.set(url, job);
  return job;
}

async function decodeImage(url) {
  const signal = AbortSignal.timeout(12000);
  async function decode(path) {
    const response = await fetch(path, { signal });
    if (!response.ok) throw new Error(response.statusText);
    const image = new Image();
    image.src = URL.createObjectURL(await response.blob());
    try {
      await image.decode();
      return image;
    } catch (error) {
      URL.revokeObjectURL(image.src);
      throw error;
    }
  }

  let image;
  const preferred = webp.get(url);
  try {
    image = await decode(preferred || url);
  } catch (error) {
    if (!preferred || signal.aborted) throw error;
    image = await decode(url);
  }
  decoded.set(url, image.src);
  imageWidths.set(url, image.naturalWidth);
  for (const [key, path] of Object.entries(assets)) {
    if (path !== url) continue;
    if (['board', 'loading', 'runners'].includes(key)) {
      document.body.style.setProperty('--' + key, 'url("' + image.src + '")');
    }
    for (const node of document.querySelectorAll('[data-image="' + key + '"]')) node.src = image.src;
    if (key === 'runners') document.body.classList.add('has-runners');
  }
}

function localizeLoadingStatus() {
  loadingStatus.textContent = t('loader.status', ['Loading the map…'])[loadingLine] || 'Loading the map…';
}

for (const { side, png, webp: modern } of cloudBanks) {
  const picture = element('picture');
  const source = element('source');
  source.type = 'image/webp';
  source.srcset = modern;
  const image = element('img');
  image.alt = '';
  image.fetchPriority = 'high';
  picture.append(source, image);
  clouds.querySelector(`.cloud-${side}`).append(picture);
  image.src = png;
}

render(router.current());
for (const code of locales) {
  fetchDictionary(code, AbortSignal.timeout(12000)).then(() => {
    availableLocales.add(code);
    languagePanel.querySelector('[data-locale="' + code + '"]').disabled = false;
    if (code === locale) localizeView();
  }).catch(error => console.warn('Dictionary unavailable:', code, error));
}
void Promise.allSettled(areaImages('start').map(loadImage));
addPhoto(startScreen.querySelector('.portrait'));
