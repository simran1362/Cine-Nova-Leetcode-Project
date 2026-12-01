// Falling snow on the home page only. Decorative: hidden from screen readers and disabled for reduced motion.
const LAYER_ID = 'snow-layer';
const FLAKE_COUNT = 40;

function isHome() {
  const hash = location.hash.replace(/^#/, '');
  return hash === '' || hash === '/';
}

function makeFlake() {
  const flake = document.createElement('span');
  const big = Math.random() < 0.15;
  const size = big ? 6 + Math.random() * 5 : 3 + Math.random() * 3;
  const duration = 12 + Math.random() * 12;
  flake.style.cssText = [
    `left:${Math.random() * 100}%`,
    `width:${size}px`,
    `height:${size}px`,
    `opacity:${0.6 + Math.random() * 0.4}`,
    `animation-duration:${duration}s, ${3 + Math.random() * 3}s`,
    `animation-delay:${-Math.random() * duration}s, ${-Math.random() * 6}s`,
    big ? 'filter:blur(1.5px)' : '',
  ].join(';');
  return flake;
}

function show() {
  if (document.getElementById(LAYER_ID)) return;
  const layer = document.createElement('div');
  layer.id = LAYER_ID;
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < FLAKE_COUNT; i += 1) layer.appendChild(makeFlake());
  document.body.appendChild(layer);
}

function hide() {
  document.getElementById(LAYER_ID)?.remove();
}

function update() {
  if (isHome()) show(); else hide();
}

update();
window.addEventListener('hashchange', update);
