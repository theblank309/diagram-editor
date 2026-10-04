import { TEMPLATES } from '../js/templates.js';
import { drawElement } from '../js/renderer.js';

console.log('Testing all 9 templates...');

for (const [key, fn] of Object.entries(TEMPLATES)) {
  const els = fn();
  const getEl = id => els.find(e => e.id === id);
  const lines = els.filter(e => e.t === 'line');
  const boxes = els.filter(e => e.t === 'box');
  
  console.log(`\nTemplate [${key}]: ${els.length} elements (${boxes.length} boxes, ${lines.length} lines)`);
  
  if (lines.length === 0) {
    console.error(`ERROR: Template ${key} has no lines!`);
    process.exit(1);
  }

  for (const l of lines) {
    if (!l.p || l.p.length < 2) {
      console.error(`ERROR: Line ${l.id} has invalid p:`, l.p);
      process.exit(1);
    }
    // Check if points are valid numbers
    for (const pt of l.p) {
      if (isNaN(pt[0]) || isNaN(pt[1])) {
        console.error(`ERROR: Line ${l.id} has NaN point:`, pt);
        process.exit(1);
      }
    }
    // Render with drawElement
    const svg = drawElement(l, '#faf9f7', getEl);
    if (!svg || !svg.includes('<path') && !svg.includes('<line')) {
      console.error(`ERROR: Line ${l.id} failed to render SVG! Output:`, svg);
      process.exit(1);
    }
  }
}

console.log('\nALL 9 TEMPLATES VERIFIED SUCCESSFULLY! Lines are present and render valid SVG!');
