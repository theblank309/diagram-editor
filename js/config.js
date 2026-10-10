/**
 * config.js - Global constants, color palettes, marker definitions, and utilities
 */

// Core color palette - Red Focus Default (from react-lambda-chatbot-architecture-v2.html)
export const K = {
  ink: '#1a1a1a',
  mu: '#5a5a5a',
  ac: '#c8102e',
  lk: '#1f3a5f',
  bg: '#faf9f7',
  white: '#ffffff',
  green: '#10b981',
  orange: '#f59e0b',
  purple: '#8b5cf6',
  rose: '#c8102e'
};

// Preset fill and stroke themes
export const ST = {
  inp: { fill: 'rgba(235, 108, 54, 0.08)', stroke: '#eb6c36' },
  sto: { fill: 'rgba(26, 26, 26, 0.04)', stroke: '#5a5a5a' },
  foc: { fill: 'rgba(200, 16, 46, 0.08)', stroke: '#c8102e' },
  ext: { fill: 'rgba(90, 90, 90, 0.05)', stroke: 'rgba(90, 90, 90, 0.4)' },
  suc: { fill: 'rgba(16, 185, 129, 0.08)', stroke: '#059669' },
  war: { fill: 'rgba(245, 158, 11, 0.08)', stroke: '#d97706' },
  dan: { fill: 'rgba(200, 16, 46, 0.08)', stroke: '#c8102e' }
};

// 1-Click Curated Diagram Color Themes (Protected Defaults)
export const DEFAULT_COLOR_THEMES = Object.freeze([
  {
    id: 'spectrum-15',
    name: 'Spectrum (15 Colors)',
    primary: '#2563eb',     // Blue
    secondary: '#16a34a',   // Green
    ink: '#0f172a',         // Deep Slate Ink
    mu: '#64748b',          // Muted Slate
    bg: '#f8fafc',          // Canvas BG
    accent: '#2563eb',
    fill: 'rgba(37, 99, 235, 0.08)',
    palette: [
      { name: 'Red', c: '#dc2626' },
      { name: 'Rose', c: '#e11d48' },
      { name: 'Orange', c: '#ea580c' },
      { name: 'Amber', c: '#d97706' },
      { name: 'Yellow', c: '#ca8a04' },
      { name: 'Lime', c: '#65a30d' },
      { name: 'Green', c: '#16a34a' },
      { name: 'Teal', c: '#0d9488' },
      { name: 'Cyan', c: '#0284c7' },
      { name: 'Blue', c: '#2563eb' },
      { name: 'Indigo', c: '#4f46e5' },
      { name: 'Purple', c: '#9333ea' },
      { name: 'Pink', c: '#db2777' },
      { name: 'Brown', c: '#78350f' },
      { name: 'Slate', c: '#475569' }
    ],
    colors: [
      '#dc2626', '#e11d48', '#ea580c', '#d97706', '#ca8a04',
      '#65a30d', '#16a34a', '#0d9488', '#0284c7', '#2563eb',
      '#4f46e5', '#9333ea', '#db2777', '#78350f', '#475569',
      '#000000', '#ffffff'
    ],
    isDefault: true
  },
  {
    id: 'modern-blue',
    name: 'Modern Blue (Default)',
    primary: '#1d4ed8',     // Royal Blue
    secondary: '#0284c7',   // Sky Blue
    ink: '#0f172a',         // Deep Slate Ink
    mu: '#64748b',          // Slate Muted
    bg: '#f8fafc',          // Slate Canvas BG
    accent: '#1d4ed8',
    fill: 'rgba(29, 78, 216, 0.08)',
    colors: ['#1d4ed8', '#0284c7', '#0f172a', '#64748b', '#f8fafc', '#000000', '#ffffff'],
    isDefault: true
  },
  {
    id: 'red-focus',
    name: 'Red Focus',
    primary: '#c8102e',     // Lambda Authorizer focal crimson
    secondary: '#1f3a5f',   // HTTP / OIDC API link navy
    ink: '#1a1a1a',         // Canonical body ink
    mu: '#5a5a5a',          // Subtext & internal AWS calls
    bg: '#faf9f7',          // Paper canvas (--color-paper)
    accent: '#c8102e',
    fill: 'rgba(200, 16, 46, 0.08)',
    colors: ['#c8102e', '#1f3a5f', '#1a1a1a', '#5a5a5a', '#faf9f7', '#000000', '#ffffff'],
    isDefault: true
  },
  {
    id: 'editorial',
    name: 'Curated Editorial',
    primary: '#eb6c36',
    secondary: '#1f3a5f',
    ink: '#1a1a1a',
    mu: '#5a5a5a',
    bg: '#faf9f7',
    accent: '#eb6c36',
    fill: 'rgba(235, 108, 54, 0.08)',
    colors: ['#eb6c36', '#1f3a5f', '#1a1a1a', '#5a5a5a', '#faf9f7', '#000000', '#ffffff'],
    isDefault: true
  },
  {
    id: 'slate-minimal',
    name: 'Slate Minimal',
    primary: '#334155',
    secondary: '#64748b',
    ink: '#0f172a',
    mu: '#64748b',
    bg: '#f8fafc',
    accent: '#475569',
    fill: 'rgba(51, 65, 85, 0.08)',
    colors: ['#334155', '#64748b', '#0f172a', '#475569', '#f8fafc'],
    isDefault: true
  },
  {
    id: 'emerald-tech',
    name: 'Emerald Tech',
    primary: '#059669',
    secondary: '#10b981',
    ink: '#064e3b',
    mu: '#047857',
    bg: '#f0fdf4',
    accent: '#059669',
    fill: 'rgba(5, 150, 105, 0.08)',
    colors: ['#059669', '#10b981', '#064e3b', '#047857', '#f0fdf4'],
    isDefault: true
  },
  {
    id: 'violet-cloud',
    name: 'Violet Cloud',
    primary: '#7c3aed',
    secondary: '#8b5cf6',
    ink: '#2e1065',
    mu: '#6d28d9',
    bg: '#faf5ff',
    accent: '#7c3aed',
    fill: 'rgba(124, 58, 237, 0.08)',
    colors: ['#7c3aed', '#8b5cf6', '#2e1065', '#6d28d9', '#faf5ff'],
    isDefault: true
  },
  {
    id: 'amber-glow',
    name: 'Amber Glow',
    primary: '#d97706',
    secondary: '#f59e0b',
    ink: '#451a03',
    mu: '#b45309',
    bg: '#fffbeb',
    accent: '#d97706',
    fill: 'rgba(217, 119, 6, 0.08)',
    colors: ['#d97706', '#f59e0b', '#451a03', '#b45309', '#fffbeb'],
    isDefault: true
  }
]);

