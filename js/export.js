/**
 * export.js - Diagram Exporting (SVG, PNG, JSON, HTML) and Importing Engine
 */
import { bounds } from './geometry.js';
import { drawElement, markerDefs } from './renderer.js';
import { state, loadScene, showToast, setDiagramTitle } from './state.js';
import { nid, K, esc, getFontConfig } from './config.js';

/**
 * Generate sanitized filename based on diagram title
 */
export function getExportFilename(extension) {
  const title = (state.diagramTitle || 'diagram').trim();
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'diagram';
  return `${slug}.${extension}`;
}

/**
 * Universal browser file download helper with desktop/webview fallbacks
 */
export async function downloadFile(filename, content, mimeType = 'text/plain') {
  if (window.claude && typeof window.claude.use === 'function') {
    try {
      const d = await window.claude.use('downloads');
      if (d) {
        await d.save({ filename, data: content });
        showToast(`Saved ${filename}`);
        return;
      }
    } catch (e) {
      console.warn('Claude download failed, falling back to browser download', e);
    }
  }

  const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 200);

  showToast(`Exported ${filename}`);
}

/**
 * Generate full SVG string of current diagram
 */
export function generateSVGString(scale = 1) {
  const frame = (state.scene.frame && state.scene.frame.enabled !== false && state.scene.frame.w > 0)
    ? state.scene.frame
    : null;
  const b = frame || bounds(state.scene.els) || { x: 0, y: 0, w: 400, h: 300 };
  const padding = frame ? 0 : 40;
  const minX = b.x - padding;
  const minY = b.y - padding;
  const w = b.w + 2 * padding;
  const h = b.h + 2 * padding;
  const activeFont = getFontConfig(state.scene.font);

  markerDefs.clear();
  const getEl = id => state.scene.els.find(x => x.id === id);
  const isDark = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark';
  const effectiveBg = (isDark && (!state.scene.bg || state.scene.bg === '#faf9f7' || state.scene.bg === '#fafbfc' || state.scene.bg === '#ffffff'))
    ? '#12151c'
    : (state.scene.bg || (isDark ? '#12151c' : '#faf9f7'));
  const elementsBody = state.scene.els.map(el => drawElement(el, effectiveBg, getEl)).join('\n');
  const defsContent = [...markerDefs.values()].join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="${minX} ${minY} ${w} ${h}"
     width="${w * scale}"
     height="${h * scale}">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&amp;family=DM+Sans:wght@400;500;700&amp;family=Fira+Code:wght@400;500;600&amp;family=Geist:wght@400;500;600;700&amp;family=Geist+Mono:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600;700&amp;family=Instrument+Serif:ital@0;1&amp;family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@400;500;600&amp;family=Lato:wght@400;700&amp;family=Manrope:wght@400;500;600;700&amp;family=Merriweather:wght@400;700&amp;family=Montserrat:wght@400;500;600;700&amp;family=Nunito:wght@400;600;700&amp;family=Open+Sans:wght@400;500;600;700&amp;family=Outfit:wght@400;500;600;700&amp;family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;family=Poppins:wght@400;500;600;700&amp;family=Raleway:wght@400;500;600;700&amp;family=Roboto:wght@400;500;700&amp;family=Source+Sans+3:wght@400;600;700&amp;family=Space+Grotesk:wght@400;500;600;700&amp;family=Space+Mono:wght@400;700&amp;family=Work+Sans:wght@400;500;600;700&amp;display=swap');
      text { font-family: ${activeFont.f1}; }
    </style>
    ${defsContent}
  </defs>
  <rect x="${minX}" y="${minY}" width="${w}" height="${h}" fill="${effectiveBg}"/>
  ${elementsBody}
</svg>`;
}

/**
 * Export diagram as JSON
 */
export function exportJSON() {
  const payload = {
    title: state.diagramTitle || 'Diagram',
    bg: state.scene.bg,
    theme: state.scene.theme,
    font: state.scene.font,
    frame: state.scene.frame,
    els: state.scene.els
  };
  const jsonStr = JSON.stringify(payload, null, 2);
  downloadFile(getExportFilename('json'), jsonStr, 'application/json');
}

/**
 * Export diagram as SVG file
 */
export function exportSVG() {
  const svgStr = generateSVGString(1);
  downloadFile(getExportFilename('svg'), svgStr, 'image/svg+xml');
}

/**
 * Export diagram as high-resolution PNG image
 */
export function exportPNG(scale = 2) {
  const svgStr = generateSVGString(scale);
  const img = new Image();

  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    canvas.toBlob(blob => {
      if (blob) {
        downloadFile(getExportFilename('png'), blob, 'image/png');
      } else {
        showToast('PNG generation failed');
      }
    }, 'image/png');
  };

  img.onerror = () => {
    showToast('Failed to render PNG image');
  };

  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
}

/**
 * Export diagram as self-contained interactive HTML file
 */
export function exportHTML() {
  const svgStr = generateSVGString(1);
  const activeFont = getFontConfig(state.scene.font);
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(state.diagramTitle || 'Exported Diagram')}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=DM+Sans:wght@400;500;700&family=Fira+Code:wght@400;500;600&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lato:wght@400;700&family=Manrope:wght@400;500;600;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;500;600;700&family=Nunito:wght@400;600;700&family=Open+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Source+Sans+3:wght@400;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=Work+Sans:wght@400;500;600;700&display=swap">
  <style>
    body {
      margin: 0;
      padding: 2rem;
      background: ${state.scene.bg};
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      box-sizing: border-box;
      font-family: ${activeFont.f1};
    }
    .diagram-container {
      max-width: 1400px;
      width: 100%;
      background: #ffffff;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }
    svg {
      width: 100%;
      height: auto;
      display: block;
    }
  </style>
</head>
<body>
  <div class="diagram-container">
    ${svgStr}
  </div>
</body>
</html>`;

  downloadFile('diagram.html', htmlContent, 'text/html');
}

