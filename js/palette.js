/**
 * palette.js - Dynamic Component Palette & Diagram Type Dropdown Management
 */
import { DIAGRAM_TYPES, COMMON_TOOLS } from './shape-definitions.js';
import { TEMPLATES } from './templates.js';
import {
  state,
  commit,
  loadScene,
  setTool,
  setCloudProvider,
  showToast,
  on,
  emit
} from './state.js';
import { renderCanvas, openInlineEditor } from './canvas.js';
import { sn } from './config.js';

let searchQuery = '';

/**
 * Initialize diagram type dropdown and palette sidebar
 */
export function initPalette() {
  const typeSelect = document.getElementById('diagram-type-select');
  const providerSelect = document.getElementById('cloud-provider-select');
  const searchInput = document.getElementById('palette-search-input');

  // Populate diagram type options in dropdown
  if (typeSelect) {
    typeSelect.innerHTML = '';
    Object.values(DIAGRAM_TYPES).forEach(dtype => {
      const opt = document.createElement('option');
      opt.value = dtype.id;
      opt.textContent = dtype.name;
      if (dtype.id === state.currentDiagramType) {
        opt.selected = true;
      }
      typeSelect.appendChild(opt);
    });

    // Listen to dropdown changes
    typeSelect.addEventListener('change', e => {
      switchDiagramType(e.target.value);
    });
  }

  // Cloud provider selector in header
  if (providerSelect) {
    providerSelect.value = state.cloudProvider === 'azure' ? 'azure' : 'aws';
    providerSelect.addEventListener('change', e => {
      setCloudProvider(e.target.value);
      renderPaletteItems();
      showToast(`Showing ${e.target.value.toUpperCase()} Services`);
    });
  }

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderPaletteItems();
    });
  }

  // Common tools click listeners
  renderCommonTools();

  // Render component items for initial type
  renderPaletteItems();

  // Listen to external palette re-render triggers
  on('palette', () => {
    if (providerSelect && providerSelect.value !== state.cloudProvider) {
      providerSelect.value = state.cloudProvider === 'azure' ? 'azure' : 'aws';
    }
    renderCommonTools();
    renderPaletteItems();
  });

  // Listen to component dropped on canvas
  on('drop-component', ({ id, x, y }) => {
    addComponentToCanvas(id, x, y);
  });
}

/**
 * Switch diagram type from dropdown
 */
export function switchDiagramType(typeId) {
  if (!DIAGRAM_TYPES[typeId]) return;
  state.currentDiagramType = typeId;

  const typeSelect = document.getElementById('diagram-type-select');
  if (typeSelect && typeSelect.value !== typeId) {
    typeSelect.value = typeId;
  }

  renderPaletteItems();
  emit('panel');
  showToast(`Switched to ${DIAGRAM_TYPES[typeId].name}`);
}

/**
 * Render the 4 common persistent tools (Select, Connector, Text, Boundary)
 */
function renderCommonTools() {
  const container = document.getElementById('palette-common-tools');
  if (!container) return;

  container.innerHTML = '';
  COMMON_TOOLS.forEach(toolDef => {
    const btn = document.createElement('button');
    btn.className = `tool-chip-btn ${state.currentTool === toolDef.tool ? 'active' : ''}`;
    btn.title = `${toolDef.name} (${toolDef.shortcut})`;
    btn.innerHTML = `${toolDef.icon}<span>${toolDef.name}</span>`;

    btn.addEventListener('click', () => {
      setTool(toolDef.tool);
      renderCommonTools();
    });

    if (toolDef.tool === 'text') {
      btn.draggable = true;
      btn.addEventListener('dragstart', e => {
        e.dataTransfer.setData('application/diagram-tool', 'text');
        e.dataTransfer.setData('text/plain', 'text');
      });
    }

    container.appendChild(btn);
  });
}

/**
 * Render components for the currently selected diagram type
 */