export const DEFAULT_THEME_IDS = new Set(DEFAULT_COLOR_THEMES.map(t => t.id));

function loadCustomThemesFromStorage() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem('diagram_editor_custom_themes');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Active array of themes (protected defaults + user customs)
export const COLOR_THEMES = [...DEFAULT_COLOR_THEMES, ...loadCustomThemesFromStorage()];

export function isDefaultTheme(themeId) {
  if (!themeId) return false;
  const tid = String(themeId).toLowerCase().replace(/\s+/g, '-');
  return DEFAULT_THEME_IDS.has(tid) || DEFAULT_COLOR_THEMES.some(t => t.id === tid || t.name.toLowerCase() === String(themeId).toLowerCase());
}

/**
 * Validate theme color string
 */
export function isValidThemeColor(str) {
  if (typeof str !== 'string') return false;
  const s = str.trim();
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(s)) return true;
  if (/^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(\s*,\s*[\d.]+\s*)?\)$/i.test(s)) return true;
  if (/^rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?(\s*,\s*[\d.]+\s*)?\)$/i.test(s)) return true;
  return false;
}

/**
 * Validate theme JSON/object structure & enforce max 8 colors limit
 */
export function validateAndFormatTheme(data) {
  let obj = data;
  if (typeof data === 'string') {
    try {
      obj = JSON.parse(data);
    } catch (err) {
      return { valid: false, error: `Invalid JSON syntax: ${err.message}` };
    }
  }

  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return { valid: false, error: 'Theme must be a valid JSON object.' };
  }

  if (!obj.name || typeof obj.name !== 'string' || !obj.name.trim()) {
    return { valid: false, error: 'Theme "name" is required and must be a non-empty string.' };
  }

  const name = obj.name.trim();
  const id = (obj.id || name.toLowerCase().replace(/[^a-z0-9_-]/g, '-')).toLowerCase();

  // Protect default themes: do not let user modify or overwrite default themes
  if (isDefaultTheme(id) || isDefaultTheme(name)) {
    return { valid: false, error: `Default color themes are protected and cannot be modified or overwritten ("${name}").` };
  }

  // Validate required primary & bg colors
  if (!obj.primary || !isValidThemeColor(obj.primary)) {
    return { valid: false, error: 'Theme requires a valid "primary" color (e.g. "#2563eb" or "rgba(37,99,235,1)").' };
  }
  if (!obj.bg || !isValidThemeColor(obj.bg)) {
    return { valid: false, error: 'Theme requires a valid "bg" (background) color (e.g. "#ffffff" or "#0f172a").' };
  }

  // Check palette/colors array if provided
  const rawColors = Array.isArray(obj.colors) ? obj.colors : (Array.isArray(obj.palette) ? obj.palette : []);
  if (rawColors.length > 8) {
    return { valid: false, error: `Theme colors array exceeds maximum limit of 8 colors (found ${rawColors.length}). Maximum allowed is 8.` };
  }

  for (let i = 0; i < rawColors.length; i++) {
    if (!isValidThemeColor(rawColors[i])) {
      return { valid: false, error: `Invalid color at index ${i}: "${rawColors[i]}"` };
    }
  }

  const primary = obj.primary.trim();
  const bg = obj.bg.trim();
  const secondary = (obj.secondary && isValidThemeColor(obj.secondary))
    ? obj.secondary.trim()
    : (rawColors[1] && isValidThemeColor(rawColors[1]) ? rawColors[1].trim() : primary);
  const ink = (obj.ink && isValidThemeColor(obj.ink))
    ? obj.ink.trim()
    : (rawColors[2] && isValidThemeColor(rawColors[2]) ? rawColors[2].trim() : '#1a1a1a');
  const mu = (obj.mu && isValidThemeColor(obj.mu))
    ? obj.mu.trim()
    : (rawColors[3] && isValidThemeColor(rawColors[3]) ? rawColors[3].trim() : '#5a5a5a');
  const accent = (obj.accent && isValidThemeColor(obj.accent))
    ? obj.accent.trim()
    : (rawColors[4] && isValidThemeColor(rawColors[4]) ? rawColors[4].trim() : primary);
  const fill = (obj.fill && isValidThemeColor(obj.fill))
    ? obj.fill.trim()
    : `rgba(26, 26, 26, 0.08)`;

  // Enforce max 8 unique colors limit across theme
  const colorSet = new Set([
    primary,
    secondary,
    ink,
    mu,
    bg,
    accent,
    ...rawColors.map(c => c.trim())
  ]);

  if (colorSet.size > 8) {
    return { valid: false, error: `Theme contains ${colorSet.size} unique colors, exceeding the maximum allowed limit of 8 colors.` };
  }

  const finalColors = rawColors.length > 0 ? rawColors.map(c => c.trim()) : [...colorSet];

  const theme = {
    id,
    name,
    primary,
    secondary,
    ink,
    mu,
    bg,
    accent,
    fill,
    colors: finalColors,
    isDefault: false
  };

  return { valid: true, theme };
}

