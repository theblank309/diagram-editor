/**
 * canvas.js - SVG Canvas Viewport, Grid, Rendering, and Pointer Interaction Engine
 */
import { sn, F1, lines, K } from './config.js';
import { G, route, shapeAt, edge, getAnchorPorts, getClosestPort, getOptimalPorts } from './geometry.js';
import { drawElement, renderOverlayUI, markerDefs } from './renderer.js';
import {
  state,
  commit,
  emit,
  getElement,
  getSelectedElements,
  showToast,
  setTool
} from './state.js';

/**
 * Convert client screen coordinates to diagram world coordinates
 */
export function worldPoint(e, svg, V) {
  const r = svg.getBoundingClientRect();
  return [
    V.x + (e.clientX - r.left) / V.z,
    V.y + (e.clientY - r.top) / V.z
  ];
}

/**
 * Main render function for canvas
 */
export function renderCanvas() {
  if (typeof document === 'undefined') return;
  const svg = document.getElementById('svg-canvas');
  const gd = document.getElementById('canvas-grid-layer');
  const ge = document.getElementById('canvas-elements-layer');
  const gu = document.getElementById('canvas-ui-layer');
  const zoomText = document.getElementById('zoom-level-indicator');

  if (!svg || !gd || !ge || !gu) return;

  const W = svg.clientWidth || 1000;
  const H = svg.clientHeight || 700;
  const V = state.viewport;

  svg.setAttribute('viewBox', `${V.x} ${V.y} ${W / V.z} ${H / V.z}`);

  // Clear markers cache for this frame
  markerDefs.clear();

  // Render elements layer
  const getEl = id => getElement(id);
  const elementsSvg = state.scene.els.map(el => drawElement(el, state.scene.bg, getEl)).join('');
  ge.innerHTML = elementsSvg;

  // Render defs, canvas background, and dot grid
  const defsContent = [...markerDefs.values()].join('');
  const dotColor = document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'rgba(255, 255, 255, 0.12)'
    : 'rgba(30, 41, 59, 0.15)';

  gd.innerHTML = `
    <defs>
      <pattern id="grid-dots" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.1" fill="${dotColor}"/>
      </pattern>
      ${defsContent}
    </defs>
    <rect x="${V.x}" y="${V.y}" width="${W / V.z}" height="${H / V.z}" fill="${state.scene.bg}"/>
    <rect x="${V.x}" y="${V.y}" width="${W / V.z}" height="${H / V.z}" fill="url(#grid-dots)"/>
  `;

  // Render interactive selection, click-to-connect preview, and handle overlay
  const overlayState = {
    ...(state.interaction || {}),
    scene: state.scene,
    frameFocused: !!state.frameFocused,
    connectSourceId: state.connectSourceId,
    connectCurrentPoint: state.connectCurrentPoint,
    connectHoverShape: state.connectHoverShape
  };
  gu.innerHTML = renderOverlayUI(state.scene.els, state.selectedIds, V, overlayState);

  // Update zoom badge
  if (zoomText) {
    zoomText.textContent = `${Math.round(V.z * 100)}%`;
  }
}

/**
 * Open in-place inline text editor for a shape or line
 */
