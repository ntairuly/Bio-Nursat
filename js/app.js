import { assets, stages, locations } from './data/locations.js';
import { loadLocale } from './i18n.js';
import { applyScene, createRouter } from './router.js';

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
const status = document.querySelector('#startup-status');

function element(tag, copy) {
  const node = document.createElement(tag);
  if (copy !== undefined) node.textContent = copy;
  return node;
}

function link(label, href) {
  const anchor = element('a', label);
  anchor.href = href;
  anchor.setAttribute('aria-label', label);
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

function addSections(sections) {
  for (const { heading, items, text } of sections) {
    const section = element('section');
    section.append(element('h3', heading));
    if (text) section.append(element('p', text));
    if (items) {
      const list = element('ul');
      for (const item of items) {
        const entry = element('li');
        if (typeof item === 'string') {
          entry.textContent = item;
        } else {
          entry.append(link(item.label, item.href), document.createTextNode(` — ${item.text}`));
        }
        list.append(entry);
      }
      section.append(list);
    }
    boardContent.append(section);
  }
}

function renderBoard(route, t) {
  boardContent.replaceChildren();
  if (route === 'contact') {
    boardTitle.textContent = t('ui.contact');
    const portrait = document.querySelector('#owner-portrait').content.cloneNode(true);
    localize(portrait, t);
    boardContent.append(portrait, element('h3', t('contact.name')));
    const links = element('ul');
    for (const { label, href } of t('contact.links', [])) {
      const item = element('li');
      item.append(link(label, href));
      links.append(item);
    }
    boardContent.append(links);
    addSections(t('contact.sections', []));
    return;
  }

  boardTitle.textContent = t(`routes.${route}.title`);
  addSections(t(`routes.${route}.sections`, []));
}

async function start() {
  const { locale, t } = await loadLocale();
  document.documentElement.lang = locale;
  document.title = t('ui.title', document.title);
  localize(document, t);

  const router = createRouter(render);

  function render(state, previous) {
    const { route, stage: stageId, canGoBack } = state;
    const isStage = Object.hasOwn(stages, route);
    paths.hidden = !isStage;
    stage.setAttribute('aria-label', t(`routes.${stageId}.title`));
    applyScene(state);
    if (previous?.stage !== stageId) {
      paths.replaceChildren();
      for (const id of stages[stageId].paths) {
        const label = t(`routes.${id}.${locations[id] ? 'title' : 'label'}`);
        const button = element('button', label);
        const pointer = element('img');
        pointer.src = assets.map.pointer;
        pointer.alt = '';
        button.prepend(pointer);
        button.type = 'button';
        button.className = 'sign';
        button.dataset.route = id;
        if (locations[id]?.pointerDirection === 'left') button.classList.add('sign-left');
        button.setAttribute('aria-label', label);
        if (locations[id]) button.setAttribute('aria-haspopup', 'dialog');
        button.addEventListener('click', () => router.navigateTo(id));
        paths.append(button);
      }
    }
    back.disabled = !canGoBack;
    home.disabled = !canGoBack;
    setLanguagePanel(false);

    if (isStage) {
      if (board.open) board.close();
      if (previous) {
        const priorPath = paths.querySelector(`[data-route="${previous.route}"]`);
        const target = previous.route === 'contact' && previous.stage === stageId ? contact : priorPath;
        (target ?? stage).focus();
      }
      return;
    }

    renderBoard(route, t);
    // Keep the shared toolbar operable while the board is open.
    if (!board.open) board.show();
    board.querySelector('.board-paper').scrollTop = 0;
    boardTitle.focus();
  }

  toolbar.hidden = false;
  stage.hidden = false;
  status.hidden = true;
  render(router.current());
  back.addEventListener('click', router.goBack);
  home.addEventListener('click', router.goHome);
  contact.addEventListener('click', () => router.navigateTo('contact'));
  language.addEventListener('click', () => setLanguagePanel(languagePanel.hidden));
  document.querySelector('#language-english').addEventListener('click', () => {
    setLanguagePanel(false);
    language.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!languagePanel.hidden) {
      setLanguagePanel(false);
      language.focus();
    } else if (board.open) {
      router.goBack();
    }
  });
}

start().catch(error => {
  console.error(error);
  status.textContent = 'The English map could not load. Serve this folder over HTTP and reload the page.';
});
