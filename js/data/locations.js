export const assets = {
  icons: {
    language: 'assets/icons/brain.png',
    back: 'assets/icons/back.png',
    home: 'assets/icons/home.png',
    contact: 'assets/icons/contact.png',
  },
  map: {
    start: 'assets/map/bg-main-fork.png',
    hobby: 'assets/map/bg-hobby-fork.png',
    cloudLeft: 'assets/map/cloud-left.png',
    cloudRight: 'assets/map/cloud-right.png',
    pointer: 'assets/map/wooden-pointer.png',
    board: 'assets/map/ui-board.png',
    portrait: 'assets/map/avatar-owner.png',
    machine: 'assets/map/loc-machine-city.png',
    tavern: 'assets/map/loc-tavern.png',
    tower: 'assets/map/loc-mage-tower.png',
    pond: 'assets/map/loc-pond.png',
    arena: 'assets/map/loc-arena.png',
    runners: 'assets/map/runners-3.png',
  },
};

export const stages = {
  start: { scene: assets.map.start, paths: ['machine', 'hobby'] },
  hobby: { scene: assets.map.hobby, paths: ['tavern', 'tower', 'pond', 'arena'] },
};

export const locations = {
  machine: { scene: assets.map.machine, pointerDirection: 'left' },
  tavern: { scene: assets.map.tavern, fallbackColor: '#2b1d12' },
  tower: { scene: assets.map.tower },
  pond: { scene: assets.map.pond },
  arena: { scene: assets.map.arena },
};