export function renderPaletteItems() {
  const container = document.getElementById('palette-content');
  const typeBadge = document.getElementById('palette-category-badge');
  const currentDef = DIAGRAM_TYPES[state.currentDiagramType];

  if (!container || !currentDef) return;

  if (typeBadge) {
    typeBadge.textContent = currentDef.name;
  }

  container.innerHTML = '';

  // 1. Template starter banner
  const banner = document.createElement('div');
  banner.className = 'palette-template-banner';
  banner.innerHTML = `
    <div class="palette-template-banner-header">
      <span>${currentDef.name} Template</span>
      <button class="btn btn-sm btn-primary" id="btn-load-type-template">Load</button>
    </div>
    <div class="palette-template-banner-text">
      ${currentDef.description}
    </div>
  `;

  banner.querySelector('#btn-load-type-template').addEventListener('click', () => {
    if (TEMPLATES[currentDef.templateKey]) {
      loadScene({
        bg: '#faf9f7',
        theme: 'red-focus',
        diagramType: currentDef.id,
        els: TEMPLATES[currentDef.templateKey]()
      });
      showToast(`${currentDef.name} template loaded`);
    }
  });

  container.appendChild(banner);

  // Update header cloud provider selector visibility
  const providerCont = document.getElementById('cloud-provider-container');
  const providerDiv = document.getElementById('cloud-provider-divider');
  const isArch = state.currentDiagramType === 'architecture';
  if (providerCont) providerCont.style.display = isArch ? 'flex' : 'none';
  if (providerDiv) providerDiv.style.display = isArch ? 'block' : 'none';

  // 2. Filter components by cloudProvider and search query
  let components = currentDef.components;
  if (isArch) {
    const cp = state.cloudProvider === 'azure' ? 'azure' : 'aws';
    components = components.filter(c =>
      c.provider === 'basic' ||
      c.provider === 'both' ||
      c.provider === 'generic' ||
      c.provider === cp ||
      !c.provider
    );
  }

  if (searchQuery) {
    components = components.filter(c =>
      c.name.toLowerCase().includes(searchQuery) ||
      c.group.toLowerCase().includes(searchQuery)
    );
  }

  if (!components.length) {
    const emptyMsg = document.createElement('p');
    emptyMsg.className = 'inspector-help-text';
    emptyMsg.style.textAlign = 'center';
    emptyMsg.style.padding = '20px 0';
    emptyMsg.textContent = 'No matching shapes found.';
    container.appendChild(emptyMsg);
    return;
  }

  // 3. Group components
  const groups = {};
  components.forEach(c => {
    if (!groups[c.group]) groups[c.group] = [];
    groups[c.group].push(c);
  });

  Object.entries(groups).forEach(([groupName, items]) => {
    const groupEl = document.createElement('div');
    groupEl.className = 'palette-group';

    const titleEl = document.createElement('div');
    titleEl.className = 'palette-group-title';
    titleEl.textContent = groupName;
    groupEl.appendChild(titleEl);

    const gridEl = document.createElement('div');
    gridEl.className = 'palette-items-grid';

    items.forEach(comp => {
      const card = document.createElement('div');
      card.className = 'component-card';
      card.draggable = true;
      card.title = `Click to add or drag onto canvas`;
      card.innerHTML = `
        <div class="component-preview-svg">
          <svg viewBox="0 0 60 38" fill="none">
            ${comp.preview}
          </svg>
        </div>
        <div class="component-label">${comp.name}</div>
      `;

      // Drag Start
      card.addEventListener('dragstart', e => {
        e.dataTransfer.setData('application/diagram-component', comp.id);
        e.dataTransfer.effectAllowed = 'copy';
      });

      // Click to add to center of canvas
      card.addEventListener('click', () => {
        const svg = document.getElementById('svg-canvas');
        const W = svg ? svg.clientWidth : 1000;
        const H = svg ? svg.clientHeight : 700;
        const V = state.viewport;

        const centerX = sn(V.x + W / V.z / 2 - 80);
        const centerY = sn(V.y + H / V.z / 2 - 35);

        addComponentToCanvas(comp.id, centerX, centerY);
      });

      gridEl.appendChild(card);
    });

    groupEl.appendChild(gridEl);
    container.appendChild(groupEl);
  });
}

/**
 * Add a component definition to canvas at given world coordinates
 */
export function addComponentToCanvas(componentId, x, y) {
  const currentDef = DIAGRAM_TYPES[state.currentDiagramType];
  if (!currentDef) return;

  const comp = currentDef.components.find(c => c.id === componentId);
  if (!comp) return;

  const newEl = comp.create(x, y);

  if (newEl.shape === 'zone') {
    state.scene.els.unshift(newEl);
  } else {
    state.scene.els.push(newEl);
  }

  state.selectedIds = new Set([newEl.id]);
  setTool('sel');
  commit();
  renderCanvas();
  emit('panel');
  showToast(`Added ${comp.name}`);
}
