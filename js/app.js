/**
 * app.js - Main Application Entry Point & Keyboard Shortcuts Handler
 */
import {
  state,
  undo,
  redo,
  fitToScreen,
  zoomCanvas,
  setTool,
  loadScene,
  showToast,
  commit,
  on,
  emit,
  getSelectedElements,
  setEditorMode
} from './state.js';
import {
  initCanvasEvents,
  renderCanvas,
  duplicateSelected,
  deleteSelected,
  changeZOrder,
  connectElements
} from './canvas.js';
import { initPalette, switchDiagramType } from './palette.js';
import { initPropertiesPanel, applyColorTheme, getActiveTheme } from './properties.js';
import { TEMPLATES } from './templates.js';
import { FONT_OPTIONS, getFontConfig } from './config.js';
import {
  exportJSON,
  exportSVG,
  exportPNG,
  exportHTML,
  importDiagramFromText
} from './export.js';

/**
 * Initialize application
 */
export function initApp() {
  // 0. Restore theme preference FIRST so all components start in the correct theme
  const savedTheme = localStorage.getItem('diagram_editor_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeToggleIcon(savedTheme);
  const isDark = savedTheme === 'dark';
  const initialBg = isDark ? '#12151c' : '#faf9f7';

  // 1. Initialize canvas events & renderer
  initCanvasEvents();
  on('render', renderCanvas);

  // 2. Initialize palette & dropdown
  initPalette();

  // 3. Initialize right properties inspector
  initPropertiesPanel();

  // 4. Bind Topbar controls
  bindTopbarControls();

  // 5. Bind Global Keyboard Shortcuts
  bindKeyboardShortcuts();

  // 6. Bind Floating Controls
  bindFloatingControls();

  // 7. Bind Collapsible Sidebars & Mode Toggle
  bindCollapsibleSidebar();
  bindCollapsibleProperties();
  bindMobileDrawers();
  bindModeToggle();

  // 8. Load default starter diagram with theme-appropriate background
  loadScene({
    bg: initialBg,
    theme: isDark ? 'slate-dark' : 'red-focus',
    els: TEMPLATES.Architecture()
  });

  // Force synchronous initial canvas render and panel sync
  renderCanvas();
  emit('panel');

  // Mark app as loaded
  window.__diagramStudioLoaded = true;
}

/**
 * Bind Topbar actions
 */
function bindTopbarControls() {
  // App Brand Logo (Fit diagram to screen on click)
  const appBrand = document.querySelector('.app-brand');
  if (appBrand) {
    appBrand.addEventListener('click', () => {
      fitToScreen();
      showToast('Diagram fit to view');
    });
    appBrand.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fitToScreen();
      }
    });
  }

  // Diagram Title Input & Edit Pencil Icon
  const titleContainer = document.querySelector('.diagram-title-container');
  const titleInput = document.getElementById('diagram-title-input');
  if (titleContainer && titleInput) {
    titleContainer.addEventListener('click', e => {
      if (e.target !== titleInput) {
        titleInput.focus();
        titleInput.select();
      }
    });
  }
  if (titleInput) {
    titleInput.addEventListener('input', e => {
      state.diagramTitle = e.target.value || 'Untitled Diagram';
    });
    titleInput.addEventListener('blur', () => {
      if (!titleInput.value.trim()) {
        titleInput.value = 'Untitled Diagram';
        state.diagramTitle = 'Untitled Diagram';
      }
    });
    titleInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        titleInput.blur();
      }
    });
  }

  // New canvas button (with automatic boundary line)
  const btnNew = document.getElementById('btn-new-diagram');
  if (btnNew) {
    btnNew.addEventListener('click', () => {
      const isDarkNow = document.documentElement.getAttribute('data-theme') === 'dark';
      loadScene({
        bg: isDarkNow ? '#12151c' : '#f8fafc',
        theme: 'modern-blue',
        title: 'Untitled Diagram',
        els: [],
        frame: {
          enabled: true,
          x: 40,
          y: 40,
          w: 960,
          h: 640
        }
      });
      showToast('Created new diagram with automatic boundary');
    });
  }

  // Open file button
  const btnOpen = document.getElementById('btn-open-file');
  const fileInput = document.getElementById('file-input-hidden');
  if (btnOpen && fileInput) {
    btnOpen.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (file) {
        file.text().then(importDiagramFromText);
      }
      fileInput.value = '';
    });
  }

  // Drag and drop file onto window
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('drop', e => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      file.text().then(importDiagramFromText);
    }
  });

  // Export dropdown menu
  const exportDropdown = document.getElementById('export-dropdown-wrapper');
  const btnExportToggle = document.getElementById('btn-export-toggle');
  if (exportDropdown && btnExportToggle) {
    btnExportToggle.addEventListener('click', e => {
      e.stopPropagation();
      exportDropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => {
      exportDropdown.classList.remove('open');
    });
  }

  // Export actions
  const btnExportJSON = document.getElementById('btn-export-json');
  const btnExportSVG = document.getElementById('btn-export-svg');
  const btnExportPNG = document.getElementById('btn-export-png');
  const btnExportHTML = document.getElementById('btn-export-html');

  if (btnExportJSON) btnExportJSON.addEventListener('click', exportJSON);
  if (btnExportSVG) btnExportSVG.addEventListener('click', exportSVG);
  if (btnExportPNG) btnExportPNG.addEventListener('click', () => exportPNG(2));
  if (btnExportHTML) btnExportHTML.addEventListener('click', exportHTML);

  // Header Diagram Font Selector
  const fontSelect = document.getElementById('header-font-select');
  if (fontSelect) {
    FONT_OPTIONS.forEach(f => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.name;
      opt.style.fontFamily = f.f1;
      fontSelect.appendChild(opt);
    });

    const activeFont = getFontConfig(state.scene.font);
    fontSelect.value = activeFont.id;

    fontSelect.addEventListener('change', e => {
      state.scene.font = e.target.value;
      commit();
      renderCanvas();
      const cfg = getFontConfig(e.target.value);
      showToast(`Font changed to "${cfg.name}"`);
    });

    on('render', () => {
      if (state.scene && state.scene.font && fontSelect.value !== state.scene.font) {
        fontSelect.value = state.scene.font;
      }
    });
  }

    // Dark / Light Theme Toggle Button
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    if (btnThemeToggle) {
      btnThemeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('diagram_editor_theme', newTheme);
        updateThemeToggleIcon(newTheme);

        // Smoothly adapt canvas background between light and dark default backgrounds
        if (newTheme === 'dark') {
          if (!state.scene.bg || state.scene.bg === '#faf9f7' || state.scene.bg === '#fafbfc' || state.scene.bg === '#ffffff' || state.scene.bg === '#f8fafc' || state.scene.bg === '#f4f3f0') {
            state.scene.bg = '#12151c';
          }
        } else {
          if (!state.scene.bg || state.scene.bg === '#12151c' || state.scene.bg === '#15171e' || state.scene.bg === '#18181b') {
            state.scene.bg = '#faf9f7';
          }
        }

        renderCanvas();
        emit('render');
        emit('panel');
      });
    }
}