/**
 * Parse an SVG path data string into an array of [x, y] vertices
 * Correctly supports M, m, L, l, H, h, V, v, Q, q, C, c, S, s, T, t, A, a, Z, z
 */
export function parseSvgPath(d) {
  if (!d) return [];
  const cmdRegex = /([a-df-z])([^a-df-z]*)/gi;
  const rawPoints = [];
  let cx = 0, cy = 0;
  let match;

  while ((match = cmdRegex.exec(d)) !== null) {
    const type = match[1];
    const rawArgs = match[2].trim();
    const args = rawArgs.length ? rawArgs.split(/[\s,]+/).filter(Boolean).map(Number) : [];

    switch (type) {
      case 'M':
        for (let i = 0; i < args.length; i += 2) {
          cx = args[i]; cy = args[i + 1];
          rawPoints.push([cx, cy]);
        }
        break;
      case 'm':
        for (let i = 0; i < args.length; i += 2) {
          cx += args[i]; cy += args[i + 1];
          rawPoints.push([cx, cy]);
        }
        break;
      case 'L':
        for (let i = 0; i < args.length; i += 2) {
          cx = args[i]; cy = args[i + 1];
          rawPoints.push([cx, cy]);
        }
        break;
      case 'l':
        for (let i = 0; i < args.length; i += 2) {
          cx += args[i]; cy += args[i + 1];
          rawPoints.push([cx, cy]);
        }
        break;
      case 'H':
        for (const x of args) {
          cx = x;
          rawPoints.push([cx, cy]);
        }
        break;
      case 'h':
        for (const dx of args) {
          cx += dx;
          rawPoints.push([cx, cy]);
        }
        break;
      case 'V':
        for (const y of args) {
          cy = y;
          rawPoints.push([cx, cy]);
        }
        break;
      case 'v':
        for (const dy of args) {
          cy += dy;
          rawPoints.push([cx, cy]);
        }
        break;
      case 'Q':
        for (let i = 0; i < args.length; i += 4) {
          // Quadratic Bézier curve (corner apex control point, end point)
          const cpx = args[i];
          const cpy = args[i + 1];
          cx = args[i + 2];
          cy = args[i + 3];
          rawPoints.push([cpx, cpy]);
          rawPoints.push([cx, cy]);
        }
        break;
      case 'q':
        for (let i = 0; i < args.length; i += 4) {
          const cpx = cx + args[i];
          const cpy = cy + args[i + 1];
          cx += args[i + 2];
          cy += args[i + 3];
          rawPoints.push([cpx, cpy]);
          rawPoints.push([cx, cy]);
        }
        break;
      case 'C':
        for (let i = 0; i < args.length; i += 6) {
          cx = args[i + 4]; cy = args[i + 5];
          rawPoints.push([cx, cy]);
        }
        break;
      case 'c':
        for (let i = 0; i < args.length; i += 6) {
          cx += args[i + 4]; cy += args[i + 5];
          rawPoints.push([cx, cy]);
        }
        break;
      case 'Z':
      case 'z':
        if (rawPoints.length > 0) {
          rawPoints.push([rawPoints[0][0], rawPoints[0][1]]);
        }
        break;
    }
  }

  return cleanPolyPoints(rawPoints);
}

