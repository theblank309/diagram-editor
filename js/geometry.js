/**
 * geometry.js - Geometric computations, bounding boxes, edge snapping, and connector routing
 */
import { lines } from './config.js';

export const cen = r => [r.x + r.w / 2, r.y + r.h / 2];

export const lw = e => (e.items || []).reduce((a, i) => a + 18 + i[1].length * 5.6 + 22, 0);

/**
 * Get bounding box {x, y, w, h} of an element
 */
export function G(e) {
  if (!e) return { x: 0, y: 0, w: 0, h: 0 };

  if (e.t === 'table') {
    const lns = lines(e.text);
    e.h = 28 + lns.slice(1).reduce((a, r) => a + (r.trim() === '---' ? 8 : 22), 0);
    return e;
  }

  if (e.t === 'text') {
    const L = lines(e.text);
    const fs = e.fs || 12;
    const maxLen = Math.max(1, ...L.map(s => s.length));
    const w = maxLen * fs * 0.62;
    const x = e.anchor === 'middle' ? e.x - w / 2 : e.anchor === 'end' ? e.x - w : e.x;
    return { x, y: e.y - fs, w, h: Math.max(1, L.length) * fs * 1.3 };
  }

  if (e.t === 'legend') {
    if (e.orient === 'vertical') {
      const items = e.items || [];
      const maxLen = Math.max(4, ...items.map(i => ((i && i[1]) || '').length));
      const w = Math.max(90, 18 + maxLen * 6.5 + 24);
      const h = Math.max(26, items.length * 22 + 10);
      return { x: e.x - 4, y: e.y - 12, w, h };
    }
    const horizW = (e.items || []).reduce((acc, [, lbl]) => acc + 18 + ((lbl && lbl.length) || 4) * 6 + 24, 0) + 12;
    return { x: e.x - 4, y: e.y - 12, w: Math.max(100, horizW), h: 26 };
  }

  if (e.t === 'line') {
    const R = route(e, () => null);
    const xs = R.pts.map(v => v[0]);
    const ys = R.pts.map(v => v[1]);
    const minX = Math.min(...xs);
    const minY = Math.min(...ys);
    return { x: minX, y: minY, w: Math.max(...xs) - minX, h: Math.max(...ys) - minY };
  }

  return e;
}

/**
 * Find point along polyline at specified ratio (default 0.5 for midpoint)
 */
export function lpoly(P, ratio = 0.5) {
  let t = 0;
  const L = [];
  for (let i = 1; i < P.length; i++) {
    L.push(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    t += L[i - 1];
  }
  if (t === 0) return P[0];
  const r = Math.max(0.02, Math.min(0.98, ratio != null ? ratio : 0.5));
  let d = t * r;
  for (let i = 0; i < L.length; i++) {
    if (d <= L[i] || i === L.length - 1) {
      const f = L[i] ? d / L[i] : 0;
      return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
    }
    d -= L[i];
  }
  return P[0];
}

/**
 * Find the closest ratio [0..1] along polyline P for any world point p
 */
export function closestRatioOnPoly(P, p) {
  if (!P || P.length < 2) return 0.5;
  let totalLength = 0;
  const segLens = [];
  for (let i = 0; i < P.length - 1; i++) {
    const len = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
    segLens.push(len);
    totalLength += len;
  }
  if (totalLength === 0) return 0.5;

  let bestDistSq = Infinity;
  let bestCumLen = 0;
  let cumLen = 0;

  for (let i = 0; i < P.length - 1; i++) {
    const p1 = P[i];
    const p2 = P[i + 1];
    const segLen = segLens[i];
    if (segLen === 0) continue;

    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    let u = ((p[0] - p1[0]) * dx + (p[1] - p1[1]) * dy) / (segLen * segLen);
    u = Math.max(0, Math.min(1, u));

    const projX = p1[0] + u * dx;
    const projY = p1[1] + u * dy;
    const distSq = (p[0] - projX) ** 2 + (p[1] - projY) ** 2;

    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      bestCumLen = cumLen + u * segLen;
    }
    cumLen += segLen;
  }

  return Math.max(0.05, Math.min(0.95, bestCumLen / totalLength));
}