/**
 * Bind Mobile Drawer Navigation for Shapes Palette and Properties Inspector
 */
function bindMobileDrawers() {
  const btnPalToggle = document.getElementById('btn-mobile-palette-toggle');
  const btnPropsToggle = document.getElementById('btn-mobile-props-toggle');
  const palette = document.getElementById('sidebar-palette');
  const properties = document.getElementById('sidebar-properties');
  const backdrop = document.getElementById('drawer-backdrop');

  function closeDrawers() {
    if (palette) palette.classList.remove('drawer-open');
    if (properties) properties.classList.remove('drawer-open');
    if (backdrop) backdrop.classList.remove('active');
  }

  function openPalette() {
    if (properties) properties.classList.remove('drawer-open');
    if (palette) palette.classList.add('drawer-open');
    if (backdrop) backdrop.classList.add('active');
  }

  function openProperties() {
    if (palette) palette.classList.remove('drawer-open');
    if (properties) properties.classList.add('drawer-open');
    if (backdrop) backdrop.classList.add('active');
  }

  if (btnPalToggle) {
    btnPalToggle.addEventListener('click', e => {
      e.stopPropagation();
      if (window.innerWidth <= 860) {
        if (palette && palette.classList.contains('drawer-open')) {
          closeDrawers();
        } else {
          openPalette();
        }
      } else {
        const sidebar = document.getElementById('sidebar-palette');
        if (sidebar) {
          const isCollapsed = sidebar.classList.contains('collapsed');
          sidebar.classList.toggle('collapsed', !isCollapsed);
          localStorage.setItem('diagram_sidebar_collapsed', !isCollapsed ? '1' : '0');
          setTimeout(() => renderCanvas(), 240);
        }
      }
    });
  }

  if (btnPropsToggle) {
    btnPropsToggle.addEventListener('click', e => {
      e.stopPropagation();
      if (window.innerWidth <= 860) {
        if (properties && properties.classList.contains('drawer-open')) {
          closeDrawers();
        } else {
          openProperties();
        }
      } else {
        const propsSidebar = document.getElementById('sidebar-properties');
        if (propsSidebar) {
          const isCollapsed = propsSidebar.classList.contains('collapsed');
          setPropsCollapsed(!isCollapsed);
        }
      }
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeDrawers);
  }

  // Also close drawer when clicking a palette component card on mobile so canvas is immediately visible
  if (palette) {
    palette.addEventListener('click', e => {
      if (window.innerWidth <= 860 && e.target.closest('.component-card')) {
        closeDrawers();
      }
    });
  }

  // Close with Escape key
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawers();
  });
}

