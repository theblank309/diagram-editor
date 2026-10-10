/**
 * properties.js - Dynamic Right Properties Panel / Inspector
 */
import {
  K,
  norm,
  css,
  lines,
  MARKER_OPTIONS,
  DS,
  COLOR_THEMES,
  LINE_PRESETS,
  LINE_STYLE_OPTIONS,
  DEFAULT_COLOR_THEMES,
  isDefaultTheme,
  addCustomTheme,
  deleteCustomTheme,
  FONT_OPTIONS,
  getFontConfig
} from './config.js';
import { bounds, route } from './geometry.js';
import { DIAGRAM_TYPES } from './shape-definitions.js';
import {
  state,
  commit,
  getSelectedElements,
  fitToScreen,
  on,
  emit,
  setTool,
  showToast,
  getElement,
  getDiagramFrame,
  fitFrameToDiagram
} from './state.js';
import {
  renderCanvas,
  openInlineEditor,
  duplicateSelected,
  deleteSelected,
  changeZOrder,
  connectElements
} from './canvas.js';

/**
 * Get the currently active color theme object
 */
export function getActiveTheme() {
  const themeId = state.scene.theme || 'red-focus';
  return COLOR_THEMES.find(t => t.id === themeId || t.name.toLowerCase() === themeId.toLowerCase()) || COLOR_THEMES[0];
}

/**
 * 1-Click Theme Preset Application
 */
export function applyColorTheme(theme) {
  state.scene.theme = theme.id || theme.name.toLowerCase().replace(/\s+/g, '-');
  // Background colour does not change from default
  if (!state.scene.bg) {
    state.scene.bg = '#faf9f7';
  }
  state.scene.els.forEach(el => {
    if (el.t === 'box') {
      if (el.shape === 'zone') {
        el.stroke = theme.primary;
        el.tc = theme.primary;
      } else {
        el.stroke = theme.ink;
        if (el.fill && el.fill !== 'none' && el.fill !== '#ffffff' && el.fill !== 'white') {
          el.fill = theme.fill || css(theme.primary, 0.08);
        }
      }
    } else if (el.t === 'line') {
      if (el.dash) {
        el.stroke = theme.mu;
      } else {
        el.stroke = theme.secondary || theme.primary;
      }
    } else if (el.t === 'table') {
      el.stroke = theme.ink;
      el.fill = theme.fill || css(theme.primary, 0.08);
    } else if (el.t === 'text') {
      if (el.bold) el.tc = theme.ink;
      else el.tc = theme.mu;
    }
  });
  commit();
  renderCanvas();
  renderPropertiesPanel();
  emit('theme-change', theme);
}

/**
 * Align selected elements
 */
function alignSelected(direction) {
  const selected = getSelectedElements();
  if (selected.length < 2) return;
  const b = bounds(selected);
  if (!b) return;

  selected.forEach(e => {
    if (e.t === 'line') {
      const lb = bounds([e]);
      if (!lb) return;
      let dx = 0, dy = 0;
      if (direction === 'left') dx = b.x - lb.x;
      else if (direction === 'center') dx = b.x + (b.w - lb.w) / 2 - lb.x;
      else if (direction === 'right') dx = b.x + b.w - (lb.x + lb.w);
      else if (direction === 'top') dy = b.y - lb.y;
      else if (direction === 'middle') dy = b.y + (b.h - lb.h) / 2 - lb.y;
      else if (direction === 'bottom') dy = b.y + b.h - (lb.y + lb.h);
      e.p = e.p.map(([px, py]) => [px + dx, py + dy]);
    } else if (e.x != null) {
      const w = e.w || 0;
      const h = e.h || 0;
      if (direction === 'left') e.x = b.x;
      else if (direction === 'center') e.x = b.x + (b.w - w) / 2;
      else if (direction === 'right') e.x = b.x + b.w - w;
      else if (direction === 'top') e.y = b.y;
      else if (direction === 'middle') e.y = b.y + (b.h - h) / 2;
      else if (direction === 'bottom') e.y = b.y + b.h - h;
    }
  });

  commit();
  renderCanvas();
  renderPropertiesPanel();
}

/**
 * Distribute selected elements evenly along an axis
 */
function distributeSelected(axis) {
  const selected = getSelectedElements().filter(e => e.t !== 'line' && e.x != null);
  if (selected.length < 3) return;

  if (axis === 'horizontal') {
    selected.sort((a, b) => a.x - b.x);
    const first = selected[0];
    const last = selected[selected.length - 1];
    const totalSpan = (last.x + (last.w || 0)) - first.x;
    const totalItemWidth = selected.reduce((sum, e) => sum + (e.w || 0), 0);
    const gap = (totalSpan - totalItemWidth) / (selected.length - 1);
    let curX = first.x;
    selected.forEach(e => {
      e.x = curX;
      curX += (e.w || 0) + gap;
    });
  } else {
    selected.sort((a, b) => a.y - b.y);
    const first = selected[0];
    const last = selected[selected.length - 1];
    const totalSpan = (last.y + (last.h || 0)) - first.y;
    const totalItemHeight = selected.reduce((sum, e) => sum + (e.h || 0), 0);
    const gap = (totalSpan - totalItemHeight) / (selected.length - 1);
    let curY = first.y;
    selected.forEach(e => {
      e.y = curY;
      curY += (e.h || 0) + gap;
    });
  }

  commit();
  renderCanvas();
  renderPropertiesPanel();
}

/**
 * Get all unique colors currently used in the diagram
 */
function getDiagramPalette() {
  const colors = new Set();
  state.scene.els.forEach(e => {
    ['fill', 'stroke', 'tc'].forEach(k => {
      if (e[k] && e[k] !== 'none') colors.add(e[k]);
    });
    if (e.items) {
      e.items.forEach(i => colors.add(i[0]));
    }
  });
  if (state.scene.bg) colors.add(state.scene.bg);
  return [...colors];
}

/**
 * Replace a color across all elements in the scene
 */
function recolorDiagram(oldColor, newColor) {
  state.scene.els.forEach(e => {
    ['fill', 'stroke', 'tc'].forEach(k => {
      if (e[k] === oldColor) e[k] = newColor;
    });
    if (e.items) {
      e.items.forEach(item => {
        if (item[0] === oldColor) item[0] = newColor;
      });
    }
  });
  if (state.scene.bg === oldColor) {
    state.scene.bg = newColor;
  }
}

/**
 * Set property on all selected elements
 */
function setProp(prop, val, commitAction = false) {
  getSelectedElements().forEach(e => {
    e[prop] = val;
  });
  renderCanvas();
  if (commitAction) commit();
}

/**
 * Helper to build an inspector form row
 */
function buildRow(label, ...controls) {
  const row = document.createElement('div');
  row.className = 'prop-row';

  const lbl = document.createElement('span');
  lbl.className = 'prop-label';
  lbl.textContent = label;
  row.appendChild(lbl);

  const ctrlWrap = document.createElement('div');
  ctrlWrap.className = 'prop-control';
  controls.forEach(c => ctrlWrap.appendChild(c));
  row.appendChild(ctrlWrap);

  return row;
}

/**
 * Helper to build font family dropdown row
 */