/**
 * Minimum distance from point p to polyline P
 */
export function distToPoly(P, p) {
  if (!P || P.length < 2) return Infinity;
  let minD = Infinity;
  for (let i = 0; i < P.length - 1; i++) {
    const p1 = P[i];
    const p2 = P[i + 1];
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const l2 = dx * dx + dy * dy;
    if (l2 === 0) {
      minD = Math.min(minD, Math.hypot(p[0] - p1[0], p[1] - p1[1]));
      continue;
    }
    let u = ((p[0] - p1[0]) * dx + (p[1] - p1[1]) * dy) / l2;
    u = Math.max(0, Math.min(1, u));
    const projX = p1[0] + u * dx;
    const projY = p1[1] + u * dy;
    minD = Math.min(minD, Math.hypot(p[0] - projX, p[1] - projY));
  }
  return minD;
}

/**
 * Calculate boundary intersection of element `e` toward external point `q`
 */
export function edge(e, q) {
  const r = G(e);
  const c = cen(r);
  const dx = q[0] - c[0];
  const dy = q[1] - c[1];
  if (!dx && !dy) return c;

  const a = r.w / 2;
  const b = r.h / 2;

  const shape = e.shape || 'rect';

  if (shape === 'ellipse' || shape === 'multivalued-attr' || shape.startsWith('bpmn-start') || shape.startsWith('bpmn-intermediate') || shape.startsWith('bpmn-end')) {
    const t = 1 / Math.hypot(dx / a, dy / b);
    return [c[0] + dx * t, c[1] + dy * t];
  }

  if (shape === 'diamond' || shape === 'weak-rel' || shape.startsWith('bpmn-gateway') || shape === 'milestone') {
    const t = 1 / (Math.abs(dx) / a + Math.abs(dy) / b);
    return [c[0] + dx * t, c[1] + dy * t];
  }

  // Rectangular / Box boundary
  const t = Math.min(a / Math.abs(dx || 1e-9), b / Math.abs(dy || 1e-9));
  return [c[0] + dx * t, c[1] + dy * t];
}

/**
 * Get the 3 Connection Anchor Ports per side (12 ports total):
 * 1 in the middle (50%) and 2 at equal distance between middle and corner (25% and 75%).
 * Fully backward-compatible with legacy 'top', 'right', 'bottom', 'left'.
 */
export function getAnchorPorts(e) {
  if (!e) {
    return {
      top: [0, 0],
      right: [0, 0],
      bottom: [0, 0],
      left: [0, 0]
    };
  }
  const r = G(e);
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;

  // 25% and 75% marks (equal distance from middle and corner)
  const x1 = r.x + r.w * 0.25;
  const x3 = r.x + r.w * 0.75;
  const y1 = r.y + r.h * 0.25;
  const y3 = r.y + r.h * 0.75;

  return {
    // Legacy / canonical middle anchor points
    top: [cx, r.y],
    right: [r.x + r.w, cy],
    bottom: [cx, r.y + r.h],
    left: [r.x, cy],

    // Top side: 3 points
    'top-left': [x1, r.y],
    'top-mid': [cx, r.y],
    'top-right': [x3, r.y],

    // Right side: 3 points
    'right-top': [r.x + r.w, y1],
    'right-mid': [r.x + r.w, cy],
    'right-bottom': [r.x + r.w, y3],

    // Bottom side: 3 points
    'bottom-left': [x1, r.y + r.h],
    'bottom-mid': [cx, r.y + r.h],
    'bottom-right': [x3, r.y + r.h],

    // Left side: 3 points
    'left-top': [r.x, y1],
    'left-mid': [r.x, cy],
    'left-bottom': [r.x, y3]
  };
}

/**
 * Get ordered list of all 12 ports on an element (3 on each of the 4 sides)
 */