/**
 * Add and save a custom theme from JSON
 */
export function addCustomTheme(input) {
  const res = validateAndFormatTheme(input);
  if (!res.valid) return res;

  const newTheme = res.theme;
  const customThemes = loadCustomThemesFromStorage();
  const existingIdx = customThemes.findIndex(t => t.id === newTheme.id);
  if (existingIdx >= 0) {
    customThemes[existingIdx] = newTheme;
  } else {
    customThemes.push(newTheme);
  }

  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('diagram_editor_custom_themes', JSON.stringify(customThemes));
  }

  const inMemIdx = COLOR_THEMES.findIndex(t => t.id === newTheme.id);
  if (inMemIdx >= 0) {
    COLOR_THEMES[inMemIdx] = newTheme;
  } else {
    COLOR_THEMES.push(newTheme);
  }

  return { valid: true, theme: newTheme };
}

/**
 * Delete a custom theme
 */
export function deleteCustomTheme(themeId) {
  if (isDefaultTheme(themeId)) {
    return { success: false, error: 'Default color themes are protected and cannot be deleted.' };
  }

  const customThemes = loadCustomThemesFromStorage().filter(t => t.id !== themeId);
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('diagram_editor_custom_themes', JSON.stringify(customThemes));
  }

  const inMemIdx = COLOR_THEMES.findIndex(t => t.id === themeId);
  if (inMemIdx >= 0) {
    COLOR_THEMES.splice(inMemIdx, 1);
  }

  return { success: true };
}