function buildFontSelect(label, currentFont, onChange) {
  const select = document.createElement('select');
  select.className = 'prop-select';

  const activeSceneFont = getFontConfig(state.scene.font);
  const defOpt = document.createElement('option');
  defOpt.value = '';
  defOpt.textContent = `Diagram Default (${activeSceneFont.name})`;
  if (!currentFont) defOpt.selected = true;
  select.appendChild(defOpt);

  FONT_OPTIONS.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = f.name;
    opt.style.fontFamily = f.f1;
    if (currentFont === f.id) opt.selected = true;
    select.appendChild(opt);
  });

  select.addEventListener('change', e => onChange(e.target.value));

  return buildRow(label, select);
}

/**
 * Build color control row with picker, opacity slider, and swatches
 */
function buildColorControl(label, prop, withOpacity = false) {
  const selected = getSelectedElements()[0];
  const val = selected ? selected[prop] || 'none' : 'none';
  const n = norm(val === 'none' ? '#ffffff' : val);
  let alpha = val === 'none' ? 1 : n.a;

  const block = document.createElement('div');
  block.className = 'color-control-block';

  // Top row: color picker input + (optional none button) + (optional opacity slider)
  const topRow = document.createElement('div');
  topRow.className = 'color-control-top-row';

  const colorInput = document.createElement('input');
  colorInput.type = 'color';
  colorInput.className = 'prop-color-input';
  colorInput.value = n.h;
  colorInput.title = 'Choose custom color';
  colorInput.addEventListener('input', () => {
    setProp(prop, css(colorInput.value, alpha));
  });
  colorInput.addEventListener('change', () => commit());
  topRow.appendChild(colorInput);

  const actions = document.createElement('div');
  actions.className = 'color-control-actions';

  if (prop === 'fill') {
    const noneBtn = document.createElement('button');
    noneBtn.className = 'btn-none-color' + (val === 'none' ? ' active' : '');
    noneBtn.textContent = 'None';
    noneBtn.title = 'Transparent / No fill';
    noneBtn.addEventListener('click', () => {
      setProp('fill', 'none', true);
      renderPropertiesPanel();
    });
    actions.appendChild(noneBtn);
  }

  if (withOpacity) {
    const range = document.createElement('input');
    range.type = 'range';
    range.className = 'prop-range';
    range.min = '0';
    range.max = '1';
    range.step = '0.02';
    range.value = String(alpha);
    range.title = `Opacity: ${Math.round(alpha * 100)}%`;
    range.addEventListener('input', e => {
      alpha = +e.target.value;
      range.title = `Opacity: ${Math.round(alpha * 100)}%`;
      setProp(prop, css(colorInput.value, alpha));
    });
    range.addEventListener('change', () => commit());
    actions.appendChild(range);
  }

  topRow.appendChild(actions);
  block.appendChild(topRow);

  // Bottom row: theme palette swatches
  const chipsContainer = document.createElement('div');
  chipsContainer.className = 'color-chips-row';

  // Active theme swatches - gives you the theme's colors
  const activeTheme = getActiveTheme();
  const themeColors = [
    { c: activeTheme.primary, name: `${activeTheme.name} Primary (${activeTheme.primary})` },
    { c: activeTheme.secondary, name: `${activeTheme.name} Secondary (${activeTheme.secondary})` },
    { c: activeTheme.ink, name: `Ink (${activeTheme.ink})` },
    { c: activeTheme.mu, name: `Muted (${activeTheme.mu})` },
    { c: activeTheme.fill || css(activeTheme.primary, 0.08), name: `Theme Tint` },
    { c: activeTheme.bg, name: `Canvas BG (${activeTheme.bg})` }
  ];

  themeColors.forEach(item => {
    const chip = document.createElement('button');
    chip.className = 'color-chip';
    chip.style.backgroundColor = item.c;
    chip.title = item.name;
    chip.addEventListener('click', () => {
      setProp(prop, item.c, true);
      renderPropertiesPanel();
    });
    chipsContainer.appendChild(chip);
  });
  block.appendChild(chipsContainer);

  return buildRow(label, block);
}


/**
 * Dynamically extract shape/component categories scoped strictly to the current diagram type
 */
function getShapesForCurrentDiagram(diagramTypeId, currentShape) {
  const currentDef = DIAGRAM_TYPES[diagramTypeId] || DIAGRAM_TYPES.architecture;
  const groupsMap = new Map();
  const seenShapes = new Set();

  (currentDef.components || []).forEach(comp => {
    // Only components that represent shapes (t === 'box' or has shape)
    const sample = comp.create(0, 0);
    if (sample.t === 'box' || sample.shape) {
      const sh = sample.shape || 'rect';
      const grp = comp.group || 'Components';
      if (!groupsMap.has(grp)) {
        groupsMap.set(grp, []);
      }
      const grpList = groupsMap.get(grp);
      if (!grpList.some(([v]) => v === sh)) {
        grpList.push([sh, comp.name]);
      }
      seenShapes.add(sh);
    }
  });

  const categories = [];
  for (const [group, options] of groupsMap.entries()) {
    if (options.length > 0) {
      categories.push({ group, options });
    }
  }

  // If the current element's shape is not in this diagram type's components
  // (e.g. pasted or diagram type switched), preserve it in a dedicated optgroup so it stays selected
  if (currentShape && !seenShapes.has(currentShape)) {
    const formatted = currentShape
      .split('-')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    categories.push({
      group: 'Current Shape',
      options: [[currentShape, formatted]]
    });
  }

  return categories;
}

/**
 * Main render function for properties panel (Streamlined & Simple)
 */