export function openInlineEditor(el) {
  if (!el) return;

  // Remove existing editor if open
  if (state.inlineEditor) {
    state.inlineEditor.blur();
  }

  const isLine = el.t === 'line';
  const R = isLine && route(el, getElement);
  const r = isLine ? { x: R.lp[0] - 80, y: R.lp[1] - 14, w: 160, h: 28 } : G(el);
  const V = state.viewport;
  const svg = document.getElementById('svg-canvas');
  const container = document.getElementById('canvas-viewport');

  const ta = document.createElement('textarea');
  ta.className = 'inline-text-editor';
  ta.value = isLine ? (el.label || '') : (el.text || '');
  ta.spellcheck = false;
  ta.placeholder = isLine ? 'Connector label...' : 'Title\nSubtitle';

  const left = (r.x - V.x) * V.z;
  const top = (r.y - V.y) * V.z;
  const width = Math.max(r.w, 140) * V.z;
  const height = Math.max(r.h, 32) * V.z;
  const fontSize = Math.max(11, (el.fs || 12) * V.z);

  Object.assign(ta.style, {
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
    fontSize: `${fontSize}px`
  });

  const finish = () => {
    if (!ta.isConnected) return;
    if (isLine) {
      el.label = ta.value;
    } else {
      el.text = ta.value;
    }
    ta.remove();
    state.inlineEditor = null;
    commit();
    renderCanvas();
    emit('panel');
  };

  ta.onblur = finish;
  ta.onkeydown = k => {
    if (k.key === 'Escape' || (k.key === 'Enter' && (k.ctrlKey || k.metaKey))) {
      k.preventDefault();
      ta.blur();
    }
    k.stopPropagation();
  };

  container.appendChild(ta);
  state.inlineEditor = ta;
  ta.focus();
  ta.select();
}

/**
 * Duplicate currently selected elements
 */
export function duplicateSelected() {
  const selected = getSelectedElements();
  if (!selected.length) return;

  const idMap = {};
  const duplicates = selected.map(e => {
    const copy = JSON.parse(JSON.stringify(e));
    if (copy.t === 'line' && copy.route !== 'poly') {
      const q = route(copy, getElement).pts;
      copy.p = [q[0], q[q.length - 1]];
    }
    const newId = 'e' + (Date.now() + Math.floor(Math.random() * 1000));
    idMap[e.id] = copy.id = newId;
    return copy;
  });

  duplicates.forEach(copy => {
    if (copy.p) {
      copy.p = copy.p.map(pt => [pt[0] + 28, pt[1] + 28]);
      copy.a = idMap[copy.a] || null;
      copy.b = idMap[copy.b] || null;
    } else {
      copy.x += 28;
      copy.y += 28;
    }
  });

  state.scene.els.push(...duplicates);
  state.selectedIds = new Set(duplicates.map(d => d.id));
  commit();
  renderCanvas();
  emit('panel');
  showToast(`Duplicated ${duplicates.length} item(s)`);
}

/**
 * Automatically create an arrow connector line between two components
 */
export function connectElements(id1, id2, options = {}) {
  const e1 = getElement(id1);
  const e2 = getElement(id2);
  if (!e1 || !e2 || e1.id === e2.id) return null;

  const opt = getOptimalPorts(e1, e2);
  const aPort = options.aPort && options.aPort !== 'auto' ? options.aPort : opt.portA;
  const bPort = options.bPort && options.bPort !== 'auto' ? options.bPort : opt.portB;

  const ports1 = getAnchorPorts(e1);
  const ports2 = getAnchorPorts(e2);
  const p1 = ports1[aPort] || opt.ptA;
  const p2 = ports2[bPort] || opt.ptB;

  const line = {
    t: 'line',
    id: 'e' + Date.now(),
    route: options.route || 'elbow',
    a: e1.id,
    b: e2.id,
    aPort,
    bPort,
    p: [p1, p2],
    stroke: options.stroke || K.lk,
    sw: options.sw || 1.2,
    dash: options.dash || '',
    h1: options.h1 || 'none',
    h2: options.h2 || 'arrow',
    label: options.label || '',
    mid: options.mid == null ? 0.5 : options.mid
  };
  state.scene.els.push(line);
  state.selectedIds = new Set([line.id]);
  commit();
  renderCanvas();
  emit('panel');
  showToast(`Connected ${aPort} → ${bPort}`);
  return line;
}

/**
 * Delete currently selected elements
 */