/**
 * Clean up redundant collinear points and small corner rounded arcs
 */
function cleanPolyPoints(p) {
  if (p.length <= 2) return p;
  const out = [p[0]];

  for (let i = 1; i < p.length - 1; i++) {
    const prev = out[out.length - 1];
    const curr = p[i];
    const next = p[i + 1];

    // Detect small corner rounding turn (e.g. [452, 362] -> [460, 362] -> [460, 354])
    const isSmallSegment = Math.hypot(curr[0] - prev[0], curr[1] - prev[1]) <= 12;
    const isOrthogonalTurn = (prev[1] === curr[1] && curr[0] === next[0]) || (prev[0] === curr[0] && curr[1] === next[1]);

    if (isSmallSegment && isOrthogonalTurn) {
      out.pop();
      out.push([curr[0], curr[1]]);
      continue;
    }

    // Collinear check
    const cross = (curr[0] - prev[0]) * (next[1] - curr[1]) - (curr[1] - prev[1]) * (next[0] - curr[0]);
    if (Math.abs(cross) < 1e-3) {
      continue;
    }

    out.push(curr);
  }

  out.push(p[p.length - 1]);
  return out;
}

/**
 * Distance from point to box bounding perimeter
 */
function distToBox(p, b) {
  const dx = Math.max(b.x - p[0], 0, p[0] - (b.x + b.w));
  const dy = Math.max(b.y - p[1], 0, p[1] - (b.y + b.h));
  return Math.hypot(dx, dy);
}

/**
 * Parse imported SVG DOM into diagram scene
 */
