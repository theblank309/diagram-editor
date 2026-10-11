/**
 * state.js - Central Application State, History, Viewport, and Selection Management
 */
import { K, setUidCounter } from './config.js';
import { bounds } from './geometry.js';

export const state = {
  // Current diagram document
  scene: {
    bg: '#f8fafc',
    theme: 'spectrum-15',
    font: 'geist',
    frame: {
      enabled: true,
      x: 40,
      y: 40,
      w: 960,
      h: 640
    },
    els: []
  },

  // Active diagram category in dropdown
  currentDiagramType: 'architecture',

  // Active cloud provider: 'aws' or 'azure'
  cloudProvider: (typeof localStorage !== 'undefined' && localStorage.getItem('diagram_cloud_provider') === 'azure') ? 'azure' : 'aws',

  // Selection
  selectedIds: new Set(),

  // Current armed tool: 'sel', 'line', 'text', 'zone', or a specific shape factory
  currentTool: 'sel',

  // Viewport pan & zoom
  viewport: {
    x: 0,
    y: 0,
    z: 1
  },

  // Pointer drag/operation state
  interaction: null,

  // Undo / Redo history stacks
  history: [],
  redoStack: [],

  // Key modifier flags
  spacePressed: false,

  // Last click timestamp & id for double-click detection
  lastClick: null,

  // Diagram Title
  diagramTitle: 'Architecture Diagram',

  // Active inline text editor element
  inlineEditor: null,

  // Editor mode: 'edit' or 'pan'
  editorMode: 'edit'
};

export function setEditorMode(mode) {
  state.editorMode = mode === 'pan' ? 'pan' : 'edit';
  if (typeof document !== 'undefined') {
    const btnEdit = document.getElementById('btn-mode-edit');
    const btnPan = document.getElementById('btn-mode-pan');
    const svg = document.getElementById('svg-canvas');
    if (btnEdit && btnPan) {
      btnEdit.classList.toggle('active', state.editorMode === 'edit');
      btnPan.classList.toggle('active', state.editorMode === 'pan');
    }
    if (svg) {
      svg.style.cursor = state.editorMode === 'pan' ? 'grab' : '';
    }
  }
}

export function setDiagramTitle(title) {
  state.diagramTitle = title || 'Untitled Diagram';
  if (typeof document === 'undefined') return;
  const inp = document.getElementById('diagram-title-input');
  if (inp && inp.value !== state.diagramTitle) {
    inp.value = state.diagramTitle;
  }
}

// Event emitter callbacks
const listeners = {
  render: [],
  panel: [],
  palette: [],
  toast: []
};

export const on = (event, fn) => {
  if (listeners[event]) listeners[event].push(fn);
};

export const emit = (event, data) => {
  if (listeners[event]) listeners[event].forEach(fn => fn(data));
};

// Convenience getters
export const getElement = id => state.scene.els.find(e => e.id === id);
export const getSelectedElements = () => [...state.selectedIds].map(getElement).filter(Boolean);

/**
 * Show a toast message at the bottom
 */