export function deleteSelected() {
  const ids = state.selectedIds;
  if (!ids.size) return;

  // Unlink connected lines if an endpoint node is deleted
  state.scene.els
    .filter(l => l.t === 'line' && !ids.has(l.id) && (ids.has(l.a) || ids.has(l.b)))
    .forEach(l => {
      const q = route(l, getElement).pts;
      if (l.route !== 'poly') l.p = [q[0], q[q.length - 1]];
      if (ids.has(l.a)) l.a = null;
      if (ids.has(l.b)) l.b = null;
    });

  state.scene.els = state.scene.els.filter(e => !ids.has(e.id));
  state.selectedIds = new Set();
  commit();
  renderCanvas();
  emit('panel');
  showToast('Deleted');
}

/**
 * Change z-order of selected elements
 */
export function changeZOrder(bringToFront = true) {
  const selected = getSelectedElements();
  if (!selected.length) return;

  state.scene.els = state.scene.els.filter(e => !state.selectedIds.has(e.id));
  if (bringToFront) {
    state.scene.els.push(...selected);
  } else {
    state.scene.els.unshift(...selected);
  }

  commit();
  renderCanvas();
}

/**
 * Initialize all pointer, wheel, and drag-and-drop listeners on the SVG canvas
 */
export function initCanvasEvents() {
  const svg = document.getElementById('svg-canvas');
  if (!svg) return;

  // Pointer Down
  svg.addEventListener('pointerdown', e => {
    if (state.inlineEditor) {
      state.inlineEditor.blur();
    }

    const p = worldPoint(e, svg, state.viewport);
    const handleEl = e.target.closest('[data-hd]');
    const targetElement = e.target.closest('[data-id]');

    svg.setPointerCapture(e.pointerId);

    // Pan mode: editorMode is 'pan', or Middle click, or Space + click
    if (state.editorMode === 'pan' || e.button === 1 || state.spacePressed) {
      state.interaction = {
        k: 'pan',
        sx: e.clientX,
        sy: e.clientY,
        v: { ...state.viewport }
      };
      svg.style.cursor = 'grabbing';
      return;
    }

    // 1. Click directly on any of the 4 Middle Anchor Connection Ports
    if (handleEl && handleEl.dataset.hd === 'port') {
      const elId = handleEl.dataset.id;
      const portName = handleEl.dataset.port;
      const el = getElement(elId);

      if (!state.connectSourceId) {
        state.connectSourceId = elId;
        state.connectSourcePort = portName;
        state.connectCurrentPoint = p;
        state.connectHoverShape = null;
        state.connectHoverPort = null;
        setTool('line');
        showToast(`Connecting from ${portName} port. Click target port or component.`);
        renderCanvas();
        return;
      } else if (elId !== state.connectSourceId) {
        connectElements(state.connectSourceId, elId, {
          aPort: state.connectSourcePort || 'auto',
          bPort: portName
        });
        state.connectSourceId = null;
        state.connectSourcePort = null;
        state.connectCurrentPoint = null;
        state.connectHoverShape = null;
        state.connectHoverPort = null;
        setTool('sel');
        renderCanvas();
        return;
      }
    }

    // 2. Active click-to-connect resolution when clicking shape body
    if (state.connectSourceId) {
      const clickedShape = shapeAt(p, state.scene.els);
      if (clickedShape && clickedShape.id !== state.connectSourceId) {
        const srcEl = getElement(state.connectSourceId);
        const opt = getOptimalPorts(srcEl, clickedShape);
        connectElements(state.connectSourceId, clickedShape.id, {
          aPort: state.connectSourcePort || opt.portA,
          bPort: state.connectHoverPort || opt.portB
        });
        state.connectSourceId = null;
        state.connectSourcePort = null;
        state.connectCurrentPoint = null;
        state.connectHoverShape = null;
        state.connectHoverPort = null;
        setTool('sel');
        renderCanvas();
        return;
      } else {
        // Clicked empty canvas or same component: cancel connect mode
        state.connectSourceId = null;
        state.connectSourcePort = null;
        state.connectCurrentPoint = null;
        state.connectHoverShape = null;
        state.connectHoverPort = null;
        if (state.currentTool === 'line') setTool('sel');
        renderCanvas();
        return;
      }
    }

    // 3. Active tool placement & Click-to-connect mode
    if (state.currentTool !== 'sel') {
      if (state.currentTool === 'line') {
        const clickedShape = shapeAt(p, state.scene.els);
        if (clickedShape) {
          const closest = getClosestPort(clickedShape, p);
          state.connectSourceId = clickedShape.id;
          state.connectSourcePort = closest.port;
          state.connectCurrentPoint = closest.pt;
          state.connectHoverShape = null;
          state.connectHoverPort = null;
          showToast(`Connecting from ${closest.port} port of "${lines(clickedShape.text)[0] || 'Component'}". Click target port.`);
          renderCanvas();
          return;
        }
      }
      handleToolDraw(p);
      return;
    }

    // Handle Drag (resize or line vertex/endpoint)
    if (handleEl) {
      handleHandleDown(handleEl, p);
      renderCanvas();
      return;
    }

    // Element selection & dragging
    if (targetElement) {
      const elementId = targetElement.dataset.id;
      const el = getElement(elementId);
      const now = Date.now();

      if (!el) return;

      // Double-click check for inline editing
      if (state.lastClick && state.lastClick.id === el.id && now - state.lastClick.t < 350) {
        state.lastClick = null;
        state.selectedIds = new Set([el.id]);
        state.interaction = null;
        renderCanvas();
        emit('panel');
        setTimeout(() => openInlineEditor(el), 30);
        return;
      }

      state.lastClick = { id: el.id, t: now };

      // Alt+Click on a line directly inserts an adjustable waypoint
      if (e.altKey && el.t === 'line') {
        const R = route(el, getElement);
        if (!el.p || el.p.length <= 2) {
          el.p = R.pts.map(pt => [Math.round(pt[0]), Math.round(pt[1])]);
        }
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < el.p.length - 1; i++) {
          const p1 = el.p[i];
          const p2 = el.p[i + 1];
          const mx = (p1[0] + p2[0]) / 2;
          const my = (p1[1] + p2[1]) / 2;
          const d = Math.hypot(mx - p[0], my - p[1]);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
        el.p.splice(bestIdx + 1, 0, [sn(p[0]), sn(p[1])]);
        state.selectedIds = new Set([el.id]);
        state.interaction = { k: 'vt', el, i: bestIdx + 1, moved: true };
        commit();
        renderCanvas();
        emit('panel');
        showToast('Waypoint added at cursor. Drag to position.');
        return;
      }

      state.frameFocused = false;
      if (e.shiftKey) {
        if (state.selectedIds.has(el.id)) {
          state.selectedIds.delete(el.id);
        } else {
          state.selectedIds.add(el.id);
        }
      } else if (!state.selectedIds.has(el.id)) {
        state.selectedIds = new Set([el.id]);
      }

      // Initialize move interaction
      initMoveInteraction(p);
    } else {
      // Clicked on empty canvas background -> Marquee selection
      state.frameFocused = false;
      if (!e.shiftKey) {
        state.selectedIds = new Set();
      }
      state.interaction = {
        k: 'mq',
        s: p,
        c: p,
        marq: 1
      };
    }

    renderCanvas();
    emit('panel');
  });

  // Pointer Move
  svg.addEventListener('pointermove', e => {
    const p = worldPoint(e, svg, state.viewport);

    // Update click-to-connect live trailing line and middle anchor port snapping
    if (state.connectSourceId) {
      const hoverShape = shapeAt(p, state.scene.els, state.connectSourceId);
      if (hoverShape) {
        const closest = getClosestPort(hoverShape, p);
        state.connectHoverShape = hoverShape;
        state.connectHoverPort = closest.port;
        state.connectCurrentPoint = closest.pt;
      } else {
        state.connectHoverShape = null;
        state.connectHoverPort = null;
        state.connectCurrentPoint = p;
      }
      renderCanvas();
      return;
    }

    if (!state.interaction) return;
    const st = state.interaction;

    switch (st.k) {
      case 'pan':
        state.viewport.x = st.v.x - (e.clientX - st.sx) / state.viewport.z;
        state.viewport.y = st.v.y - (e.clientY - st.sy) / state.viewport.z;
        break;

      case 'mq':
        st.c = p;
        break;

      case 'dr':
        if (st.el.t === 'box') {
          st.el.x = Math.min(st.s[0], sn(p[0]));
          st.el.y = Math.min(st.s[1], sn(p[1]));
          st.el.w = Math.max(20, Math.abs(sn(p[0]) - st.s[0]));
          st.el.h = Math.max(20, Math.abs(sn(p[1]) - st.s[1]));
        }
        break;

      case 'ln': {
        const hoverShape = shapeAt(p, state.scene.els, st.el.id);
        st.hv = hoverShape;
        if (hoverShape) {
          const closest = getClosestPort(hoverShape, p);
          st.el.p[1] = closest.pt;
          st.targetPort = closest.port;
        } else {
          st.el.p[1] = [sn(p[0]), sn(p[1])];
          st.targetPort = null;
        }
        st.moved = true;
        break;
      }

      case 'mv': {
        const dx = sn(p[0] - st.s[0]);
        const dy = sn(p[1] - st.s[1]);

        st.o.forEach(item => {
          const el = getElement(item.id);
          if (!el) return;
          if (el.p) {
            el.p = item.p.map(pt => [pt[0] + dx, pt[1] + dy]);
          } else {
            el.x = item.x + dx;
            el.y = item.y + dy;
          }
        });

        // Update connected lines endpoints
        st.f.forEach(conn => {
          const l = conn.l;
          const endIdx = conn.p.length - 1;
          l.p = conn.p.map(pt => [...pt]);
          if (st.ids.has(l.a)) l.p[0] = [conn.p[0][0] + dx, conn.p[0][1] + dy];
          if (st.ids.has(l.b)) l.p[endIdx] = [conn.p[endIdx][0] + dx, conn.p[endIdx][1] + dy];
        });

        st.moved = dx !== 0 || dy !== 0;
        break;
      }

      case 'vt':
        st.el.p[st.i] = [sn(p[0]), sn(p[1])];
        st.moved = true;
        break;

      case 'ep': {
        const l = st.el;
        const target = shapeAt(p, state.scene.els, l.id);
        st.hv = target;
        if (target) {
          const closest = getClosestPort(target, p);
          l.p[st.j] = closest.pt;
          st.targetPort = closest.port;
        } else {
          l.p[st.j] = [sn(p[0]), sn(p[1])];
          st.targetPort = null;
        }
        l[st.side] = null;
        st.moved = true;
        break;
      }

      case 'mh': {
        const l = st.el;
        const R = route(l, getElement);
        const i = R.H ? 0 : 1;
        const s = R.pts[0];
        const t = R.pts[R.pts.length - 1];
        l.mid = Math.min(0.95, Math.max(0.05, (p[i] - s[i]) / ((t[i] - s[i]) || 1)));
        st.moved = true;
        break;
      }

      case 'label': {
        const l = st.el;
        const dx = p[0] - st.startP[0];
        const dy = p[1] - st.startP[1];
        l.lx = Math.round(st.origLx + dx);
        l.ly = Math.round(st.origLy + dy);
        st.moved = true;
        break;
      }

      case 'rs': {
        const e = st.el;
        const k = st.h;
        const o = st.o;
        let x = o.x, y = o.y, w = o.w, hh = o.h;

        if (k.includes('e')) w = Math.max(30, sn(p[0]) - o.x);
        if (k.includes('w')) {
          const right = o.x + o.w;
          x = Math.min(sn(p[0]), right - 30);
          w = right - x;
        }
        if (k.includes('s')) hh = Math.max(20, sn(p[1]) - o.y);
        if (k.includes('n')) {
          const bottom = o.y + o.h;
          y = Math.min(sn(p[1]), bottom - 20);
          hh = bottom - y;
        }

        Object.assign(e, { x, y, w });
        if (e.t !== 'table') e.h = hh;
        st.moved = true;
        break;
      }

      case 'frame-mv': {
        const dx = sn(p[0] - st.s[0]);
        const dy = sn(p[1] - st.s[1]);
        state.scene.frame.x = Math.round(st.o.x + dx);
        state.scene.frame.y = Math.round(st.o.y + dy);
        st.moved = true;
        break;
      }

      case 'frame-rs': {
        const fr = state.scene.frame;
        const d = st.dir;
        const o = st.o;
        let x = o.x, y = o.y, w = o.w, h = o.h;

        if (d.includes('e')) w = Math.max(100, sn(p[0]) - o.x);
        if (d.includes('w')) {
          const right = o.x + o.w;
          x = Math.min(sn(p[0]), right - 100);
          w = right - x;
        }
        if (d.includes('s')) h = Math.max(100, sn(p[1]) - o.y);
        if (d.includes('n')) {
          const bottom = o.y + o.h;
          y = Math.min(sn(p[1]), bottom - 100);
          h = bottom - y;
        }

        Object.assign(fr, { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) });
        st.moved = true;
        break;
      }
    }

    renderCanvas();
  });

  // Pointer Up & Cancel
  const handlePointerEnd = e => {
    if (!state.interaction) return;
    const st = state.interaction;
    const p = worldPoint(e, svg, state.viewport);
    state.interaction = null;

    if (st.k === 'mq') {
      const a = st.s;
      const b = st.c;
      const minX = Math.min(a[0], b[0]);
      const minY = Math.min(a[1], b[1]);
      const w = Math.abs(a[0] - b[0]);
      const h = Math.abs(a[1] - b[1]);

      const enclosed = state.scene.els.filter(el => {
        const g = G(el);
        return g.x >= minX && g.y >= minY && g.x + g.w <= minX + w && g.y + g.h <= minY + h;
      }).map(el => el.id);

      state.selectedIds = new Set([...state.selectedIds, ...enclosed]);
    } else if (st.k === 'dr') {
      const el = st.el;
      if (el.t === 'box' && el.w < 16) {
        // Set default minimum sizing if dragged very small
        Object.assign(
          el,
          el.shape === 'zone' ? { w: 320, h: 200 } :
          el.shape === 'diamond' ? { w: 170, h: 90 } :
          el.shape === 'cyl' ? { w: 140, h: 75 } :
          { w: 150, h: 64 }
        );
      }
      setTool('sel');
      commit();
    } else if (st.k === 'ln') {
      const l = st.el;
      if (!st.moved) {
        state.scene.els = state.scene.els.filter(x => x !== l);
        state.selectedIds = new Set();
      } else {
        const target = st.hv || shapeAt(p, state.scene.els, l.id);
        l.b = target ? target.id : null;
        if (target) {
          l.bPort = st.targetPort || 'auto';
        }
        commit();
      }
      setTool('sel');
    } else if (st.k === 'ep' && st.moved) {
      const l = st.el;
      const target = st.hv;
      if (target) {
        l[st.side] = target.id;
        if (st.side === 'a') {
          l.aPort = st.targetPort || 'auto';
        } else if (st.side === 'b') {
          l.bPort = st.targetPort || 'auto';
        }
        if (l.route === 'poly') {
          const n = l.p.length;
          l.p[st.j] = edge(target, l.p[st.j ? n - 2 : 1]);
        }
      } else {
        l[st.side] = null;
        if (st.side === 'a') l.aPort = 'auto';
        if (st.side === 'b') l.bPort = 'auto';
      }
      commit();
    } else if (st.moved) {
      commit();
    }

    if (state.editorMode === 'pan') {
      svg.style.cursor = 'grab';
    }

    renderCanvas();
    emit('panel');
  };

  svg.addEventListener('pointerup', handlePointerEnd);
  svg.addEventListener('pointercancel', handlePointerEnd);

  // Wheel Zoom & Pan (In Pan mode or with Ctrl/Meta, wheel zooms into cursor)
  svg.addEventListener('wheel', e => {
    e.preventDefault();
    if (state.editorMode === 'pan' || e.ctrlKey || e.metaKey) {
      const p = worldPoint(e, svg, state.viewport);
      const r = svg.getBoundingClientRect();
      const zoomMultiplier = Math.exp(-e.deltaY * 0.0018);
      const newZ = Math.min(4, Math.max(0.15, state.viewport.z * zoomMultiplier));

      state.viewport.x = p[0] - (e.clientX - r.left) / newZ;
      state.viewport.y = p[1] - (e.clientY - r.top) / newZ;
      state.viewport.z = newZ;
    } else {
      state.viewport.x += e.deltaX / state.viewport.z;
      state.viewport.y += e.deltaY / state.viewport.z;
    }
    renderCanvas();
  }, { passive: false });

  // HTML5 Drag and Drop from Sidebar Palette
  svg.addEventListener('dragover', e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  });

  svg.addEventListener('drop', e => {
    e.preventDefault();
    const componentId = e.dataTransfer.getData('application/diagram-component');
    if (!componentId) return;

    const p = worldPoint(e, svg, state.viewport);
    emit('drop-component', { id: componentId, x: sn(p[0]), y: sn(p[1]) });
  });

  // Window resize
  window.addEventListener('resize', () => {
    renderCanvas();
  });
}

