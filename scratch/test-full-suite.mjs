import { DIAGRAM_TYPES } from '../js/shape-definitions.js';
import { TEMPLATES } from '../js/templates.js';
import { G, getAnchorPorts, getClosestPort, getOptimalPorts, buildFilletedPath, route } from '../js/geometry.js';
import { drawElement } from '../js/renderer.js';
import { LINE_PRESETS, K } from '../js/config.js';

console.log('=== 1. VERIFYING 9 TEMPLATES & GEOMETRY ===');
for (const [key, tmplFactory] of Object.entries(TEMPLATES)) {
  const els = typeof tmplFactory === 'function' ? tmplFactory() : (tmplFactory.els || tmplFactory);
  if (!els || !els.length) {
    throw new Error(`Template ${key} has no elements`);
  }
  const getEl = id => els.find(e => e.id === id);
  for (const el of els) {
    const svgStr = drawElement(el, '#faf9f7', getEl);
    if (!svgStr || svgStr.includes('NaN') || svgStr.includes('undefined')) {
      throw new Error(`Invalid SVG generated for ${el.id} in template ${key}`);
    }
  }
  console.log(`✓ Template "${key}": ${els.length} elements rendered cleanly`);
}

console.log('\n=== 2. VERIFYING 4 MIDDLE ANCHOR PORTS ON ALL ARCHITECTURE COMPONENTS ===');
const archComponents = DIAGRAM_TYPES.architecture.components;
for (const comp of archComponents) {
  const node = comp.create(100, 200);
  const ports = getAnchorPorts(node);
  const r = G(node);
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;

  // Verify ports
  if (ports.top[0] !== cx || ports.top[1] !== r.y) throw new Error(`Top port mismatch for ${comp.id}`);
  if (ports.right[0] !== r.x + r.w || ports.right[1] !== cy) throw new Error(`Right port mismatch for ${comp.id}`);
  if (ports.bottom[0] !== cx || ports.bottom[1] !== r.y + r.h) throw new Error(`Bottom port mismatch for ${comp.id}`);
  if (ports.left[0] !== r.x || ports.left[1] !== cy) throw new Error(`Left port mismatch for ${comp.id}`);

  // Verify closest port snapping
  const snapTop = getClosestPort(node, [cx, r.y - 15]);
  if (snapTop.port !== 'top') throw new Error(`Expected snap top, got ${snapTop.port} for ${comp.id}`);

  const snapRight = getClosestPort(node, [r.x + r.w + 20, cy]);
  if (snapRight.port !== 'right') throw new Error(`Expected snap right, got ${snapRight.port} for ${comp.id}`);

  const snapBottom = getClosestPort(node, [cx, r.y + r.h + 30]);
  if (snapBottom.port !== 'bottom') throw new Error(`Expected snap bottom, got ${snapBottom.port} for ${comp.id}`);

  const snapLeft = getClosestPort(node, [r.x - 25, cy]);
  if (snapLeft.port !== 'left') throw new Error(`Expected snap left, got ${snapLeft.port} for ${comp.id}`);

  // Verify default color case is clean editorial (#1a1a1a or zone muted, NOT rainbow)
  if (node.shape !== 'zone' && node.shape !== 'external-box') {
    if (node.stroke !== '#1a1a1a' && node.stroke !== K.ink) {
      throw new Error(`Component ${comp.id} has non-editorial stroke: ${node.stroke}`);
    }
  }
}
console.log(`✓ All ${archComponents.length} Architecture components have valid 4 middle ports & clean editorial colors`);

console.log('\n=== 3. VERIFYING 4-PORT CONNECTIVITY & ROUTING BETWEEN COMPONENTS ===');
const nodeA = archComponents.find(c => c.id === 'arch-client').create(100, 100);
const nodeB = archComponents.find(c => c.id === 'arch-gateway').create(400, 100);
const nodeC = archComponents.find(c => c.id === 'arch-lambda').create(400, 300);
const nodeD = archComponents.find(c => c.id === 'arch-database').create(100, 300);

const testEls = [nodeA, nodeB, nodeC, nodeD];
const getTestEl = id => testEls.find(e => e.id === id);

// Test optimal ports
const optAB = getOptimalPorts(nodeA, nodeB);
console.log(`Optimal ports A->B (horizontal): A=${optAB.portA} (expected right), B=${optAB.portB} (expected left)`);
if (optAB.portA !== 'right' || optAB.portB !== 'left') throw new Error('Optimal ports horizontal failed');

const optBC = getOptimalPorts(nodeB, nodeC);
console.log(`Optimal ports B->C (vertical): B=${optBC.portA} (expected bottom), C=${optBC.portB} (expected top)`);
if (optBC.portA !== 'bottom' || optBC.portB !== 'top') throw new Error('Optimal ports vertical failed');

// Test all routing types across ports
const routes = ['elbow', 'step', 'straight', 'curve', 'arc', 'poly'];
for (const rt of routes) {
  const line = {
    t: 'line',
    id: `line-${rt}`,
    route: rt,
    a: nodeA.id,
    b: nodeB.id,
    aPort: 'right',
    bPort: 'left',
    p: [[240, 132], [400, 132]],
    stroke: '#1f3a5f',
    sw: 1.2
  };
  const R = route(line, getTestEl);
  if (!R.pts || !R.pts.length) throw new Error(`Routing ${rt} failed to generate points`);
  const svg = drawElement(line, '#faf9f7', getTestEl);
  if (!svg || svg.includes('NaN')) throw new Error(`SVG for route ${rt} contains NaN`);
  console.log(`✓ Route "${rt}": generated ${R.pts.length} pts, SVG length = ${svg.length}`);
}

// Test orthogonal fillet path
const ptsFillet = [[100, 100], [200, 100], [200, 300]];
const filleted = buildFilletedPath(ptsFillet, 8);
console.log(`✓ Filleted path math: "${filleted.d}" (includes smooth Q curve)`);
if (!filleted.d.includes('Q')) throw new Error('Fillet did not generate quadratic Bézier curve');

console.log('\n=== 4. VERIFYING 1-CLICK LINE PRESETS ===');
console.log(`Found ${LINE_PRESETS.length} line presets:`);
LINE_PRESETS.forEach(p => console.log(`  - [${p.id}] ${p.name}: stroke=${p.stroke}, dash=${p.dash || 'solid'}, route=${p.route}, h2=${p.h2}`));
if (LINE_PRESETS.length < 8) throw new Error('Expected at least 8 line presets');

console.log('\n=== ALL SUITE CHECKS PASSED SUCCESSFULLY ===');
