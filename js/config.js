/**
 * config.js - Global constants, color palettes, marker definitions, and utilities
 */

// Core color palette - Curated Editorial Default (from react-lambda-chatbot-architecture-v2.html)
export const K = {
  ink: '#1a1a1a',
  mu: '#5a5a5a',
  ac: '#eb6c36',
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

// 1-Click Curated Diagram Color Themes
export const COLOR_THEMES = [
  {
    id: 'red-focus',
    name: 'Red Focus',
    primary: '#c8102e',     // Lambda Authorizer focal crimson
    secondary: '#1f3a5f',   // HTTP / OIDC API link navy
    ink: '#1a1a1a',         // Canonical body ink
    mu: '#5a5a5a',          // Subtext & internal AWS calls
    bg: '#faf9f7',          // Paper canvas (--color-paper)
    accent: '#c8102e',
    fill: 'rgba(200, 16, 46, 0.08)'
  },
  {
    id: 'editorial',
    name: 'Curated Editorial (Default)',
    primary: '#eb6c36',
    secondary: '#1f3a5f',
    ink: '#1a1a1a',
    mu: '#5a5a5a',
    bg: '#faf9f7',
    accent: '#eb6c36',
    fill: 'rgba(235, 108, 54, 0.08)'
  },
  {
    id: 'modern-blue',
    name: 'Modern Blue',
    primary: '#2563eb',
    secondary: '#0284c7',
    ink: '#1e293b',
    mu: '#64748b',
    bg: '#fafbfc',
    accent: '#2563eb',
    fill: 'rgba(37, 99, 235, 0.08)'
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
    fill: 'rgba(51, 65, 85, 0.08)'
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
    fill: 'rgba(5, 150, 105, 0.08)'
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
    fill: 'rgba(124, 58, 237, 0.08)'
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
    fill: 'rgba(217, 119, 6, 0.08)'
  }
];

// Fonts matching React Lambda Architecture HTML
export const F1 = "'Geist', system-ui, -apple-system, sans-serif";
export const F2 = "'Geist Mono', ui-monospace, monospace";
export const F3 = "'Instrument Serif', 'Noto Serif', serif";

// Stroke dash arrays
export const DS = {
  dashed: '4 3',
  '4 3': '4 3',
  '6 4': '6 4',
  dotted: '2 4',
  '2 4': '2 4',
  longdash: '12 6',
  '12 6': '12 6'
};

// Line Presets for 1-Click Styling (Architecture & Modeling)
export const LINE_PRESETS = [
  { id: 'link', name: 'API Link', stroke: '#1f3a5f', sw: 1.2, dash: '', h1: 'none', h2: 'arrow', route: 'elbow' },
  { id: 'internal', name: 'Internal Call', stroke: '#5a5a5a', sw: 1.0, dash: '4 3', h1: 'none', h2: 'arrow', route: 'elbow' },
  { id: 'return', name: 'Return / Resp', stroke: '#5a5a5a', sw: 1.0, dash: '4 3', h1: 'none', h2: 'open', route: 'elbow' },
  { id: 'sync', name: 'Bi-directional', stroke: '#1f3a5f', sw: 1.2, dash: '', h1: 'arrow', h2: 'arrow', route: 'elbow' },
  { id: 'dataflow', name: 'Data Pipeline', stroke: '#eb6c36', sw: 2.0, dash: '', h1: 'none', h2: 'arrow', route: 'elbow' },
  { id: 'relation', name: '1:N Relation', stroke: '#1a1a1a', sw: 1.2, dash: '', h1: 'bar', h2: 'crow', route: 'elbow' },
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

// Helper: Split lines
export const lines = t => (t || '').split('\n');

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