/**
 * Handle tool draw action
 */
function handleToolDraw(p) {
  const q = [sn(p[0]), sn(p[1])];
  const tool = state.currentTool;

  if (tool === 'text') {
    const el = {
      t: 'text',
      id: 'e' + Date.now(),
      x: q[0],
      y: q[1] + 14,
      text: 'Text Note',
      fs: 13,
      tc: '#1e293b',
      anchor: 'start',
      mono: 0,
      bold: 0
    };
    state.scene.els.push(el);
    state.selectedIds = new Set([el.id]);
    setTool('sel');
    commit();
    renderCanvas();
    emit('panel');
    setTimeout(() => openInlineEditor(el), 40);
    return;
  }

  if (tool === 'line') {
    const src = shapeAt(p, state.scene.els);
    let srcPort = 'auto';
    let startPt = [...q];
    if (src) {
      const closest = getClosestPort(src, p);
      srcPort = closest.port;
      startPt = closest.pt;
    }
    const el = {
      t: 'line',
      id: 'e' + Date.now(),
      route: 'elbow',
      a: src ? src.id : null,
      b: null,
      aPort: srcPort,
      bPort: 'auto',
      p: [startPt, [...q]],
      stroke: '#64748b',
      sw: 1.2,
      dash: '',
      h1: 'none',
      h2: 'arrow',
      label: '',
      mid: 0.5
    };
    state.scene.els.push(el);
    state.selectedIds = new Set([el.id]);
    state.interaction = { k: 'ln', el, hv: src, srcPort };
    renderCanvas();
    return;
  }

  if (tool === 'zone') {
    const el = {
      t: 'box',
      id: 'e' + Date.now(),
      shape: 'zone',
      x: q[0],
      y: q[1],
      w: 0,
      h: 0,
      text: 'Zone Boundary',
      fill: 'rgba(30, 41, 59, 0.02)',
      stroke: 'rgba(30, 41, 59, 0.18)',
      sw: 1,
      fs: 11,
      tc: 'rgba(30, 41, 59, 0.6)',
      dash: 'dashed'
    };
    state.scene.els.unshift(el);
    state.selectedIds = new Set([el.id]);
    state.interaction = { k: 'dr', el, s: q };
    renderCanvas();
    return;
  }
}