export function renderPropertiesPanel() {
  if (typeof document === 'undefined') return;
  const panel = document.getElementById('sidebar-properties');
  if (!panel) return;

  panel.innerHTML = '';
  const selected = getSelectedElements();

  const container = document.createElement('div');
  container.className = 'inspector-panel';

  // -------------------------------------------------------------
  // 1. NO ELEMENT SELECTED: Canvas Settings
  // -------------------------------------------------------------
  if (!selected.length) {
    // Header with Fit button
    const header = document.createElement('div');
    header.className = 'prop-header-bar';
    header.innerHTML = `
      <h3 class="inspector-title">Canvas Settings</h3>
      <button class="btn btn-sm" id="btn-fit-screen" title="Fit diagram to screen">Fit Screen</button>
    `;
    header.querySelector('#btn-fit-screen').addEventListener('click', fitToScreen);
    container.appendChild(header);

    // Active Color Theme Card (Simplified, Protected Defaults, Custom Theme Import)
    const activeTheme = getActiveTheme();
    const isDefault = isDefaultTheme(activeTheme.id || activeTheme.name);
    const themeCard = document.createElement('div');
    themeCard.className = 'prop-card';

    const themeTitle = document.createElement('div');
    themeTitle.className = 'prop-card-title';
    themeTitle.innerHTML = `
      <span>Color Theme</span>
      <span class="prop-badge" style="font-size:9px;padding:2px 6px;border-radius:4px;background:${isDefault ? 'rgba(0,0,0,0.06)' : 'rgba(37,99,235,0.1)'};color:${isDefault ? 'var(--text-secondary)' : '#2563eb'};">
        ${isDefault ? 'Standard' : 'Custom'}
      </span>
    `;
    themeCard.appendChild(themeTitle);

    // Theme selector dropdown
    const themeSelect = document.createElement('select');
    themeSelect.className = 'prop-select';

    COLOR_THEMES.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.name;
      if (t.id === activeTheme.id || t.name === activeTheme.name) opt.selected = true;
      themeSelect.appendChild(opt);
    });

    themeSelect.addEventListener('change', e => {
      const selectedTheme = COLOR_THEMES.find(t => (t.id || t.name.toLowerCase().replace(/\s+/g, '-')) === e.target.value);
      if (selectedTheme) applyColorTheme(selectedTheme);
    });
    themeCard.appendChild(themeSelect);

    if (!isDefault) {
      const delThemeBtn = document.createElement('button');
      delThemeBtn.className = 'btn btn-sm btn-ghost';
      delThemeBtn.style.color = '#dc2626';
      delThemeBtn.style.alignSelf = 'flex-start';
      delThemeBtn.style.fontSize = '11px';
      delThemeBtn.style.padding = '2px 6px';
      delThemeBtn.textContent = 'Delete Custom Theme';
      delThemeBtn.addEventListener('click', () => {
        if (confirm(`Delete custom theme "${activeTheme.name}"?`)) {
          deleteCustomTheme(activeTheme.id);
          applyColorTheme(DEFAULT_COLOR_THEMES[0]);
          showToast(`Deleted theme "${activeTheme.name}"`);
        }
      });
      themeCard.appendChild(delThemeBtn);
    }

    // Button to Toggle Custom Theme JSON Import Form
    const btnAddJsonTheme = document.createElement('button');
    btnAddJsonTheme.className = 'btn btn-sm';
    btnAddJsonTheme.style.width = '100%';
    btnAddJsonTheme.style.marginTop = '4px';
    btnAddJsonTheme.textContent = '+ Add Custom Theme (JSON)';

    // Collapsible JSON Form Container
    const jsonForm = document.createElement('div');
    jsonForm.style.display = 'none';
    jsonForm.style.flexDirection = 'column';
    jsonForm.style.gap = '6px';
    jsonForm.style.marginTop = '6px';
    jsonForm.style.padding = '8px';
    jsonForm.style.background = 'var(--bg-app)';
    jsonForm.style.borderRadius = 'var(--radius-sm)';
    jsonForm.style.border = '1px solid var(--panel-border-subtle)';

    const sampleThemeJSON = JSON.stringify({
      id: "brand-navy",
      name: "Brand Navy",
      primary: "#1d4ed8",
      secondary: "#0284c7",
      ink: "#0f172a",
      mu: "#64748b",
      bg: "#f8fafc",
      colors: ["#1d4ed8", "#0284c7", "#0f172a", "#64748b", "#f8fafc"]
    }, null, 2);

    jsonForm.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--text-muted);">Theme JSON (Max 8 colors)</span>
        <button type="button" class="btn btn-xs" id="btn-load-sample-theme" style="padding:2px 6px;font-size:10px;">Load Template</button>
      </div>
      <textarea id="theme-json-textarea" class="prop-input" style="font-family:var(--font-mono, monospace);font-size:10px;height:115px;resize:vertical;" placeholder='Paste theme JSON here...'></textarea>
      <div id="theme-json-error" style="color:#dc2626;font-size:10.5px;display:none;line-height:1.3;"></div>
      <div style="display:flex;gap:4px;margin-top:2px;">
        <button type="button" class="btn btn-sm btn-primary" id="btn-save-custom-theme" style="flex:1;">Save & Apply</button>
        <button type="button" class="btn btn-sm btn-ghost" id="btn-cancel-custom-theme">Cancel</button>
      </div>
    `;

    btnAddJsonTheme.addEventListener('click', () => {
      const isVisible = jsonForm.style.display === 'flex';
      jsonForm.style.display = isVisible ? 'none' : 'flex';
      btnAddJsonTheme.textContent = isVisible ? '+ Add Custom Theme (JSON)' : '▲ Close Theme Editor';
      if (!isVisible && !jsonForm.querySelector('#theme-json-textarea').value) {
        jsonForm.querySelector('#theme-json-textarea').value = sampleThemeJSON;
      }
    });

    jsonForm.querySelector('#btn-load-sample-theme').addEventListener('click', () => {
      jsonForm.querySelector('#theme-json-textarea').value = sampleThemeJSON;
      jsonForm.querySelector('#theme-json-error').style.display = 'none';
    });

    jsonForm.querySelector('#btn-cancel-custom-theme').addEventListener('click', () => {
      jsonForm.style.display = 'none';
      btnAddJsonTheme.textContent = '+ Add Custom Theme (JSON)';
    });

    jsonForm.querySelector('#btn-save-custom-theme').addEventListener('click', () => {
      const val = jsonForm.querySelector('#theme-json-textarea').value;
      const errBox = jsonForm.querySelector('#theme-json-error');
      const res = addCustomTheme(val);
      if (!res.valid) {
        errBox.textContent = res.error;
        errBox.style.display = 'block';
        return;
      }
      errBox.style.display = 'none';
      applyColorTheme(res.theme);
      showToast(`Custom theme "${res.theme.name}" added successfully!`);
    });

    themeCard.appendChild(btnAddJsonTheme);
    themeCard.appendChild(jsonForm);
    container.appendChild(themeCard);

    // Canvas Background
    const bgInput = document.createElement('input');
    bgInput.type = 'color';
    bgInput.className = 'prop-color-input';
    bgInput.value = norm(state.scene.bg || '#faf9f7').h;
    bgInput.addEventListener('input', e => {
      state.scene.bg = e.target.value;
      renderCanvas();
    });
    container.appendChild(buildRow('Canvas BG', bgInput));

    // Quick Actions: Add Legend
    const btnLegend = document.createElement('button');
    btnLegend.className = 'btn';
    btnLegend.style.width = '100%';
    btnLegend.textContent = '+ Add Diagram Legend';
    btnLegend.addEventListener('click', () => {
      const b = bounds(state.scene.els) || { x: 40, y: 40, w: 200, h: 100 };
      const newLegend = {
        t: 'legend',
        id: 'e' + Date.now(),
        x: b.x,
        y: b.y + b.h + 40,
        items: [
          [activeTheme.primary, 'Primary Flow'],
          [activeTheme.secondary, 'Internal Flow'],
          ['#10b981', 'Success / Storage']
        ]
      };
      state.scene.els.push(newLegend);
      state.selectedIds = new Set([newLegend.id]);
      commit();
      renderCanvas();
      renderPropertiesPanel();
    });
    container.appendChild(btnLegend);

    // Compact Shortcuts Grid
    const scCard = document.createElement('div');
    scCard.className = 'prop-card';
    scCard.innerHTML = `
      <div class="prop-card-title">Keyboard Shortcuts</div>
      <div class="shortcuts-grid-compact">
        <div class="shortcut-cell"><span>Select</span><span class="kbd">V</span></div>
        <div class="shortcut-cell"><span>Line</span><span class="kbd">L</span></div>
        <div class="shortcut-cell"><span>Text</span><span class="kbd">T</span></div>
        <div class="shortcut-cell"><span>Zone</span><span class="kbd">Z</span></div>
        <div class="shortcut-cell"><span>Duplicate</span><span class="kbd">Ctrl+D</span></div>
        <div class="shortcut-cell"><span>Delete</span><span class="kbd">Del</span></div>
        <div class="shortcut-cell"><span>Undo</span><span class="kbd">Ctrl+Z</span></div>
        <div class="shortcut-cell"><span>Pan</span><span class="kbd">Space</span></div>
      </div>
    `;
    container.appendChild(scCard);

    panel.appendChild(container);
    return;
  }

  // -------------------------------------------------------------
  // 2. MULTI-SELECTION (2+ items selected)
  // -------------------------------------------------------------
  if (selected.length > 1) {
    const header = document.createElement('div');
    header.className = 'prop-header-bar';
    header.innerHTML = `
      <h3 class="inspector-title">${selected.length} Items Selected</h3>
      <span class="prop-badge">Multi</span>
    `;
    container.appendChild(header);

    // Quick Action Bar
    const actBar = document.createElement('div');
    actBar.className = 'prop-action-grid';
    actBar.innerHTML = `
      <button class="btn" id="m-dup">Duplicate</button>
      <button class="btn" id="m-front">Front</button>
      <button class="btn" id="m-back">Back</button>
      <button class="btn btn-danger-soft" id="m-del">Delete</button>
    `;
    actBar.querySelector('#m-dup').addEventListener('click', duplicateSelected);
    actBar.querySelector('#m-front').addEventListener('click', () => changeZOrder(true));
    actBar.querySelector('#m-back').addEventListener('click', () => changeZOrder(false));
    actBar.querySelector('#m-del').addEventListener('click', deleteSelected);
    container.appendChild(actBar);

    // 1-Click Connect Button when exactly 2 components are selected
    if (selected.length === 2 && selected.every(e => e.t !== 'line')) {
      const connBtn = document.createElement('button');
      connBtn.className = 'btn btn-primary btn-conn-full';
      connBtn.textContent = '⚡ Connect Selected (L)';
      connBtn.title = 'Automatically connect these two components with a connector line';
      connBtn.addEventListener('click', () => connectElements(selected[0].id, selected[1].id));
      container.appendChild(connBtn);
    }

    // Alignment & Distribution Toolbar
    const alignCard = document.createElement('div');
    alignCard.className = 'prop-card';
    alignCard.innerHTML = `<div class="prop-card-title">Align & Distribute</div>`;

    const alignToolbar = document.createElement('div');
    alignToolbar.className = 'align-toolbar';

    const alignBtns = [
      { id: 'left', title: 'Align Left', svg: '<line x1="4" y1="4" x2="4" y2="20" stroke="currentColor" stroke-width="2"/><rect x="8" y="6" width="10" height="4" fill="currentColor"/><rect x="8" y="14" width="6" height="4" fill="currentColor"/>' },
      { id: 'center', title: 'Align Center', svg: '<line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" stroke-width="2"/><rect x="7" y="6" width="10" height="4" fill="currentColor"/><rect x="9" y="14" width="6" height="4" fill="currentColor"/>' },
      { id: 'right', title: 'Align Right', svg: '<line x1="20" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="6" y="6" width="10" height="4" fill="currentColor"/><rect x="10" y="14" width="6" height="4" fill="currentColor"/>' },
      { id: 'top', title: 'Align Top', svg: '<line x1="4" y1="4" x2="20" y2="4" stroke="currentColor" stroke-width="2"/><rect x="6" y="8" width="4" height="10" fill="currentColor"/><rect x="14" y="8" width="4" height="6" fill="currentColor"/>' },
      { id: 'middle', title: 'Align Middle', svg: '<line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2"/><rect x="6" y="7" width="4" height="10" fill="currentColor"/><rect x="14" y="9" width="4" height="6" fill="currentColor"/>' },
      { id: 'bottom', title: 'Align Bottom', svg: '<line x1="4" y1="20" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="6" y="6" width="4" height="10" fill="currentColor"/><rect x="14" y="10" width="4" height="6" fill="currentColor"/>' },
      { id: 'dist-h', title: 'Distribute Horizontally', svg: '<line x1="4" y1="4" x2="4" y2="20" stroke="currentColor" stroke-width="2"/><line x1="20" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="10" y="8" width="4" height="8" fill="currentColor"/>' },
      { id: 'dist-v', title: 'Distribute Vertically', svg: '<line x1="4" y1="4" x2="20" y2="4" stroke="currentColor" stroke-width="2"/><line x1="4" y1="20" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="8" y="10" width="8" height="4" fill="currentColor"/>' }
    ];

    alignBtns.forEach(b => {
      const btn = document.createElement('button');
      btn.className = 'align-btn';
      btn.title = b.title;
      btn.innerHTML = `<svg viewBox="0 0 24 24">${b.svg}</svg>`;
      btn.addEventListener('click', () => {
        if (b.id === 'dist-h') distributeSelected('horizontal');
        else if (b.id === 'dist-v') distributeSelected('vertical');
        else alignSelected(b.id);
      });
      alignToolbar.appendChild(btn);
    });

    alignCard.appendChild(alignToolbar);
    container.appendChild(alignCard);

    // Multi-edit colors
    container.appendChild(buildColorControl('Stroke', 'stroke'));
    container.appendChild(buildColorControl('Fill', 'fill', true));

    panel.appendChild(container);
    return;
  }

  // -------------------------------------------------------------
  // 3. SINGLE LINE CONNECTOR SELECTED
  // -------------------------------------------------------------
  const el = selected[0];
  if (el.t === 'line') {
    // Header & Quick Action Bar
    const header = document.createElement('div');
    header.className = 'prop-header-bar';
    header.innerHTML = `
      <h3 class="inspector-title">Connector Line</h3>
      <span class="prop-badge">${el.route || 'elbow'}</span>
    `;
    container.appendChild(header);

    const actBar = document.createElement('div');
    actBar.className = 'prop-action-grid-3';
    actBar.innerHTML = `
      <button class="btn" id="l-rev" title="Reverse direction and arrowheads">⇄ Reverse</button>
      <button class="btn" id="l-dup" title="Duplicate line">Duplicate</button>
      <button class="btn btn-danger-soft" id="l-del" title="Delete line">Delete</button>
    `;
    actBar.querySelector('#l-rev').addEventListener('click', () => {
      [el.a, el.b] = [el.b, el.a];
      [el.aPort, el.bPort] = [el.bPort, el.aPort];
      [el.h1, el.h2] = [el.h2, el.h1];
      el.p.reverse();
      if (el.mid != null) el.mid = 1 - el.mid;
      commit();
      renderCanvas();
      renderPropertiesPanel();
    });
    actBar.querySelector('#l-dup').addEventListener('click', duplicateSelected);
    actBar.querySelector('#l-del').addEventListener('click', deleteSelected);
    container.appendChild(actBar);

    // 1. Line Routing Card (Segmented Control)
    const routeCard = document.createElement('div');
    routeCard.className = 'prop-card';
    routeCard.innerHTML = `<div class="prop-card-title">Routing Type</div>`;

    const segmentedWrap = document.createElement('div');
    segmentedWrap.className = 'segmented-control';
    const routes = [
      { id: 'elbow', label: 'Elbow', title: 'Elbow: Orthogonal with smooth rounded fillets (Canonical)' },
      { id: 'straight', label: 'Straight', title: 'Straight: Direct point-to-point line' },
      { id: 'curve', label: 'Curved', title: 'Curved: Smooth continuous cubic Bézier spline' },
      { id: 'step', label: 'Step', title: 'Step (90°): Sharp orthogonal right-angled corners' }
    ];

    const currentRoute = el.route === 'poly' ? 'straight' : (el.route === 'arc' ? 'curve' : (el.route || 'elbow'));

    routes.forEach(r => {
      const btn = document.createElement('button');
      btn.className = 'segmented-btn' + (currentRoute === r.id ? ' active' : '');
      btn.textContent = r.label;
      btn.title = r.title;
      btn.addEventListener('click', () => {
        el.route = r.id;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      segmentedWrap.appendChild(btn);
    });
    routeCard.appendChild(segmentedWrap);
    container.appendChild(routeCard);

    // 2. Line Style & Arrows Card
    const styleCard = document.createElement('div');
    styleCard.className = 'prop-card';
    styleCard.innerHTML = `<div class="prop-card-title">Style & Arrowheads</div>`;

    const presetSelect = document.createElement('select');
    presetSelect.className = 'prop-select';
    const defOpt = document.createElement('option');
    defOpt.value = '';
    defOpt.textContent = 'Custom / Line Presets...';
    presetSelect.appendChild(defOpt);
    LINE_PRESETS.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      presetSelect.appendChild(opt);
    });
    presetSelect.addEventListener('change', e => {
      const p = LINE_PRESETS.find(x => x.id === e.target.value);
      if (p) {
        el.stroke = p.stroke;
        el.sw = p.sw;
        el.dash = p.dash;
        el.h1 = p.h1;
        el.h2 = p.h2;
        if (p.route) el.route = p.route;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      }
    });
    styleCard.appendChild(buildRow('Preset', presetSelect));

    styleCard.appendChild(buildColorControl('Color', 'stroke'));

    // Stroke width
    const swRange = document.createElement('input');
    swRange.type = 'range';
    swRange.className = 'prop-range';
    swRange.min = '0.5';
    swRange.max = '6';
    swRange.step = '0.2';
    swRange.value = String(el.sw || 1.2);
    swRange.addEventListener('input', e => setProp('sw', +e.target.value));
    swRange.addEventListener('change', () => commit());
    styleCard.appendChild(buildRow('Width', swRange));

    // Dash / Line Style with full rich options
    const dashSelect = document.createElement('select');
    dashSelect.className = 'prop-select';
    LINE_STYLE_OPTIONS.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.label;
      if ((el.dash || '') === s.id || (el.dash === 'dashed' && s.id === '4 3') || (el.dash === 'dotted' && s.id === '2 4')) {
        opt.selected = true;
      }
      dashSelect.appendChild(opt);
    });
    dashSelect.addEventListener('change', e => setProp('dash', e.target.value, true));
    styleCard.appendChild(buildRow('Line Style', dashSelect));

    // Arrowheads with full width and clear labels
    const h1Select = document.createElement('select');
    h1Select.className = 'prop-select';
    MARKER_OPTIONS.forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if (el.h1 === val) opt.selected = true;
      h1Select.appendChild(opt);
    });
    h1Select.addEventListener('change', e => setProp('h1', e.target.value, true));

    const h2Select = document.createElement('select');
    h2Select.className = 'prop-select';
    MARKER_OPTIONS.forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if (el.h2 === val) opt.selected = true;
      h2Select.appendChild(opt);
    });
    h2Select.addEventListener('change', e => setProp('h2', e.target.value, true));

    styleCard.appendChild(buildRow('Start Arrow', h1Select));
    styleCard.appendChild(buildRow('End Arrow', h2Select));
    container.appendChild(styleCard);

    // 5. Line Labels (Along Line) Card - Supports multiple labels along the line
    const labelCard = document.createElement('div');
    labelCard.className = 'prop-card';
    labelCard.innerHTML = `
      <div class="prop-card-title" style="display:flex;justify-content:space-between;align-items:center;">
        <span>Line Labels</span>
        <span style="font-size:10px;text-transform:none;font-weight:normal;color:var(--text-muted);">Multiple labels along line</span>
      </div>
    `;

    // Ensure el.labels array exists
    if (!Array.isArray(el.labels)) {
      el.labels = el.label ? [{ text: el.label, pos: el.lpRatio != null ? el.lpRatio : (el.mid != null ? el.mid : 0.5) }] : [];
    }

    const labelsList = document.createElement('div');
    labelsList.style.display = 'flex';
    labelsList.style.flexDirection = 'column';
    labelsList.style.gap = '8px';
    labelsList.style.marginBottom = '8px';

    el.labels.forEach((lbl, i) => {
      const item = document.createElement('div');
      item.style.padding = '8px';
      item.style.background = 'var(--bg-app)';
      item.style.borderRadius = 'var(--radius-sm)';
      item.style.border = '1px solid var(--panel-border-subtle)';
      item.style.display = 'flex';
      item.style.flexDirection = 'column';
      item.style.gap = '6px';

      const headerRow = document.createElement('div');
      headerRow.style.display = 'flex';
      headerRow.style.justifyContent = 'space-between';
      headerRow.style.alignItems = 'center';

      const tag = document.createElement('span');
      tag.style.fontSize = '10px';
      tag.style.fontWeight = '700';
      tag.style.color = 'var(--accent-primary)';
      tag.textContent = `Label #${i + 1}`;
      headerRow.appendChild(tag);

      const btnRemove = document.createElement('button');
      btnRemove.type = 'button';
      btnRemove.className = 'btn btn-xs btn-ghost';
      btnRemove.textContent = '✕ Remove';
      btnRemove.style.color = 'var(--text-muted)';
      btnRemove.style.fontSize = '10px';
      btnRemove.addEventListener('click', () => {
        el.labels.splice(i, 1);
        el.label = el.labels[0] ? el.labels[0].text : '';
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      headerRow.appendChild(btnRemove);
      item.appendChild(headerRow);

      // Text input
      const txtInput = document.createElement('input');
      txtInput.type = 'text';
      txtInput.className = 'prop-input';
      txtInput.placeholder = 'e.g. POST /order, OIDC login, 200 OK...';
      txtInput.value = lbl.text || '';
      txtInput.addEventListener('input', e => {
        lbl.text = e.target.value;
        if (i === 0) el.label = lbl.text;
        renderCanvas();
      });
      txtInput.addEventListener('change', () => commit());
      item.appendChild(buildRow('Text', txtInput));

      // Position slider along line
      const posWrap = document.createElement('div');
      posWrap.style.display = 'flex';
      posWrap.style.alignItems = 'center';
      posWrap.style.gap = '6px';
      posWrap.style.width = '100%';

      const curPct = Math.round(((lbl.pos != null ? lbl.pos : 0.5)) * 100);
      const posRange = document.createElement('input');
      posRange.type = 'range';
      posRange.className = 'prop-range';
      posRange.min = '5';
      posRange.max = '95';
      posRange.step = '1';
      posRange.value = String(curPct);

      const posVal = document.createElement('span');
      posVal.style.fontSize = '10px';
      posVal.style.minWidth = '28px';
      posVal.textContent = `${curPct}%`;

      posRange.addEventListener('input', e => {
        lbl.pos = +e.target.value / 100;
        if (i === 0) el.lpRatio = lbl.pos;
        posVal.textContent = `${e.target.value}%`;
        renderCanvas();
      });
      posRange.addEventListener('change', () => commit());

      posWrap.appendChild(posRange);
      posWrap.appendChild(posVal);
      item.appendChild(buildRow('Position', posWrap));

      // Quick Position Chips
      const chipsRow = document.createElement('div');
      chipsRow.style.display = 'flex';
      chipsRow.style.gap = '4px';
      chipsRow.style.marginTop = '2px';

      [
        { name: 'Start', val: 0.2 },
        { name: 'Mid', val: 0.5 },
        { name: 'End', val: 0.8 }
      ].forEach(p => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'btn btn-xs';
        chip.style.padding = '2px 6px';
        chip.style.fontSize = '9.5px';
        chip.textContent = `${p.name} (${Math.round(p.val * 100)}%)`;
        chip.addEventListener('click', () => {
          lbl.pos = p.val;
          if (i === 0) el.lpRatio = p.val;
          posRange.value = String(Math.round(p.val * 100));
          posVal.textContent = `${Math.round(p.val * 100)}%`;
          commit();
          renderCanvas();
        });
        chipsRow.appendChild(chip);
      });
      item.appendChild(chipsRow);

      labelsList.appendChild(item);
    });

    labelCard.appendChild(labelsList);

    // + Add Label Button
    const btnAddLabel = document.createElement('button');
    btnAddLabel.type = 'button';
    btnAddLabel.className = 'btn btn-sm';
    btnAddLabel.style.width = '100%';
    btnAddLabel.style.marginBottom = '8px';
    btnAddLabel.textContent = '+ Add Label Along Line';
    btnAddLabel.addEventListener('click', () => {
      const len = el.labels.length;
      let nextPos = 0.5;
      if (len === 1) nextPos = el.labels[0].pos > 0.4 ? 0.2 : 0.8;
      else if (len === 2) nextPos = 0.8;
      else nextPos = Math.min(0.9, Math.max(0.1, (len) / (len + 1)));

      el.labels.push({ text: `Step ${len + 1}`, pos: nextPos });
      el.label = el.labels[0].text;
      commit();
      renderCanvas();
      renderPropertiesPanel();
      showToast(`Added label #${len + 1} along line`);
    });
    labelCard.appendChild(btnAddLabel);

    // Font size
    const fsInput = document.createElement('input');
    fsInput.type = 'number';
    fsInput.className = 'prop-input';
    fsInput.min = '7';
    fsInput.max = '36';
    fsInput.value = String(el.fs || el.labelFs || 10);
    fsInput.addEventListener('input', e => {
      el.fs = +e.target.value;
      el.labelFs = +e.target.value;
      renderCanvas();
    });
    fsInput.addEventListener('change', () => commit());
    labelCard.appendChild(buildRow('Font Size', fsInput));
    labelCard.appendChild(buildFontSelect('Font', el.font, val => {
      el.font = val || undefined;
      commit();
      renderCanvas();
      renderPropertiesPanel();
    }));

    container.appendChild(labelCard);
    panel.appendChild(container);
    return;
  }

  // -------------------------------------------------------------
  // 4. BOX / COMPONENT SELECTED
  // -------------------------------------------------------------
  if (el.t === 'box') {
    const shapeLabel = (lines(el.text)[0] || el.shape || 'Component');
    const header = document.createElement('div');
    header.className = 'prop-header-bar';
    header.innerHTML = `
      <h3 class="inspector-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px;">${shapeLabel}</h3>
      <span class="prop-badge">${el.shape || 'box'}</span>
    `;
    container.appendChild(header);

    // Quick Action Bar
    const actBar = document.createElement('div');
    actBar.className = 'prop-action-bar';
    actBar.innerHTML = `
      <button class="btn btn-primary btn-conn-full" id="b-conn" title="Click to connect this component to another">🔗 Connect</button>
      <div class="prop-action-grid">
        <button class="btn" id="b-dup">Duplicate</button>
        <button class="btn" id="b-front">Front</button>
        <button class="btn" id="b-back">Back</button>
        <button class="btn btn-danger-soft" id="b-del">Delete</button>
      </div>
    `;
    actBar.querySelector('#b-conn').addEventListener('click', () => {
      state.connectSourceId = el.id;
      state.connectSourcePort = 'auto';
      state.connectHoverShape = null;
      setTool('line');
      showToast('Click target component to connect');
      renderCanvas();
    });
    actBar.querySelector('#b-dup').addEventListener('click', duplicateSelected);
    actBar.querySelector('#b-front').addEventListener('click', () => changeZOrder(true));
    actBar.querySelector('#b-back').addEventListener('click', () => changeZOrder(false));
    actBar.querySelector('#b-del').addEventListener('click', deleteSelected);
    container.appendChild(actBar);

    // Shape Type Selector (Categorized)
    const shapeCard = document.createElement('div');
    shapeCard.className = 'prop-card';
    shapeCard.innerHTML = `<div class="prop-card-title">Shape / Component Type</div>`;

    const shapeSelect = document.createElement('select');
    shapeSelect.className = 'prop-select';
    const shapeCategories = getShapesForCurrentDiagram(state.currentDiagramType, el.shape);
    shapeCategories.forEach(cat => {
      const optgroup = document.createElement('optgroup');
      optgroup.label = cat.group;
      cat.options.forEach(([val, label]) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = label;
        if (el.shape === val) opt.selected = true;
        optgroup.appendChild(opt);
      });
      shapeSelect.appendChild(optgroup);
    });
    shapeSelect.addEventListener('change', e => {
      setProp('shape', e.target.value, true);
      renderPropertiesPanel();
    });
    shapeCard.appendChild(shapeSelect);
    container.appendChild(shapeCard);

    // Appearance Card: Fill, Stroke, Width, Dash
    const appCard = document.createElement('div');
    appCard.className = 'prop-card';
    appCard.innerHTML = `<div class="prop-card-title">Appearance</div>`;

    appCard.appendChild(buildColorControl('Fill', 'fill', true));
    appCard.appendChild(buildColorControl('Stroke', 'stroke'));

    // Stroke width
    const swRange = document.createElement('input');
    swRange.type = 'range';
    swRange.className = 'prop-range';
    swRange.min = '0.5';
    swRange.max = '6';
    swRange.step = '0.2';
    swRange.value = String(el.sw || 1.2);
    swRange.addEventListener('input', e => setProp('sw', +e.target.value));
    swRange.addEventListener('change', () => commit());
    appCard.appendChild(buildRow('Border', swRange));

    // Dash Style
    const dashSelect = document.createElement('select');
    dashSelect.className = 'prop-select';
    LINE_STYLE_OPTIONS.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.label;
      if ((el.dash || '') === s.id || (el.dash === 'dashed' && s.id === '4 3') || (el.dash === 'dotted' && s.id === '2 4')) {
        opt.selected = true;
      }
      dashSelect.appendChild(opt);
    });
    dashSelect.addEventListener('change', e => setProp('dash', e.target.value, true));
    appCard.appendChild(buildRow('Border Style', dashSelect));

    container.appendChild(appCard);

    // Text & Typography Card
    const textCard = document.createElement('div');
    textCard.className = 'prop-card';
    textCard.innerHTML = `<div class="prop-card-title">Text & Label</div>`;

    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.style.width = '100%';
    editBtn.textContent = '✏️ Edit Text Content';
    editBtn.title = 'Or double-click on canvas';
    editBtn.addEventListener('click', () => openInlineEditor(el));
    textCard.appendChild(editBtn);

    textCard.appendChild(buildColorControl('Text Color', 'tc'));

    const fsInput = document.createElement('input');
    fsInput.type = 'number';
    fsInput.className = 'prop-input';
    fsInput.min = '8';
    fsInput.max = '48';
    fsInput.value = String(el.fs || 12);
    fsInput.addEventListener('input', e => setProp('fs', +e.target.value));
    fsInput.addEventListener('change', () => commit());
    textCard.appendChild(buildRow('Font Size', fsInput));
    textCard.appendChild(buildFontSelect('Font', el.font, val => {
      el.font = val || undefined;
      commit();
      renderCanvas();
      renderPropertiesPanel();
    }));

    container.appendChild(textCard);
    panel.appendChild(container);
    return;
  }

  // -------------------------------------------------------------
  // 4b. TABLE ELEMENT SELECTED (Database Schema / ER Models)
  // -------------------------------------------------------------
  if (el.t === 'table') {
    const firstLine = lines(el.text)[0] || 'Database Table';
    const header = document.createElement('div');
    header.className = 'prop-header-bar';
    header.innerHTML = `
      <h3 class="inspector-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px;">${firstLine}</h3>
      <span class="prop-badge">Table</span>
    `;
    container.appendChild(header);

    // Quick Action Bar
    const actBar = document.createElement('div');
    actBar.className = 'prop-action-bar';
    actBar.innerHTML = `
      <button class="btn btn-primary btn-conn-full" id="t-conn" title="Click to connect this table to another">🔗 Connect</button>
      <div class="prop-action-grid">
        <button class="btn" id="t-dup">Duplicate</button>
        <button class="btn" id="t-front">Front</button>
        <button class="btn" id="t-back">Back</button>
        <button class="btn btn-danger-soft" id="t-del">Delete</button>
      </div>
    `;
    actBar.querySelector('#t-conn').addEventListener('click', () => {
      state.connectSourceId = el.id;
      state.connectSourcePort = 'auto';
      state.connectHoverShape = null;
      setTool('line');
      showToast('Click target component or table to connect');
      renderCanvas();
    });
    actBar.querySelector('#t-dup').addEventListener('click', duplicateSelected);
    actBar.querySelector('#t-front').addEventListener('click', () => changeZOrder(true));
    actBar.querySelector('#t-back').addEventListener('click', () => changeZOrder(false));
    actBar.querySelector('#t-del').addEventListener('click', deleteSelected);
    container.appendChild(actBar);

    // Text & Schema Card
    const textCard = document.createElement('div');
    textCard.className = 'prop-card';
    textCard.innerHTML = `<div class="prop-card-title">Columns & Schema</div>`;

    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.style.width = '100%';
    editBtn.textContent = '✏️ Edit Table Columns & Schema';
    editBtn.title = 'Double-click table on canvas to edit inline';
    editBtn.addEventListener('click', () => openInlineEditor(el));
    textCard.appendChild(editBtn);

    textCard.appendChild(buildColorControl('Text Color', 'tc'));

    const fsInput = document.createElement('input');
    fsInput.type = 'number';
    fsInput.className = 'prop-input';
    fsInput.min = '8';
    fsInput.max = '24';
    fsInput.value = String(el.fs || 12);
    fsInput.addEventListener('input', e => setProp('fs', +e.target.value));
    fsInput.addEventListener('change', () => commit());
    textCard.appendChild(buildRow('Font Size', fsInput));
    textCard.appendChild(buildFontSelect('Font', el.font, val => {
      el.font = val || undefined;
      commit();
      renderCanvas();
      renderPropertiesPanel();
    }));
    container.appendChild(textCard);

    // Appearance Card
    const appCard = document.createElement('div');
    appCard.className = 'prop-card';
    appCard.innerHTML = `<div class="prop-card-title">Appearance</div>`;
    appCard.appendChild(buildColorControl('Header Fill', 'fill', true));
    appCard.appendChild(buildColorControl('Border Stroke', 'stroke'));

    const swRange = document.createElement('input');
    swRange.type = 'range';
    swRange.className = 'prop-range';
    swRange.min = '0.5';
    swRange.max = '6';
    swRange.step = '0.2';
    swRange.value = String(el.sw || 1.2);
    swRange.addEventListener('input', e => setProp('sw', +e.target.value));
    swRange.addEventListener('change', () => commit());
    appCard.appendChild(buildRow('Border Width', swRange));
    container.appendChild(appCard);

    panel.appendChild(container);
    return;
  }

  // -------------------------------------------------------------
  // 4c. LIFELINE ELEMENT SELECTED (Sequence Diagrams)
  // -------------------------------------------------------------
  if (el.t === 'life') {
    const firstLine = lines(el.text)[0] || 'Lifeline';
    const header = document.createElement('div');
    header.className = 'prop-header-bar';
    header.innerHTML = `
      <h3 class="inspector-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px;">${firstLine}</h3>
      <span class="prop-badge">Lifeline</span>
    `;
    container.appendChild(header);

    const actBar = document.createElement('div');
    actBar.className = 'prop-action-bar';
    actBar.innerHTML = `
      <button class="btn btn-primary btn-conn-full" id="li-conn" title="Click to connect message from this lifeline">🔗 Connect</button>
      <div class="prop-action-grid">
        <button class="btn" id="li-dup">Duplicate</button>
        <button class="btn" id="li-front">Front</button>
        <button class="btn" id="li-back">Back</button>
        <button class="btn btn-danger-soft" id="li-del">Delete</button>
      </div>
    `;
    actBar.querySelector('#li-conn').addEventListener('click', () => {
      state.connectSourceId = el.id;
      state.connectSourcePort = 'auto';
      state.connectHoverShape = null;
      setTool('line');
      showToast('Click target lifeline to send message');
      renderCanvas();
    });
    actBar.querySelector('#li-dup').addEventListener('click', duplicateSelected);
    actBar.querySelector('#li-front').addEventListener('click', () => changeZOrder(true));
    actBar.querySelector('#li-back').addEventListener('click', () => changeZOrder(false));
    actBar.querySelector('#li-del').addEventListener('click', deleteSelected);
    container.appendChild(actBar);

    // Label Card
    const textCard = document.createElement('div');
    textCard.className = 'prop-card';
    textCard.innerHTML = `<div class="prop-card-title">Participant Label</div>`;

    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.style.width = '100%';
    editBtn.textContent = '✏️ Edit Participant Name';
    editBtn.addEventListener('click', () => openInlineEditor(el));
    textCard.appendChild(editBtn);

    textCard.appendChild(buildColorControl('Text Color', 'tc'));

    const fsInput = document.createElement('input');
    fsInput.type = 'number';
    fsInput.className = 'prop-input';
    fsInput.min = '8';
    fsInput.max = '24';
    fsInput.value = String(el.fs || 12);
    fsInput.addEventListener('input', e => setProp('fs', +e.target.value));
    fsInput.addEventListener('change', () => commit());
    textCard.appendChild(buildRow('Font Size', fsInput));
    container.appendChild(textCard);

    // Appearance Card
    const appCard = document.createElement('div');
    appCard.className = 'prop-card';
    appCard.innerHTML = `<div class="prop-card-title">Appearance</div>`;
    appCard.appendChild(buildColorControl('Header Box Fill', 'fill', true));
    appCard.appendChild(buildColorControl('Stroke Color', 'stroke'));

    const swRange = document.createElement('input');
    swRange.type = 'range';
    swRange.className = 'prop-range';
    swRange.min = '0.5';
    swRange.max = '6';
    swRange.step = '0.2';
    swRange.value = String(el.sw || 1.2);
    swRange.addEventListener('input', e => setProp('sw', +e.target.value));
    swRange.addEventListener('change', () => commit());
    appCard.appendChild(buildRow('Stroke Width', swRange));
    container.appendChild(appCard);

    panel.appendChild(container);
    return;
  }

  // -------------------------------------------------------------
  // 5. TEXT / LEGEND / OTHER ELEMENT SELECTED
  // -------------------------------------------------------------
  const header = document.createElement('div');
  header.className = 'prop-header-bar';
  header.innerHTML = `
    <h3 class="inspector-title">${el.t === 'text' ? 'Text Note' : (el.t === 'legend' ? 'Legend' : 'Element')}</h3>
    <span class="prop-badge">${el.t}</span>
  `;
  container.appendChild(header);

  const actBar = document.createElement('div');
  actBar.className = 'prop-action-bar';
  actBar.innerHTML = `
    <button class="btn" id="o-dup">Duplicate</button>
    <button class="btn btn-danger-soft" id="o-del">Delete</button>
  `;
  actBar.querySelector('#o-dup').addEventListener('click', duplicateSelected);
  actBar.querySelector('#o-del').addEventListener('click', deleteSelected);
  container.appendChild(actBar);

  if (el.t === 'text') {
    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.style.width = '100%';
    editBtn.textContent = '✏️ Edit Text Content';
    editBtn.addEventListener('click', () => openInlineEditor(el));
    container.appendChild(editBtn);

    container.appendChild(buildColorControl('Color', 'tc'));

    const fsInput = document.createElement('input');
    fsInput.type = 'number';
    fsInput.className = 'prop-input';
    fsInput.min = '8';
    fsInput.max = '64';
    fsInput.value = String(el.fs || 13);
    fsInput.addEventListener('input', e => setProp('fs', +e.target.value));
    fsInput.addEventListener('change', () => commit());
    container.appendChild(buildRow('Size', fsInput));

    const alignSelect = document.createElement('select');
    alignSelect.className = 'prop-select';
    [['start', 'Left'], ['middle', 'Center'], ['end', 'Right']].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if (el.anchor === val) opt.selected = true;
      alignSelect.appendChild(opt);
    });
    alignSelect.addEventListener('change', e => setProp('anchor', e.target.value, true));
    container.appendChild(buildRow('Align', alignSelect));
    container.appendChild(buildFontSelect('Font', el.font, val => {
      el.font = val || undefined;
      commit();
      renderCanvas();
      renderPropertiesPanel();
    }));
  } else if (el.t === 'legend') {
    const legCard = document.createElement('div');
    legCard.className = 'prop-card';
    legCard.innerHTML = `<div class="prop-card-title">Legend Settings</div>`;

    // Layout Orientation: Horizontal vs Vertical
    const orientRow = document.createElement('div');
    orientRow.className = 'prop-row';
    orientRow.innerHTML = `<span class="prop-label">Layout</span>`;

    const orientCtrl = document.createElement('div');
    orientCtrl.className = 'segmented-control';
    const isVert = el.orient === 'vertical';

    const btnHoriz = document.createElement('button');
    btnHoriz.className = `segmented-btn ${!isVert ? 'active' : ''}`;
    btnHoriz.textContent = 'Horizontal';
    btnHoriz.addEventListener('click', () => {
      el.orient = 'horizontal';
      commit();
      renderCanvas();
      renderPropertiesPanel();
    });

    const btnVert = document.createElement('button');
    btnVert.className = `segmented-btn ${isVert ? 'active' : ''}`;
    btnVert.textContent = 'Vertical';
    btnVert.addEventListener('click', () => {
      el.orient = 'vertical';
      commit();
      renderCanvas();
      renderPropertiesPanel();
    });

    orientCtrl.appendChild(btnHoriz);
    orientCtrl.appendChild(btnVert);
    orientRow.appendChild(orientCtrl);
    legCard.appendChild(orientRow);

    const itemsTitle = document.createElement('div');
    itemsTitle.style.fontSize = '10px';
    itemsTitle.style.fontWeight = '700';
    itemsTitle.style.textTransform = 'uppercase';
    itemsTitle.style.color = 'var(--text-muted)';
    itemsTitle.style.marginTop = '4px';
    itemsTitle.textContent = 'Legend Items';
    legCard.appendChild(itemsTitle);

    (el.items || []).forEach((it, idx) => {
      const legRow = document.createElement('div');
      legRow.className = 'legend-row';

      const colInp = document.createElement('input');
      colInp.type = 'color';
      colInp.className = 'prop-color-input';
      colInp.value = norm(it[0]).h;
      colInp.addEventListener('input', x => {
        it[0] = x.target.value;
        renderCanvas();
      });
      colInp.addEventListener('change', () => commit());

      const lblInp = document.createElement('input');
      lblInp.className = 'prop-input';
      lblInp.value = it[1];
      lblInp.addEventListener('input', x => {
        it[1] = x.target.value;
        renderCanvas();
      });
      lblInp.addEventListener('change', () => commit());

      const delBtn = document.createElement('button');
      delBtn.className = 'legend-delete-btn';
      delBtn.textContent = '×';
      delBtn.title = 'Remove item';
      delBtn.addEventListener('click', () => {
        el.items.splice(idx, 1);
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });

      legRow.appendChild(colInp);
      legRow.appendChild(lblInp);
      legRow.appendChild(delBtn);
      legCard.appendChild(legRow);
    });

    const addLegBtn = document.createElement('button');
    addLegBtn.className = 'btn btn-sm';
    addLegBtn.textContent = '+ Add Item';
    addLegBtn.addEventListener('click', () => {
      el.items = el.items || [];
      el.items.push([K.mu, 'New Legend Item']);
      commit();
      renderCanvas();
      renderPropertiesPanel();
    });
    legCard.appendChild(addLegBtn);
    container.appendChild(legCard);
  }

  panel.appendChild(container);
}

/**
 * Initialize property panel event subscriptions
 */
export function initPropertiesPanel() {
  on('panel', renderPropertiesPanel);
  renderPropertiesPanel();
}