export function getPortList(e) {
  if (!e) return [];
  const r = G(e);
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  const x1 = r.x + r.w * 0.25;
  const x3 = r.x + r.w * 0.75;
  const y1 = r.y + r.h * 0.25;
  const y3 = r.y + r.h * 0.75;

  return [
    // Top side (3 points)
    { id: 'top-left', x: x1, y: r.y, label: 'Top Left (25%)', side: 'top', isMid: false },
    { id: 'top', x: cx, y: r.y, label: 'Top Middle (50%)', side: 'top', isMid: true },
    { id: 'top-right', x: x3, y: r.y, label: 'Top Right (75%)', side: 'top', isMid: false },

    // Right side (3 points)
    { id: 'right-top', x: r.x + r.w, y: y1, label: 'Right Top (25%)', side: 'right', isMid: false },
    { id: 'right', x: r.x + r.w, y: cy, label: 'Right Middle (50%)', side: 'right', isMid: true },
    { id: 'right-bottom', x: r.x + r.w, y: y3, label: 'Right Bottom (75%)', side: 'right', isMid: false },

    // Bottom side (3 points)
    { id: 'bottom-left', x: x1, y: r.y + r.h, label: 'Bottom Left (25%)', side: 'bottom', isMid: false },
    { id: 'bottom', x: cx, y: r.y + r.h, label: 'Bottom Middle (50%)', side: 'bottom', isMid: true },
    { id: 'bottom-right', x: x3, y: r.y + r.h, label: 'Bottom Right (75%)', side: 'bottom', isMid: false },

    // Left side (3 points)
    { id: 'left-top', x: r.x, y: y1, label: 'Left Top (25%)', side: 'left', isMid: false },
    { id: 'left', x: r.x, y: cy, label: 'Left Middle (50%)', side: 'left', isMid: true },
    { id: 'left-bottom', x: r.x, y: y3, label: 'Left Bottom (75%)', side: 'left', isMid: false }
  ];
}

/**
 * Find the closest of the 12 ports on element `e` to external point `pt`
 */
export function getClosestPort(e, pt) {
  const ports = getPortList(e);
  if (!ports.length) {
    const portsMap = getAnchorPorts(e);
    return { port: 'right', pt: portsMap.right || [0, 0], dist: 0, side: 'right' };
  }

  let best = ports[0];
  let bestDist = Infinity;
  for (const p of ports) {
    const d = Math.hypot(p.x - pt[0], p.y - pt[1]);
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return { port: best.id, pt: [best.x, best.y], dist: bestDist, side: best.side, isMid: best.isMid };
}

/**
 * Compute the optimal middle ports between two connected elements
 */
export function getOptimalPorts(elA, elB) {
  const rA = G(elA);
  const rB = G(elB);
  const cA = cen(rA);
  const cB = cen(rB);
  const dx = cB[0] - cA[0];
  const dy = cB[1] - cA[1];

  let portA, portB;
  if (Math.abs(dx) >= Math.abs(dy)) {
    portA = dx >= 0 ? 'right' : 'left';
    portB = dx >= 0 ? 'left' : 'right';
  } else {
    portA = dy >= 0 ? 'bottom' : 'top';
    portB = dy >= 0 ? 'top' : 'bottom';
  }

  const portsA = getAnchorPorts(elA);
  const portsB = getAnchorPorts(elB);

  return {
    portA,
    portB,
    ptA: portsA[portA],
    ptB: portsB[portB]
  };
}

/**
 * Build smooth quadratic Bézier rounded corner fillets along orthogonal polyline
 * Matches the canonical style in react-lambda-chatbot-architecture-v2.html (e.g. H452 Q460,362 460,354 V94)
 */
/**
 * Build smooth quadratic Bézier rounded corner fillets along polyline
 * Matches the canonical style in react-lambda-chatbot-architecture-v2.html (e.g. H452 Q460,362 460,354 V94)
 */
export function buildFilletedPath(pts, radius = 8) {
  if (pts.length < 3) {
    return {
      d: `M${pts[0][0]},${pts[0][1]} L${pts[1][0]},${pts[1][1]}`,
      pts
    };
  }

  let d = `M${pts[0][0]},${pts[0][1]}`;

  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const next = pts[i + 1];

    const dIn = Math.hypot(curr[0] - prev[0], curr[1] - prev[1]);
    const dOut = Math.hypot(next[0] - curr[0], next[1] - curr[1]);
    const r = Math.min(radius, dIn / 2, dOut / 2);

    if (r > 1 && dIn > 0 && dOut > 0) {
      const vIn = [(curr[0] - prev[0]) / dIn, (curr[1] - prev[1]) / dIn];
      const vOut = [(next[0] - curr[0]) / dOut, (next[1] - curr[1]) / dOut];

      // Check collinearity
      const cross = vIn[0] * vOut[1] - vIn[1] * vOut[0];
      if (Math.abs(cross) < 0.05) {
        d += ` L${curr[0]},${curr[1]}`;
      } else {
        const pIn = [curr[0] - vIn[0] * r, curr[1] - vIn[1] * r];
        const pOut = [curr[0] + vOut[0] * r, curr[1] + vOut[1] * r];
        d += ` L${pIn[0]},${pIn[1]} Q${curr[0]},${curr[1]} ${pOut[0]},${pOut[1]}`;
      }
    } else {
      d += ` L${curr[0]},${curr[1]}`;
    }
  }

  const end = pts[pts.length - 1];
  d += ` L${end[0]},${end[1]}`;

  return { d, pts };
}