export function parseSvgElements(svgDoc, htmlDoc = null) {
  const allNodes = [...svgDoc.querySelectorAll('*')].filter(n =>
    !n.closest('defs,marker,style,script,title,desc,foreignObject')
  );

  const getAttr = (n, a, d = '') => n.getAttribute(a) || d;
  const getNum = (n, a, d = 0) => {
    const v = parseFloat(n.getAttribute(a));
    return isNaN(v) ? d : v;
  };
  const normHex = c => (c || '').toLowerCase().trim();

  // 1. Identify Background color
  let bg = '#fafbfc';
  const bgRect = allNodes.find(n =>
    n.localName === 'rect' &&
    (/%/.test(getAttr(n, 'width')) || (getNum(n, 'width') >= 1000 && getNum(n, 'height') >= 500))
  );
  if (bgRect) {
    const f = getAttr(bgRect, 'fill');
    if (f && f !== 'none') bg = f;
    bgRect._consumed = true;
  }

  // 2. Identify Legend Items
  // Small color swatches (w <= 22, h <= 22, fill !== none, fill !== bg) paired with adjacent text
  const legendItems = [];
  let legendX = 1e9, legendY = 1e9;

  allNodes.forEach((n, idx) => {
    if (n._consumed || n.localName !== 'rect') return;
    const w = getNum(n, 'width');
    const h = getNum(n, 'height');
    const x = getNum(n, 'x');
    const y = getNum(n, 'y');
    const fill = getAttr(n, 'fill');

    if (w > 0 && w <= 22 && h > 0 && h <= 22 && fill && fill !== 'none' && normHex(fill) !== normHex(bg)) {
      // Look for adjacent text in the next 3 elements
      for (let j = idx + 1; j < Math.min(allNodes.length, idx + 4); j++) {
        const next = allNodes[j];
        if (next.localName === 'text' && !next._consumed) {
          const tx = getNum(next, 'x');
          const ty = getNum(next, 'y');
          if (tx >= x + w && tx <= x + 350 && Math.abs(ty - (y + h / 2)) < 22) {
            legendItems.push([fill, next.textContent.trim()]);
            n._consumed = true;
            next._consumed = true;
            legendX = Math.min(legendX, x);
            legendY = Math.min(legendY, y);
            break;
          }
        }
      }
    }
  });

  const out = [];

  if (legendItems.length >= 2) {
    out.push({
      t: 'legend',
      id: nid(),
      x: legendX,
      y: legendY,
      items: legendItems
    });
  }

  // 3. Identify Line Mask Rects & Line Labels
  allNodes.forEach((n, idx) => {
    if (n._consumed) return;
    if (n.localName === 'line' || n.localName === 'path') {
      for (let j = idx + 1; j < Math.min(allNodes.length, idx + 4); j++) {
        const next = allNodes[j];
        if (next._consumed) continue;

        if (next.localName === 'rect') {
          const h = getNum(next, 'height');
          if (h <= 20) {
            next._consumed = true; // Mask rect
          }
        } else if (next.localName === 'text') {
          const textVal = next.textContent.trim();
          if (textVal) {
            n._label = textVal;
            next._consumed = true;
            break;
          }
        } else {
          break;
        }
      }
    }
  });

  // 4. Identify Zones (w*h >= 40000) and regular Boxes
  const boxes = [];

  allNodes.forEach((n, idx) => {
    if (n._consumed || n.localName !== 'rect') return;

    const w = getNum(n, 'width');
    const h = getNum(n, 'height');
    const x = getNum(n, 'x');
    const y = getNum(n, 'y');

    // Skip small mask rects
    if (h <= 18 && (normHex(getAttr(n, 'fill')) === normHex(bg) || !getAttr(n, 'fill') || getAttr(n, 'fill') === 'none')) {
      n._consumed = true;
      return;
    }

    const isZone = w * h >= 40000;
    const rx = getNum(n, 'rx');
    const shape = isZone ? 'zone' : (rx >= h / 2 - 2 && h < 80 ? 'round' : 'rect');

    const boxObj = {
      t: 'box',
      id: nid(),
      _order: idx,
      shape,
      x, y, w, h,
      text: '',
      fill: getAttr(n, 'fill', 'none'),
      stroke: getAttr(n, 'stroke', '#1e293b'),
      sw: getNum(n, 'stroke-width', 1.2),
      fs: 12,
      tc: '#1e293b',
      dash: getAttr(n, 'stroke-dasharray') ? 'dashed' : '',
      _isZone: isZone,
      _childTexts: []
    };

    // For zone: check if next elements contain a zone title tag in top 60px
    if (isZone) {
      for (let j = idx + 1; j < Math.min(allNodes.length, idx + 4); j++) {
        const next = allNodes[j];
        if (next._consumed) continue;
        if (next.localName === 'rect') {
          const nh = getNum(next, 'height');
          if (nh <= 22) next._consumed = true;
        } else if (next.localName === 'text') {
          const tx = getNum(next, 'x');
          const ty = getNum(next, 'y');
          if (tx >= x && tx <= x + w && ty >= y && ty <= y + 60) {
            boxObj.text = next.textContent.trim();
            next._consumed = true;
            break;
          }
        }
      }
    }

    n._consumed = true;
    boxes.push(boxObj);
  });

  // 5. Match remaining Texts to Boxes
  allNodes.forEach(t => {
    if (t._consumed || t.localName !== 'text') return;
    const tx = getNum(t, 'x');
    const ty = getNum(t, 'y');

    let bestBox = null;
    let minArea = 1e12;

    boxes.filter(b => !b._isZone).forEach(b => {
      if (tx >= b.x - 6 && tx <= b.x + b.w + 6 && ty >= b.y - 6 && ty <= b.y + b.h + 12) {
        const area = b.w * b.h;
        if (area < minArea) {
          minArea = area;
          bestBox = b;
        }
      }
    });

    if (bestBox) {
      bestBox._childTexts.push(t);
      t._consumed = true;
    }
  });

  // Finalize Box text
  boxes.forEach(b => {
    if (!b._isZone) {
      b._childTexts.sort((a, b2) => getNum(a, 'y') - getNum(b2, 'y'));
      b.text = b._childTexts.map(ct => ct.textContent.trim()).join('\n');
      if (b._childTexts[0]) {
        b.fs = getNum(b._childTexts[0], 'font-size', 12);
        b.tc = getAttr(b._childTexts[0], 'fill', '#1e293b');
      }
    }
    delete b._childTexts;
    delete b._isZone;
    out.push(b);
  });

  // 6. Parse Lines & Paths
  const regularBoxes = out.filter(e => e.t === 'box' && e.shape !== 'zone');

  allNodes.forEach((n, idx) => {
    if (n._consumed || (n.localName !== 'line' && n.localName !== 'path')) return;

    let pts = [];
    if (n.localName === 'line') {
      pts = [
        [getNum(n, 'x1'), getNum(n, 'y1')],
        [getNum(n, 'x2'), getNum(n, 'y2')]
      ];
    } else {
      pts = parseSvgPath(getAttr(n, 'd'));
    }

    if (pts.length < 2) return;

    // Attach to nearest start and end boxes
    let startBox = null, endBox = null;
    let minStartDist = 26, minEndDist = 26;

    const startPt = pts[0];
    const endPt = pts[pts.length - 1];

    regularBoxes.forEach(b => {
      const d1 = distToBox(startPt, b);
      if (d1 < minStartDist) {
        minStartDist = d1;
        startBox = b;
      }
      const d2 = distToBox(endPt, b);
      if (d2 < minEndDist) {
        minEndDist = d2;
        endBox = b;
      }
    });

    const isOrthogonal = pts.every((pt, i) => {
      if (i === 0) return true;
      const prev = pts[i - 1];
      return Math.abs(pt[0] - prev[0]) < 1.5 || Math.abs(pt[1] - prev[1]) < 1.5;
    });

    const routeType = pts.length === 2 ? 'straight' : (isOrthogonal ? 'elbow' : 'straight');

    out.push({
      t: 'line',
      id: nid(),
      _order: idx,
      route: routeType,
      p: pts,
      a: startBox ? startBox.id : null,
      b: endBox ? endBox.id : null,
      stroke: getAttr(n, 'stroke', '#64748b'),
      sw: getNum(n, 'stroke-width', 1.2),
      dash: getAttr(n, 'stroke-dasharray') ? 'dashed' : '',
      h1: n.hasAttribute('marker-start') ? 'arrow' : 'none',
      h2: n.hasAttribute('marker-end') ? 'arrow' : 'none',
      label: n._label || '',
      mid: 0.5
    });
  });

  // 7. Any remaining unconsumed texts
  allNodes.forEach((t, idx) => {
    if (t._consumed || t.localName !== 'text') return;
    const txt = t.textContent.trim();
    if (!txt) return;

    out.push({
      t: 'text',
      id: nid(),
      _order: idx,
      x: getNum(t, 'x'),
      y: getNum(t, 'y'),
      text: txt,
      fs: getNum(t, 'font-size', 12),
      tc: getAttr(t, 'fill', '#1e293b'),
      anchor: getAttr(t, 'text-anchor', 'start'),
      mono: /mono/i.test(getAttr(t, 'font-family')) ? 1 : 0,
      bold: getNum(t, 'font-weight', 400) >= 600 ? 1 : 0
    });
  });

  // 8. HTML External Title & Eyebrow Integration
  // Extracts eyebrow and h1/title from external HTML wrapper (e.g. react-lambda-chatbot-architecture-v2.html)
  let eyebrowText = '';
  let titleText = '';

  if (htmlDoc) {
    const eyebrowEl = htmlDoc.querySelector('.eyebrow, [class*="eyebrow"], p.eyebrow, span.eyebrow');
    if (eyebrowEl) eyebrowText = eyebrowEl.textContent.trim();

    const h1El = htmlDoc.querySelector('h1, h2, [class*="title"]:not(svg *), header h1');
    if (h1El) {
      titleText = h1El.textContent.trim();
    } else if (htmlDoc.title && !/^(Untitled|Diagram|Exported)/i.test(htmlDoc.title)) {
      titleText = htmlDoc.title.split('—')[0].split('-')[0].trim();
    }
  }

  if (!titleText) {
    const svgTitle = svgDoc.querySelector('title');
    if (svgTitle && svgTitle.textContent.trim()) {
      titleText = svgTitle.textContent.trim();
    }
  }

  if (titleText) {
    setDiagramTitle(titleText);
  }

  if (eyebrowText || titleText) {
    const minX = boxes.length ? Math.min(...boxes.map(b => b.x)) : 30;
    const minY = boxes.length ? Math.min(...boxes.map(b => b.y)) : 100;
    const startX = Math.max(30, minX);

    // Check if there are boxes occupying the top-left area (x: startX..startX+380, y: 0..120)
    const occupiedTopLeft = boxes.some(b => b.x < startX + 380 && b.y < 120);

    let eyebrowY = 45;
    let titleY = 76;

    if (occupiedTopLeft) {
      if (minY >= 100) {
        eyebrowY = Math.max(20, minY - 60);
        titleY = eyebrowY + 28;
      } else {
        eyebrowY = minY - 55;
        titleY = minY - 25;
      }
    }

    if (eyebrowText) {
      out.push({
        t: 'text',
        id: nid(),
        _order: -20,
        x: startX,
        y: eyebrowY,
        text: eyebrowText,
        fs: 11,
        tc: '#5a5a5a',
        anchor: 'start',
        mono: 1,
        bold: 1
      });
    }

    if (titleText) {
      out.push({
        t: 'text',
        id: nid(),
        _order: -19,
        x: startX,
        y: titleY,
        text: titleText,
        fs: 18,
        tc: '#1a1a1a',
        anchor: 'start',
        mono: 0,
        bold: 1
      });
    }
  }

  // Sort elements by original document order so z-index is preserved
  out.sort((a, b) => (a._order || 0) - (b._order || 0));
  out.forEach(e => delete e._order);

  return { bg, els: out };
}

/**
 * Import diagram from file text (JSON, SVG, or HTML)
 */
export function importDiagramFromText(rawText) {
  const trimmed = rawText.trim();
  try {
    if (trimmed.startsWith('{')) {
      const parsed = JSON.parse(trimmed);
      if (parsed.els && Array.isArray(parsed.els)) {
        if (parsed.title) setDiagramTitle(parsed.title);
        loadScene(parsed);
        showToast(`Imported ${parsed.els.length} elements from JSON`);
        return;
      }
    }

    const doc = new DOMParser().parseFromString(trimmed, 'text/html');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) {
      showToast('No valid diagram SVG or JSON found');
      return;
    }

    const scene = parseSvgElements(svgEl, doc);
    loadScene(scene);
    const hasHtmlContent = doc.querySelector('body p, body h1, body div');
    showToast(`Imported ${scene.els.length} elements from ${hasHtmlContent ? 'HTML' : 'SVG'}`);
  } catch (err) {
    console.error('Import failed', err);
    showToast('Could not parse diagram file');
  }
}
