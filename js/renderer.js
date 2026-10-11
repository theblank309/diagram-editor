/**
 * renderer.js - SVG Rendering Engine
 * Renders all shapes, tables, lifelines, connectors, markers, and editor UI overlay handles
 */
import { K, ST, F1, F2, F3, DS, MKD, esc, lines, getFontConfig } from './config.js';
import { G, route, getPortList, lpoly } from './geometry.js';
import { state } from './state.js';
import { CLOUD_ICONS } from './cloud-icons.js';

// Cache for SVG markers used in current render cycle
export const markerDefs = new Map();

/**
 * Resolve font configuration for an element or canvas scene
 */
export function resolveFont(e) {
  const fontId = (e && e.font) || (typeof state !== 'undefined' && state && state.scene && state.scene.font) || 'geist';
  return getFontConfig(fontId);
}

/**
 * Generate marker ID and store <marker> element in defs cache
 */
export function getMarkerId(type, color, canvasBg = '#faf9f7') {
  if (!type || type === 'none' || !MKD[type]) return null;
  const safeColor = color.replace(/[^\w]/g, '');
  const id = `marker_${type}_${safeColor}`;
  
  if (!markerDefs.has(id)) {
    const [pathData, fillType] = MKD[type];
    const fill = fillType === 1 ? color : fillType === 2 ? canvasBg : 'none';
    markerDefs.set(
      id,
      `<marker id="${id}" viewBox="0 0 12 12" refX="10" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
        <path d="${pathData}" fill="${fill}" stroke="${color}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
      </marker>`
    );
  }
  return id;
}

/**
 * Render multi-line centered text inside a box
 * Supports individual font size and font type per line (via e.lineStyles or defaults)
 */
function renderBoxText(e, r) {
  const lns = lines(e.text);
  if (!lns.length || !lns[0].trim()) return '';

  const lineStyles = Array.isArray(e.lineStyles) ? e.lineStyles : [];
  const baseFs = e.fs || 12;
  const cx = r.x + r.w / 2;
  const isDark = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark';
  let textColor = e.tc || (isDark ? '#f0f6fc' : K.ink);
  if (isDark && (textColor === '#1a1a1a' || textColor === '#000000' || textColor === K.ink || textColor === '#0f172a')) {
    textColor = '#f0f6fc';
  }
  const defFont = resolveFont(e);

  // Compute font size & family for each line
  const lineMetrics = lns.map((text, i) => {
    const s = lineStyles[i] || {};
    const fs = s.fs != null ? +s.fs : (lns.length === 1 ? baseFs : (i === 0 ? baseFs : Math.round(baseFs * 0.85)));
    const fontId = s.font || e.font;
    const resolvedFont = fontId ? resolveFont({ font: fontId }) : defFont;
    const fontFam = resolvedFont.f1;
    const weight = s.weight || (e.bold ? '700' : (lns.length === 1 ? '500' : (i === 0 ? '600' : '400')));
    const fontStyle = s.italic || (e.italic ? 'italic' : 'normal');
    const textDecoration = s.underline || (e.underline ? 'underline' : 'none');
    return { text, fs, fontFam, weight, fontStyle, textDecoration };
  });

  const totalHeight = lineMetrics.reduce((sum, m, i) => sum + m.fs + (i > 0 ? 3 : 0), 0);
  let curY = r.y + r.h / 2 - totalHeight / 2;

  let out = '';
  lineMetrics.forEach((m, i) => {
    const lineY = curY + m.fs * 0.85;
    const fill = textColor;
    out += `<text x="${cx}" y="${lineY}" text-anchor="middle" font-family="${m.fontFam}" font-size="${m.fs}" font-weight="${m.weight}" font-style="${m.fontStyle}" text-decoration="${m.textDecoration}" fill="${fill}">${esc(m.text)}</text>`;
    curY += m.fs + 3;
  });

  return out;
}

/**
 * Draw a single element to SVG string
 */
