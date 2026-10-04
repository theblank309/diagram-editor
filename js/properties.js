/**
 * properties.js - Dynamic Right Properties Panel / Inspector
 */
import { K, norm, css, lines, MARKER_OPTIONS, DS, COLOR_THEMES, LINE_PRESETS } from './config.js';
import { bounds } from './geometry.js';
import {
  state,
  commit,
  getSelectedElements,
  fitToScreen,
  on,
  emit,
  setTool,
  showToast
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
  state.scene.bg = theme.bg;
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
 * Build color control row with picker, opacity slider, and swatches
 */
function buildColorControl(label, prop, withOpacity = false) {
  const selected = getSelectedElements()[0];
  const val = selected ? selected[prop] || 'none' : 'none';
  const n = norm(val === 'none' ? '#ffffff' : val);
  let alpha = val === 'none' ? 1 : n.a;

  const colorInput = document.createElement('input');
  colorInput.type = 'color';
  colorInput.className = 'prop-color-input';
  colorInput.value = n.h;
  colorInput.addEventListener('input', () => {
    setProp(prop, css(colorInput.value, alpha));
  });
  colorInput.addEventListener('change', () => commit());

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

  const controls = [colorInput, chipsContainer];

  if (prop === 'fill') {
    const noneBtn = document.createElement('button');
    noneBtn.className = 'btn-none-color';
    noneBtn.textContent = 'None';
    noneBtn.addEventListener('click', () => {
      setProp('fill', 'none', true);
      renderPropertiesPanel();
    });
    controls.push(noneBtn);
  }

  if (withOpacity) {
    const range = document.createElement('input');
    range.type = 'range';
    range.className = 'prop-range';
    range.min = '0';
    range.max = '1';
    range.step = '0.02';
    range.value = String(alpha);
    range.title = 'Opacity';
    range.addEventListener('input', e => {
      alpha = +e.target.value;
      setProp(prop, css(colorInput.value, alpha));
    });
    range.addEventListener('change', () => commit());
    controls.push(range);
  }

  return buildRow(label, ...controls);
}

/**
 * Main render function for properties panel
 */
export function renderPropertiesPanel() {
  if (typeof document === 'undefined') return;
  const panel = document.getElementById('sidebar-properties');
  if (!panel) return;

  panel.innerHTML = '';
  const selected = getSelectedElements();

  const container = document.createElement('div');
  container.className = 'inspector-panel';

  // 1. When NO element is selected: show diagram background, recolor palette, and shortcuts
  if (!selected.length) {
    const title = document.createElement('h3');
    title.className = 'inspector-title';
    title.textContent = 'Diagram Settings';
    container.appendChild(title);

    // Canvas Background
    const bgInput = document.createElement('input');
    bgInput.type = 'color';
    bgInput.className = 'prop-color-input';
    bgInput.value = norm(state.scene.bg).h;
    bgInput.addEventListener('input', e => {
      state.scene.bg = e.target.value;
      renderCanvas();
    });
    bgInput.addEventListener('change', () => commit());
    container.appendChild(buildRow('Canvas BG', bgInput));

    // Curated 1-Click Color Themes
    const secThemes = document.createElement('div');
    secThemes.className = 'inspector-section';

    const secThemesTitle = document.createElement('h4');
    secThemesTitle.className = 'inspector-section-heading';
    secThemesTitle.textContent = 'Curated Themes';
    secThemes.appendChild(secThemesTitle);

    const themeGrid = document.createElement('div');
    themeGrid.className = 'theme-presets-grid';

    const activeTheme = getActiveTheme();

    COLOR_THEMES.forEach(t => {
      const card = document.createElement('div');
      const isActive = t.id === activeTheme.id || t.name === activeTheme.name;
      card.className = 'theme-card' + (isActive ? ' active-theme' : '');
      card.title = `Apply ${t.name} Theme`;
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="theme-card-title">${t.name}</span>
          ${isActive ? '<span style="font-size:10px;color:var(--accent-primary);font-weight:700;">✓ Active</span>' : ''}
        </div>
        <div class="theme-card-dots">
          <span class="theme-dot" style="background: ${t.primary};" title="Primary: ${t.primary}"></span>
          <span class="theme-dot" style="background: ${t.secondary};" title="Secondary: ${t.secondary}"></span>
          <span class="theme-dot" style="background: ${t.ink};" title="Ink: ${t.ink}"></span>
          <span class="theme-dot" style="background: ${t.bg};" title="Background: ${t.bg}"></span>
        </div>
      `;
      card.addEventListener('click', () => applyColorTheme(t));
      themeGrid.appendChild(card);
    });

    secThemes.appendChild(themeGrid);
    container.appendChild(secThemes);

    // Global diagram palette recolor section
    const secPalette = document.createElement('div');
    secPalette.className = 'inspector-section';

    const secTitle = document.createElement('h4');
    secTitle.className = 'inspector-section-heading';
    secTitle.textContent = 'Diagram Palette';
    secPalette.appendChild(secTitle);

    const helpPalette = document.createElement('p');
    helpPalette.className = 'inspector-help-text';
    helpPalette.textContent = 'Click a color swatch to replace it globally across the entire diagram:';
    secPalette.appendChild(helpPalette);

    const swatchRow = document.createElement('div');
    swatchRow.className = 'color-chips-row';

    getDiagramPalette().forEach(col => {
      let cur = col;
      const colInput = document.createElement('input');
      colInput.type = 'color';
      colInput.className = 'prop-color-input';
      colInput.value = norm(col).h;
      colInput.title = `Click to change ${col} globally`;
      colInput.addEventListener('input', () => {
        const next = css(colInput.value, norm(col).a);
        recolorDiagram(cur, next);
        cur = next;
        renderCanvas();
      });
      colInput.addEventListener('change', () => {
        commit();
        renderPropertiesPanel();
      });
      swatchRow.appendChild(colInput);
    });

    secPalette.appendChild(swatchRow);
    container.appendChild(secPalette);

    // Actions: Add Legend, Fit
    const actionGroup = document.createElement('div');
    actionGroup.className = 'prop-button-group';

    const btnLegend = document.createElement('button');
    btnLegend.className = 'btn';
    btnLegend.textContent = '+ Add Legend';
    btnLegend.addEventListener('click', () => {
      const b = bounds(state.scene.els) || { x: 40, y: 40, w: 200, h: 100 };
      const newLegend = {
        t: 'legend',
        id: 'e' + Date.now(),
        x: b.x,
        y: b.y + b.h + 40,
        items: [
          ['#2563eb', 'Primary Flow'],
          ['#64748b', 'Internal Flow'],
          ['#10b981', 'Success / Storage']
        ]
      };
      state.scene.els.push(newLegend);
      state.selectedIds = new Set([newLegend.id]);
      commit();
      renderCanvas();
      renderPropertiesPanel();
    });

    const btnFit = document.createElement('button');
    btnFit.className = 'btn';
    btnFit.textContent = 'Fit to Screen';
    btnFit.addEventListener('click', fitToScreen);

    actionGroup.appendChild(btnLegend);
    actionGroup.appendChild(btnFit);
    container.appendChild(actionGroup);

    // Keyboard Shortcuts Cheat Sheet
    const shortcutsSection = document.createElement('div');
    shortcutsSection.className = 'inspector-section';

    const scHeading = document.createElement('h4');
    scHeading.className = 'inspector-section-heading';
    scHeading.textContent = 'Shortcuts';
    shortcutsSection.appendChild(scHeading);

    const scList = document.createElement('div');
    scList.className = 'keyboard-shortcuts-list';
    [
      ['Select tool', 'V'],
      ['Connector tool', 'L'],
      ['Text note', 'T'],
      ['Zone boundary', 'Z'],
      ['Pan canvas', 'Space + Drag'],
      ['Zoom', 'Ctrl + Wheel'],
      ['Undo / Redo', 'Ctrl+Z / Y'],
      ['Duplicate', 'Ctrl + D'],
      ['Delete', 'Del / Backspace'],
      ['Layer up / down', '] / [']
    ].forEach(([name, key]) => {
      const item = document.createElement('div');
      item.className = 'shortcut-item';
      item.innerHTML = `<span>${name}</span><span class="kbd">${key}</span>`;
      scList.appendChild(item);
    });

    shortcutsSection.appendChild(scList);
    container.appendChild(shortcutsSection);

    panel.appendChild(container);
    return;
  }

  // 2. When ONE or MORE elements are selected
  const el = selected[0];
  const isLine = el.t === 'line';

  const title = document.createElement('h3');
  title.className = 'inspector-title';
  title.textContent = selected.length > 1
    ? `${selected.length} items selected`
    : ({
        box: 'Shape Properties',
        table: 'Table / Entity',
        life: 'Sequence Lifeline',
        text: 'Text Label',
        line: 'Connector Line',
        legend: 'Legend Key'
      })[el.t] || 'Properties';
  container.appendChild(title);

  // 1-Click Connect Button when exactly 2 components are selected
  if (selected.length === 2 && selected.every(e => e.t !== 'line')) {
    const connBtn = document.createElement('button');
    connBtn.className = 'btn btn-primary';
    connBtn.style.width = '100%';
    connBtn.style.marginBottom = '12px';
    connBtn.textContent = '⚡ Connect Selected (L)';
    connBtn.title = 'Automatically connect these two components with a connector line';
    connBtn.addEventListener('click', () => {
      connectElements(selected[0].id, selected[1].id);
    });
    container.appendChild(connBtn);
  }

  // Alignment & Distribution Toolbar for multi-selection
  if (selected.length > 1) {
    const alignSec = document.createElement('div');
    alignSec.className = 'inspector-section';

    const alignHeading = document.createElement('h4');
    alignHeading.className = 'inspector-section-heading';
    alignHeading.textContent = 'Align & Distribute';
    alignSec.appendChild(alignHeading);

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

    alignSec.appendChild(alignToolbar);
    container.appendChild(alignSec);
  }

  // Stroke color
  container.appendChild(buildColorControl('Stroke', 'stroke'));

  // Fill color (for non-lines)
  if (!isLine && el.t !== 'text') {
    container.appendChild(buildColorControl('Fill', 'fill', true));
  }

  // Text color & Font size
  if (el.t !== 'line') {
    container.appendChild(buildColorControl('Text Color', 'tc'));

    const fsInput = document.createElement('input');
    fsInput.type = 'number';
    fsInput.className = 'prop-input';
    fsInput.min = '6';
    fsInput.max = '72';
    fsInput.value = String(el.fs || 12);
    fsInput.addEventListener('input', e => setProp('fs', +e.target.value));
    fsInput.addEventListener('change', () => commit());
    container.appendChild(buildRow('Font Size', fsInput));
  }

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
  container.appendChild(buildRow('Line Width', swRange));

  // Stroke dash style
  const dashSelect = document.createElement('select');
  dashSelect.className = 'prop-select';
  [
    ['', 'Solid'],
    ['4 3', 'Dashed (4 3 - Architectural)'],
    ['dashed', 'Dashed (6 4)'],
    ['dotted', 'Dotted (2 4)'],
    ['12 6', 'Long-dashed (12 6)']
  ].forEach(([val, label]) => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = label;
    if (el.dash === val) opt.selected = true;
    dashSelect.appendChild(opt);
  });
  dashSelect.addEventListener('change', e => setProp('dash', e.target.value, true));
  container.appendChild(buildRow('Line Style', dashSelect));

  // Shape Type (for boxes)
  if (el.t === 'box') {
    const shapeSelect = document.createElement('select');
    shapeSelect.className = 'prop-select';
    [
      // AWS & Architecture Specific Shapes (with dedicated icon badges)
      ['lambda-box', 'AWS Lambda (λ)'],
      ['agentcore-box', 'Bedrock AgentCore'],
      ['ai-box', 'Amazon Bedrock (LLM)'],
      ['gateway-box', 'Amazon API Gateway'],
      ['cloudfront-box', 'CloudFront (CDN)'],
      ['ecs-box', 'Amazon ECS Container'],
      ['eks-box', 'Amazon EKS (K8s)'],
      ['stepfunc-box', 'AWS Step Functions'],
      ['ec2-box', 'Amazon EC2 Instance'],
      ['alb-box', 'Application Load Balancer'],
      ['nat-box', 'NAT Gateway'],
      ['dns-box', 'Amazon Route 53 (DNS)'],
      ['dynamo-box', 'DynamoDB Table'],
      ['rds-box', 'Aurora / RDS Database'],
      ['cache-box', 'ElastiCache Redis'],
      ['warehouse-box', 'Amazon Redshift / Athena'],
      ['search-box', 'OpenSearch Service'],
      ['sns-box', 'Amazon SNS Topic'],
      ['eventbridge-box', 'EventBridge Bus / SNS'],
      ['stream-box', 'Kinesis / MSK Stream'],
      ['appsync-box', 'AWS AppSync (GraphQL)'],
      ['sagemaker-box', 'Amazon SageMaker (ML)'],
      ['etl-box', 'AWS Glue ETL Pipeline'],
      ['kms-box', 'AWS KMS Encryption'],
      ['waf-box', 'AWS WAF Shield'],
      ['auth-box', 'Cognito / IAM Auth'],
      ['ssm-box', 'Systems Manager / Secrets'],
      ['cicd-box', 'CodePipeline / CI/CD'],
      ['cloudwatch-box', 'Amazon CloudWatch'],
      ['external-box', 'External 3rd-Party API'],

      // Geometric Silhouettes
      ['rect', 'Rectangle'],
      ['round', 'Rounded Pill / Capsule'],
      ['ellipse', 'Oval / Ellipse'],
      ['diamond', 'Diamond'],
      ['parallelogram', 'Parallelogram (I/O)'],
      ['document', 'Document'],
      ['subroutine', 'Subroutine'],
      ['cyl', 'Database Cylinder'],
      ['queue', 'Queue / FIFO slots'],
      ['storage', 'Object Storage Bucket'],
      ['client', 'Client / Browser Display'],
      ['zone', 'Zone / VPC Boundary'],

      // Modeling standards
      ['weak-entity', 'Weak Entity (Double)'],
      ['weak-rel', 'Weak Relationship (Double)'],
      ['multivalued-attr', 'Multivalued Attribute'],
      ['milestone', 'Milestone Checkpoint'],
      ['phase', 'Phase Bar'],
      ['event-pin', 'Event Pin'],
      ['service-box', 'Microservice Card'],
      ['c4-person', 'C4 Person'],
      ['c4-system', 'C4 Software System'],
      ['c4-external', 'C4 External System'],
      ['c4-container', 'C4 Container'],
      ['bpmn-start', 'BPMN Start Event'],
      ['bpmn-intermediate', 'BPMN Intermediate Event'],
      ['bpmn-end', 'BPMN End Event'],
      ['bpmn-user-task', 'BPMN User Task'],
      ['bpmn-service-task', 'BPMN Service Task'],
      ['bpmn-gateway-xor', 'BPMN Gateway (XOR)'],
      ['bpmn-gateway-and', 'BPMN Gateway (AND)'],
      ['package', 'UML Package'],
      ['callout', 'Note / Callout']
    ].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if (el.shape === val) opt.selected = true;
      shapeSelect.appendChild(opt);
    });
    shapeSelect.addEventListener('change', e => {
      setProp('shape', e.target.value, true);
      renderPropertiesPanel();
    });
    container.appendChild(buildRow('Shape', shapeSelect));
  }

  // Line Connector Specifics
  if (isLine) {
    // 1-Click Line Style Presets
    const presetsSec = document.createElement('div');
    presetsSec.className = 'line-presets-container';
    presetsSec.style.marginBottom = '12px';
    presetsSec.style.padding = '8px';
    presetsSec.style.borderRadius = '6px';
    presetsSec.style.background = 'rgba(0, 0, 0, 0.02)';
    presetsSec.style.border = '1px solid rgba(0, 0, 0, 0.06)';

    const presetsHeading = document.createElement('div');
    presetsHeading.style.fontSize = '11px';
    presetsHeading.style.fontWeight = '600';
    presetsHeading.style.marginBottom = '6px';
    presetsHeading.style.color = 'var(--text-muted, #5a5a5a)';
    presetsHeading.textContent = '⚡ 1-Click Line Presets';
    presetsSec.appendChild(presetsHeading);

    const presetsGrid = document.createElement('div');
    presetsGrid.style.display = 'grid';
    presetsGrid.style.gridTemplateColumns = '1fr 1fr';
    presetsGrid.style.gap = '6px';

    LINE_PRESETS.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'btn';
      btn.style.fontSize = '11px';
      btn.style.padding = '4px 6px';
      btn.style.textAlign = 'left';
      btn.style.whiteSpace = 'nowrap';
      btn.style.overflow = 'hidden';
      btn.style.textOverflow = 'ellipsis';
      btn.textContent = p.name;
      btn.title = `Apply ${p.name} preset (${p.stroke}, ${p.dash || 'solid'}, ${p.route})`;
      btn.addEventListener('click', () => {
        el.stroke = p.stroke;
        el.sw = p.sw;
        el.dash = p.dash;
        el.h1 = p.h1;
        el.h2 = p.h2;
        el.route = p.route;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      presetsGrid.appendChild(btn);
    });
    presetsSec.appendChild(presetsGrid);
    container.appendChild(presetsSec);

    // Streamlined distinct line routing options
    const routeSelect = document.createElement('select');
    routeSelect.className = 'prop-select';
    [
      ['elbow', 'Orthogonal (Filleted) — Canonical'],
      ['step', 'Orthogonal (Sharp 90°)'],
      ['curve', 'Curved Bézier Spline'],
      ['straight', 'Straight Line / Polyline']
    ].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if (el.route === val || (val === 'straight' && el.route === 'poly') || (val === 'curve' && el.route === 'arc')) {
        opt.selected = true;
      }
      routeSelect.appendChild(opt);
    });
    routeSelect.addEventListener('change', e => {
      el.route = e.target.value;
      commit();
      renderCanvas();
    });
    container.appendChild(buildRow('Routing', routeSelect));

    // Line Waypoints & Points Management Section
    const wpSec = document.createElement('div');
    wpSec.className = 'line-waypoints-container';
    wpSec.style.margin = '10px 0';
    wpSec.style.padding = '8px';
    wpSec.style.borderRadius = '6px';
    wpSec.style.background = 'rgba(0, 0, 0, 0.02)';
    wpSec.style.border = '1px solid rgba(0, 0, 0, 0.06)';

    const wpTitle = document.createElement('div');
    wpTitle.style.display = 'flex';
    wpTitle.style.justifyContent = 'space-between';
    wpTitle.style.alignItems = 'center';
    wpTitle.style.marginBottom = '6px';

    const wpLabel = document.createElement('span');
    wpLabel.style.fontSize = '11px';
    wpLabel.style.fontWeight = '600';
    wpLabel.style.color = 'var(--text-muted, #5a5a5a)';
    const customCount = el.p && el.p.length > 2 ? el.p.length - 2 : 0;
    wpLabel.textContent = `Waypoints: ${customCount ? `${customCount} custom point(s)` : 'Automatic route'}`;
    wpTitle.appendChild(wpLabel);
    wpSec.appendChild(wpTitle);

    const wpBtnRow = document.createElement('div');
    wpBtnRow.style.display = 'flex';
    wpBtnRow.style.gap = '6px';

    const btnAddWp = document.createElement('button');
    btnAddWp.className = 'btn';
    btnAddWp.style.flex = '1';
    btnAddWp.style.fontSize = '11px';
    btnAddWp.style.padding = '5px 8px';
    btnAddWp.textContent = '+ Add Waypoint';
    btnAddWp.title = 'Add an adjustable point to bend or shape this line';
    btnAddWp.addEventListener('click', () => {
      const R = route(el, getElement);
      const q = R.pts;
      if (!el.p || el.p.length <= 2) {
        el.p = q.map(pt => [Math.round(pt[0]), Math.round(pt[1])]);
      }
      const midIdx = Math.floor(el.p.length / 2);
      const p1 = el.p[midIdx - 1];
      const p2 = el.p[midIdx];
      const newPt = [Math.round((p1[0] + p2[0]) / 2), Math.round((p1[1] + p2[1]) / 2)];
      el.p.splice(midIdx, 0, newPt);
      commit();
      renderCanvas();
      renderPropertiesPanel();
      showToast('Waypoint added at center. Drag it to adjust!');
    });
    wpBtnRow.appendChild(btnAddWp);

    if (customCount > 0) {
      const btnResetWp = document.createElement('button');
      btnResetWp.className = 'btn';
      btnResetWp.style.fontSize = '11px';
      btnResetWp.style.padding = '5px 8px';
      btnResetWp.textContent = 'Reset to Auto';
      btnResetWp.title = 'Clear custom points and reset to clean automatic routing';
      btnResetWp.addEventListener('click', () => {
        const R = route(el, getElement);
        const q = R.pts;
        el.p = [q[0], q[q.length - 1]];
        commit();
        renderCanvas();
        renderPropertiesPanel();
        showToast('Reset to automatic routing');
      });
      wpBtnRow.appendChild(btnResetWp);
    }

    wpSec.appendChild(wpBtnRow);
    container.appendChild(wpSec);

    // Connection Middle Anchor Ports (Start & End)
    const portOptions = [
      ['auto', 'Auto (Optimal Middle)'],
      ['top', 'Top Middle Point'],
      ['right', 'Right Middle Point'],
      ['bottom', 'Bottom Middle Point'],
      ['left', 'Left Middle Point']
    ];

    const aPortSelect = document.createElement('select');
    aPortSelect.className = 'prop-select';
    portOptions.forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if ((el.aPort || 'auto') === val) opt.selected = true;
      aPortSelect.appendChild(opt);
    });
    aPortSelect.addEventListener('change', e => {
      el.aPort = e.target.value;
      commit();
      renderCanvas();
    });
    container.appendChild(buildRow('Start Port', aPortSelect));

    const bPortSelect = document.createElement('select');
    bPortSelect.className = 'prop-select';
    portOptions.forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if ((el.bPort || 'auto') === val) opt.selected = true;
      bPortSelect.appendChild(opt);
    });
    bPortSelect.addEventListener('change', e => {
      el.bPort = e.target.value;
      commit();
      renderCanvas();
    });
    container.appendChild(buildRow('End Port', bPortSelect));

    // Start Marker (h1)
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
    container.appendChild(buildRow('Start Arrow', h1Select));

    // End Marker (h2)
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
    container.appendChild(buildRow('End Arrow', h2Select));

    // Line Label, Typography & Move Controls
    const labelSec = document.createElement('div');
    labelSec.className = 'line-label-section';
    labelSec.style.margin = '10px 0';
    labelSec.style.padding = '8px';
    labelSec.style.borderRadius = '6px';
    labelSec.style.background = 'rgba(0, 0, 0, 0.02)';
    labelSec.style.border = '1px solid rgba(0, 0, 0, 0.06)';

    const labelSecHeading = document.createElement('div');
    labelSecHeading.style.fontSize = '11px';
    labelSecHeading.style.fontWeight = '600';
    labelSecHeading.style.color = 'var(--text-muted, #5a5a5a)';
    labelSecHeading.style.marginBottom = '6px';
    labelSecHeading.textContent = 'Line Label & Position';
    labelSec.appendChild(labelSecHeading);

    // 1. Label Text Input
    const labelInput = document.createElement('input');
    labelInput.className = 'prop-input';
    labelInput.placeholder = 'e.g. POST /order, OIDC login...';
    labelInput.value = el.label || '';
    labelInput.addEventListener('input', e => {
      el.label = e.target.value;
      renderCanvas();
    });
    labelInput.addEventListener('change', () => commit());
    labelSec.appendChild(buildRow('Label Text', labelInput));

    // 2. Font Size (increase / decrease size)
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
    labelSec.appendChild(buildRow('Font Size', fsInput));

    // 3. Move Text Along Line (5% to 95%)
    const posWrapper = document.createElement('div');
    posWrapper.style.display = 'flex';
    posWrapper.style.alignItems = 'center';
    posWrapper.style.gap = '6px';
    posWrapper.style.width = '100%';

    const posRange = document.createElement('input');
    posRange.type = 'range';
    posRange.className = 'prop-range';
    posRange.style.flex = '1';
    posRange.min = '5';
    posRange.max = '95';
    posRange.step = '1';
    const curRatio = el.lpRatio != null ? Math.round(el.lpRatio * 100) : 50;
    posRange.value = String(curRatio);

    const posVal = document.createElement('span');
    posVal.style.fontSize = '10px';
    posVal.style.minWidth = '30px';
    posVal.textContent = `${curRatio}%`;

    const btnResetPos = document.createElement('button');
    btnResetPos.className = 'btn btn-sm';
    btnResetPos.textContent = 'Center';
    btnResetPos.title = 'Reset text position to center';
    btnResetPos.addEventListener('click', () => {
      el.lpRatio = 0.5;
      posRange.value = '50';
      posVal.textContent = '50%';
      commit();
      renderCanvas();
    });

    posRange.addEventListener('input', e => {
      el.lpRatio = +e.target.value / 100;
      posVal.textContent = `${e.target.value}%`;
      renderCanvas();
    });
    posRange.addEventListener('change', () => commit());

    posWrapper.appendChild(posRange);
    posWrapper.appendChild(posVal);
    posWrapper.appendChild(btnResetPos);
    labelSec.appendChild(buildRow('Along Line', posWrapper));

    // 4. Custom Offset (move text off / inside line)
    const offsetWrapper = document.createElement('div');
    offsetWrapper.style.display = 'flex';
    offsetWrapper.style.gap = '6px';
    offsetWrapper.style.alignItems = 'center';
    offsetWrapper.style.width = '100%';

    const lxInput = document.createElement('input');
    lxInput.type = 'number';
    lxInput.className = 'prop-input';
    lxInput.style.flex = '1';
    lxInput.placeholder = 'dX';
    lxInput.title = 'Horizontal offset';
    lxInput.value = String(el.lx || 0);
    lxInput.addEventListener('input', e => {
      el.lx = +e.target.value;
      renderCanvas();
    });
    lxInput.addEventListener('change', () => commit());

    const lyInput = document.createElement('input');
    lyInput.type = 'number';
    lyInput.className = 'prop-input';
    lyInput.style.flex = '1';
    lyInput.placeholder = 'dY';
    lyInput.title = 'Vertical offset';
    lyInput.value = String(el.ly || 0);
    lyInput.addEventListener('input', e => {
      el.ly = +e.target.value;
      renderCanvas();
    });
    lyInput.addEventListener('change', () => commit());

    const btnResetOffset = document.createElement('button');
    btnResetOffset.className = 'btn btn-sm';
    btnResetOffset.textContent = 'Reset';
    btnResetOffset.title = 'Reset offset to (0, 0)';
    btnResetOffset.addEventListener('click', () => {
      el.lx = 0;
      el.ly = 0;
      lxInput.value = '0';
      lyInput.value = '0';
      commit();
      renderCanvas();
    });

    offsetWrapper.appendChild(lxInput);
    offsetWrapper.appendChild(lyInput);
    offsetWrapper.appendChild(btnResetOffset);
    labelSec.appendChild(buildRow('Offset (X, Y)', offsetWrapper));

    container.appendChild(labelSec);
  }

  // Text alignment & font (for text nodes)
  if (el.t === 'text') {
    const alignSelect = document.createElement('select');
    alignSelect.className = 'prop-select';
    [
      ['start', 'Left'],
      ['middle', 'Center'],
      ['end', 'Right']
    ].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      if (el.anchor === val) opt.selected = true;
      alignSelect.appendChild(opt);
    });
    alignSelect.addEventListener('change', e => setProp('anchor', e.target.value, true));
    container.appendChild(buildRow('Align', alignSelect));
  }

  // Legend Items editor
  if (el.t === 'legend') {
    const legendSec = document.createElement('div');
    legendSec.className = 'inspector-section';

    const legTitle = document.createElement('h4');
    legTitle.className = 'inspector-section-heading';
    legTitle.textContent = 'Legend Items';
    legendSec.appendChild(legTitle);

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
      legendSec.appendChild(legRow);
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
    legendSec.appendChild(addLegBtn);
    container.appendChild(legendSec);
  }

  // Action Buttons: Edit text, Reverse (for line), Bring to Front, Send to Back, Duplicate, Delete
  const actionGroup = document.createElement('div');
  actionGroup.className = 'prop-button-group';

  if (!isLine || el.label) {
    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.textContent = 'Edit Text';
    editBtn.addEventListener('click', () => openInlineEditor(el));
    actionGroup.appendChild(editBtn);
  }

  if (!isLine) {
    const connBtn = document.createElement('button');
    connBtn.className = 'btn';
    connBtn.textContent = '🔗 Connect';
    connBtn.title = 'Click to connect to another component';
    connBtn.addEventListener('click', () => {
      state.connectSourceId = el.id;
      state.connectHoverShape = null;
      setTool('line');
      showToast('Click target component to connect');
      renderCanvas();
    });
    actionGroup.appendChild(connBtn);
  }

  if (isLine) {
    const revBtn = document.createElement('button');
    revBtn.className = 'btn';
    revBtn.textContent = 'Reverse';
    revBtn.addEventListener('click', () => {
      [el.a, el.b] = [el.b, el.a];
      [el.h1, el.h2] = [el.h2, el.h1];
      el.p.reverse();
      if (el.mid != null) el.mid = 1 - el.mid;
      commit();
      renderCanvas();
    });
    actionGroup.appendChild(revBtn);
  }

  const dupBtn = document.createElement('button');
  dupBtn.className = 'btn';
  dupBtn.textContent = 'Duplicate';
  dupBtn.addEventListener('click', duplicateSelected);
  actionGroup.appendChild(dupBtn);

  const frontBtn = document.createElement('button');
  frontBtn.className = 'btn';
  frontBtn.textContent = 'Front';
  frontBtn.addEventListener('click', () => changeZOrder(true));
  actionGroup.appendChild(frontBtn);

  const backBtn = document.createElement('button');
  backBtn.className = 'btn';
  backBtn.textContent = 'Back';
  backBtn.addEventListener('click', () => changeZOrder(false));
  actionGroup.appendChild(backBtn);

  const delBtn = document.createElement('button');
  delBtn.className = 'btn btn-danger-soft';
  delBtn.textContent = 'Delete';
  delBtn.addEventListener('click', deleteSelected);
  actionGroup.appendChild(delBtn);

  container.appendChild(actionGroup);

  panel.appendChild(container);
}

/**
 * Initialize property panel event subscriptions
 */
export function initPropertiesPanel() {
  on('panel', renderPropertiesPanel);
  renderPropertiesPanel();
}