/**
 * Handle clicking on a control handle
 */
function handleHandleDown(hd, p) {
  const k = hd.dataset.hd;

  if (k && k.startsWith('frame-')) {
    const frame = state.scene.frame;
    if (!frame) return;
    state.frameFocused = true;
    state.selectedIds = new Set();
    if (k === 'frame-border' || k === 'frame-badge') {
      state.interaction = {
        k: 'frame-mv',
        s: p,
        o: { x: frame.x, y: frame.y }
      };
    } else {
      const dir = k.replace('frame-', '');
      state.interaction = {
        k: 'frame-rs',
        dir,
        s: p,
        o: { x: frame.x, y: frame.y, w: frame.w, h: frame.h }
      };
    }
    return;
  }

  const el = getSelectedElements()[0];
  const idx = hd.dataset.i != null ? +hd.dataset.i : null;

  if (!el) return;

  if (k === 'v') {
    const now = Date.now();
    if (state.lastClick && state.lastClick.id === 'v' + idx && now - state.lastClick.t < 400) {
      if (el.p && el.p.length > 2) {
        el.p.splice(idx, 1);
        state.lastClick = null;
        commit();
        renderCanvas();
        emit('panel');
        showToast('Waypoint removed');
        return;
      }
    }
    state.lastClick = { id: 'v' + idx, t: now };
    if (!el.p || el.p.length <= 2) {
      const R = route(el, getElement);
      el.p = R.pts.map(pt => [Math.round(pt[0]), Math.round(pt[1])]);
    }
    state.interaction = { k: 'vt', el, i: idx };
    return;
  }

  if (k === 'ins') {
    const R = route(el, getElement);
    if (!el.p || el.p.length <= 2) {
      el.p = R.pts.map(pt => [Math.round(pt[0]), Math.round(pt[1])]);
    }
    const newPt = [sn(p[0]), sn(p[1])];
    el.p.splice(idx + 1, 0, newPt);
    state.interaction = { k: 'vt', el, i: idx + 1, moved: true };
    commit();
    renderCanvas();
    emit('panel');
    showToast('Waypoint added. Drag to adjust position.');
    return;
  }

  if (k === 'a' || k === 'b') {
    state.interaction = {
      k: 'ep',
      el,
      j: k === 'a' ? 0 : el.p.length - 1,
      side: k
    };
    return;
  }

  if (k === 'm') {
    state.interaction = { k: 'mh', el };
    return;
  }

  if (k === 'label') {
    state.interaction = {
      k: 'label',
      el,
      startP: p,
      origLx: el.lx || 0,
      origLy: el.ly || 0
    };
    return;
  }

  const r = G(el);
  state.interaction = {
    k: 'rs',
    el,
    h: k,
    o: { x: r.x, y: r.y, w: r.w, h: r.h }
  };
}

/**
 * Initialize moving multiple elements
 */
function initMoveInteraction(p) {
  const ids = new Set(state.selectedIds);

  // Group child elements within a selected zone
  state.scene.els.forEach(z => {
    if (state.selectedIds.has(z.id) && z.shape === 'zone') {
      const r = G(z);
      const isInside = q => q.x >= r.x && q.y >= r.y && q.x + q.w <= r.x + r.w && q.y + q.h <= r.y + r.h;
      state.scene.els.forEach(c => {
        if (c !== z && isInside(G(c))) ids.add(c.id);
      });
    }
  });

  state.interaction = {
    k: 'mv',
    s: p,
    ids,
    o: [...ids].map(id => {
      const e = getElement(id);
      return {
        id,
        x: e.x,
        y: e.y,
        p: e.p ? e.p.map(q => [...q]) : null
      };
    }),
    f: state.scene.els
      .filter(l => l.t === 'line' && !ids.has(l.id) && (ids.has(l.a) || ids.has(l.b)))
      .map(l => ({ l, p: l.p.map(q => [...q]) }))
  };
}