export function drawElement(e, canvasBg = '#fafbfc', getEl = () => null) {
  const r = G(e);
  const dashAttr = e.dash ? ` stroke-dasharray="${DS[e.dash] || e.dash}"` : '';
  const fnt = resolveFont(e);
  const isDark = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark';
  let content = '';

  if (e.t === 'box') {
    const { x, y, w, h } = r;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const iy = y + 20;
    const shape = e.shape || 'rect';

    let fill = e.fill || 'none';
    let stroke = e.stroke || (isDark ? '#384355' : K.ink);

    if (isDark) {
      if (fill === '#ffffff' || fill === '#fff' || fill === 'white') {
        fill = '#1c202c';
      }
      if (stroke === '#1a1a1a' || stroke === '#000000' || stroke === K.ink || stroke === '#0f172a') {
        stroke = '#384355';
      }
      if (shape === 'zone') {
        fill = 'rgba(255, 255, 255, 0.03)';
        stroke = 'rgba(255, 255, 255, 0.2)';
      }
    }

    const sw = e.sw || 1.2;
    const commonOpts = `fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dashAttr}`;

    const iconRenderer = CLOUD_ICONS[shape] || (e.icon && CLOUD_ICONS[e.icon]);
    if (iconRenderer) {
      const iconStroke = isDark ? (stroke === '#384355' ? '#e2e8f0' : stroke) : stroke;
      content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                 <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4.5" fill="${stroke}" fill-opacity="${isDark ? '0.16' : '0.08'}"/>
                 ${iconRenderer(x + 8, y + 8, iconStroke, fill)}` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
      return `<g data-id="${e.id}">${content}</g>`;
    }

    switch (shape) {
      case 'round':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'ellipse':
        content = `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'diamond':
        content = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}" ${commonOpts}/>` + renderBoxText(e, { ...r, x: r.x + 16, w: r.w - 32 });
        break;

      case 'parallelogram':
        const skew = Math.min(24, w * 0.15);
        content = `<polygon points="${x + skew},${y} ${x + w},${y} ${x + w - skew},${y + h} ${x},${y + h}" ${commonOpts}/>` + renderBoxText(e, { ...r, x: r.x + skew * 0.5, w: r.w - skew });
        break;

      case 'document':
        const waveH = 10;
        const bodyH = h - waveH;
        content = `<path d="M${x},${y} h${w} v${bodyH} c${-w * 0.25} ${-waveH}, ${-w * 0.75} ${waveH}, ${-w} 0 z" ${commonOpts}/>` + renderBoxText(e, { ...r, h: bodyH });
        break;

      case 'subroutine':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" ${commonOpts}/>
                   <line x1="${x + 14}" y1="${y}" x2="${x + 14}" y2="${y + h}" stroke="${stroke}" stroke-width="${sw}"/>
                   <line x1="${x + w - 14}" y1="${y}" x2="${x + w - 14}" y2="${y + h}" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, r);
        break;

      case 'cyl':
        const rx = w / 2;
        const ry = 10;
        content = `<path d="M${x},${y + ry} a${rx},${ry} 0 0 1 ${w},0 v${h - ry * 2} a${rx},${ry} 0 0 1 ${-w},0 z" ${commonOpts}/>
                   <path d="M${x},${y + ry} a${rx},${ry} 0 0 0 ${w},0" fill="none" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, { ...r, y: r.y + ry + 2, h: r.h - ry * 2 - 2 });
        break;

      case 'weak-entity':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ${commonOpts}/>
                   <rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="2" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
        break;

      case 'weak-rel':
        content = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}" ${commonOpts}/>
                   <polygon points="${cx},${y + 5} ${x + w - 7},${cy} ${cx},${y + h - 5} ${x + 7},${cy}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
        break;

      case 'multivalued-attr':
        content = `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}" ${commonOpts}/>
                   <ellipse cx="${cx}" cy="${cy}" rx="${w / 2 - 4}" ry="${h / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
        break;

      case 'milestone':
        content = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'phase':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'event-pin':
        content = `<line x1="${cx}" y1="${y + 14}" x2="${cx}" y2="${y + h}" stroke="${stroke}" stroke-width="2"/>
                   <circle cx="${cx}" cy="${y + 10}" r="8" fill="${stroke}"/>
                   <circle cx="${cx}" cy="${y + 10}" r="3" fill="#ffffff"/>` + renderBoxText(e, { ...r, y: r.y + 14, h: r.h - 14 });
        break;

      case 'date-line':
        content = `<line x1="${cx}" y1="${y + 22}" x2="${cx}" y2="${y + h}" stroke="${stroke}" stroke-width="1.8" stroke-dasharray="4 3"/>
                   <rect x="${x}" y="${y}" width="${w}" height="22" rx="4" fill="${stroke}"/>
                   <text x="${cx}" y="${y + 15}" text-anchor="middle" font-family="${F2}" font-size="10" font-weight="700" fill="#ffffff">${esc(lines(e.text)[0] || 'TODAY')}</text>`;
        break;

      case 'service-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="20" height="20" rx="4" fill="${stroke}" fill-opacity="0.12"/>
                   <circle cx="${x + 18}" cy="${y + 18}" r="4" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;


      case 'queue':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>
                   <line x1="${x + w * 0.35}" y1="${y}" x2="${x + w * 0.35}" y2="${y + h}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + w * 0.5}" y1="${y}" x2="${x + w * 0.5}" y2="${y + h}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + w * 0.65}" y1="${y}" x2="${x + w * 0.65}" y2="${y + h}" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, r);
        break;

      case 'storage':
        content = `<path d="M${x},${y + 10} h${w} v${h - 10} a4 4 0 0 1 -4 4 h${-(w - 8)} a4 4 0 0 1 -4 -4 z" ${commonOpts}/>
                   <rect x="${x - 2}" y="${y}" width="${w + 4}" height="10" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, r);
        break;

      case 'client':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h - 8}" rx="6" ${commonOpts}/>
                   <path d="M${cx - 16} ${y + h} h32 M${cx} ${y + h - 8} v8" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>` + renderBoxText(e, { ...r, h: r.h - 8 });
        break;

      case 'c4-person':
        const personIconFill = (fill === 'none' || fill === '#ffffff' || fill === K.white) ? stroke : '#ffffff';
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>
                   <circle cx="${cx}" cy="${y + 18}" r="8" fill="${personIconFill}" fill-opacity="0.85"/>
                   <path d="M${cx - 12} ${y + 36} c0 -6 6 -8 12 -8 s12 2 12 8" fill="${personIconFill}" fill-opacity="0.85"/>` + renderBoxText(e, { ...r, y: r.y + 24, h: r.h - 24 });
        break;

      case 'c4-system':
      case 'c4-external':
      case 'c4-container':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'bpmn-start':
        content = `<circle cx="${cx}" cy="${cy}" r="${w / 2}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'bpmn-intermediate':
        content = `<circle cx="${cx}" cy="${cy}" r="${w / 2}" ${commonOpts}/>
                   <circle cx="${cx}" cy="${cy}" r="${w / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-end':
        content = `<circle cx="${cx}" cy="${cy}" r="${w / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${Math.max(3, sw * 2.5)}"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-user-task':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <circle cx="${x + 14}" cy="${y + 14}" r="3" fill="${stroke}"/>
                   <path d="M${x + 8} ${y + 22} c0 -2 3 -3 6 -3 s6 1 6 3" fill="${stroke}"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-service-task':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <circle cx="${x + 14}" cy="${y + 14}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.5"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-gateway-xor':
        content = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}" ${commonOpts}/>
                   <path d="M${cx - 10} ${cy - 10} l20 20 M${cx + 10} ${cy - 10} l-20 20" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-gateway-and':
        content = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}" ${commonOpts}/>
                   <path d="M${cx} ${cy - 12} v24 M${cx - 12} ${cy} h24" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-gateway-or':
        content = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}" ${commonOpts}/>
                   <circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="${stroke}" stroke-width="2.2"/>` + renderBoxText(e, r);
        break;

      case 'package':
        const tabW = Math.min(80, w * 0.4);
        content = `<path d="M${x},${y + 14} v${h - 14} h${w} v${-(h - 14)} h${-(w - tabW)} l-6 -14 h${-(tabW - 6)} v14 z" ${commonOpts}/>
                   <text x="${x + 10}" y="${y + 10}" font-family="${fnt.f2}" font-size="9" font-weight="600" fill="${stroke}">${esc(lines(e.text)[0] || 'package')}</text>`;
        break;

      case 'frame':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ${commonOpts}/>
                   <path d="M${x},${y} h50 l8 16 h-58 z" fill="${stroke}" fill-opacity="0.1"/>
                   <text x="${x + 8}" y="${y + 12}" font-family="${fnt.f2}" font-size="9" font-weight="700" fill="${stroke}">${esc(lines(e.text)[0] || 'frame')}</text>`;
        break;

      case 'callout':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <path d="M${x + 20} ${y + h} l6 8 8 -8" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, r);
        break;

      case 'zone':
        const firstLine = lines(e.text)[0] || '';
        const zoneTextColor = isDark ? 'rgba(240, 246, 252, 0.7)' : (e.tc || 'rgba(30,41,59,0.5)');
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts} pointer-events="stroke"/>
                   <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="transparent" stroke-width="14" pointer-events="stroke"/>
                   <text x="${x + 14}" y="${y + 20}" font-family="${fnt.f2}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${zoneTextColor}">${esc(firstLine.toUpperCase())}</text>`;
        break;

      case 'lambda-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <text x="${x + 20}" y="${iy + 5}" font-family="${fnt.f1}" font-size="15" font-weight="700" fill="${stroke}" text-anchor="middle">λ</text>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'agentcore-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 15}" cy="${iy - 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 25}" cy="${iy - 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy + 5}" r="2.5" fill="${stroke}"/>
                   <line x1="${x + 15}" y1="${iy - 4}" x2="${x + 20}" y2="${iy + 5}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 25}" y1="${iy - 4}" x2="${x + 20}" y2="${iy + 5}" stroke="${stroke}" stroke-width="1"/>
                   <circle cx="${x + 20}" cy="${iy}" r="8" fill="none" stroke="${stroke}" stroke-width="1" stroke-dasharray="2 2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'ai-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 20},${iy - 8} Q${x + 20},${iy} ${x + 27},${iy} Q${x + 20},${iy} ${x + 20},${iy + 8} Q${x + 20},${iy} ${x + 13},${iy} Q${x + 20},${iy} ${x + 20},${iy - 8}" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy - 6}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'gateway-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy} h14 M${x + 21},${iy - 4} l5,4 -5,4" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                   <line x1="${x + 13}" y1="${iy - 6}" x2="${x + 13}" y2="${iy + 6}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'cloudfront-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <ellipse cx="${x + 20}" cy="${iy}" rx="3.5" ry="7" fill="none" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 13}" y1="${iy}" x2="${x + 27}" y2="${iy}" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'ecs-box':
      case 'k8s-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 20},${iy - 7} ${x + 27},${iy - 3} ${x + 27},${iy + 5} ${x + 20},${iy + 9} ${x + 13},${iy + 5} ${x + 13},${iy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 20}" y1="${iy + 9}" x2="${x + 20}" y2="${iy + 1}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 13}" y1="${iy - 3}" x2="${x + 20}" y2="${iy + 1}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 27}" y1="${iy - 3}" x2="${x + 20}" y2="${iy + 1}" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'stepfunc-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 14}" cy="${iy - 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy - 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy + 6}" r="2" fill="${stroke}"/>
                   <path d="M${x + 14},${iy - 3} v3 h6 v3 M${x + 26},${iy - 3} v3 h-6" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'ec2-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 15}" y="${iy - 5}" width="10" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <line x1="${x + 17}" y1="${iy - 8}" x2="${x + 17}" y2="${iy - 5}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 23}" y1="${iy - 8}" x2="${x + 23}" y2="${iy - 5}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 17}" y1="${iy + 5}" x2="${x + 17}" y2="${iy + 8}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 23}" y1="${iy + 5}" x2="${x + 23}" y2="${iy + 8}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 12}" y1="${iy - 2}" x2="${x + 15}" y2="${iy - 2}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 12}" y1="${iy + 2}" x2="${x + 15}" y2="${iy + 2}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 25}" y1="${iy - 2}" x2="${x + 28}" y2="${iy - 2}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 25}" y1="${iy + 2}" x2="${x + 28}" y2="${iy + 2}" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'alb-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 14}" cy="${iy}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy - 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy + 5}" r="2" fill="${stroke}"/>
                   <path d="M${x + 16},${iy} h4 q3,0 3,-5 h1 M${x + 20},${iy} q3,0 3,5 h1" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'dns-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${x + 20},${iy - 5} ${x + 23},${iy} ${x + 20},${iy + 5} ${x + 17},${iy}" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'cache-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 21},${iy - 7} l-5,8 h5 l-2,7 8,-9 h-5 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'eventbridge-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 16}" cy="${iy}" r="3" fill="${stroke}"/>
                   <path d="M${x + 21},${iy - 5} a6 6 0 0 1 0 10 M${x + 24},${iy - 8} a10 10 0 0 1 0 16" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'waf-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy - 6} h12 l2,3 v5 c0,5 -6,8 -8,9 c-2,-1 -8,-4 -8,-9 v-5 z" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <path d="M${x + 20},${iy - 2} v6 M${x + 17},${iy + 1} h6" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'auth-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 18}" cy="${iy - 2}" r="4" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <path d="M${x + 18},${iy + 2} v6 M${x + 18},${iy + 5} h3" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'cloudwatch-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 12},${iy + 2} h3 l2,-6 l3,10 l3,-7 l2,3 h3" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'external-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy + 1} a4 4 0 0 1 7,-3 a3 3 0 0 1 4,3 a2.5 2.5 0 0 1 -1,4 h-10 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'dynamo-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 7}" width="14" height="3" rx="1" fill="${stroke}"/>
                   <rect x="${x + 13}" y="${iy - 1}" width="14" height="3" rx="1" fill="${stroke}"/>
                   <rect x="${x + 13}" y="${iy + 5}" width="14" height="3" rx="1" fill="${stroke}"/>
                   <circle cx="${x + 15}" cy="${iy - 5.5}" r="0.8" fill="#ffffff"/>
                   <circle cx="${x + 15}" cy="${iy + 0.5}" r="0.8" fill="#ffffff"/>
                   <circle cx="${x + 15}" cy="${iy + 6.5}" r="0.8" fill="#ffffff"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'rds-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 1 10,0 v10 a5,2.5 0 0 1 -10,0 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 0 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 23},${iy} a3.5,1.8 0 0 1 7,0 v7 a3.5,1.8 0 0 1 -7,0 z" fill="none" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'eks-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy}" r="2" fill="${stroke}"/>
                   <line x1="${x + 20}" y1="${iy - 9}" x2="${x + 20}" y2="${iy + 9}" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 12}" y1="${iy - 4}" x2="${x + 28}" y2="${iy + 4}" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 12}" y1="${iy + 4}" x2="${x + 28}" y2="${iy - 4}" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'sns-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 14},${iy - 3} ${x + 19},${iy - 6} ${x + 19},${iy + 6} ${x + 14},${iy + 3}" fill="${stroke}"/>
                   <rect x="${x + 12}" y="${iy - 2.5}" width="2.5" height="5" rx="0.5" fill="${stroke}"/>
                   <path d="M${x + 22},${iy - 3} a4,4 0 0 1 0,6 M${x + 25},${iy - 6} a8,8 0 0 1 0,12" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'stream-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 6} h9 l4,3 -4,3 h-9 l4,-3 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <path d="M${x + 13},${iy + 1} h9 l4,3 -4,3 h-9 l4,-3 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'kms-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 14}" y="${iy - 2}" width="12" height="9" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 16},${iy - 2} v-3.5 a4,4 0 0 1 8,0 v3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy + 1.5}" r="1.3" fill="${stroke}"/>
                   <line x1="${x + 20}" y1="${iy + 2.8}" x2="${x + 20}" y2="${iy + 5.5}" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'search-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 18}" cy="${iy - 2}" r="5.5" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <line x1="${x + 22}" y1="${iy + 2}" x2="${x + 27}" y2="${iy + 7}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
                   <circle cx="${x + 17}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy - 1.5}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'appsync-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 20},${iy - 7} ${x + 26},${iy - 3.5} ${x + 26},${iy + 3.5} ${x + 20},${iy + 7} ${x + 14},${iy + 3.5} ${x + 14},${iy - 3.5}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy - 7}" r="1.5" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy + 3.5}" r="1.5" fill="${stroke}"/>
                   <circle cx="${x + 14}" cy="${iy + 3.5}" r="1.5" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy}" r="1.5" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'sagemaker-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${x + 20},${iy - 6} ${x + 24},${iy} ${x + 20},${iy + 6} ${x + 16},${iy}" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <circle cx="${x + 20}" cy="${iy}" r="1.5" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'warehouse-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 6}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <rect x="${x + 21}" y="${iy - 6}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <rect x="${x + 13}" y="${iy + 1}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <rect x="${x + 21}" y="${iy + 1}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'etl-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 13},${iy - 7} ${x + 27},${iy - 7} ${x + 22},${iy} ${x + 22},${iy + 7} ${x + 18},${iy + 5} ${x + 18},${iy}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'nat-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 15}" cy="${iy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 25}" cy="${iy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 18},${iy - 2} h4 M${x + 20},${iy - 4} l2,2 -2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
                   <path d="M${x + 22},${iy + 2} h-4 M${x + 20},${iy + 4} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'ssm-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <line x1="${x + 14}" y1="${iy - 4}" x2="${x + 26}" y2="${iy - 4}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 14}" y1="${iy + 4}" x2="${x + 26}" y2="${iy + 4}" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 17}" cy="${iy - 4}" r="1.8" fill="${stroke}"/>
                   <circle cx="${x + 23}" cy="${iy + 4}" r="1.8" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'cicd-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 15},${iy - 4} a5,5 0 1 1 0,8 l-2,-2 M${x + 25},${iy + 4} a5,5 0 1 1 0,-8 l2,2" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'vpc-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 13}" y1="${iy}" x2="${x + 27}" y2="${iy}" stroke="${stroke}" stroke-width="0.8" stroke-dasharray="2 1"/>
                   <circle cx="${x + 17}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 23}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy + 3}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'route53-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${x + 20},${iy - 5} ${x + 23},${iy} ${x + 20},${iy + 5} ${x + 17},${iy}" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'vpc-endpoint-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="3 2"/>
                   <circle cx="${x + 20}" cy="${iy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy}" r="1" fill="${stroke}"/>
                   <path d="M${x + 12},${iy} h3 M${x + 25},${iy} h3" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'igw-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 17}" y1="${iy - 6}" x2="${x + 17}" y2="${iy + 6}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 23}" y1="${iy - 6}" x2="${x + 23}" y2="${iy + 6}" stroke="${stroke}" stroke-width="1"/>
                   <path d="M${x + 15},${iy} h10 M${x + 23},${iy - 2} l2,2 -2,2 M${x + 17},${iy + 2} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'fargate-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 20},${iy - 7} ${x + 26},${iy - 3.5} ${x + 26},${iy + 3.5} ${x + 20},${iy + 7} ${x + 14},${iy + 3.5} ${x + 14},${iy - 3.5}" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2.5 1.5"/>
                   <path d="M${x + 21},${iy - 5} l-3,5 h3 l-1.5,5 4.5,-6 h-3 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 's3-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy - 6} h12 l-1.5,12 a2,2 0 0 1 -2,1.5 h-5 a2,2 0 0 1 -2,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <ellipse cx="${x + 20}" cy="${iy - 6}" rx="6" ry="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 16}" y1="${iy - 1}" x2="${x + 24}" y2="${iy - 1}" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'ebs-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 7}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 13}" y="${iy - 1.5}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 13}" y="${iy + 4}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <circle cx="${x + 16}" cy="${iy - 5}" r="0.8" fill="${stroke}"/>
                   <circle cx="${x + 16}" cy="${iy + 0.5}" r="0.8" fill="${stroke}"/>
                   <circle cx="${x + 16}" cy="${iy + 6}" r="0.8" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'efs-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 6} h5 l2,2 h7 a1.5,1.5 0 0 1 1.5,1.5 v8 a1.5,1.5 0 0 1 -1.5,1.5 h-14 a1.5,1.5 0 0 1 -1.5,-1.5 v-10 a1.5,1.5 0 0 1 1.5,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 16}" y1="${iy + 1}" x2="${x + 24}" y2="${iy + 1}" stroke="${stroke}" stroke-width="0.9"/>
                   <line x1="${x + 16}" y1="${iy + 4}" x2="${x + 21}" y2="${iy + 4}" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'aurora-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 1 10,0 v9 a5,2.5 0 0 1 -10,0 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 0 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 25},${iy - 6} l-3,6 h3.5 l-2,6 5,-7 h-3.5 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'elasticache-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 21},${iy - 7} l-5,8 h5 l-2,7 8,-9 h-5 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'opensearch-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 18}" cy="${iy - 2}" r="5.5" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <line x1="${x + 22}" y1="${iy + 2}" x2="${x + 27}" y2="${iy + 7}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
                   <circle cx="${x + 17}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy - 1.5}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'iam-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy - 4}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 14},${iy + 6} c0,-3 2.5,-4.5 6,-4.5 s6,1.5 6,4.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 24}" cy="${iy + 4}" r="1.5" fill="${stroke}"/>
                   <path d="M${x + 24},${iy + 5.5} v2.5 M${x + 24},${iy + 7} h1.5" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'secrets-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 20}" y1="${iy - 7}" x2="${x + 20}" y2="${iy - 5}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 20}" y1="${iy + 5}" x2="${x + 20}" y2="${iy + 7}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 13}" y1="${iy}" x2="${x + 15}" y2="${iy}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 25}" y1="${iy}" x2="${x + 27}" y2="${iy}" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 21},${iy + 1} l3,3 M${x + 23},${iy + 3} l1,-1" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'shield-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy - 7} h12 l2,4 c0,6 -5,9 -8,10 c-3,-1 -8,-4 -8,-10 z" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <path d="M${x + 20},${iy - 4} l-2,4 h3 l-1.5,4 4.5,-5 h-3 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'cognito-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 17}" cy="${iy - 4}" r="2.8" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <path d="M${x + 12},${iy + 5} c0,-2.5 2,-3.5 5,-3.5 s5,1 5,3.5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <circle cx="${x + 23}" cy="${iy - 3}" r="2.3" fill="none" stroke="${stroke}" stroke-width="1.0"/>
                   <path d="M${x + 21},${iy + 4.5} c0.5,-1.5 2,-2.5 4,-2.5 s3.5,0.8 3.5,2.5" fill="none" stroke="${stroke}" stroke-width="1.0"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'acm-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 7}" width="14" height="11" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 16}" y1="${iy - 4}" x2="${x + 24}" y2="${iy - 4}" stroke="${stroke}" stroke-width="0.9"/>
                   <line x1="${x + 16}" y1="${iy - 1.5}" x2="${x + 22}" y2="${iy - 1.5}" stroke="${stroke}" stroke-width="0.9"/>
                   <circle cx="${x + 20}" cy="${iy + 4}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1"/>
                   <path d="M${x + 19},${iy + 6} l-2,4 l3,-1.5 l3,1.5 l-2,-4" fill="none" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'sqs-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 5}" width="4" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 18}" y="${iy - 5}" width="4" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 23}" y="${iy - 5}" width="4" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <path d="M${x + 11},${iy} h2 M${x + 27},${iy} h2" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'amazonmq-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 15}" cy="${iy - 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 15}" cy="${iy + 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 25}" cy="${iy}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 25}" cy="${iy}" r="1" fill="${stroke}"/>
                   <path d="M${x + 17},${iy - 4} h3 q2,0 2,3 v1 M${x + 17},${iy + 4} h3 q2,0 2,-3" fill="none" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'cloudtrail-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <ellipse cx="${x + 17}" cy="${iy - 1}" rx="2" ry="3.5" transform="rotate(-20 ${x + 17} ${iy - 1})" fill="${stroke}" fill-opacity="0.8"/>
                   <circle cx="${x + 18.5}" cy="${iy - 5.5}" r="1" fill="${stroke}"/>
                   <ellipse cx="${x + 23}" cy="${iy + 4}" rx="2" ry="3.5" transform="rotate(20 ${x + 23} ${iy + 4})" fill="${stroke}" fill-opacity="0.8"/>
                   <circle cx="${x + 24.5}" cy="${iy - 0.5}" r="1" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'xray-box':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 14}" cy="${iy}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy - 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy + 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy}" r="2" fill="${stroke}"/>
                   <line x1="${x + 14}" y1="${iy}" x2="${x + 20}" y2="${iy - 5}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 14}" y1="${iy}" x2="${x + 20}" y2="${iy + 5}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 20}" y1="${iy - 5}" x2="${x + 26}" y2="${iy}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 20}" y1="${iy + 5}" x2="${x + 26}" y2="${iy}" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        break;

      case 'trapezoid':
        const trapSkew = Math.min(20, w * 0.15);
        content = `<polygon points="${x + trapSkew},${y} ${x + w - trapSkew},${y} ${x + w},${y + h} ${x},${y + h}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'delay':
        const rad = h / 2;
        content = `<path d="M${x},${y} h${w - rad} a${rad} ${rad} 0 0 1 0 ${h} h${-(w - rad)} z" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'prep':
        const hexIndent = Math.min(22, w * 0.15);
        content = `<polygon points="${x + hexIndent},${y} ${x + w - hexIndent},${y} ${x + w},${cy} ${x + w - hexIndent},${y + h} ${x + hexIndent},${y + h} ${x},${cy}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'collate':
        content = `<polygon points="${x},${y} ${x + w},${y} ${x},${y + h} ${x + w},${y + h}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'multi-document':
        const docWave = 8;
        const bH = h - docWave;
        content = `<path d="M${x + 6},${y - 4} h${w - 6} v${bH} c${-(w - 6) * 0.25} -${docWave}, ${-(w - 6) * 0.75} ${docWave}, ${-(w - 6)} 0 z" fill="${fill}" stroke="${stroke}" stroke-width="${sw * 0.7}" opacity="0.6"/>
                   <path d="M${x},${y} h${w} v${bH} c${-w * 0.25} -${docWave}, ${-w * 0.75} ${docWave}, ${-w} 0 z" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'associative-entity':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ${commonOpts}/>
                   <polygon points="${cx},${y + 4} ${x + w - 6},${cy} ${cx},${y + h - 4} ${x + 6},${cy}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
        break;

      case 'progress-bar':
        const fillW = Math.max(0, Math.min(w, w * 0.75));
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>
                   <rect x="${x + 2}" y="${y + 2}" width="${fillW - 4}" height="${h - 4}" rx="${(h - 4) / 2}" fill="${stroke}" fill-opacity="0.18"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-timer':
        content = `<circle cx="${cx}" cy="${cy}" r="${w / 2}" ${commonOpts}/>
                   <circle cx="${cx}" cy="${cy}" r="${w / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>
                   <path d="M${cx} ${cy - 8} v8 l6 4" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-msg':
        content = `<circle cx="${cx}" cy="${cy}" r="${w / 2}" ${commonOpts}/>
                   <circle cx="${cx}" cy="${cy}" r="${w / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>
                   <rect x="${cx - 8}" y="${cy - 5}" width="16" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${cx - 8} ${cy - 5} l8 6 8 -6" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-manual-task':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <path d="M${x + 10} ${y + 18} v-6 a2 2 0 0 1 4 0 v6 m0 -4 a2 2 0 0 1 4 0 v4 m0 -3 a2 2 0 0 1 4 0 v5 c0 4 -3 6 -6 6 h-2 c-3 0 -5 -3 -5 -5 v-4 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-terminate':
        content = `<circle cx="${cx}" cy="${cy}" r="${w / 2}" ${commonOpts} stroke-width="${Math.max(3, sw * 2)}"/>
                   <circle cx="${cx}" cy="${cy}" r="${w / 2 - 6}" fill="${stroke}"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-error-end':
        content = `<circle cx="${cx}" cy="${cy}" r="${w / 2}" ${commonOpts} stroke-width="${Math.max(3, sw * 2)}"/>
                   <polygon points="${cx - 4},${cy - 8} ${cx + 6},${cy - 8} ${cx - 1},${cy} ${cx + 5},${cy} ${cx - 4},${cy + 8} ${cx},${cy + 1} ${cx - 5},${cy + 1}" fill="${stroke}"/>` + renderBoxText(e, r);
        break;

      case 'bpmn-sub-process':
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>
                   <rect x="${cx - 7}" y="${y + h - 14}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${cx} ${y + h - 11} v6 M${cx - 3} ${y + h - 8} h6" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, h: r.h - 14 });
        break;

      case 'isa-tri':
        content = `<polygon points="${cx},${y} ${x + w},${y + h} ${x},${y + h}" ${commonOpts}/>` + renderBoxText(e, r);
        break;

      case 'bpmn-gateway-event':
        content = `<polygon points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}" ${commonOpts}/>
                   <circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${cx},${cy - 7} ${cx + 7},${cy - 2} ${cx + 4},${cy + 7} ${cx - 4},${cy + 7} ${cx - 7},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, r);
        break;

      case 'offpage':
        content = `<polygon points="${x},${y} ${x + w},${y} ${x + w},${y + h * 0.65} ${cx},${y + h} ${x},${y + h * 0.65}" ${commonOpts}/>` + renderBoxText(e, { ...r, h: r.h * 0.75 });
        break;

      case 'destruction':
        content = `<path d="M${x + 4} ${y + 4} L${x + w - 4} ${y + h - 4} M${x + w - 4} ${y + 4} L${x + 4} ${y + h - 4}" stroke="${stroke}" stroke-width="${Math.max(2.5, sw * 2)}" stroke-linecap="round"/>`;
        break;

      default:
        // Default standard rectangle
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>` + renderBoxText(e, r);
        break;
    }
  } else if (e.t === 'table') {
    const { x, y, w, h } = r;
    const lns = lines(e.text);
    const headerTitle = lns[0] || 'Table';
    const headerHeight = 28;
    const fs = e.fs || 12;
    const stroke = isDark && (!e.stroke || e.stroke === '#1a1a1a' || e.stroke === K.ink) ? '#384355' : (e.stroke || K.ink);
    const sw = e.sw || 1.2;
    const tableBodyFill = isDark ? '#161b22' : '#ffffff';
    const headerFill = e.fill || (isDark ? 'rgba(59,130,246,0.18)' : 'rgba(37,99,235,0.1)');
    const tableTextColor = isDark && (!e.tc || e.tc === '#1a1a1a' || e.tc === K.ink) ? '#f0f6fc' : (e.tc || K.ink);

    content = `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${tableBodyFill}"/>
      <rect x="${x}" y="${y}" width="${w}" height="${headerHeight}" rx="6" fill="${headerFill}"/>
      <rect x="${x}" y="${y + headerHeight - 6}" width="${w}" height="6" fill="${headerFill}"/>
      <line x1="${x}" y1="${y + headerHeight}" x2="${x + w}" y2="${y + headerHeight}" stroke="${stroke}" stroke-width="${sw}"/>
      <text x="${x + 12}" y="${y + 18}" font-family="${fnt.f1}" font-size="${fs}" font-weight="700" fill="${tableTextColor}">${esc(headerTitle)}</text>
    `;

    let curY = y + headerHeight;
    lns.slice(1).forEach(row => {
      const trimmed = row.trim();
      if (trimmed === '---') {
        const dividerStroke = isDark ? 'rgba(255, 255, 255, 0.15)' : stroke;
        content += `<line x1="${x}" y1="${curY + 4}" x2="${x + w}" y2="${curY + 4}" stroke="${dividerStroke}" stroke-width="0.8" stroke-dasharray="2 2"/>`;
        curY += 8;
      } else {
        const parts = row.split('|').map(p => p.trim());
        const col1 = parts[0] || '';
        const col2 = parts[1] || '';
        const col3 = parts[2] || '';

        content += `<text x="${x + 12}" y="${curY + 15}" font-family="${fnt.f2}" font-size="${fs * 0.8}" font-weight="500" fill="${tableTextColor}">${esc(col1)}</text>`;
        if (col2) {
          const col2Color = isDark ? '#94a3b8' : K.mu;
          content += `<text x="${x + w * 0.52}" y="${curY + 15}" font-family="${fnt.f2}" font-size="${fs * 0.74}" fill="${col2Color}">${esc(col2)}</text>`;
        }
        if (col3) {
          const isPK = col3.includes('PK');
          const isFK = col3.includes('FK');
          const badgeColor = isPK ? '#f59e0b' : isFK ? (isDark ? '#60a5fa' : '#2563eb') : (isDark ? '#94a3b8' : K.mu);
          content += `<text x="${x + w - 12}" y="${curY + 15}" text-anchor="end" font-family="${fnt.f2}" font-size="${fs * 0.72}" font-weight="700" fill="${badgeColor}">${esc(col3)}</text>`;
        }
        curY += 22;
      }
    });

    content += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${stroke}" stroke-width="${sw}"${dashAttr}/>`;
  } else if (e.t === 'life') {
    const { x, y, w, h } = r;
    const cx = x + w / 2;
    const headerHeight = 36;
    const stroke = isDark && (!e.stroke || e.stroke === '#1a1a1a' || e.stroke === K.ink) ? '#384355' : (e.stroke || K.ink);
    const lifeFill = isDark && (!e.fill || e.fill === '#ffffff') ? '#1c202c' : (e.fill || '#ffffff');
    const lifeTextColor = isDark && (!e.tc || e.tc === '#1a1a1a' || e.tc === K.ink) ? '#f0f6fc' : (e.tc || K.ink);
    const lineStroke = isDark ? 'rgba(255, 255, 255, 0.25)' : K.mu;

    content = `
      <line x1="${cx}" y1="${y + headerHeight}" x2="${cx}" y2="${y + h}" stroke="${lineStroke}" stroke-width="1.2" stroke-dasharray="4 3"/>
      <rect x="${cx - 10}" y="${y + headerHeight}" width="20" height="${h - headerHeight}" fill="transparent"/>
      <rect x="${x}" y="${y}" width="${w}" height="${headerHeight}" rx="6" fill="${lifeFill}" stroke="${stroke}" stroke-width="${e.sw || 1.2}"${dashAttr}/>
      <text x="${cx}" y="${y + 22}" text-anchor="middle" font-family="${fnt.f1}" font-size="${e.fs || 12}" font-weight="600" fill="${lifeTextColor}">${esc(lines(e.text)[0] || 'Actor')}</text>
    `;
  } else if (e.t === 'text') {
    const lns = lines(e.text);
    const fs = e.fs || 12;
    const fontFam = e.font ? resolveFont(e).f1 : (e.mono ? fnt.f2 : (e.serif ? fnt.f3 : fnt.f1));
    const weight = e.bold ? '700' : (e.weight || (e.role && e.role.startsWith('heading') ? '700' : '400'));
    const fontStyle = e.italic ? 'italic' : (e.style || 'normal');
    const textDecoration = e.underline ? 'underline' : 'none';
    const fill = isDark && (e.tc === '#1a1a1a' || e.tc === '#000000' || !e.tc || e.tc === K.ink) ? '#f0f6fc' : (e.tc || K.ink);

    content = `
      <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="transparent"/>
      <text x="${e.x}" y="${e.y}" text-anchor="${e.anchor || 'start'}" font-family="${fontFam}" font-size="${fs}" font-weight="${weight}" font-style="${fontStyle}" text-decoration="${textDecoration}" fill="${fill}">
        ${lns.map((t, i) => `<tspan x="${e.x}" dy="${i === 0 ? 0 : fs * 1.3}">${esc(t)}</tspan>`).join('')}
      </text>
    `;
  } else if (e.t === 'legend') {
    const legendBg = isDark ? '#161b22' : canvasBg;
    const legendBorder = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(100,116,139,0.2)';
    const legendText = isDark ? '#cbd5e1' : K.mu;
    content = `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="6" fill="${legendBg}" stroke="${legendBorder}" stroke-width="1"/>`;
    if (e.orient === 'vertical') {
      let curY = e.y;
      (e.items || []).forEach(([color, label]) => {
        content += `
          <rect x="${e.x + 2}" y="${curY - 6}" width="12" height="12" rx="3" fill="${color}"/>
          <text x="${e.x + 20}" y="${curY + 4}" font-family="${fnt.f2}" font-size="10" font-weight="500" fill="${legendText}">${esc(label)}</text>
        `;
        curY += 22;
      });
    } else {
      let curX = e.x;
      (e.items || []).forEach(([color, label]) => {
        content += `
          <rect x="${curX}" y="${e.y - 6}" width="12" height="12" rx="3" fill="${color}"/>
          <text x="${curX + 18}" y="${e.y + 4}" font-family="${fnt.f2}" font-size="10" font-weight="500" fill="${legendText}">${esc(label)}</text>
        `;
        curX += 18 + label.length * 5.6 + 22;
      });
    }
  } else if (e.t === 'line') {
    const R = route(e, getEl);
    let color = e.stroke || (isDark ? '#94a3b8' : K.mu);
    if (isDark && (color === '#1a1a1a' || color === '#000000' || color === K.ink || color === K.mu || !e.stroke)) {
      color = '#94a3b8';
    }
    const sw = e.sw || 1.2;
    const pathD = R.d || 'M' + R.pts.map(q => q.map(v => +v.toFixed(1)).join(',')).join('L');

    const mStart = getMarkerId(e.h1, color, canvasBg);
    const mEnd = getMarkerId(e.h2, color, canvasBg);

    const startAttr = mStart ? ` marker-start="url(#${mStart})"` : '';
    const endAttr = mEnd ? ` marker-end="url(#${mEnd})"` : '';

    content = `
      <path d="${pathD}" fill="none" stroke="${color}" stroke-width="${sw}"${dashAttr} stroke-linejoin="round" stroke-linecap="round"${startAttr}${endAttr}/>
      <path d="${pathD}" fill="none" stroke="transparent" stroke-width="16" pointer-events="stroke"/>
    `;

    const allLabels = getLineLabels(e);
    if (allLabels.length > 0) {
      const fs = e.fs || e.labelFs || 10;
      const labelFont = e.font ? resolveFont(e).f1 : fnt.f2;
      allLabels.forEach((lbl, idx) => {
        const txt = typeof lbl === 'string' ? lbl : lbl.text;
        if (!txt || !txt.trim()) return;
        const posRatio = (typeof lbl === 'object' && lbl.pos != null)
          ? lbl.pos
          : (allLabels.length === 1 ? (e.lpRatio != null ? e.lpRatio : 0.5) : (idx + 1) / (allLabels.length + 1));
        const pt = lpoly(R.pts, Math.max(0.05, Math.min(0.95, posRatio)));
        const labelLx = (lbl.lx != null ? lbl.lx : (idx === 0 && e.lx != null ? e.lx : 0));
        const labelLy = (lbl.ly != null ? lbl.ly : (idx === 0 && e.ly != null ? e.ly : 0));
        const lx = pt[0] + labelLx;
        const ly = pt[1] + 3 + labelLy;
        let lblColor = (typeof lbl === 'object' && lbl.color) ? lbl.color : (e.labelColor || color);
        if (isDark && (lblColor === '#1a1a1a' || lblColor === '#000000' || lblColor === K.ink)) {
          lblColor = '#f0f6fc';
        }
        content += `
          <text x="${lx}" y="${ly}" text-anchor="middle" font-family="${labelFont}" font-size="${fs}" font-weight="600" fill="${lblColor}" stroke="${canvasBg}" stroke-width="${Math.max(4, fs * 0.45)}" paint-order="stroke">
            ${esc(txt)}
          </text>
        `;
      });
    }
  }

  return `<g data-id="${e.id}">${content}</g>`;
}