// 25 Popular Web, Architectural & Technical Diagram Fonts
export const FONT_OPTIONS = Object.freeze([
  {
    id: 'geist',
    name: 'Geist',
    category: 'Modern Sans',
    description: 'Clean modern sans with precision geometry',
    f1: "'Geist', system-ui, -apple-system, sans-serif",
    f2: "'Geist Mono', ui-monospace, monospace",
    f3: "'Instrument Serif', 'Noto Serif', serif",
    isHtmlDefault: true
  },
  {
    id: 'inter',
    name: 'Inter',
    category: 'Popular UI',
    description: 'Hyper-clean, versatile modern web interface sans',
    f1: "'Inter', system-ui, -apple-system, sans-serif",
    f2: "'JetBrains Mono', ui-monospace, monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'roboto',
    name: 'Roboto',
    category: 'Popular Sans',
    description: 'Google standard geometric sans-serif',
    f1: "'Roboto', system-ui, -apple-system, sans-serif",
    f2: "'Roboto Mono', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'open-sans',
    name: 'Open Sans',
    category: 'Neutral Humanist',
    description: 'Friendly, highly legible neutral humanist sans-serif',
    f1: "'Open Sans', system-ui, sans-serif",
    f2: "'Geist Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'poppins',
    name: 'Poppins',
    category: 'Geometric Display',
    description: 'Modern geometric display font with smooth curves',
    f1: "'Poppins', system-ui, sans-serif",
    f2: "'Fira Code', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'montserrat',
    name: 'Montserrat',
    category: 'Architectural Sans',
    description: 'Distinctive architectural urban sans-serif',
    f1: "'Montserrat', system-ui, sans-serif",
    f2: "'Geist Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'lato',
    name: 'Lato',
    category: 'Humanist Corporate',
    description: 'Warm, balanced humanist corporate sans',
    f1: "'Lato', system-ui, sans-serif",
    f2: "'Geist Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'source-sans',
    name: 'Source Sans 3',
    category: 'Technical Sans',
    description: 'Adobe standard technical documentation sans',
    f1: "'Source Sans 3', system-ui, sans-serif",
    f2: "'Fira Code', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'jetbrains-mono',
    name: 'JetBrains Mono',
    category: 'Developer Mono',
    description: 'Designed specifically for developers & technical charts',
    f1: "'JetBrains Mono', monospace",
    f2: "'JetBrains Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'fira-code',
    name: 'Fira Code',
    category: 'Engineering Mono',
    description: 'Monospaced engineering font with technical precision',
    f1: "'Fira Code', monospace",
    f2: "'Fira Code', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'instrument-serif',
    name: 'Instrument Serif',
    category: 'Headline Serif',
    description: 'Editorial serif with high contrast',
    f1: "'Instrument Serif', 'Noto Serif', serif",
    f2: "'Geist Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    category: 'Editorial Serif',
    description: 'High-contrast classic editorial headline serif',
    f1: "'Playfair Display', serif",
    f2: "'Geist Mono', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'plus-jakarta',
    name: 'Plus Jakarta Sans',
    category: 'Modern Geometric',
    description: 'Fresh, polished modern tech brand sans',
    f1: "'Plus Jakarta Sans', system-ui, sans-serif",
    f2: "'JetBrains Mono', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'dm-sans',
    name: 'DM Sans',
    category: 'Low Contrast Geometric',
    description: 'Crisp, contemporary low-contrast geometric sans',
    f1: "'DM Sans', system-ui, sans-serif",
    f2: "'Geist Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'space-grotesk',
    name: 'Space Grotesk',
    category: 'Tech Proportional',
    description: 'Tech-forward quirky proportional sans',
    f1: "'Space Grotesk', system-ui, sans-serif",
    f2: "'Space Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'space-mono',
    name: 'Space Mono',
    category: 'Retro Tech Mono',
    description: 'Retro-futuristic typewriter monospace',
    f1: "'Space Mono', monospace",
    f2: "'Space Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'outfit',
    name: 'Outfit',
    category: 'Contemporary Geometric',
    description: 'Delicate, refined modern geometric sans',
    f1: "'Outfit', system-ui, sans-serif",
    f2: "'Fira Code', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'work-sans',
    name: 'Work Sans',
    category: 'Screen Workhorse',
    description: 'Sturdy, highly readable screen typeface',
    f1: "'Work Sans', system-ui, sans-serif",
    f2: "'Geist Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'nunito',
    name: 'Nunito',
    category: 'Rounded Sans',
    description: 'Balanced rounded terminals with warm appeal',
    f1: "'Nunito', system-ui, sans-serif",
    f2: "'Geist Mono', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'manrope',
    name: 'Manrope',
    category: 'Precision Semi-Geometric',
    description: 'Modern European open-source semi-geometric sans',
    f1: "'Manrope', system-ui, sans-serif",
    f2: "'JetBrains Mono', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'raleway',
    name: 'Raleway',
    category: 'Architectural Display',
    description: 'Elegant geometric sans with artistic flair',
    f1: "'Raleway', system-ui, sans-serif",
    f2: "'Geist Mono', monospace",
    f3: "'Playfair Display', serif"
  },
  {
    id: 'ibm-plex-sans',
    name: 'IBM Plex Sans',
    category: 'Industrial Sans',
    description: 'Engineered corporate industrial sans',
    f1: "'IBM Plex Sans', system-ui, sans-serif",
    f2: "'IBM Plex Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'ibm-plex-mono',
    name: 'IBM Plex Mono',
    category: 'Engineered Mono',
    description: 'Engineered monospace for technical specifications',
    f1: "'IBM Plex Mono', monospace",
    f2: "'IBM Plex Mono', monospace",
    f3: "'Instrument Serif', serif"
  },
  {
    id: 'merriweather',
    name: 'Merriweather',
    category: 'Readable Serif',
    description: 'Warm, pleasant text serif designed for screens',
    f1: "'Merriweather', serif",
    f2: "'Geist Mono', monospace",
    f3: "'Merriweather', serif"
  },
  {
    id: 'cinzel',
    name: 'Cinzel',
    category: 'Classical Serif',
    description: 'Classical Roman proportions architectural serif',
    f1: "'Cinzel', serif",
    f2: "'Geist Mono', monospace",
    f3: "'Cinzel', serif"
  }
]);

