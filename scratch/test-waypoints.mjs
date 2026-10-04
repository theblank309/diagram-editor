import { route, buildFilletedPath, buildCurvedSplinePath, getAnchorPorts } from '../js/geometry.js';
import { drawElement } from '../js/renderer.js';

console.log('=== TEST 1: AUTOMATIC LINE TO ADJUSTABLE WAYPOINT LINE ===');

const shapeA = {
  t: 'box',
  id: 'shapeA',
  x: 100, y: 100, w: 160, h: 64,
  text: 'Shape A',
  shape: 'rect',
  stroke: '#1a1a1a', fill: '#ffffff'
};

const shapeB = {
  t: 'box',
  id: 'shapeB',
  x: 500, y: 300, w: 160, h: 64,
  text: 'Shape B',
  shape: 'rect',
  stroke: '#1a1a1a', fill: '#ffffff'
};

const getEl = id => (id === 'shapeA' ? shapeA : id === 'shapeB' ? shapeB : null);

// Automatic line created
const line = {
  t: 'line',
  id: 'line1',
  route: 'elbow',
  a: 'shapeA',
  b: 'shapeB',
  aPort: 'right',
  bPort: 'left',
  p: [getAnchorPorts(shapeA).right, getAnchorPorts(shapeB).left],
  stroke: '#1f3a5f',
  sw: 1.2
};

// 1. Initial 2-point auto route
const r1 = route(line, getEl);
console.log(`Initial route points (${r1.pts.length}):`, JSON.stringify(r1.pts));
if (r1.pts.length < 2) throw new Error('Expected at least 2 points on auto route');

// 2. Add an adjustable waypoint at [380, 180] (e.g. dragging insert '+' handle)
console.log('\n=== TEST 2: INSERTING WAYPOINT TO ADJUST LINE AROUND OBSTACLE ===');
line.p = [r1.pts[0], [380, 180], r1.pts[r1.pts.length - 1]];
const r2 = route(line, getEl);
console.log(`Route with 1 custom waypoint (${r2.pts.length}):`, JSON.stringify(r2.pts));
if (r2.pts.length !== 3) throw new Error('Expected 3 points after adding waypoint');
if (r2.pts[1][0] !== 380 || r2.pts[1][1] !== 180) throw new Error('Waypoint coordinates mismatch');
console.log('Filleted SVG Path with waypoint:', r2.d);
if (!r2.d.includes('Q')) throw new Error('Expected smooth filleted curve around waypoint');

// Render SVG check
const svgEl = drawElement(line, '#faf9f7', getEl);
if (!svgEl || svgEl.includes('NaN')) throw new Error('SVG rendered NaN with waypoint');
console.log('✓ SVG Element rendered successfully with waypoint:', svgEl.length, 'bytes');

// 3. Add a second waypoint
console.log('\n=== TEST 3: INSERTING SECOND WAYPOINT ===');
line.p.splice(2, 0, [420, 240]);
const r3 = route(line, getEl);
console.log(`Route with 2 custom waypoints (${r3.pts.length}):`, JSON.stringify(r3.pts));
if (r3.pts.length !== 4) throw new Error('Expected 4 points with 2 custom waypoints');

// 4. Test route type variations with waypoints
console.log('\n=== TEST 4: TESTING ROUTING TYPES WITH WAYPOINTS ===');
for (const rt of ['elbow', 'step', 'straight', 'curve', 'poly', 'arc']) {
  line.route = rt;
  const res = route(line, getEl);
  if (!res.d || !res.pts.length) throw new Error(`Routing ${rt} with waypoints failed`);
  console.log(`✓ Route type "${rt}" through waypoints: generated valid path (length ${res.d.length})`);
}

// 5. Test moving Shape A: endpoints stay locked to Shape A while waypoints stay intact
console.log('\n=== TEST 5: MOVING SHAPE A ===');
shapeA.x += 50;
shapeA.y += 20;
const rMoved = route(line, getEl);
const newStart = getAnchorPorts(shapeA).right;
console.log(`Shape A moved to [${shapeA.x}, ${shapeA.y}]. Line start: [${rMoved.pts[0]}], Expected: [${newStart}]`);
if (rMoved.pts[0][0] !== newStart[0] || rMoved.pts[0][1] !== newStart[1]) {
  throw new Error('Line start did not follow Shape A middle port');
}
// Waypoint 1 should still be at [380, 180]
if (rMoved.pts[1][0] !== 380 || rMoved.pts[1][1] !== 180) {
  throw new Error('Custom waypoint shifted unexpectedly when shape moved');
}
console.log('✓ Line start followed moving Shape A, and custom waypoint remained perfectly stable!');

// 6. Test removing a waypoint (simulating double-click on waypoint handle)
console.log('\n=== TEST 6: REMOVING WAYPOINTS ===');
line.p.splice(1, 1); // remove first custom waypoint
const r4 = route(line, getEl);
console.log(`After removing 1 waypoint (${r4.pts.length} pts):`, JSON.stringify(r4.pts));
if (r4.pts.length !== 3) throw new Error('Expected 3 points after removal');

line.p.splice(1, 1); // remove second custom waypoint -> reverts to 2-point auto
line.route = 'elbow';
const rAuto = route(line, getEl);
console.log(`After removing all waypoints (${rAuto.pts.length} pts - reverted to auto):`, JSON.stringify(rAuto.pts));
if (rAuto.pts.length < 2) throw new Error('Expected auto route after clearing waypoints');
console.log('✓ Successfully reverted to auto routing!');

console.log('\n=== ALL WAYPOINT TESTS PASSED 100% ===');