/**
 * Helper to get all labels defined along a line
 */
export function getLineLabels(line) {
  if (!line) return [];
  if (Array.isArray(line.labels) && line.labels.length > 0) {
    return line.labels;
  }
  if (line.label && String(line.label).trim()) {
    return [{
      text: line.label,
      pos: line.lpRatio != null ? line.lpRatio : (line.mid != null ? line.mid : 0.5),
      lx: line.lx || 0,
      ly: line.ly || 0
    }];
  }
  return [];
}

/**
 * Render editor selection handles, marquee rect, and line vertices overlay
 */
export function renderOverlayUI(elements, selectedSet, viewport, state) {
  let out = '';
  const invZoom = 1 / viewport.z;
  const hs = 8 * invZoom;
  const strokeW = 1.5 * invZoom;

  const handle = (kind, x, y, idx = null) =>
    `<rect data-hd="${kind}" ${idx != null ? `data-i="${idx}" ` : ''}x="${x - hs / 2}" y="${y - hs / 2}" width="${hs}" height="${hs}" rx="${hs / 4}" fill="#ffffff" stroke="#2563eb" stroke-width="${strokeW}"/>`;

  const getEl = id => elements.find(e => e.id === id);
  const single = selectedSet.size === 1 ? getEl([...selectedSet][0]) : null;

  // Light border around diagram - resize handles only show when clicked/focused
  const activeScene = (state && state.scene) ? state.scene : (typeof state !== 'undefined' && state && state.frame ? state : null);
  const fr = activeScene && activeScene.frame;
  if (fr && fr.enabled !== false && fr.w > 0) {
    const isDark = activeScene.bg && (
      activeScene.bg.toLowerCase() === '#1e1e1e' ||
      activeScene.bg.toLowerCase() === '#0f172a' ||
      activeScene.bg.toLowerCase() === '#18181b' ||
      activeScene.bg.toLowerCase() === '#151515' ||
      activeScene.bg.toLowerCase() === '#111827'
    );
    const isFocused = !!(state && state.frameFocused);
    const fStroke = isFocused
      ? (isDark ? '#60a5fa' : '#2563eb')
      : (isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.15)');
    const handleBorder = isDark ? '#60a5fa' : '#2563eb';
    const handleFill = isDark ? '#1e293b' : '#ffffff';
    const fHs = 9 * invZoom;

    // Invisible wide clickable border to focus boundary when clicked
    out += `<rect data-hd="frame-border" x="${fr.x}" y="${fr.y}" width="${fr.w}" height="${fr.h}" fill="none" stroke="transparent" stroke-width="${14 * invZoom}" pointer-events="stroke" style="cursor:pointer;" title="Click to focus & resize diagram boundary"/>`;

    // Visible boundary outline
    out += `<rect x="${fr.x}" y="${fr.y}" width="${fr.w}" height="${fr.h}" fill="none" stroke="${fStroke}" stroke-width="${(isFocused ? 1.8 : 1.2) * invZoom}" stroke-dasharray="${isFocused ? '' : `${7 * invZoom} ${5 * invZoom}`}" rx="${12 * invZoom}" pointer-events="none"/>`;

    // 8 resize handles - ONLY GIVEN WHEN CLICKED AND FOCUSED
    if (isFocused) {
      const fHandle = (kind, hx, hy) =>
        `<rect data-hd="frame-${kind}" x="${hx - fHs / 2}" y="${hy - fHs / 2}" width="${fHs}" height="${fHs}" rx="${2.5 * invZoom}" fill="${handleFill}" stroke="${handleBorder}" stroke-width="${1.5 * invZoom}" style="cursor:${kind}-resize" title="Drag to resize diagram border"/>`;

      out += fHandle('nw', fr.x, fr.y);
      out += fHandle('ne', fr.x + fr.w, fr.y);
      out += fHandle('sw', fr.x, fr.y + fr.h);
      out += fHandle('se', fr.x + fr.w, fr.y + fr.h);
      out += fHandle('n', fr.x + fr.w / 2, fr.y);
      out += fHandle('s', fr.x + fr.w / 2, fr.y + fr.h);
      out += fHandle('w', fr.x, fr.y + fr.h / 2);
      out += fHandle('e', fr.x + fr.w, fr.y + fr.h / 2);
    }
  }

  // Selected bounding boxes
  selectedSet.forEach(id => {
    const el = getEl(id);
    if (!el) return;

    if (el.t !== 'line') {
      const r = G(el);
      out += `<rect x="${r.x - 3 * invZoom}" y="${r.y - 3 * invZoom}" width="${r.w + 6 * invZoom}" height="${r.h + 6 * invZoom}" fill="none" stroke="#2563eb" stroke-width="${1.2 * invZoom}" stroke-dasharray="${5 * invZoom} ${3 * invZoom}" pointer-events="none"/>`;
    } else {
      const R = route(el, getEl);
      out += `<path d="M${R.pts.join('L')}" fill="none" stroke="#2563eb" stroke-opacity="0.3" stroke-width="${7 * invZoom}" pointer-events="none"/>`;
    }
  });

  // Single element resize / endpoint handles
  if (single && (!state || !state.marq)) {
    const el = single;
    if (el.t === 'box') {
      const r = G(el);
      out += handle('nw', r.x, r.y);
      out += handle('ne', r.x + r.w, r.y);
      out += handle('sw', r.x, r.y + r.h);
      out += handle('se', r.x + r.w, r.y + r.h);
    } else if (el.t === 'table') {
      const r = G(el);
      out += handle('e', r.x + r.w, r.y + r.h / 2);
    } else if (el.t === 'life') {
      const r = G(el);
      out += handle('s', r.x + r.w / 2, r.y + r.h);
    }

    // 3 Connection Anchor Ports per side (12 ports total: middle + 2 quarter points)
    if (el.t !== 'line' && el.shape !== 'zone') {
      const portItems = getPortList(el);
      const prMid = 5.2 * invZoom;
      const prSide = 4.0 * invZoom;
      const psw = 1.6 * invZoom;

      portItems.forEach(p => {
        const pr = p.isMid ? prMid : prSide;
        out += `<circle data-hd="port" data-id="${el.id}" data-port="${p.id}" cx="${p.x}" cy="${p.y}" r="${pr}" fill="#ffffff" stroke="${K.ac}" stroke-width="${psw}" style="cursor:crosshair" title="Connect from ${p.label}"/>`;
      });
    }

    if (el.t === 'line') {
      const R = route(el, getEl);
      const q = R.pts;

      // 1. Line Endpoints (Start & End connection handles)
      out += handle('a', q[0][0], q[0][1]);
      out += handle('b', q[q.length - 1][0], q[q.length - 1][1]);

      // 2. Intermediate Waypoint Handles (drag to adjust, double-click to remove)
      for (let i = 1; i < q.length - 1; i++) {
        const v = q[i];
        out += `<circle data-hd="v" data-i="${i}" cx="${v[0]}" cy="${v[1]}" r="${6 * invZoom}" fill="#ffffff" stroke="#1f3a5f" stroke-width="${2 * invZoom}" style="cursor:move" title="Drag to adjust waypoint. Double-click to remove."/>`;
        out += `<circle cx="${v[0]}" cy="${v[1]}" r="${2.5 * invZoom}" fill="#1f3a5f" pointer-events="none"/>`;
      }

      // 3. Segment Midpoint Insert Handles (+ icon to insert point)
      for (let i = 0; i < q.length - 1; i++) {
        const mx = (q[i][0] + q[i + 1][0]) / 2;
        const my = (q[i][1] + q[i + 1][1]) / 2;
        out += `<g data-hd="ins" data-i="${i}" style="cursor:copy" title="Click or drag to add waypoint">
          <circle cx="${mx}" cy="${my}" r="${12 * invZoom}" fill="transparent"/>
          <circle cx="${mx}" cy="${my}" r="${5.5 * invZoom}" fill="#ffffff" stroke="${K.ac}" stroke-width="${1.5 * invZoom}"/>
          <path d="M${mx - 2.5 * invZoom},${my} h${5 * invZoom} M${mx},${my - 2.5 * invZoom} v${5 * invZoom}" stroke="${K.ac}" stroke-width="${1.5 * invZoom}" stroke-linecap="round" pointer-events="none"/>
        </g>`;
      }

      // 4. Default Orthogonal Midpoint Shift (when in auto 2-point mode)
      if (q.length === 4 && R.mh && (!el.p || el.p.length <= 2)) {
        out += `<circle data-hd="m" cx="${R.mh[0]}" cy="${R.mh[1]}" r="${4.5 * invZoom}" fill="${K.ac}" stroke="#ffffff" stroke-width="${1.2 * invZoom}" style="cursor:move" title="Drag to adjust elbow trunk position"/>`;
      }

      // 5. Line Label Position & Move Handle
      const lineLabels = getLineLabels(el);
      if (lineLabels.length > 0) {
        lineLabels.forEach((lbl, idx) => {
          const txt = typeof lbl === 'string' ? lbl : lbl.text;
          if (!txt || !txt.trim()) return;
          const posRatio = (typeof lbl === 'object' && lbl.pos != null)
            ? lbl.pos
            : (lineLabels.length === 1 ? (el.lpRatio != null ? el.lpRatio : 0.5) : (idx + 1) / (lineLabels.length + 1));
          const pt = lpoly(R.pts, Math.max(0.05, Math.min(0.95, posRatio)));
          const labelLx = (lbl.lx != null ? lbl.lx : (idx === 0 && el.lx != null ? el.lx : 0));
          const labelLy = (lbl.ly != null ? lbl.ly : (idx === 0 && el.ly != null ? el.ly : 0));
          const lx = pt[0] + labelLx;
          const ly = pt[1] + labelLy;
          out += `<g data-hd="label" data-id="${el.id}" data-i="${idx}" style="cursor:move" title="Drag 'T' to slide text along line or adjust offset">
            <circle cx="${lx}" cy="${ly}" r="${7.5 * invZoom}" fill="#ffffff" stroke="${K.ac}" stroke-width="${1.6 * invZoom}"/>
            <text x="${lx}" y="${ly + 3 * invZoom}" text-anchor="middle" font-family="${F2}" font-size="${8 * invZoom}" font-weight="700" fill="${K.ac}" pointer-events="none">T</text>
          </g>`;
        });
      } else {
        const midRatio = el.lpRatio != null ? el.lpRatio : (el.mid != null ? el.mid : 0.5);
        const pt = lpoly(R.pts, Math.max(0.05, Math.min(0.95, midRatio)));
        const lx = pt[0] + (el.lx || 0);
        const ly = pt[1] + (el.ly || 0);
        out += `<g data-hd="add-label" data-id="${el.id}" style="cursor:pointer" title="Click or drag 'T' to add text label on line">
          <circle cx="${lx}" cy="${ly}" r="${7.5 * invZoom}" fill="#ffffff" stroke="${K.ac}" stroke-width="${1.4 * invZoom}" stroke-dasharray="${3 * invZoom} ${2 * invZoom}"/>
          <text x="${lx}" y="${ly + 3 * invZoom}" text-anchor="middle" font-family="${F2}" font-size="${8 * invZoom}" font-weight="700" fill="${K.ac}" pointer-events="none">T</text>
        </g>`;
      }
    }
  }

  // Click-to-connect active source and trailing dashed line
  if (state && state.connectSourceId) {
    const srcEl = getEl(state.connectSourceId);
    if (srcEl) {
      const r = G(srcEl);
      const cx = r.x + r.w / 2;      const cy = r.y + r.h / 2;
      out += `<rect x="${r.x - 4 * invZoom}" y="${r.y - 4 * invZoom}" width="${r.w + 8 * invZoom}" height="${r.h + 8 * invZoom}" fill="none" stroke="${K.ac}" stroke-width="${2 * invZoom}" stroke-dasharray="${5 * invZoom} ${3 * invZoom}"/>`;
      out += `<text x="${cx}" y="${r.y - 8 * invZoom}" text-anchor="middle" font-family="${F1}" font-size="${11 * invZoom}" font-weight="600" fill="${K.ac}">Click any port or component to connect</text>`;

      const portItems = getPortList(srcEl);
      let startPt = [cx, cy];
      portItems.forEach(p => {
        const isSrcPort = state.connectSourcePort === p.id;
        if (isSrcPort) startPt = [p.x, p.y];
        const pr = (isSrcPort ? 7 : (p.isMid ? 5 : 3.8)) * invZoom;
        const pFill = isSrcPort ? K.ac : '#ffffff';
        out += `<circle data-hd="port" data-id="${srcEl.id}" data-port="${p.id}" cx="${p.x}" cy="${p.y}" r="${pr}" fill="${pFill}" stroke="${K.ac}" stroke-width="${1.8 * invZoom}" style="cursor:crosshair" title="Connect from ${p.label}"/>`;
      });

      if (state.connectCurrentPoint) {
        const c2 = state.connectCurrentPoint;
        out += `<line x1="${startPt[0]}" y1="${startPt[1]}" x2="${c2[0]}" y2="${c2[1]}" stroke="${K.ac}" stroke-width="${1.8 * invZoom}" stroke-dasharray="${6 * invZoom} ${4 * invZoom}" pointer-events="none"/>`;
      }
    }
  }

  // Hovered target shape in connect mode
  if (state && state.connectHoverShape) {
    const hr = G(state.connectHoverShape);
    out += `<rect x="${hr.x - 4 * invZoom}" y="${hr.y - 4 * invZoom}" width="${hr.w + 8 * invZoom}" height="${hr.h + 8 * invZoom}" fill="none" stroke="#10b981" stroke-width="${2 * invZoom}" stroke-dasharray="${4 * invZoom} ${2 * invZoom}"/>`;

    const targetPorts = getPortList(state.connectHoverShape);
    targetPorts.forEach(p => {
      const isHovered = state.connectHoverPort === p.id;
      const pr = (isHovered ? 7.5 : (p.isMid ? 5 : 3.8)) * invZoom;
      const pFill = isHovered ? '#10b981' : '#ffffff';
      out += `<circle data-hd="port" data-id="${state.connectHoverShape.id}" data-port="${p.id}" cx="${p.x}" cy="${p.y}" r="${pr}" fill="${pFill}" stroke="#10b981" stroke-width="${2 * invZoom}" style="cursor:crosshair" title="Attach to ${p.label}"/>`;
      if (isHovered) {
        out += `<circle cx="${p.x}" cy="${p.y}" r="${11 * invZoom}" fill="none" stroke="#10b981" stroke-width="${1.5 * invZoom}" stroke-dasharray="${3 * invZoom} ${2 * invZoom}"/>`;
      }
    });
  }

  // Hover indicator during connector drawing
  if (state && state.hv) {
    const r = G(state.hv);
    out += `<rect x="${r.x - 4 * invZoom}" y="${r.y - 4 * invZoom}" width="${r.w + 8 * invZoom}" height="${r.h + 8 * invZoom}" fill="none" stroke="#10b981" stroke-width="${2.5 * invZoom}" stroke-dasharray="${4 * invZoom} ${2 * invZoom}" pointer-events="none"/>`;
  }

  // Marquee selection box
  if (state && state.k === 'mq') {
    const a = state.s;
    const b = state.c;
    const minX = Math.min(a[0], b[0]);
    const minY = Math.min(a[1], b[1]);
    const w = Math.abs(a[0] - b[0]);
    const h = Math.abs(a[1] - b[1]);
    out += `<rect x="${minX}" y="${minY}" width="${w}" height="${h}" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="${invZoom}" stroke-dasharray="${4 * invZoom}"/>`;
  }

  return out;
}