/**
 * Bind Collapsible Sidebar (with state persistence)
 */
function bindCollapsibleSidebar() {
  const sidebar = document.getElementById('sidebar-palette');
  const btnCollapse = document.getElementById('btn-collapse-sidebar');
  const btnExpand = document.getElementById('btn-expand-sidebar');

  function setSidebarCollapsed(collapse) {
    if (!sidebar) return;
    sidebar.classList.toggle('collapsed', collapse);
    localStorage.setItem('diagram_sidebar_collapsed', collapse ? '1' : '0');
    setTimeout(() => {
      renderCanvas();
    }, 240);
  }

  if (btnCollapse) {
    btnCollapse.addEventListener('click', () => setSidebarCollapsed(true));
  }
  if (btnExpand) {
    btnExpand.addEventListener('click', () => setSidebarCollapsed(false));
  }

  // Restore saved collapse preference
  if (localStorage.getItem('diagram_sidebar_collapsed') === '1') {
    setSidebarCollapsed(true);
  }
}

/**
 * Bind Edit Mode vs Pan Mode Switcher
 */
function bindModeToggle() {
  const btnEdit = document.getElementById('btn-mode-edit');
  const btnPan = document.getElementById('btn-mode-pan');
  if (btnEdit) {
    btnEdit.addEventListener('click', () => {
      setEditorMode('edit');
      showToast('Switched to Edit Mode');
    });
  }
  if (btnPan) {
    btnPan.addEventListener('click', () => {
      setEditorMode('pan');
      showToast('Switched to Pan Mode — drag canvas to move across, wheel to zoom');
    });
  }
}

/**
 * Set and sync right properties sidebar collapsed state
 */
export function setPropsCollapsed(collapse) {
  const propsSidebar = document.getElementById('sidebar-properties');
  const btnExpand = document.getElementById('btn-expand-props');
  const workspace = document.getElementById('workspace');

  if (propsSidebar) {
    propsSidebar.classList.toggle('collapsed', collapse);
  }
  document.body.classList.toggle('props-collapsed', collapse);
  if (workspace) {
    workspace.classList.toggle('props-collapsed', collapse);
  }
  if (btnExpand) {
    btnExpand.style.display = collapse ? 'inline-flex' : 'none';
  }
  localStorage.setItem('diagram_props_collapsed', collapse ? '1' : '0');
  setTimeout(() => {
    renderCanvas();
  }, 240);
}
if (typeof window !== 'undefined') {
  window.setPropsCollapsed = setPropsCollapsed;
}

/**
 * Bind Collapsible Properties Inspector (Right Sidebar)
 */
function bindCollapsibleProperties() {
  const btnExpand = document.getElementById('btn-expand-props');

  if (btnExpand) {
    btnExpand.addEventListener('click', () => setPropsCollapsed(false));
  }

  // Restore saved collapse preference
  if (localStorage.getItem('diagram_props_collapsed') === '1') {
    setPropsCollapsed(true);
  } else {
    if (btnExpand) btnExpand.style.display = 'none';
  }
}

/**
 * Update theme toggle button icon
 */
function updateThemeToggleIcon(theme) {
  const btn = document.getElementById('btn-theme-toggle');
  if (!btn) return;
  if (theme === 'dark') {
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    btn.title = 'Switch to Light Mode';
  } else {
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.title = 'Switch to Dark Mode';
  }
}

/**
 * Bind floating bottom toolbar
 */