/**
 * Generate smooth cubic Bézier spline through an arbitrary set of points
 */
export function buildCurvedSplinePath(pts) {
  if (pts.length < 2) return '';
  if (pts.length === 2) return `M${pts[0][0]},${pts[0][1]} L${pts[1][0]},${pts[1][1]}`;

  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = i > 0 ? pts[i - 1] : pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = i < pts.length - 2 ? pts[i + 2] : p2;

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

/**
 * Calculate smart port-aware orthogonal routing path with exit stubs and clearance
 */
export function calculateOrthogonalPath(s, t, portA = 'right', portB = 'left', m = 0.5, ra = null, rb = null) {
  const getNormal = pName => {
    if (!pName) return [1, 0];
    if (pName.startsWith('top')) return [0, -1];
    if (pName.startsWith('right')) return [1, 0];
    if (pName.startsWith('bottom')) return [0, 1];
    if (pName.startsWith('left')) return [-1, 0];
    return [1, 0];
  };

  const nA = getNormal(portA);
  const nB = getNormal(portB);

  const isHorizA = nA[0] !== 0;
  const isHorizB = nB[0] !== 0;

  const stub = 20;

  // Case 1: Both ports Horizontal (e.g. right -> left, right -> right, left -> left)
  if (isHorizA && isHorizB) {
    const isNatural = (nA[0] > 0 && t[0] >= s[0] + stub * 1.5) || (nA[0] < 0 && t[0] <= s[0] - stub * 1.5);
    if (isNatural && nA[0] !== nB[0]) {
      if (Math.abs(s[1] - t[1]) < 1) {
        return [s, t];
      }
      // Normal opposite horizontal ports with clearance (e.g. right -> left)
      const midX = s[0] + (t[0] - s[0]) * m;
      return [s, [midX, s[1]], [midX, t[1]], t];
    } else {
      // Conflict / Backtrack: shape is behind or same side (e.g. right -> right, or target is behind)
      const p1 = [s[0] + nA[0] * stub, s[1]];
      const p4 = [t[0] + nB[0] * stub, t[1]];
      let clearY;
      if (ra && rb) {
        clearY = s[1] <= t[1] ? Math.min(ra.y, rb.y) - 24 : Math.max(ra.y + ra.h, rb.y + rb.h) + 24;
      } else {
        clearY = (s[1] + t[1]) / 2 + (s[1] <= t[1] ? -45 : 45);
      }
      return [s, p1, [p1[0], clearY], [p4[0], clearY], p4, t];
    }
  }

  // Case 2: Both ports Vertical (e.g. bottom -> top, top -> bottom, bottom -> bottom)
  if (!isHorizA && !isHorizB) {
    const isNatural = (nA[1] > 0 && t[1] >= s[1] + stub * 1.5) || (nA[1] < 0 && t[1] <= s[1] - stub * 1.5);
    if (isNatural && nA[1] !== nB[1]) {
      if (Math.abs(s[0] - t[0]) < 1) {
        return [s, t];
      }
      // Normal opposite vertical ports
      const midY = s[1] + (t[1] - s[1]) * m;
      return [s, [s[0], midY], [t[0], midY], t];
    } else {
      // Conflict: same side or target above source
      const p1 = [s[0], s[1] + nA[1] * stub];
      const p4 = [t[0], t[1] + nB[1] * stub];
      let clearX;
      if (ra && rb) {
        clearX = s[0] <= t[0] ? Math.max(ra.x + ra.w, rb.x + rb.w) + 24 : Math.min(ra.x, rb.x) - 24;
      } else {
        clearX = (s[0] + t[0]) / 2 + (s[0] <= t[0] ? 55 : -55);
      }
      return [s, p1, [clearX, p1[1]], [clearX, p4[1]], p4, t];
    }
  }

  // Case 3: One Horizontal, One Vertical (e.g. right -> top, bottom -> left)
  if (isHorizA && !isHorizB) {
    // A is horizontal, B is vertical
    const corner = [t[0], s[1]];
    const distToCorner = Math.hypot(corner[0] - s[0], corner[1] - s[1]);
    if ((t[0] - s[0]) * nA[0] >= 0 && (s[1] - t[1]) * nB[1] <= 0 && distToCorner > stub) {
      return [s, corner, t];
    } else {
      const p1 = [s[0] + nA[0] * stub, s[1]];
      const corner2 = [t[0], p1[1]];
      return [s, p1, corner2, t];
    }
  } else {
    // A is vertical, B is horizontal
    const corner = [s[0], t[1]];
    const distToCorner = Math.hypot(corner[0] - s[0], corner[1] - s[1]);
    if ((t[1] - s[1]) * nA[1] >= 0 && (s[0] - t[0]) * nB[0] <= 0 && distToCorner > stub) {
      return [s, corner, t];
    } else {
      const p1 = [s[0], s[1] + nA[1] * stub];
      const corner2 = [p1[0], t[1]];
      return [s, p1, corner2, t];
    }
  }
}

/**
 * Inset a point slightly inside an element's perimeter towards its center
 */
export function insetPointTowardsCenter(pt, el, inset = 3.5) {
  if (!el || !pt || el.t === 'life' || el.shape === 'zone') return pt;
  const c = cen(G(el));
  const dx = c[0] - pt[0];
  const dy = c[1] - pt[1];
  const dist = Math.hypot(dx, dy);
  if (dist <= inset || dist === 0) return pt;
  return [
    Math.round((pt[0] + (dx / dist) * inset) * 10) / 10,
    Math.round((pt[1] + (dy / dist) * inset) * 10) / 10
  ];
}

/**
 * Route connector line between source (A) and destination (B)
 * Supports 4 middle anchor connection points and 4 routing types:
 * - 'step' (smooth rounded 90° orthogonal corners with adjustable waypoints)
 * - 'sharp' (sharp 90° orthogonal corners with straight perpendicular edges)
 * - 'curve' (smooth cubic Bézier through waypoints)
 * - 'straight' (direct line with adjustable waypoints)
 */
export function route(e, get) {
  const P = e.p || [[0, 0], [100, 100]];
  const n = P.length;
  const A = e.a ? get(e.a) : null;
  const B = e.b ? get(e.b) : null;

  const isLife = x => x && x.t === 'life';
  const ra = A && G(A);
  const rb = B && G(B);

  // Determine starting and ending anchor ports from the 4 middle points
  let s, t;
  let portA = e.aPort;
  let portB = e.bPort;

  if (A && B && !isLife(A) && !isLife(B)) {
    const opt = getOptimalPorts(A, B);
    if (!portA || portA === 'auto') portA = opt.portA;
    if (!portB || portB === 'auto') portB = opt.portB;
    const portsA = getAnchorPorts(A);
    const portsB = getAnchorPorts(B);
    s = portsA[portA] || opt.ptA;
    t = portsB[portB] || opt.ptB;
  } else if (A && !isLife(A)) {
    const portsA = getAnchorPorts(A);
    if (!portA || portA === 'auto') {
      portA = getClosestPort(A, P[n - 1]).port;
    }
    s = portsA[portA] || cen(ra);
    t = B && isLife(B) ? [rb.x + rb.w / 2, P[n - 1][1]] : P[n - 1];
  } else if (B && !isLife(B)) {
    const portsB = getAnchorPorts(B);
    if (!portB || portB === 'auto') {
      portB = getClosestPort(B, P[0]).port;
    }
    s = A && isLife(A) ? [ra.x + ra.w / 2, P[0][1]] : P[0];
    t = portsB[portB] || cen(rb);
  } else {
    s = A ? (isLife(A) ? [ra.x + ra.w / 2, P[0][1]] : cen(ra)) : P[0];
    t = B ? (isLife(B) ? [rb.x + rb.w / 2, P[n - 1][1]] : cen(rb)) : P[n - 1];
  }

  // When custom intermediate waypoints are defined (n > 2),
  // preserve the original endpoint connections if they already touch/align with the component perimeter
  if (n > 2) {
    if (A && P[0] && distToBox(P[0], ra) <= 14) {
      s = P[0];
    }
    if (B && P[n - 1] && distToBox(P[n - 1], rb) <= 14) {
      t = P[n - 1];
    }
  }

  // Synchronize endpoints in e.p so they stay locked to attached component ports at the edge
  if (A) P[0] = s;
  if (B) P[n - 1] = t;

  // 4 routing types: 'step' (rounded orthogonal), 'sharp' (sharp orthogonal), 'straight', 'curve'
  let routeType = e.route || 'step';
  if (routeType === 'elbow' || routeType === 'poly' || routeType === 'round-step' || routeType === 'step-round') {
    routeType = 'step';
  } else if (routeType === 'orthogonal' || routeType === 'square' || routeType === 'sharp-step' || routeType === 'step-sharp') {
    routeType = 'sharp';
  }
  if (routeType === 'arc') routeType = 'curve';

  const r = e.lpRatio != null ? Math.max(0.02, Math.min(0.98, e.lpRatio)) : 0.5;

  // If line has custom intermediate waypoints added by user:
  if (n > 2) {
    const fullPts = [s, ...P.slice(1, -1), t];
    const lp = lpoly(fullPts, r);

    if (routeType === 'step') {
      const filleted = buildFilletedPath(fullPts, 8);
      return {
        pts: fullPts,
        d: filleted.d,
        lp,
        mh: fullPts[Math.floor(fullPts.length / 2)],
        H: true
      };
    }

    if (routeType === 'sharp') {
      const d = 'M' + fullPts.map(q => q.join(',')).join('L');
      return {
        pts: fullPts,
        d,
        lp,
        mh: fullPts[Math.floor(fullPts.length / 2)],
        H: true
      };
    }

    if (routeType === 'curve') {
      const d = buildCurvedSplinePath(fullPts);
      return {
        pts: fullPts,
        d,
        lp,
        mh: fullPts[Math.floor(fullPts.length / 2)],
        H: true
      };
    }

    // Default straight / polyline through all waypoints
    const d = 'M' + fullPts.map(q => q.join(',')).join('L');
    return {
      pts: fullPts,
      d,
      lp,
      mh: fullPts[Math.floor(fullPts.length / 2)],
      H: true
    };
  }

  // 1. Direct Straight (2 endpoints)
  if (routeType === 'straight') {
    const pts = [s, t];
    return {
      pts,
      d: `M${s[0]},${s[1]} L${t[0]},${t[1]}`,
      lp: [s[0] + (t[0] - s[0]) * r, s[1] + (t[1] - s[1]) * r],
      H: Math.abs(t[0] - s[0]) >= Math.abs(t[1] - s[1])
    };
  }

  // 2. Smooth Cubic Bézier Curve (2 endpoints entering & exiting along middle port normals)
  if (routeType === 'curve') {
    const dx = t[0] - s[0];
    const dy = t[1] - s[1];
    const span = Math.max(40, Math.hypot(dx, dy) * 0.45);

    const getNormal = pName => {
      switch (pName) {
        case 'top': return [0, -1];
        case 'right': return [1, 0];
        case 'bottom': return [0, 1];
        case 'left': return [-1, 0];
        default: return [1, 0];
      }
    };

    const nA = getNormal(portA || 'right');
    const nB = getNormal(portB || 'left');

    const cp1 = [s[0] + nA[0] * span, s[1] + nA[1] * span];
    const cp2 = [t[0] + nB[0] * span, t[1] + nB[1] * span];

    const d = `M${s[0]},${s[1]} C${cp1[0]},${cp1[1]} ${cp2[0]},${cp2[1]} ${t[0]},${t[1]}`;
    // Evaluate cubic Bézier at parameter r
    const u = 1 - r;
    const bx = u * u * u * s[0] + 3 * u * u * r * cp1[0] + 3 * u * r * r * cp2[0] + r * r * r * t[0];
    const by = u * u * u * s[1] + 3 * u * u * r * cp1[1] + 3 * u * r * r * cp2[1] + r * r * r * t[1];
    const lp = [bx, by];
    return {
      pts: [s, cp1, cp2, t],
      d,
      lp,
      mh: [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2],
      H: Math.abs(dx) >= Math.abs(dy)
    };
  }

  // 3. Smart Port-Aware Orthogonal Routing (sharp straight corners vs smooth rounded step corners)
  const m = e.mid == null ? 0.5 : e.mid;
  const rawPts = calculateOrthogonalPath(s, t, portA || 'right', portB || 'left', m, ra, rb);
  const lp = lpoly(rawPts, r);

  // Sharp orthogonal routing (straight perpendicular edges, sharp 90° corners, no fillets)
  if (routeType === 'sharp') {
    const d = 'M' + rawPts.map(q => q.join(',')).join('L');
    return {
      pts: rawPts,
      d,
      lp,
      mh: rawPts[Math.floor(rawPts.length / 2)],
      H: portA === 'right' || portA === 'left'
    };
  }

  // Default 'step': Canonical orthogonal with clean rounded corner fillets (radius 8px)
  const filleted = buildFilletedPath(rawPts, 8);
  return {
    pts: filleted.pts,
    d: filleted.d,
    lp,
    mh: rawPts[Math.floor(rawPts.length / 2)],
    H: portA === 'right' || portA === 'left'
  };
}

/**
 * Find topmost shape under point p
 */
export function shapeAt(p, elements, excludeId = null) {
  return [...elements].reverse().find(e => {
    if (e.id === excludeId) return false;
    if (!['box', 'table', 'life'].includes(e.t)) return false;
    if (e.shape === 'zone') return false;
    const r = G(e);
    return p[0] >= r.x && p[0] <= r.x + r.w && p[1] >= r.y && p[1] <= r.y + r.h;
  });
}

/**
 * Calculate total bounding box of all elements in the diagram
 */
export function bounds(elements) {
  if (!elements || !elements.length) return null;
  let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
  elements.forEach(e => {
    const r = G(e);
    minX = Math.min(minX, r.x);
    minY = Math.min(minY, r.y);
    maxX = Math.max(maxX, r.x + r.w);
    maxY = Math.max(maxY, r.y + r.h);
  });
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

/**
 * Distance from point p to box b perimeter
 */
export function distToBox(p, b) {
  if (!p || !b) return Infinity;
  const dx = Math.max(b.x - p[0], 0, p[0] - (b.x + b.w));
  const dy = Math.max(b.y - p[1], 0, p[1] - (b.y + b.h));
  return Math.hypot(dx, dy);
}