export function getFontConfig(fontId) {
  if (!fontId) return FONT_OPTIONS[0];
  const fid = String(fontId).toLowerCase().trim();
  return FONT_OPTIONS.find(f => f.id === fid || f.name.toLowerCase() === fid) || FONT_OPTIONS[0];
}

// Default fonts matching React Lambda Architecture HTML (Geist)
export const F1 = FONT_OPTIONS[0].f1;
export const F2 = FONT_OPTIONS[0].f2;
export const F3 = FONT_OPTIONS[0].f3;

// Available Line Dash Styles
export const LINE_STYLE_OPTIONS = Object.freeze([
  { id: '', label: 'Solid', dash: '' },
  { id: '4 3', label: 'Dashed (Architectural 4 3)', dash: '4 3' },
  { id: '6 4', label: 'Dashed Medium (6 4)', dash: '6 4' },
  { id: '10 5', label: 'Dashed Long (10 5)', dash: '10 5' },
  { id: '2 4', label: 'Dotted Fine (2 4)', dash: '2 4' },
  { id: '2 8', label: 'Dotted Loose (2 8)', dash: '2 8' },
  { id: '8 4 2 4', label: 'Dash-Dot (8 4 2 4)', dash: '8 4 2 4' },
  { id: '8 3 2 3 2 3', label: 'Dash-Dot-Dot (8 3 2 3 2 3)', dash: '8 3 2 3 2 3' },
  { id: '14 4 4 4', label: 'Long Dash - Short (14 4 4 4)', dash: '14 4 4 4' }
]);

// Stroke dash arrays
export const DS = {
  dashed: '4 3',
  '4 3': '4 3',
  '6 4': '6 4',
  '10 5': '10 5',
  dotted: '2 4',
  '2 4': '2 4',
  '2 8': '2 8',
  '8 4 2 4': '8 4 2 4',
  '8 3 2 3 2 3': '8 3 2 3 2 3',
  '14 4 4 4': '14 4 4 4',
  longdash: '10 5',
  '12 6': '12 6'
};