function bindFloatingControls() {
  const btnUndo = document.getElementById('btn-undo');
  const btnRedo = document.getElementById('btn-redo');
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnFit = document.getElementById('btn-zoom-fit');

  if (btnUndo) btnUndo.addEventListener('click', undo);
  if (btnRedo) btnRedo.addEventListener('click', redo);
  if (btnZoomIn) btnZoomIn.addEventListener('click', () => zoomCanvas(1.2));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => zoomCanvas(1 / 1.2));
  if (btnFit) btnFit.addEventListener('click', fitToScreen);
}

/**
 * Bind global keyboard shortcuts
 */
function bindKeyboardShortcuts() {
  window.addEventListener('keydown', e => {
    // Don't intercept when user is typing in an input, textarea, or select
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;

    const isCtrlOrMeta = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();

    // Space for panning
    if (key === ' ') {
      state.spacePressed = true;
      e.preventDefault();
      return;
    }

    // Undo / Redo
    if (isCtrlOrMeta && key === 'z') {
      e.preventDefault();
      if (e.shiftKey) {
        redo();
      } else {
        undo();
      }
      return;
    }

    if (isCtrlOrMeta && key === 'y') {
      e.preventDefault();
      redo();
      return;
    }

    // Duplicate
    if (isCtrlOrMeta && key === 'd') {
      e.preventDefault();
      duplicateSelected();
      return;
    }

    // Select All
    if (isCtrlOrMeta && key === 'a') {
      e.preventDefault();
      state.selectedIds = new Set(state.scene.els.map(el => el.id));
      renderCanvas();
      emit('panel');
      return;
    }

    // Delete
    if (key === 'delete' || key === 'backspace') {
      e.preventDefault();
      deleteSelected();
      return;
    }

    // Escape
    if (key === 'escape') {
      state.selectedIds = new Set();
      setTool('sel');
      renderCanvas();
      emit('panel');
      return;
    }

    // Toggle Sidebar: Ctrl+B or '\'
    if ((isCtrlOrMeta && key === 'b') || key === '\\') {
      e.preventDefault();
      const sidebar = document.getElementById('sidebar-palette');
      if (sidebar) {
        const isCollapsed = sidebar.classList.contains('collapsed');
        sidebar.classList.toggle('collapsed', !isCollapsed);
        localStorage.setItem('diagram_sidebar_collapsed', !isCollapsed ? '1' : '0');
        setTimeout(() => renderCanvas(), 240);
        showToast(!isCollapsed ? 'Sidebar collapsed' : 'Sidebar expanded');
      }
      return;
    }

    // Layer z-ordering: [ for backward/back, ] for forward/front
    if (key === '[' || key === ']') {
      e.preventDefault();
      if (isCtrlOrMeta) {
        changeZOrder(key === ']' ? 'front' : 'back');
      } else {
        changeZOrder(key === ']' ? 'forward' : 'backward');
      }
      return;
    }

    // Tool switching shortcuts & 1-click connector
    if (!isCtrlOrMeta) {
      if (key === 'v') {
        setEditorMode('edit');
        setTool('sel');
      } else if (key === 'h') {
        setEditorMode('pan');
        showToast('Switched to Pan Mode — drag canvas to move across, wheel to zoom');
      } else if (key === 'l') {
        const selected = getSelectedElements().filter(e => e.t !== 'line');
        if (selected.length === 2) {
          connectElements(selected[0].id, selected[1].id);
        } else if (selected.length === 1) {
          state.connectSourceId = selected[0].id;
          state.connectHoverShape = null;
          setTool('line');
          showToast('Selected component. Click target component to connect.');
          renderCanvas();
        } else {
          setTool('line');
        }
      }
      else if (key === 't') setTool('text');
      else if (key === 'z') setTool('zone');
    }

    // Arrow keys nudge
    if (key.startsWith('arrow') && state.selectedIds.size > 0) {
      e.preventDefault();
      const step = e.shiftKey ? 20 : 4;
      const dx = key === 'arrowleft' ? -step : key === 'arrowright' ? step : 0;
      const dy = key === 'arrowup' ? -step : key === 'arrowdown' ? step : 0;

      state.scene.els.forEach(el => {
        if (state.selectedIds.has(el.id)) {
          if (el.p) {
            el.p = el.p.map(pt => [pt[0] + dx, pt[1] + dy]);
          } else {
            el.x += dx;
            el.y += dy;
          }
        }
      });

      commit();
      renderCanvas();
    }
  });

  window.addEventListener('keyup', e => {
    if (e.key === ' ') {
      state.spacePressed = false;
    }
  });
}

// Start app on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
