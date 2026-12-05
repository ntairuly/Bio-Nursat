import { locations, stages } from './data/locations.js';

export function applyScene({ scene, fallbackColor }) {
  document.body.style.backgroundImage = scene ? `url("${scene}")` : 'none';
  document.body.style.backgroundColor = fallbackColor;
}

export function createRouter(onChange) {
  let history = ['start'];
  const stageElement = document.querySelector('#map-stage');
  const transition = document.querySelector('#route-transition');
  stageElement.dataset.stage = 'start';

  function current() {
    const route = history[history.length - 1];
    const stage = [...history].reverse().find(id => Object.hasOwn(stages, id));
    const sceneRoute = route === 'contact' ? history[history.length - 2] : route;
    const location = locations[sceneRoute];
    const scene = location?.scene ?? stages[route]?.scene ?? null;
    const fallbackColor = location?.fallbackColor ?? '#ffffff';
    return { route, stage, scene, fallbackColor, canGoBack: history.length > 1 };
  }

  function changeRoute(previous) {
    const next = current();
    stageElement.dataset.stage = next.stage;
    onChange(next, previous);
  }

  return {
    current,
    async navigateTo(route) {
      if (!transition.hidden) return;
      const previous = current();
      const isPath = Object.hasOwn(stages, previous.route) &&
        stages[previous.route].paths.includes(route);
      const isContact = route === 'contact' && previous.route !== 'contact';
      if (!isPath && !isContact) return;
      transition.hidden = false;
      const [animation] = transition.getAnimations();
      if (animation) await animation.finished.catch(() => {});
      transition.hidden = true;
      history.push(route);
      changeRoute(previous);
    },
    goBack() {
      const previous = current();
      if (!transition.hidden || !previous.canGoBack) return;
      history.pop();
      changeRoute(previous);
    },
    goHome() {
      const previous = current();
      if (!transition.hidden || !previous.canGoBack) return;
      history = ['start'];
      changeRoute(previous);
    },
  };
}
