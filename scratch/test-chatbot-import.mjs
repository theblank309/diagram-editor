import { JSDOM } from 'jsdom';
import fs from 'fs';

const html = fs.readFileSync('react-lambda-chatbot-architecture-v2.html', 'utf-8');
const dom = new JSDOM(html, { contentType: 'text/html' });
global.window = dom.window;
global.document = dom.window.document;
global.DOMParser = dom.window.DOMParser;
global.HTMLCanvasElement = dom.window.HTMLCanvasElement;
dom.window.HTMLCanvasElement.prototype.getContext = () => ({
  fillStyle: '#000000',
  measureText: () => ({ width: 50 })
});

const exp = await import('../js/export.js');
const geom = await import('../js/geometry.js');

const svgEl = dom.window.document.querySelector('svg');
const scene = exp.parseSvgElements(svgEl, dom.window.document);
console.log('Total elements parsed:', scene.els.length);
const lines = scene.els.filter(e => e.t === 'line');
console.log('Total lines parsed:', lines.length);

const getEl = id => scene.els.find(e => e.id === id);

lines.forEach((l, i) => {
  const aEl = getEl(l.a);
  const bEl = getEl(l.b);
  const r = geom.route(l, getEl);
  console.log(`\nLine ${i} [label: "${l.label}"]:`);
  console.log(`  from: [${aEl ? aEl.text.split('\n')[0] : 'null'}] -> to: [${bEl ? bEl.text.split('\n')[0] : 'null'}]`);
  console.log(`  route: ${l.route}, p: ${JSON.stringify(l.p)}`);
  console.log(`  rendered d: "${r.d}"`);
});
