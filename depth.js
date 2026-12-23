// Display illustration only. This intentionally operates on the SVG's sRGB values.
const scene = document.querySelector('#view');
const ns = 'http://www.w3.org/2000/svg';
function svg(name, properties) {
  const node = document.createElementNS(ns, name);
  for (const [k,v] of Object.entries(properties)) node.setAttribute(k, v);
  return node;
}
const filters = scene.closest('svg').querySelector('defs');
for (const bits of [4, 6, 8]) {
  const steps = 2 ** bits;
  const filter = svg('filter', {id: 'bits'+bits, 'color-interpolation-filters':'sRGB'});
  const transform = svg('feComponentTransfer', {});
  const tableValues = Array.from({length:steps}, (_, i) => i / (steps - 1)).join(' ');
  for (const channel of ['R','G','B']) {
    transform.append(svg('feFunc'+channel, {type:'discrete', tableValues}));
  }
  filter.append(transform);
  filters.append(filter);
}
function display() {
  const bits = document.querySelector('[name=depth]:checked').value;
  scene.setAttribute('filter', 'url(#bits'+bits+')');
  document.querySelector('#levels').textContent = (2 ** bits)+' levels per channel. Watch the bands in the sky.';
}
const controls = document.querySelector('fieldset');
controls.hidden = false;
controls.addEventListener('change', display);
display();