let toastTimeout;
export function showToast(text, duration = 3000) {
  emit('toast', text);
  if (typeof document === 'undefined') return;
  const toastEl = document.getElementById('status-toast');
  if (toastEl) {
    toastEl.textContent = text;
    toastEl.classList.add('visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, duration);
  }
}

/**
 * Save current scene state to history stack
 */
export function commit() {
  state.history.push(JSON.stringify(state.scene));
  if (state.history.length > 80) state.history.shift();
  state.redoStack = [];
}

/**
 * Undo last modification
 */
export function undo() {
  if (state.history.length > 1) {
    state.redoStack.push(state.history.pop());
    const prev = JSON.parse(state.history[state.history.length - 1]);
    state.scene = prev;
    state.selectedIds = new Set();
    emit('render');
    emit('panel');
    showToast('Undo');
  }
}

/**
 * Redo last undone modification
 */
export function redo() {
  if (state.redoStack.length > 0) {
    const next = state.redoStack.pop();
    state.history.push(next);
    state.scene = JSON.parse(next);
    state.selectedIds = new Set();
    emit('render');
    emit('panel');
    showToast('Redo');
  }
}

/**
 * Load an entire scene and reset history
 */
export function loadScene(newScene) {
  const isDark = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark';
  let defaultBg = isDark ? '#12151c' : '#faf9f7';
  let bg = newScene.bg;
  if (!bg) {
    bg = defaultBg;
  } else if (isDark && (bg === '#faf9f7' || bg === '#fafbfc' || bg === '#ffffff' || bg === '#f8fafc' || bg === '#f4f3f0')) {
    bg = '#12151c';
  } else if (!isDark && (bg === '#12151c' || bg === '#15171e' || bg === '#18181b')) {
    bg = '#faf9f7';
  }

  state.scene = {
    ...newScene,
    theme: newScene.theme || state.scene?.theme || 'spectrum-15',
    font: newScene.font || state.scene?.font || 'geist',
    bg: bg
  };

  if (newScene.title) {
    setDiagramTitle(newScene.title);
  }

  if (newScene.diagramType) {
    state.currentDiagramType = newScene.diagramType;
    if (typeof document !== 'undefined') {
      const typeSelect = document.getElementById('diagram-type-select');
      if (typeSelect && typeSelect.value !== newScene.diagramType) {
        typeSelect.value = newScene.diagramType;
      }
    }
    emit('palette');
  }

  // Update uid counter to prevent collision
  let maxId = 0;
  state.scene.els.forEach(e => {
    const num = parseInt(String(e.id).replace(/\D/g, ''), 10);
    if (!isNaN(num)) maxId = Math.max(maxId, num);
  });
  setUidCounter(maxId + 10);

  // Ensure big boundary frame exists enclosing whole diagram including text and legend
  if (!state.scene.frame || !state.scene.frame.w) {
    fitFrameToDiagram(60);
  }

  state.selectedIds = new Set();
  state.history = [JSON.stringify(state.scene)];
  state.redoStack = [];
  fitToScreen();
  emit('render');
  emit('panel');
}

/**
 * Get or automatically create the diagram boundary frame
 */
export function getDiagramFrame(autoCreate = true) {
  if (state.scene.frame && state.scene.frame.w > 0) {
    return state.scene.frame;
  }
  if (!autoCreate) return null;
  const b = bounds(state.scene.els) || { x: 40, y: 40, w: 900, h: 600 };
  const pad = 60;
  state.scene.frame = {
    enabled: true,
    x: Math.round(b.x - pad),
    y: Math.round(b.y - pad),
    w: Math.round(Math.max(500, b.w + pad * 2)),
    h: Math.round(Math.max(300, b.h + pad * 2))
  };
  return state.scene.frame;
}

/**
 * Fit big diagram boundary around all current elements (including text, legend, nodes)
 */
export function fitFrameToDiagram(padding = 60) {
  const b = bounds(state.scene.els);
  if (!b) {
    state.scene.frame = {
      enabled: true,
      x: 40,
      y: 40,
      w: 960,
      h: 640
    };
  } else {
    state.scene.frame = {
      enabled: true,
      x: Math.round(b.x - padding),
      y: Math.round(b.y - padding),
      w: Math.round(Math.max(400, b.w + padding * 2)),
      h: Math.round(Math.max(250, b.h + padding * 2))
    };
  }
  commit();
  emit('render');
  emit('panel');
}

/**
 * Fit all elements into canvas viewport
 */
export function fitToScreen() {
  if (typeof document === 'undefined') return;
  const svg = document.getElementById('svg-canvas');
  if (!svg) return;

  const b = bounds(state.scene.els) || (state.scene.frame && state.scene.frame.w ? state.scene.frame : null);
  const W = svg.clientWidth || 1000;
  const H = svg.clientHeight || 700;

  if (!b) {
    state.viewport = { x: -W / 2, y: -H / 2, z: 1 };
    emit('render');
    return;
  }

  const zoomFactor = Math.max(0.2, Math.min(1.4, (W - 280) / b.w, (H - 140) / b.h));
  state.viewport = {
    z: zoomFactor,
    x: b.x + b.w / 2 - W / zoomFactor / 2,
    y: b.y + b.h / 2 - H / zoomFactor / 2
  };
  emit('render');
}

/**
 * Zoom in / out by factor
 */
export function zoomCanvas(factor) {
  if (typeof document === 'undefined') return;
  const svg = document.getElementById('svg-canvas');
  if (!svg) return;

  const W = svg.clientWidth;
  const H = svg.clientHeight;
  const { x, y, z } = state.viewport;

  const centerX = x + W / z / 2;
  const centerY = y + H / z / 2;

  const newZ = Math.min(4, Math.max(0.15, z * factor));
  state.viewport.z = newZ;
  state.viewport.x = centerX - W / newZ / 2;
  state.viewport.y = centerY - H / newZ / 2;

  emit('render');
}

/**
 * Set active tool (e.g. 'sel', 'line', 'text', 'zone')
 */
export function setTool(toolName) {
  state.currentTool = toolName;
  if (typeof document === 'undefined') return;
  const svg = document.getElementById('svg-canvas');
  if (svg) {
    svg.style.cursor = toolName === 'sel' ? 'default' : 'crosshair';
  }
  emit('palette');
}

/**
 * Switch active cloud provider ('aws' or 'azure')
 */
export function setCloudProvider(provider) {
  const p = provider === 'azure' ? 'azure' : 'aws';
  state.cloudProvider = p;
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('diagram_cloud_provider', p);
  }
  emit('palette');
  emit('panel');
}