// Line Presets for 1-Click Styling (Architecture & Modeling)
export const LINE_PRESETS = [
  { id: 'link', name: 'API Link', stroke: '#1f3a5f', sw: 1.2, dash: '', h1: 'none', h2: 'arrow', route: 'step' },
  { id: 'internal', name: 'Internal Call', stroke: '#5a5a5a', sw: 1.0, dash: '4 3', h1: 'none', h2: 'arrow', route: 'step' },
  { id: 'return', name: 'Return / Resp', stroke: '#5a5a5a', sw: 1.0, dash: '4 3', h1: 'none', h2: 'open', route: 'step' },
  { id: 'sync', name: 'Bi-directional', stroke: '#1f3a5f', sw: 1.2, dash: '', h1: 'arrow', h2: 'arrow', route: 'step' },
  { id: 'dataflow', name: 'Data Pipeline', stroke: '#c8102e', sw: 2.0, dash: '', h1: 'none', h2: 'arrow', route: 'step' },
  { id: 'relation', name: '1:N Relation', stroke: '#1a1a1a', sw: 1.2, dash: '', h1: 'bar', h2: 'crow', route: 'step' },
  { id: 'dependency', name: 'Dependency', stroke: '#5a5a5a', sw: 1.0, dash: '2 4', h1: 'none', h2: 'open', route: 'straight' },
  { id: 'generalization', name: 'UML Inherits', stroke: '#1a1a1a', sw: 1.2, dash: '', h1: 'none', h2: 'tri', route: 'step' }
];

// Arrowheads & Connector Markers
// [svgPath, fillType: 0=none, 1=fill with stroke color, 2=fill with canvas bg]
export const MKD = {
  none: ['', 0],
  arrow: ['M0,0L10,5L0,10z', 1],
  open: ['M0,1L10,5L0,9', 0],
  tri: ['M0,0L10,5L0,10z', 2],          // Hollow triangle (UML inheritance)
  dia: ['M0,5L5,0L10,5L5,10z', 1],       // Filled diamond (UML composition)
  'dia-open': ['M0,5L5,0L10,5L5,10z', 2],// Hollow diamond (UML aggregation)
  crow: ['M0,5L10,0M0,5L10,5M0,5L10,10', 0], // Crow's foot (many)
  bar: ['M6,0L6,10', 0],                 // Single bar (one)
  circle: ['M5,5m-4,0a4,4 0 1,0 8,0a4,4 0 1,0 -8,0', 2], // Circle (zero / optional)
  'bar-crow': ['M10,0L10,10M0,5L10,0M0,5L10,5M0,5L10,10', 0] // One or many
};

// Marker options array for select elements
export const MARKER_OPTIONS = [
  ['none', 'None'],
  ['arrow', 'Arrow (filled)'],
  ['open', 'Open arrow'],
  ['tri', 'Hollow triangle (extends)'],
  ['dia', 'Filled diamond (composition)'],
  ['dia-open', 'Hollow diamond (aggregation)'],
  ['crow', "Crow's foot (many)"],
  ['bar', 'Bar (one)'],
  ['circle', 'Circle (zero)'],
  ['bar-crow', 'Bar + Crow (one or many)']
];

// Helper: Snap to grid
export const sn = (v, step = 4) => Math.round(v / step) * step;

// Helper: Escape HTML
export const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

// Helper: Split lines (handles both literal \n and escaped \\n)
export const lines = t => {
  if (!t) return [];
  return String(t).replace(/\\r\\n/g, '\n').replace(/\\n/g, '\n').replace(/\r\n/g, '\n').split('\n');
};

// Canvas helper for color parsing
const cx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
export function norm(c) {
  if (!c || c === 'none') return { h: '#ffffff', a: 0 };
  if (!cx) return { h: c.startsWith('#') ? c : '#000000', a: 1 };
  cx.fillStyle = '#000000';
  cx.fillStyle = c;
  const v = cx.fillStyle;
  if (v[0] === '#') return { h: v, a: 1 };
  const m = v.match(/[\d.]+/g);
  if (!m) return { h: '#000000', a: 1 };
  const hex = '#' + m.slice(0, 3).map(n => (+n | 0).toString(16).padStart(2, '0')).join('');
  return { h: hex, a: m[3] == null ? 1 : +m[3] };
}

// Convert hex and opacity to CSS color
export function css(c, a = 1) {
  if (a >= 1) return c;
  if (c.startsWith('#') && c.length === 7) {
    const r = parseInt(c.slice(1, 3), 16);
    const g = parseInt(c.slice(3, 5), 16);
    const b = parseInt(c.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${+a.toFixed(2)})`;
  }
  return c;
}

// Global Unique ID generator
let uidCounter = 100;
export const nid = (prefix = 'e') => `${prefix}${++uidCounter}`;
export const setUidCounter = val => { uidCounter = Math.max(uidCounter, val); };
