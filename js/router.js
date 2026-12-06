import { stages, locations } from './data/locations.js?v=18';

export function createRouter(render, travel) {
  let stack = ['welcome'];
  let board = null;
  let busy = false;
  function current() {
    const route = stack[stack.length - 1];
    return { route, board, boardOpen: board !== null, canGoBack: !!board || stack.length > 1 };
  }
  function update(previous) { render(current(), previous); }
  return {
    current,
    async navigateTo(route) {
      const previous = current();
      const allowed = previous.route === 'welcome' ? route === 'start' : stages[previous.route]?.paths.includes(route);
      if (busy || board || !allowed) return;
      busy = true;
      try {
        if (!await travel(route)) return;
        stack.push(route);
        update(previous);
      } finally { busy = false; }
    },
    openBoard(contact = false) {
      const previous = current();
      if (busy || (!contact && (board || !locations[previous.route]))) return;
      board = contact ? (board === 'contact' ? null : 'contact') : previous.route;
      update(previous);
    },
    goBack() {
      const previous = current();
      if (busy || !previous.canGoBack) return;
      if (board) board = null;
      else stack.pop();
      update(previous);
    },
    goHome() {
      if (busy) return;
      const previous = current();
      stack = ['welcome'];
      board = null;
      update(previous);
    },
  };
}
