(() => {
  // js/config.js
  var K = {
    ink: "#1a1a1a",
    mu: "#5a5a5a",
    ac: "#c8102e",
    lk: "#1f3a5f",
    bg: "#faf9f7",
    white: "#ffffff",
    green: "#10b981",
    orange: "#f59e0b",
    purple: "#8b5cf6",
    rose: "#c8102e"
  };
  var DEFAULT_COLOR_THEMES = Object.freeze([
    {
      id: "spectrum-15",
      name: "Spectrum (15 Colors)",
      primary: "#2563eb",
      // Blue
      secondary: "#16a34a",
      // Green
      ink: "#0f172a",
      // Deep Slate Ink
      mu: "#64748b",
      // Muted Slate
      bg: "#f8fafc",
      // Canvas BG
      accent: "#2563eb",
      fill: "rgba(37, 99, 235, 0.08)",
      palette: [
        { name: "Red", c: "#dc2626" },
        { name: "Rose", c: "#e11d48" },
        { name: "Orange", c: "#ea580c" },
        { name: "Amber", c: "#d97706" },
        { name: "Yellow", c: "#ca8a04" },
        { name: "Lime", c: "#65a30d" },
        { name: "Green", c: "#16a34a" },
        { name: "Teal", c: "#0d9488" },
        { name: "Cyan", c: "#0284c7" },
        { name: "Blue", c: "#2563eb" },
        { name: "Indigo", c: "#4f46e5" },
        { name: "Purple", c: "#9333ea" },
        { name: "Pink", c: "#db2777" },
        { name: "Brown", c: "#78350f" },
        { name: "Slate", c: "#475569" }
      ],
      colors: [
        "#dc2626",
        "#e11d48",
        "#ea580c",
        "#d97706",
        "#ca8a04",
        "#65a30d",
        "#16a34a",
        "#0d9488",
        "#0284c7",
        "#2563eb",
        "#4f46e5",
        "#9333ea",
        "#db2777",
        "#78350f",
        "#475569",
        "#000000",
        "#ffffff"
      ],
      isDefault: true
    },
    {
      id: "modern-blue",
      name: "Modern Blue (Default)",
      primary: "#1d4ed8",
      // Royal Blue
      secondary: "#0284c7",
      // Sky Blue
      ink: "#0f172a",
      // Deep Slate Ink
      mu: "#64748b",
      // Slate Muted
      bg: "#f8fafc",
      // Slate Canvas BG
      accent: "#1d4ed8",
      fill: "rgba(29, 78, 216, 0.08)",
      colors: ["#1d4ed8", "#0284c7", "#0f172a", "#64748b", "#f8fafc", "#000000", "#ffffff"],
      isDefault: true
    },
    {
      id: "red-focus",
      name: "Red Focus",
      primary: "#c8102e",
      // Lambda Authorizer focal crimson
      secondary: "#1f3a5f",
      // HTTP / OIDC API link navy
      ink: "#1a1a1a",
      // Canonical body ink
      mu: "#5a5a5a",
      // Subtext & internal AWS calls
      bg: "#faf9f7",
      // Paper canvas (--color-paper)
      accent: "#c8102e",
      fill: "rgba(200, 16, 46, 0.08)",
      colors: ["#c8102e", "#1f3a5f", "#1a1a1a", "#5a5a5a", "#faf9f7", "#000000", "#ffffff"],
      isDefault: true
    },
    {
      id: "editorial",
      name: "Curated Editorial",
      primary: "#eb6c36",
      secondary: "#1f3a5f",
      ink: "#1a1a1a",
      mu: "#5a5a5a",
      bg: "#faf9f7",
      accent: "#eb6c36",
      fill: "rgba(235, 108, 54, 0.08)",
      colors: ["#eb6c36", "#1f3a5f", "#1a1a1a", "#5a5a5a", "#faf9f7", "#000000", "#ffffff"],
      isDefault: true
    },
    {
      id: "slate-minimal",
      name: "Slate Minimal",
      primary: "#334155",
      secondary: "#64748b",
      ink: "#0f172a",
      mu: "#64748b",
      bg: "#f8fafc",
      accent: "#475569",
      fill: "rgba(51, 65, 85, 0.08)",
      colors: ["#334155", "#64748b", "#0f172a", "#475569", "#f8fafc"],
      isDefault: true
    },
    {
      id: "emerald-tech",
      name: "Emerald Tech",
      primary: "#059669",
      secondary: "#10b981",
      ink: "#064e3b",
      mu: "#047857",
      bg: "#f0fdf4",
      accent: "#059669",
      fill: "rgba(5, 150, 105, 0.08)",
      colors: ["#059669", "#10b981", "#064e3b", "#047857", "#f0fdf4"],
      isDefault: true
    },
    {
      id: "violet-cloud",
      name: "Violet Cloud",
      primary: "#7c3aed",
      secondary: "#8b5cf6",
      ink: "#2e1065",
      mu: "#6d28d9",
      bg: "#faf5ff",
      accent: "#7c3aed",
      fill: "rgba(124, 58, 237, 0.08)",
      colors: ["#7c3aed", "#8b5cf6", "#2e1065", "#6d28d9", "#faf5ff"],
      isDefault: true
    },
    {
      id: "amber-glow",
      name: "Amber Glow",
      primary: "#d97706",
      secondary: "#f59e0b",
      ink: "#451a03",
      mu: "#b45309",
      bg: "#fffbeb",
      accent: "#d97706",
      fill: "rgba(217, 119, 6, 0.08)",
      colors: ["#d97706", "#f59e0b", "#451a03", "#b45309", "#fffbeb"],
      isDefault: true
    }
  ]);
  var DEFAULT_THEME_IDS = new Set(DEFAULT_COLOR_THEMES.map((t) => t.id));
  function loadCustomThemesFromStorage() {
    if (typeof localStorage === "undefined") return [];
    try {
      const raw = localStorage.getItem("diagram_editor_custom_themes");
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  var COLOR_THEMES = [...DEFAULT_COLOR_THEMES, ...loadCustomThemesFromStorage()];
  function isDefaultTheme(themeId) {
    if (!themeId) return false;
    const tid = String(themeId).toLowerCase().replace(/\s+/g, "-");
    return DEFAULT_THEME_IDS.has(tid) || DEFAULT_COLOR_THEMES.some((t) => t.id === tid || t.name.toLowerCase() === String(themeId).toLowerCase());
  }
  function isValidThemeColor(str) {
    if (typeof str !== "string") return false;
    const s = str.trim();
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(s)) return true;
    if (/^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(\s*,\s*[\d.]+\s*)?\)$/i.test(s)) return true;
    if (/^rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?(\s*,\s*[\d.]+\s*)?\)$/i.test(s)) return true;
    return false;
  }
  function validateAndFormatTheme(data) {
    let obj = data;
    if (typeof data === "string") {
      try {
        obj = JSON.parse(data);
      } catch (err) {
        return { valid: false, error: `Invalid JSON syntax: ${err.message}` };
      }
    }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
      return { valid: false, error: "Theme must be a valid JSON object." };
    }
    if (!obj.name || typeof obj.name !== "string" || !obj.name.trim()) {
      return { valid: false, error: 'Theme "name" is required and must be a non-empty string.' };
    }
    const name = obj.name.trim();
    const id = (obj.id || name.toLowerCase().replace(/[^a-z0-9_-]/g, "-")).toLowerCase();
    if (isDefaultTheme(id) || isDefaultTheme(name)) {
      return { valid: false, error: `Default color themes are protected and cannot be modified or overwritten ("${name}").` };
    }
    if (!obj.primary || !isValidThemeColor(obj.primary)) {
      return { valid: false, error: 'Theme requires a valid "primary" color (e.g. "#2563eb" or "rgba(37,99,235,1)").' };
    }
    if (!obj.bg || !isValidThemeColor(obj.bg)) {
      return { valid: false, error: 'Theme requires a valid "bg" (background) color (e.g. "#ffffff" or "#0f172a").' };
    }
    const rawColors = Array.isArray(obj.colors) ? obj.colors : Array.isArray(obj.palette) ? obj.palette : [];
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
    const secondary = obj.secondary && isValidThemeColor(obj.secondary) ? obj.secondary.trim() : rawColors[1] && isValidThemeColor(rawColors[1]) ? rawColors[1].trim() : primary;
    const ink = obj.ink && isValidThemeColor(obj.ink) ? obj.ink.trim() : rawColors[2] && isValidThemeColor(rawColors[2]) ? rawColors[2].trim() : "#1a1a1a";
    const mu = obj.mu && isValidThemeColor(obj.mu) ? obj.mu.trim() : rawColors[3] && isValidThemeColor(rawColors[3]) ? rawColors[3].trim() : "#5a5a5a";
    const accent = obj.accent && isValidThemeColor(obj.accent) ? obj.accent.trim() : rawColors[4] && isValidThemeColor(rawColors[4]) ? rawColors[4].trim() : primary;
    const fill = obj.fill && isValidThemeColor(obj.fill) ? obj.fill.trim() : `rgba(26, 26, 26, 0.08)`;
    const colorSet = /* @__PURE__ */ new Set([
      primary,
      secondary,
      ink,
      mu,
      bg,
      accent,
      ...rawColors.map((c) => c.trim())
    ]);
    if (colorSet.size > 8) {
      return { valid: false, error: `Theme contains ${colorSet.size} unique colors, exceeding the maximum allowed limit of 8 colors.` };
    }
    const finalColors = rawColors.length > 0 ? rawColors.map((c) => c.trim()) : [...colorSet];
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
  function addCustomTheme(input) {
    const res = validateAndFormatTheme(input);
    if (!res.valid) return res;
    const newTheme = res.theme;
    const customThemes = loadCustomThemesFromStorage();
    const existingIdx = customThemes.findIndex((t) => t.id === newTheme.id);
    if (existingIdx >= 0) {
      customThemes[existingIdx] = newTheme;
    } else {
      customThemes.push(newTheme);
    }
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("diagram_editor_custom_themes", JSON.stringify(customThemes));
    }
    const inMemIdx = COLOR_THEMES.findIndex((t) => t.id === newTheme.id);
    if (inMemIdx >= 0) {
      COLOR_THEMES[inMemIdx] = newTheme;
    } else {
      COLOR_THEMES.push(newTheme);
    }
    return { valid: true, theme: newTheme };
  }
  function deleteCustomTheme(themeId) {
    if (isDefaultTheme(themeId)) {
      return { success: false, error: "Default color themes are protected and cannot be deleted." };
    }
    const customThemes = loadCustomThemesFromStorage().filter((t) => t.id !== themeId);
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("diagram_editor_custom_themes", JSON.stringify(customThemes));
    }
    const inMemIdx = COLOR_THEMES.findIndex((t) => t.id === themeId);
    if (inMemIdx >= 0) {
      COLOR_THEMES.splice(inMemIdx, 1);
    }
    return { success: true };
  }
  var FONT_OPTIONS = Object.freeze([
    {
      id: "geist",
      name: "Geist",
      category: "Modern Sans",
      description: "Clean modern sans with precision geometry",
      f1: "'Geist', system-ui, -apple-system, sans-serif",
      f2: "'Geist Mono', ui-monospace, monospace",
      f3: "'Instrument Serif', 'Noto Serif', serif",
      isHtmlDefault: true
    },
    {
      id: "inter",
      name: "Inter",
      category: "Popular UI",
      description: "Hyper-clean, versatile modern web interface sans",
      f1: "'Inter', system-ui, -apple-system, sans-serif",
      f2: "'JetBrains Mono', ui-monospace, monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "roboto",
      name: "Roboto",
      category: "Popular Sans",
      description: "Google standard geometric sans-serif",
      f1: "'Roboto', system-ui, -apple-system, sans-serif",
      f2: "'Roboto Mono', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "open-sans",
      name: "Open Sans",
      category: "Neutral Humanist",
      description: "Friendly, highly legible neutral humanist sans-serif",
      f1: "'Open Sans', system-ui, sans-serif",
      f2: "'Geist Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "poppins",
      name: "Poppins",
      category: "Geometric Display",
      description: "Modern geometric display font with smooth curves",
      f1: "'Poppins', system-ui, sans-serif",
      f2: "'Fira Code', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "montserrat",
      name: "Montserrat",
      category: "Architectural Sans",
      description: "Distinctive architectural urban sans-serif",
      f1: "'Montserrat', system-ui, sans-serif",
      f2: "'Geist Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "lato",
      name: "Lato",
      category: "Humanist Corporate",
      description: "Warm, balanced humanist corporate sans",
      f1: "'Lato', system-ui, sans-serif",
      f2: "'Geist Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "source-sans",
      name: "Source Sans 3",
      category: "Technical Sans",
      description: "Adobe standard technical documentation sans",
      f1: "'Source Sans 3', system-ui, sans-serif",
      f2: "'Fira Code', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "jetbrains-mono",
      name: "JetBrains Mono",
      category: "Developer Mono",
      description: "Designed specifically for developers & technical charts",
      f1: "'JetBrains Mono', monospace",
      f2: "'JetBrains Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "fira-code",
      name: "Fira Code",
      category: "Engineering Mono",
      description: "Monospaced engineering font with technical precision",
      f1: "'Fira Code', monospace",
      f2: "'Fira Code', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "instrument-serif",
      name: "Instrument Serif",
      category: "Headline Serif",
      description: "Editorial serif with high contrast",
      f1: "'Instrument Serif', 'Noto Serif', serif",
      f2: "'Geist Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "playfair",
      name: "Playfair Display",
      category: "Editorial Serif",
      description: "High-contrast classic editorial headline serif",
      f1: "'Playfair Display', serif",
      f2: "'Geist Mono', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "plus-jakarta",
      name: "Plus Jakarta Sans",
      category: "Modern Geometric",
      description: "Fresh, polished modern tech brand sans",
      f1: "'Plus Jakarta Sans', system-ui, sans-serif",
      f2: "'JetBrains Mono', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "dm-sans",
      name: "DM Sans",
      category: "Low Contrast Geometric",
      description: "Crisp, contemporary low-contrast geometric sans",
      f1: "'DM Sans', system-ui, sans-serif",
      f2: "'Geist Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "space-grotesk",
      name: "Space Grotesk",
      category: "Tech Proportional",
      description: "Tech-forward quirky proportional sans",
      f1: "'Space Grotesk', system-ui, sans-serif",
      f2: "'Space Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "space-mono",
      name: "Space Mono",
      category: "Retro Tech Mono",
      description: "Retro-futuristic typewriter monospace",
      f1: "'Space Mono', monospace",
      f2: "'Space Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "outfit",
      name: "Outfit",
      category: "Contemporary Geometric",
      description: "Delicate, refined modern geometric sans",
      f1: "'Outfit', system-ui, sans-serif",
      f2: "'Fira Code', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "work-sans",
      name: "Work Sans",
      category: "Screen Workhorse",
      description: "Sturdy, highly readable screen typeface",
      f1: "'Work Sans', system-ui, sans-serif",
      f2: "'Geist Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "nunito",
      name: "Nunito",
      category: "Rounded Sans",
      description: "Balanced rounded terminals with warm appeal",
      f1: "'Nunito', system-ui, sans-serif",
      f2: "'Geist Mono', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "manrope",
      name: "Manrope",
      category: "Precision Semi-Geometric",
      description: "Modern European open-source semi-geometric sans",
      f1: "'Manrope', system-ui, sans-serif",
      f2: "'JetBrains Mono', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "raleway",
      name: "Raleway",
      category: "Architectural Display",
      description: "Elegant geometric sans with artistic flair",
      f1: "'Raleway', system-ui, sans-serif",
      f2: "'Geist Mono', monospace",
      f3: "'Playfair Display', serif"
    },
    {
      id: "ibm-plex-sans",
      name: "IBM Plex Sans",
      category: "Industrial Sans",
      description: "Engineered corporate industrial sans",
      f1: "'IBM Plex Sans', system-ui, sans-serif",
      f2: "'IBM Plex Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "ibm-plex-mono",
      name: "IBM Plex Mono",
      category: "Engineered Mono",
      description: "Engineered monospace for technical specifications",
      f1: "'IBM Plex Mono', monospace",
      f2: "'IBM Plex Mono', monospace",
      f3: "'Instrument Serif', serif"
    },
    {
      id: "merriweather",
      name: "Merriweather",
      category: "Readable Serif",
      description: "Warm, pleasant text serif designed for screens",
      f1: "'Merriweather', serif",
      f2: "'Geist Mono', monospace",
      f3: "'Merriweather', serif"
    },
    {
      id: "cinzel",
      name: "Cinzel",
      category: "Classical Serif",
      description: "Classical Roman proportions architectural serif",
      f1: "'Cinzel', serif",
      f2: "'Geist Mono', monospace",
      f3: "'Cinzel', serif"
    }
  ]);
  function getFontConfig(fontId) {
    if (!fontId) return FONT_OPTIONS[0];
    const fid = String(fontId).toLowerCase().trim();
    return FONT_OPTIONS.find((f) => f.id === fid || f.name.toLowerCase() === fid) || FONT_OPTIONS[0];
  }
  var F1 = FONT_OPTIONS[0].f1;
  var F2 = FONT_OPTIONS[0].f2;
  var F3 = FONT_OPTIONS[0].f3;
  var LINE_STYLE_OPTIONS = Object.freeze([
    { id: "", label: "Solid", dash: "" },
    { id: "4 3", label: "Dashed (Architectural 4 3)", dash: "4 3" },
    { id: "6 4", label: "Dashed Medium (6 4)", dash: "6 4" },
    { id: "10 5", label: "Dashed Long (10 5)", dash: "10 5" },
    { id: "2 4", label: "Dotted Fine (2 4)", dash: "2 4" },
    { id: "2 8", label: "Dotted Loose (2 8)", dash: "2 8" },
    { id: "8 4 2 4", label: "Dash-Dot (8 4 2 4)", dash: "8 4 2 4" },
    { id: "8 3 2 3 2 3", label: "Dash-Dot-Dot (8 3 2 3 2 3)", dash: "8 3 2 3 2 3" },
    { id: "14 4 4 4", label: "Long Dash - Short (14 4 4 4)", dash: "14 4 4 4" }
  ]);
  var DS = {
    dashed: "4 3",
    "4 3": "4 3",
    "6 4": "6 4",
    "10 5": "10 5",
    dotted: "2 4",
    "2 4": "2 4",
    "2 8": "2 8",
    "8 4 2 4": "8 4 2 4",
    "8 3 2 3 2 3": "8 3 2 3 2 3",
    "14 4 4 4": "14 4 4 4",
    longdash: "10 5",
    "12 6": "12 6"
  };
  var LINE_PRESETS = [
    { id: "link", name: "API Link", stroke: "#1f3a5f", sw: 1.2, dash: "", h1: "none", h2: "arrow", route: "step" },
    { id: "internal", name: "Internal Call", stroke: "#5a5a5a", sw: 1, dash: "4 3", h1: "none", h2: "arrow", route: "step" },
    { id: "return", name: "Return / Resp", stroke: "#5a5a5a", sw: 1, dash: "4 3", h1: "none", h2: "open", route: "step" },
    { id: "sync", name: "Bi-directional", stroke: "#1f3a5f", sw: 1.2, dash: "", h1: "arrow", h2: "arrow", route: "step" },
    { id: "dataflow", name: "Data Pipeline", stroke: "#c8102e", sw: 2, dash: "", h1: "none", h2: "arrow", route: "step" },
    { id: "relation", name: "1:N Relation", stroke: "#1a1a1a", sw: 1.2, dash: "", h1: "bar", h2: "crow", route: "step" },
    { id: "dependency", name: "Dependency", stroke: "#5a5a5a", sw: 1, dash: "2 4", h1: "none", h2: "open", route: "straight" },
    { id: "generalization", name: "UML Inherits", stroke: "#1a1a1a", sw: 1.2, dash: "", h1: "none", h2: "tri", route: "step" }
  ];
  var MKD = {
    none: ["", 0],
    arrow: ["M0,0L10,5L0,10z", 1],
    open: ["M0,1L10,5L0,9", 0],
    tri: ["M0,0L10,5L0,10z", 2],
    // Hollow triangle (UML inheritance)
    dia: ["M0,5L5,0L10,5L5,10z", 1],
    // Filled diamond (UML composition)
    "dia-open": ["M0,5L5,0L10,5L5,10z", 2],
    // Hollow diamond (UML aggregation)
    crow: ["M0,5L10,0M0,5L10,5M0,5L10,10", 0],
    // Crow's foot (many)
    bar: ["M6,0L6,10", 0],
    // Single bar (one)
    circle: ["M5,5m-4,0a4,4 0 1,0 8,0a4,4 0 1,0 -8,0", 2],
    // Circle (zero / optional)
    "bar-crow": ["M10,0L10,10M0,5L10,0M0,5L10,5M0,5L10,10", 0]
    // One or many
  };
  var MARKER_OPTIONS = [
    ["none", "None"],
    ["arrow", "Arrow (filled)"],
    ["open", "Open arrow"],
    ["tri", "Hollow triangle (extends)"],
    ["dia", "Filled diamond (composition)"],
    ["dia-open", "Hollow diamond (aggregation)"],
    ["crow", "Crow's foot (many)"],
    ["bar", "Bar (one)"],
    ["circle", "Circle (zero)"],
    ["bar-crow", "Bar + Crow (one or many)"]
  ];
  var sn = (v, step = 4) => Math.round(v / step) * step;
  var esc = (s) => String(s == null ? "" : s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  var lines = (t) => {
    if (!t) return [];
    return String(t).replace(/\\r\\n/g, "\n").replace(/\\n/g, "\n").replace(/\r\n/g, "\n").split("\n");
  };
  var cx = typeof document !== "undefined" ? document.createElement("canvas").getContext("2d") : null;
  function norm(c) {
    if (!c || c === "none") return { h: "#ffffff", a: 0 };
    if (!cx) return { h: c.startsWith("#") ? c : "#000000", a: 1 };
    cx.fillStyle = "#000000";
    cx.fillStyle = c;
    const v = cx.fillStyle;
    if (v[0] === "#") return { h: v, a: 1 };
    const m = v.match(/[\d.]+/g);
    if (!m) return { h: "#000000", a: 1 };
    const hex = "#" + m.slice(0, 3).map((n) => (+n | 0).toString(16).padStart(2, "0")).join("");
    return { h: hex, a: m[3] == null ? 1 : +m[3] };
  }
  function css(c, a = 1) {
    if (a >= 1) return c;
    if (c.startsWith("#") && c.length === 7) {
      const r = parseInt(c.slice(1, 3), 16);
      const g = parseInt(c.slice(3, 5), 16);
      const b = parseInt(c.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${+a.toFixed(2)})`;
    }
    return c;
  }
  var uidCounter = 100;
  var nid = (prefix = "e") => `${prefix}${++uidCounter}`;
  var setUidCounter = (val) => {
    uidCounter = Math.max(uidCounter, val);
  };

  // js/geometry.js
  var cen = (r) => [r.x + r.w / 2, r.y + r.h / 2];
  function G(e) {
    if (!e) return { x: 0, y: 0, w: 0, h: 0 };
    if (e.t === "table") {
      const lns = lines(e.text);
      e.h = 28 + lns.slice(1).reduce((a, r) => a + (r.trim() === "---" ? 8 : 22), 0);
      return e;
    }
    if (e.t === "text") {
      const L2 = lines(e.text);
      const fs = e.fs || 12;
      const maxLen = Math.max(1, ...L2.map((s) => s.length));
      const w = maxLen * fs * 0.62;
      const x = e.anchor === "middle" ? e.x - w / 2 : e.anchor === "end" ? e.x - w : e.x;
      return { x, y: e.y - fs, w, h: Math.max(1, L2.length) * fs * 1.3 };
    }
    if (e.t === "legend") {
      if (e.orient === "vertical") {
        const items = e.items || [];
        const maxLen = Math.max(4, ...items.map((i) => (i && i[1] || "").length));
        const w = Math.max(90, 18 + maxLen * 6.5 + 24);
        const h = Math.max(26, items.length * 22 + 10);
        return { x: e.x - 4, y: e.y - 12, w, h };
      }
      const horizW = (e.items || []).reduce((acc, [, lbl]) => acc + 18 + (lbl && lbl.length || 4) * 6 + 24, 0) + 12;
      return { x: e.x - 4, y: e.y - 12, w: Math.max(100, horizW), h: 26 };
    }
    if (e.t === "line") {
      const R = route(e, () => null);
      const xs = R.pts.map((v) => v[0]);
      const ys = R.pts.map((v) => v[1]);
      const minX = Math.min(...xs);
      const minY = Math.min(...ys);
      return { x: minX, y: minY, w: Math.max(...xs) - minX, h: Math.max(...ys) - minY };
    }
    return e;
  }
  function lpoly(P, ratio = 0.5) {
    let t = 0;
    const L2 = [];
    for (let i = 1; i < P.length; i++) {
      L2.push(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      t += L2[i - 1];
    }
    if (t === 0) return P[0];
    const r = Math.max(0.02, Math.min(0.98, ratio != null ? ratio : 0.5));
    let d = t * r;
    for (let i = 0; i < L2.length; i++) {
      if (d <= L2[i] || i === L2.length - 1) {
        const f = L2[i] ? d / L2[i] : 0;
        return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
      }
      d -= L2[i];
    }
    return P[0];
  }
  function closestRatioOnPoly(P, p) {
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
  function distToPoly(P, p) {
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
  function edge(e, q) {
    const r = G(e);
    const c = cen(r);
    const dx = q[0] - c[0];
    const dy = q[1] - c[1];
    if (!dx && !dy) return c;
    const a = r.w / 2;
    const b = r.h / 2;
    const shape = e.shape || "rect";
    if (shape === "ellipse" || shape === "multivalued-attr" || shape.startsWith("bpmn-start") || shape.startsWith("bpmn-intermediate") || shape.startsWith("bpmn-end")) {
      const t2 = 1 / Math.hypot(dx / a, dy / b);
      return [c[0] + dx * t2, c[1] + dy * t2];
    }
    if (shape === "diamond" || shape === "weak-rel" || shape.startsWith("bpmn-gateway") || shape === "milestone") {
      const t2 = 1 / (Math.abs(dx) / a + Math.abs(dy) / b);
      return [c[0] + dx * t2, c[1] + dy * t2];
    }
    const t = Math.min(a / Math.abs(dx || 1e-9), b / Math.abs(dy || 1e-9));
    return [c[0] + dx * t, c[1] + dy * t];
  }
  function getAnchorPorts(e) {
    if (!e) {
      return {
        top: [0, 0],
        right: [0, 0],
        bottom: [0, 0],
        left: [0, 0]
      };
    }
    const r = G(e);
    const cx2 = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const x1 = r.x + r.w * 0.25;
    const x3 = r.x + r.w * 0.75;
    const y1 = r.y + r.h * 0.25;
    const y3 = r.y + r.h * 0.75;
    return {
      // Legacy / canonical middle anchor points
      top: [cx2, r.y],
      right: [r.x + r.w, cy],
      bottom: [cx2, r.y + r.h],
      left: [r.x, cy],
      // Top side: 3 points
      "top-left": [x1, r.y],
      "top-mid": [cx2, r.y],
      "top-right": [x3, r.y],
      // Right side: 3 points
      "right-top": [r.x + r.w, y1],
      "right-mid": [r.x + r.w, cy],
      "right-bottom": [r.x + r.w, y3],
      // Bottom side: 3 points
      "bottom-left": [x1, r.y + r.h],
      "bottom-mid": [cx2, r.y + r.h],
      "bottom-right": [x3, r.y + r.h],
      // Left side: 3 points
      "left-top": [r.x, y1],
      "left-mid": [r.x, cy],
      "left-bottom": [r.x, y3]
    };
  }
  function getPortList(e) {
    if (!e) return [];
    const r = G(e);
    const cx2 = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const x1 = r.x + r.w * 0.25;
    const x3 = r.x + r.w * 0.75;
    const y1 = r.y + r.h * 0.25;
    const y3 = r.y + r.h * 0.75;
    return [
      // Top side (3 points)
      { id: "top-left", x: x1, y: r.y, label: "Top Left (25%)", side: "top", isMid: false },
      { id: "top", x: cx2, y: r.y, label: "Top Middle (50%)", side: "top", isMid: true },
      { id: "top-right", x: x3, y: r.y, label: "Top Right (75%)", side: "top", isMid: false },
      // Right side (3 points)
      { id: "right-top", x: r.x + r.w, y: y1, label: "Right Top (25%)", side: "right", isMid: false },
      { id: "right", x: r.x + r.w, y: cy, label: "Right Middle (50%)", side: "right", isMid: true },
      { id: "right-bottom", x: r.x + r.w, y: y3, label: "Right Bottom (75%)", side: "right", isMid: false },
      // Bottom side (3 points)
      { id: "bottom-left", x: x1, y: r.y + r.h, label: "Bottom Left (25%)", side: "bottom", isMid: false },
      { id: "bottom", x: cx2, y: r.y + r.h, label: "Bottom Middle (50%)", side: "bottom", isMid: true },
      { id: "bottom-right", x: x3, y: r.y + r.h, label: "Bottom Right (75%)", side: "bottom", isMid: false },
      // Left side (3 points)
      { id: "left-top", x: r.x, y: y1, label: "Left Top (25%)", side: "left", isMid: false },
      { id: "left", x: r.x, y: cy, label: "Left Middle (50%)", side: "left", isMid: true },
      { id: "left-bottom", x: r.x, y: y3, label: "Left Bottom (75%)", side: "left", isMid: false }
    ];
  }
  function getClosestPort(e, pt) {
    const ports = getPortList(e);
    if (!ports.length) {
      const portsMap = getAnchorPorts(e);
      return { port: "right", pt: portsMap.right || [0, 0], dist: 0, side: "right" };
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
  function getOptimalPorts(elA, elB) {
    const rA = G(elA);
    const rB = G(elB);
    const cA = cen(rA);
    const cB = cen(rB);
    const dx = cB[0] - cA[0];
    const dy = cB[1] - cA[1];
    let portA, portB;
    if (Math.abs(dx) >= Math.abs(dy)) {
      portA = dx >= 0 ? "right" : "left";
      portB = dx >= 0 ? "left" : "right";
    } else {
      portA = dy >= 0 ? "bottom" : "top";
      portB = dy >= 0 ? "top" : "bottom";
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
  function buildFilletedPath(pts, radius = 8) {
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
  function buildCurvedSplinePath(pts) {
    if (pts.length < 2) return "";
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
  function calculateOrthogonalPath(s, t, portA = "right", portB = "left", m = 0.5, ra = null, rb = null) {
    const getNormal = (pName) => {
      if (!pName) return [1, 0];
      if (pName.startsWith("top")) return [0, -1];
      if (pName.startsWith("right")) return [1, 0];
      if (pName.startsWith("bottom")) return [0, 1];
      if (pName.startsWith("left")) return [-1, 0];
      return [1, 0];
    };
    const nA = getNormal(portA);
    const nB = getNormal(portB);
    const isHorizA = nA[0] !== 0;
    const isHorizB = nB[0] !== 0;
    const stub = 20;
    if (isHorizA && isHorizB) {
      const isNatural = nA[0] > 0 && t[0] >= s[0] + stub * 1.5 || nA[0] < 0 && t[0] <= s[0] - stub * 1.5;
      if (isNatural && nA[0] !== nB[0]) {
        if (Math.abs(s[1] - t[1]) < 1) {
          return [s, t];
        }
        const midX = s[0] + (t[0] - s[0]) * m;
        return [s, [midX, s[1]], [midX, t[1]], t];
      } else {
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
    if (!isHorizA && !isHorizB) {
      const isNatural = nA[1] > 0 && t[1] >= s[1] + stub * 1.5 || nA[1] < 0 && t[1] <= s[1] - stub * 1.5;
      if (isNatural && nA[1] !== nB[1]) {
        if (Math.abs(s[0] - t[0]) < 1) {
          return [s, t];
        }
        const midY = s[1] + (t[1] - s[1]) * m;
        return [s, [s[0], midY], [t[0], midY], t];
      } else {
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
    if (isHorizA && !isHorizB) {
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
  function route(e, get) {
    const P = e.p || [[0, 0], [100, 100]];
    const n = P.length;
    const A = e.a ? get(e.a) : null;
    const B2 = e.b ? get(e.b) : null;
    const isLife = (x) => x && x.t === "life";
    const ra = A && G(A);
    const rb = B2 && G(B2);
    let s, t;
    let portA = e.aPort;
    let portB = e.bPort;
    if (A && B2 && !isLife(A) && !isLife(B2)) {
      const opt = getOptimalPorts(A, B2);
      if (!portA || portA === "auto") portA = opt.portA;
      if (!portB || portB === "auto") portB = opt.portB;
      const portsA = getAnchorPorts(A);
      const portsB = getAnchorPorts(B2);
      s = portsA[portA] || opt.ptA;
      t = portsB[portB] || opt.ptB;
    } else if (A && !isLife(A)) {
      const portsA = getAnchorPorts(A);
      if (!portA || portA === "auto") {
        portA = getClosestPort(A, P[n - 1]).port;
      }
      s = portsA[portA] || cen(ra);
      t = B2 && isLife(B2) ? [rb.x + rb.w / 2, P[n - 1][1]] : P[n - 1];
    } else if (B2 && !isLife(B2)) {
      const portsB = getAnchorPorts(B2);
      if (!portB || portB === "auto") {
        portB = getClosestPort(B2, P[0]).port;
      }
      s = A && isLife(A) ? [ra.x + ra.w / 2, P[0][1]] : P[0];
      t = portsB[portB] || cen(rb);
    } else {
      s = A ? isLife(A) ? [ra.x + ra.w / 2, P[0][1]] : cen(ra) : P[0];
      t = B2 ? isLife(B2) ? [rb.x + rb.w / 2, P[n - 1][1]] : cen(rb) : P[n - 1];
    }
    if (n > 2) {
      if (A && P[0] && distToBox(P[0], ra) <= 14) {
        s = P[0];
      }
      if (B2 && P[n - 1] && distToBox(P[n - 1], rb) <= 14) {
        t = P[n - 1];
      }
    }
    if (A) P[0] = s;
    if (B2) P[n - 1] = t;
    let routeType = e.route || "step";
    if (routeType === "elbow" || routeType === "poly") {
      routeType = "step";
    }
    if (routeType === "arc") routeType = "curve";
    const r = e.lpRatio != null ? Math.max(0.02, Math.min(0.98, e.lpRatio)) : 0.5;
    if (n > 2) {
      const fullPts = [s, ...P.slice(1, -1), t];
      const lp2 = lpoly(fullPts, r);
      if (routeType === "step" || routeType === "elbow") {
        const filleted2 = buildFilletedPath(fullPts, 8);
        return {
          pts: fullPts,
          d: filleted2.d,
          lp: lp2,
          mh: fullPts[Math.floor(fullPts.length / 2)],
          H: true
        };
      }
      if (routeType === "curve") {
        const d2 = buildCurvedSplinePath(fullPts);
        return {
          pts: fullPts,
          d: d2,
          lp: lp2,
          mh: fullPts[Math.floor(fullPts.length / 2)],
          H: true
        };
      }
      const d = "M" + fullPts.map((q) => q.join(",")).join("L");
      return {
        pts: fullPts,
        d,
        lp: lp2,
        mh: fullPts[Math.floor(fullPts.length / 2)],
        H: true
      };
    }
    if (routeType === "straight") {
      const pts = [s, t];
      return {
        pts,
        d: `M${s[0]},${s[1]} L${t[0]},${t[1]}`,
        lp: [s[0] + (t[0] - s[0]) * r, s[1] + (t[1] - s[1]) * r],
        H: Math.abs(t[0] - s[0]) >= Math.abs(t[1] - s[1])
      };
    }
    if (routeType === "curve") {
      const dx = t[0] - s[0];
      const dy = t[1] - s[1];
      const span = Math.max(40, Math.hypot(dx, dy) * 0.45);
      const getNormal = (pName) => {
        switch (pName) {
          case "top":
            return [0, -1];
          case "right":
            return [1, 0];
          case "bottom":
            return [0, 1];
          case "left":
            return [-1, 0];
          default:
            return [1, 0];
        }
      };
      const nA = getNormal(portA || "right");
      const nB = getNormal(portB || "left");
      const cp1 = [s[0] + nA[0] * span, s[1] + nA[1] * span];
      const cp2 = [t[0] + nB[0] * span, t[1] + nB[1] * span];
      const d = `M${s[0]},${s[1]} C${cp1[0]},${cp1[1]} ${cp2[0]},${cp2[1]} ${t[0]},${t[1]}`;
      const u = 1 - r;
      const bx = u * u * u * s[0] + 3 * u * u * r * cp1[0] + 3 * u * r * r * cp2[0] + r * r * r * t[0];
      const by = u * u * u * s[1] + 3 * u * u * r * cp1[1] + 3 * u * r * r * cp2[1] + r * r * r * t[1];
      const lp2 = [bx, by];
      return {
        pts: [s, cp1, cp2, t],
        d,
        lp: lp2,
        mh: [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2],
        H: Math.abs(dx) >= Math.abs(dy)
      };
    }
    const m = e.mid == null ? 0.5 : e.mid;
    const rawPts = calculateOrthogonalPath(s, t, portA || "right", portB || "left", m, ra, rb);
    const lp = lpoly(rawPts, r);
    const filleted = buildFilletedPath(rawPts, 8);
    return {
      pts: filleted.pts,
      d: filleted.d,
      lp,
      mh: rawPts[Math.floor(rawPts.length / 2)],
      H: portA === "right" || portA === "left"
    };
  }
  function shapeAt(p, elements, excludeId = null) {
    return [...elements].reverse().find((e) => {
      if (e.id === excludeId) return false;
      if (!["box", "table", "life"].includes(e.t)) return false;
      if (e.shape === "zone") return false;
      const r = G(e);
      return p[0] >= r.x && p[0] <= r.x + r.w && p[1] >= r.y && p[1] <= r.y + r.h;
    });
  }
  function bounds(elements) {
    if (!elements || !elements.length) return null;
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    elements.forEach((e) => {
      const r = G(e);
      minX = Math.min(minX, r.x);
      minY = Math.min(minY, r.y);
      maxX = Math.max(maxX, r.x + r.w);
      maxY = Math.max(maxY, r.y + r.h);
    });
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }
  function distToBox(p, b) {
    if (!p || !b) return Infinity;
    const dx = Math.max(b.x - p[0], 0, p[0] - (b.x + b.w));
    const dy = Math.max(b.y - p[1], 0, p[1] - (b.y + b.h));
    return Math.hypot(dx, dy);
  }

  // js/state.js
  var state = {
    // Current diagram document
    scene: {
      bg: "#f8fafc",
      theme: "spectrum-15",
      font: "geist",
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
    currentDiagramType: "architecture",
    // Active cloud provider: 'aws' or 'azure'
    cloudProvider: typeof localStorage !== "undefined" && localStorage.getItem("diagram_cloud_provider") === "azure" ? "azure" : "aws",
    // Selection
    selectedIds: /* @__PURE__ */ new Set(),
    // Current armed tool: 'sel', 'line', 'text', 'zone', or a specific shape factory
    currentTool: "sel",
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
    diagramTitle: "Architecture Diagram",
    // Active inline text editor element
    inlineEditor: null,
    // Editor mode: 'edit' or 'pan'
    editorMode: "edit"
  };
  function setEditorMode(mode) {
    state.editorMode = mode === "pan" ? "pan" : "edit";
    if (typeof document !== "undefined") {
      const btnEdit = document.getElementById("btn-mode-edit");
      const btnPan = document.getElementById("btn-mode-pan");
      const svg = document.getElementById("svg-canvas");
      if (btnEdit && btnPan) {
        btnEdit.classList.toggle("active", state.editorMode === "edit");
        btnPan.classList.toggle("active", state.editorMode === "pan");
      }
      if (svg) {
        svg.style.cursor = state.editorMode === "pan" ? "grab" : "";
      }
    }
  }
  function setDiagramTitle(title) {
    state.diagramTitle = title || "Untitled Diagram";
    if (typeof document === "undefined") return;
    const inp = document.getElementById("diagram-title-input");
    if (inp && inp.value !== state.diagramTitle) {
      inp.value = state.diagramTitle;
    }
  }
  var listeners = {
    render: [],
    panel: [],
    palette: [],
    toast: []
  };
  var on = (event, fn) => {
    if (listeners[event]) listeners[event].push(fn);
  };
  var emit = (event, data) => {
    if (listeners[event]) listeners[event].forEach((fn) => fn(data));
  };
  var getElement = (id) => state.scene.els.find((e) => e.id === id);
  var getSelectedElements = () => [...state.selectedIds].map(getElement).filter(Boolean);
  var toastTimeout;
  function showToast(text, duration = 3e3) {
    emit("toast", text);
    if (typeof document === "undefined") return;
    const toastEl = document.getElementById("status-toast");
    if (toastEl) {
      toastEl.textContent = text;
      toastEl.classList.add("visible");
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toastEl.classList.remove("visible");
      }, duration);
    }
  }
  function commit() {
    state.history.push(JSON.stringify(state.scene));
    if (state.history.length > 80) state.history.shift();
    state.redoStack = [];
  }
  function undo() {
    if (state.history.length > 1) {
      state.redoStack.push(state.history.pop());
      const prev = JSON.parse(state.history[state.history.length - 1]);
      state.scene = prev;
      state.selectedIds = /* @__PURE__ */ new Set();
      emit("render");
      emit("panel");
      showToast("Undo");
    }
  }
  function redo() {
    if (state.redoStack.length > 0) {
      const next = state.redoStack.pop();
      state.history.push(next);
      state.scene = JSON.parse(next);
      state.selectedIds = /* @__PURE__ */ new Set();
      emit("render");
      emit("panel");
      showToast("Redo");
    }
  }
  function loadScene(newScene) {
    const isDark = typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark";
    let defaultBg = isDark ? "#12151c" : "#faf9f7";
    let bg = newScene.bg;
    if (!bg) {
      bg = defaultBg;
    } else if (isDark && (bg === "#faf9f7" || bg === "#fafbfc" || bg === "#ffffff" || bg === "#f8fafc" || bg === "#f4f3f0")) {
      bg = "#12151c";
    } else if (!isDark && (bg === "#12151c" || bg === "#15171e" || bg === "#18181b")) {
      bg = "#faf9f7";
    }
    state.scene = {
      ...newScene,
      theme: newScene.theme || state.scene?.theme || "spectrum-15",
      font: newScene.font || state.scene?.font || "geist",
      bg
    };
    if (newScene.title) {
      setDiagramTitle(newScene.title);
    }
    if (newScene.diagramType) {
      state.currentDiagramType = newScene.diagramType;
      if (typeof document !== "undefined") {
        const typeSelect = document.getElementById("diagram-type-select");
        if (typeSelect && typeSelect.value !== newScene.diagramType) {
          typeSelect.value = newScene.diagramType;
        }
      }
      emit("palette");
    }
    let maxId = 0;
    state.scene.els.forEach((e) => {
      const num = parseInt(String(e.id).replace(/\D/g, ""), 10);
      if (!isNaN(num)) maxId = Math.max(maxId, num);
    });
    setUidCounter(maxId + 10);
    if (!state.scene.frame || !state.scene.frame.w) {
      fitFrameToDiagram(60);
    }
    state.selectedIds = /* @__PURE__ */ new Set();
    state.history = [JSON.stringify(state.scene)];
    state.redoStack = [];
    fitToScreen();
    emit("render");
    emit("panel");
  }
  function fitFrameToDiagram(padding = 60) {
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
    emit("render");
    emit("panel");
  }
  function fitToScreen() {
    if (typeof document === "undefined") return;
    const svg = document.getElementById("svg-canvas");
    if (!svg) return;
    const b = bounds(state.scene.els) || (state.scene.frame && state.scene.frame.w ? state.scene.frame : null);
    const W = svg.clientWidth || 1e3;
    const H = svg.clientHeight || 700;
    if (!b) {
      state.viewport = { x: -W / 2, y: -H / 2, z: 1 };
      emit("render");
      return;
    }
    const zoomFactor = Math.max(0.2, Math.min(1.4, (W - 280) / b.w, (H - 140) / b.h));
    state.viewport = {
      z: zoomFactor,
      x: b.x + b.w / 2 - W / zoomFactor / 2,
      y: b.y + b.h / 2 - H / zoomFactor / 2
    };
    emit("render");
  }
  function zoomCanvas(factor) {
    if (typeof document === "undefined") return;
    const svg = document.getElementById("svg-canvas");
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
    emit("render");
  }
  function setTool(toolName) {
    state.currentTool = toolName;
    if (typeof document === "undefined") return;
    const svg = document.getElementById("svg-canvas");
    if (svg) {
      svg.style.cursor = toolName === "sel" ? "default" : "crosshair";
    }
    emit("palette");
  }
  function setCloudProvider(provider) {
    const p = provider === "azure" ? "azure" : "aws";
    state.cloudProvider = p;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("diagram_cloud_provider", p);
    }
    emit("palette");
    emit("panel");
  }

  // js/cloud-icons.js
  var CLOUD_ICONS = {
    // ==========================================
    // AWS COMPUTE
    // ==========================================
    "aws-ec2": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 7}" width="14" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 4}" y1="${cy - 9}" x2="${cx2 - 4}" y2="${cy - 7}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 4}" y1="${cy - 9}" x2="${cx2 + 4}" y2="${cy - 7}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 4}" y1="${cy + 7}" x2="${cx2 - 4}" y2="${cy + 9}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 4}" y1="${cy + 7}" x2="${cx2 + 4}" y2="${cy + 9}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 9}" y1="${cy - 4}" x2="${cx2 - 7}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 9}" y1="${cy + 4}" x2="${cx2 - 7}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 7}" y1="${cy - 4}" x2="${cx2 + 9}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 7}" y1="${cy + 4}" x2="${cx2 + 9}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <text x="${cx2}" y="${cy + 2.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">EC2</text>
    `;
    },
    "aws-lambda": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="8" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 3.5}" font-size="10.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">\u03BB</text>
    `;
    },
    "aws-ecs": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 8} ${cx2 + 7},${cy - 4} ${cx2 + 7},${cy + 4} ${cx2},${cy + 8} ${cx2 - 7},${cy + 4} ${cx2 - 7},${cy - 4}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2}" y1="${cy}" x2="${cx2}" y2="${cy + 8}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy}" x2="${cx2 + 7}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy}" x2="${cx2 - 7}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-eks": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2.2" fill="${stroke}"/>
      <line x1="${cx2}" y1="${cy - 7.5}" x2="${cx2}" y2="${cy + 7.5}" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 - 6.5}" y1="${cy - 3.7}" x2="${cx2 + 6.5}" y2="${cy + 3.7}" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 - 6.5}" y1="${cy + 3.7}" x2="${cx2 + 6.5}" y2="${cy - 3.7}" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "aws-fargate": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 8} ${cx2 + 7},${cy - 4} ${cx2 + 7},${cy + 4} ${cx2},${cy + 8} ${cx2 - 7},${cy + 4} ${cx2 - 7},${cy - 4}" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2.5 1.5"/>
      <path d="M${cx2 + 1},${cy - 5} l-3.5,5.5 h3.5 l-2,5.5 5.5,-7 h-3.5 z" fill="${stroke}"/>
    `;
    },
    "aws-apprunner": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 4},${cy + 3} a5,5 0 0 1 8,-3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx2 + 4},${cy - 2} ${cx2 + 4},${cy + 2} ${cx2},${cy}" fill="${stroke}"/>
    `;
    },
    "aws-beanstalk": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2},${cy + 7} v-9 a4,4 0 0 1 4,-4 m-4,4 a4,4 0 0 0 -4,-4" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="${cx2 + 4}" cy="${cy - 6}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx2 - 4}" cy="${cy - 6}" r="1.5" fill="${stroke}"/>
    `;
    },
    // ==========================================
    // AWS STORAGE
    // ==========================================
    "aws-s3": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 5} h12 l-1.5,11 a2,2 0 0 1 -2,1.5 h-5 a2,2 0 0 1 -2,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6" ry="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 - 4}" y1="${cy}" x2="${cx2 + 4}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "aws-ebs": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 7}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx2 - 7}" y="${cy - 1.5}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx2 - 7}" y="${cy + 4}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx2 - 4}" cy="${cy - 5}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx2 - 4}" cy="${cy + 0.5}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx2 - 4}" cy="${cy + 6}" r="0.8" fill="${stroke}"/>
    `;
    },
    "aws-efs": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 7},${cy - 6} h5 l2,2 h6 a1.5,1.5 0 0 1 1.5,1.5 v8 a1.5,1.5 0 0 1 -1.5,1.5 h-13 a1.5,1.5 0 0 1 -1.5,-1.5 v-10 a1.5,1.5 0 0 1 1.5,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 - 4}" y1="${cy + 1}" x2="${cx2 + 4}" y2="${cy + 1}" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="${cx2 - 4}" y1="${cy + 4}" x2="${cx2 + 1}" y2="${cy + 4}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "aws-glacier": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 8} ${cx2 + 7},${cy + 4} ${cx2 + 3},${cy + 7} ${cx2 - 3},${cy + 7} ${cx2 - 7},${cy + 4}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy - 1}" x2="${cx2 + 7}" y2="${cy - 1}" stroke="${stroke}" stroke-width="1" stroke-dasharray="2 1"/>
      <line x1="${cx2}" y1="${cy - 8}" x2="${cx2}" y2="${cy + 7}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "aws-fsx": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 4},${cy - 3} l8,6 M${cx2 + 4},${cy - 3} l-8,6" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    // ==========================================
    // AWS DATABASE
    // ==========================================
    "aws-rds": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6.5},${cy} c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-aurora": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2 - 2}" cy="${cy - 4}" rx="5.5" ry="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 - 7.5},${cy - 4} v8 c0,1.2 2.5,2 5.5,2 s5.5,-0.8 5.5,-2 v-8" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 + 5},${cy - 6} l-3,5 h3.5 l-2,5.5 5,-6.5 h-3.5 z" fill="${stroke}"/>
    `;
    },
    "aws-dynamodb": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5.5}" rx="7" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 7},${cy - 5.5} v11 c0,1.4 3.2,2.2 7,2.2 s7,-0.8 7,-2.2 v-11" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 + 1},${cy - 3} l-3,4.5 h3 l-1.5,4.5 4.5,-5.5 h-3 z" fill="${stroke}"/>
    `;
    },
    "aws-elasticache": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 8} ${cx2 + 7},${cy} ${cx2},${cy + 8} ${cx2 - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 + 1},${cy - 5} l-3,4 h3 l-1.5,4 4,-5 h-2.5 z" fill="${stroke}"/>
    `;
    },
    "aws-documentdb": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 7}" width="12" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 3},${cy - 3} c-1.5,0 -1.5,1.5 -1.5,2 s0,2 1.5,2 M${cx2 + 3},${cy - 3} c1.5,0 1.5,1.5 1.5,2 s0,2 -1.5,2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "aws-redshift": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 7}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 + 1}" y="${cy - 7}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 - 7}" y="${cy + 1}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 + 1}" y="${cy + 1}" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    // ==========================================
    // AWS NETWORKING
    // ==========================================
    "aws-vpc": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8" stroke-dasharray="2 1"/>
      <circle cx="${cx2 - 3}" cy="${cy - 3}" r="1.2" fill="${stroke}"/>
      <circle cx="${cx2 + 3}" cy="${cy - 3}" r="1.2" fill="${stroke}"/>
      <circle cx="${cx2}" cy="${cy + 3}" r="1.2" fill="${stroke}"/>
    `;
    },
    "aws-subnet": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 7}" width="14" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="3 2"/>
      <circle cx="${cx2 - 3}" cy="${cy - 3}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx2 + 3}" cy="${cy + 3}" r="1.5" fill="${stroke}"/>
    `;
    },
    "aws-igw": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 3}" y1="${cy - 6}" x2="${cx2 - 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 3}" y1="${cy - 6}" x2="${cx2 + 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx2 - 5},${cy} h10 M${cx2 + 3},${cy - 2} l2,2 -2,2 M${cx2 - 3},${cy + 2} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
    `;
    },
    "aws-nat": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4.5}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 + 4.5}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 2},${cy - 2} h4 M${cx2},${cy - 4} l2,2 -2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
      <path d="M${cx2 + 2},${cy + 2} h-4 M${cx2},${cy + 4} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
    `;
    },
    "aws-transit-gw": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="3.5" fill="${stroke}"/>
      <line x1="${cx2}" y1="${cy - 8}" x2="${cx2}" y2="${cy - 3.5}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2}" y1="${cy + 8}" x2="${cx2}" y2="${cy + 3.5}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 8}" y1="${cy}" x2="${cx2 - 3.5}" y2="${cy}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 + 8}" y1="${cy}" x2="${cx2 + 3.5}" y2="${cy}" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "aws-route53": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx2},${cy - 5} ${cx2 + 3},${cy} ${cx2},${cy + 5} ${cx2 - 3},${cy}" fill="${stroke}"/>
    `;
    },
    "aws-cloudfront": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx2}" cy="${cy}" rx="3.5" ry="7.5" fill="none" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="${cx2 - 7.5}" y1="${cy}" x2="${cx2 + 7.5}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "aws-alb": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 5}" cy="${cy}" r="2" fill="${stroke}"/>
      <circle cx="${cx2 + 5}" cy="${cy - 5}" r="2" fill="${stroke}"/>
      <circle cx="${cx2 + 5}" cy="${cy + 5}" r="2" fill="${stroke}"/>
      <path d="M${cx2 - 3},${cy} h3 q3,0 3,-3 h1 M${cx2},${cy} q3,0 3,3 h1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "aws-direct-connect": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="${cx2 - 4}" y1="${cy - 4}" x2="${cx2 - 4}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 + 4}" y1="${cy - 4}" x2="${cx2 + 4}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "aws-vpn": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 5}" y="${cy - 2}" width="10" height="8" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 3},${cy - 2} v-3 a3,3 0 0 1 6,0 v3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy + 2}" r="1" fill="${stroke}"/>
    `;
    },
    "aws-privatelink": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="${cx2}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="1" fill="${stroke}"/>
    `;
    },
    "aws-firewall": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy - 2}" x2="${cx2 + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2 - 7}" y1="${cy + 2}" x2="${cx2 + 7}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2}" y1="${cy - 6}" x2="${cx2}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2 - 3}" y1="${cy - 2}" x2="${cx2 - 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2 + 3}" y1="${cy - 2}" x2="${cx2 + 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    // ==========================================
    // AWS SECURITY & IDENTITY
    // ==========================================
    "aws-iam": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy - 3}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6},${cy + 7} c0,-3.5 3,-5 6,-5 s6,1.5 6,5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 + 4}" cy="${cy + 4}" r="1" fill="${stroke}"/>
    `;
    },
    "aws-cognito": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 3}" cy="${cy - 2}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx2 + 4}" cy="${cy - 2}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx2 - 7},${cy + 6} c0,-2.5 2,-3.5 4,-3.5 s4,1 4,3.5" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-kms": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 3}" cy="${cy - 3}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 0.5},${cy - 0.5} l7,7 M${cx2 + 4},${cy + 4} l1.5,-1.5 M${cx2 + 6},${cy + 6} l1.5,-1.5" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
    `;
    },
    "aws-secrets": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy - 6.5}" x2="${cx2}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2}" y1="${cy + 4}" x2="${cx2}" y2="${cy + 6.5}" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "aws-acm": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 7}" width="12" height="9" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy + 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 - 1.5},${cy + 5.5} l-2,3 M${cx2 + 1.5},${cy + 5.5} l2,3" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-waf": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 6} h12 l1.5,4 c0,4.5 -4.5,8 -7.5,9 c-3,-1 -7.5,-4.5 -7.5,-9 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 4}" y1="${cy - 2}" x2="${cx2 + 4}" y2="${cy - 2}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 4}" y1="${cy + 2}" x2="${cx2 + 4}" y2="${cy + 2}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-shield": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 7},${cy - 6} h14 l1.5,4 c0,5 -5,9 -8.5,10 c-3.5,-1 -8.5,-5 -8.5,-10 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2},${cy - 4} l-1.5,3.5 h2 l-1.5,3.5 3.5,-4 h-2 z" fill="${stroke}"/>
    `;
    },
    "aws-guardduty": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx2}" cy="${cy}" r="1" fill="${stroke}"/>
      <line x1="${cx2}" y1="${cy}" x2="${cx2 + 5}" y2="${cy - 5}" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "aws-security-hub": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 8} ${cx2 + 7},${cy - 4} ${cx2 + 7},${cy + 4} ${cx2},${cy + 8} ${cx2 - 7},${cy + 4} ${cx2 - 7},${cy - 4}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
    },
    // ==========================================
    // AWS INTEGRATION
    // ==========================================
    "aws-apigateway": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy} h12 M${cx2 + 2},${cy - 4} l4,4 -4,4" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
      <line x1="${cx2 - 6}" y1="${cy - 5}" x2="${cx2 - 6}" y2="${cy + 5}" stroke="${stroke}" stroke-width="1.3"/>
    `;
    },
    "aws-sqs": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 4}" width="3.5" height="8" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 - 1.5}" y="${cy - 4}" width="3.5" height="8" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 + 4}" y="${cy - 4}" width="3.5" height="8" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-sns": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2 - 6},${cy - 2} ${cx2 - 1},${cy - 5} ${cx2 - 1},${cy + 5} ${cx2 - 6},${cy + 2}" fill="${stroke}"/>
      <path d="M${cx2 + 2},${cy - 3} a3,3 0 0 1 0,6 m2,-8 a5.5,5.5 0 0 1 0,10" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "aws-eventbridge": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy}" r="2.5" fill="${stroke}"/>
      <path d="M${cx2},${cy - 4} a5,5 0 0 1 0,8 M${cx2 + 3},${cy - 7} a9,9 0 0 1 0,14" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "aws-stepfunctions": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 5}" cy="${cy - 4}" r="2" fill="${stroke}"/>
      <circle cx="${cx2 + 5}" cy="${cy - 4}" r="2" fill="${stroke}"/>
      <circle cx="${cx2}" cy="${cy + 5}" r="2" fill="${stroke}"/>
      <path d="M${cx2 - 5},${cy - 2} v3 h5 v2 M${cx2 + 5},${cy - 2} v3 h-5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "aws-amazonmq": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 2.5}" font-size="7" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">MQ</text>
    `;
    },
    "aws-kinesis": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 4} h6 l3,2 -3,2 h-6 l3,-2 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 - 6},${cy + 2} h6 l3,2 -3,2 h-6 l3,-2 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    // ==========================================
    // AWS MONITORING
    // ==========================================
    "aws-cloudwatch": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6},${cy + 1} h2 l1.5,-4 l2,7 l2,-5 l1.5,2 h2" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
    },
    "aws-cloudtrail": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2 - 2.5}" cy="${cy - 2}" rx="2" ry="3.5" fill="${stroke}"/>
      <ellipse cx="${cx2 + 2.5}" cy="${cy + 2}" rx="2" ry="3.5" fill="${stroke}"/>
    `;
    },
    "aws-config": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 3},${cy} l2,2 4,-4" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
    `;
    },
    "aws-xray": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <line x1="${cx2 - 4}" y1="${cy}" x2="${cx2}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 4}" y1="${cy}" x2="${cx2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy - 4}" x2="${cx2 + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy + 4}" x2="${cx2 + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-ssm": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <line x1="${cx2 - 6}" y1="${cy - 3}" x2="${cx2 + 6}" y2="${cy - 3}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 6}" y1="${cy + 3}" x2="${cx2 + 6}" y2="${cy + 3}" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 2}" cy="${cy - 3}" r="2" fill="${stroke}"/>
      <circle cx="${cx2 + 3}" cy="${cy + 3}" r="2" fill="${stroke}"/>
    `;
    },
    // ==========================================
    // AWS DEVOPS
    // ==========================================
    "aws-ecr": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 3}" cy="${cy}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx2 + 3}" cy="${cy}" r="1.5" fill="${stroke}"/>
      <line x1="${cx2 - 7}" y1="${cy - 2}" x2="${cx2 + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "aws-codebuild": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2 - 5},${cy - 6} ${cx2 + 5},${cy - 6} ${cx2 + 5},${cy - 2} ${cx2 + 2},${cy - 2} ${cx2 + 2},${cy + 7} ${cx2 - 2},${cy + 7} ${cx2 - 2},${cy - 2} ${cx2 - 5},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "aws-codepipeline": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 5}" cy="${cy}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 + 5}" cy="${cy}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 5},${cy - 2.5} a5,5 0 0 1 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 + 5},${cy + 2.5} a5,5 0 0 1 -10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "aws-codedeploy": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 8} ${cx2 + 6},${cy + 2} ${cx2 + 3},${cy + 2} ${cx2 + 3},${cy + 7} ${cx2 - 3},${cy + 7} ${cx2 - 3},${cy + 2} ${cx2 - 6},${cy + 2}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "aws-cloudformation": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 6},${cy - 3} ${cx2 + 6},${cy + 4} ${cx2},${cy + 8} ${cx2 - 6},${cy + 4} ${cx2 - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="1.5" fill="${stroke}"/>
    `;
    },
    // ==========================================
    // AWS AI / ML & ANALYTICS
    // ==========================================
    "aws-bedrock": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2},${cy - 7} Q${cx2},${cy} ${cx2 + 7},${cy} Q${cx2},${cy} ${cx2},${cy + 7} Q${cx2},${cy} ${cx2 - 7},${cy} Q${cx2},${cy} ${cx2},${cy - 7}" fill="${stroke}"/>
      <circle cx="${cx2 + 5}" cy="${cy - 5}" r="1" fill="${stroke}"/>
    `;
    },
    "aws-bedrock-agents": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 2.5}" cy="${cy - 1.5}" r="1" fill="${stroke}"/>
      <circle cx="${cx2 + 2.5}" cy="${cy - 1.5}" r="1" fill="${stroke}"/>
      <path d="M${cx2 - 3},${cy + 2.5} q3,2 6,0" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-knowledge-bases": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 5} h5 a2,2 0 0 1 2,2 v8 a2,2 0 0 0 -2,-2 h-5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 + 6},${cy - 5} h-5 a2,2 0 0 0 -2,2 v8 a2,2 0 0 1 2,-2 h5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "aws-sagemaker": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx2},${cy - 5} ${cx2 + 4},${cy} ${cx2},${cy + 5} ${cx2 - 4},${cy}" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-opensearch": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 2}" cy="${cy - 2}" r="5" fill="none" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="${cx2 + 2}" y1="${cy + 2}" x2="${cx2 + 7}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
    `;
    },
    "aws-glue": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2 - 6},${cy - 6} ${cx2 + 6},${cy - 6} ${cx2 + 2},${cy} ${cx2 + 2},${cy + 6} ${cx2 - 2},${cy + 4} ${cx2 - 2},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
    `;
    },
    "aws-athena": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 4},${cy + 4} l4,-8 4,8 M${cx2 - 2},${cy + 1} h4" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "aws-emr": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy - 3}" r="2" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy - 3}" r="2" fill="${stroke}"/>
      <circle cx="${cx2}" cy="${cy + 4}" r="2" fill="${stroke}"/>
      <line x1="${cx2 - 4}" y1="${cy - 3}" x2="${cx2 + 4}" y2="${cy - 3}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 4}" y1="${cy - 3}" x2="${cx2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 4}" y1="${cy - 3}" x2="${cx2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "aws-quicksight": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy}" width="3" height="6" fill="${stroke}"/>
      <rect x="${cx2 - 1.5}" y="${cy - 4}" width="3" height="10" fill="${stroke}"/>
      <rect x="${cx2 + 3}" y="${cy - 7}" width="3" height="13" fill="${stroke}"/>
    `;
    },
    "aws-lakeformation": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 7},${cy - 3} q3.5,-2 7,0 q3.5,2 7,0 M${cx2 - 7},${cy + 2} q3.5,-2 7,0 q3.5,2 7,0" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
    `;
    },
    // ==========================================
    // AWS HYBRID & IOT
    // ==========================================
    "aws-outposts": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 7}" width="12" height="14" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 6}" y1="${cy - 2}" x2="${cx2 + 6}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2 - 6}" y1="${cy + 3}" x2="${cx2 + 6}" y2="${cy + 3}" stroke="${stroke}" stroke-width="0.8"/>
      <circle cx="${cx2 + 3}" cy="${cy - 4.5}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx2 + 3}" cy="${cy + 0.5}" r="0.8" fill="${stroke}"/>
    `;
    },
    "aws-dms": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2 - 3}" cy="${cy}" rx="4" ry="5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 + 1},${cy} h5 m-2.5,-2.5 l2.5,2.5 -2.5,2.5" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "aws-iot-core": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
      <circle cx="${cx2}" cy="${cy}" r="5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx2 - 7},${cy - 5} a8.5,8.5 0 0 1 14,0 M${cx2 - 7},${cy + 5} a8.5,8.5 0 0 0 14,0" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
    },
    "aws-greengrass": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 6},${cy - 3} ${cx2 + 6},${cy + 4} ${cx2},${cy + 8} ${cx2 - 6},${cy + 4} ${cx2 - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
    },
    // ==========================================
    // AZURE COMPUTE
    // ==========================================
    "azure-vm": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 3}" y1="${cy + 6}" x2="${cx2 + 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2}" y1="${cy + 4}" x2="${cx2}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 1.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">VM</text>
    `;
    },
    "azure-vmss": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 5}" y="${cy - 7}" width="11" height="7" rx="1" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.6"/>
      <rect x="${cx2 - 7}" y="${cy - 3}" width="14" height="9" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 4}" y1="${cy + 2}" x2="${cx2 + 4}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "azure-functions": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <text x="${cx2 - 3}" y="${cy + 4}" font-size="10.5" font-weight="700" font-style="italic" fill="${stroke}" text-anchor="middle" font-family="system-ui">fx</text>
      <path d="M${cx2 + 4},${cy - 5} l-2.5,4.5 h2.5 l-1.5,4.5 4,-5.5 h-2.5 z" fill="${stroke}"/>
    `;
    },
    "azure-appservice": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="11" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy - 2}" x2="${cx2 + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <circle cx="${cx2 - 4}" cy="${cy - 4}" r="0.8" fill="${stroke}"/>
      <circle cx="${cx2 - 1.5}" cy="${cy - 4}" r="0.8" fill="${stroke}"/>
      <path d="M${cx2 - 3},${cy + 2} a3,3 0 0 1 6,0" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-aks": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 6},${cy - 3} ${cx2 + 6},${cy + 4} ${cx2},${cy + 8} ${cx2 - 6},${cy + 4} ${cx2 - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
      <line x1="${cx2}" y1="${cy - 7}" x2="${cx2}" y2="${cy - 2}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 6}" y1="${cy + 4}" x2="${cx2 + 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 6}" y1="${cy + 4}" x2="${cx2 - 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-container-apps": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${cx2 - 3}" y="${cy - 3}" width="6" height="6" rx="1" fill="${stroke}"/>
    `;
    },
    "azure-aci": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 6}" y1="${cy}" x2="${cx2 + 6}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2}" y1="${cy - 6}" x2="${cx2}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    // ==========================================
    // AZURE STORAGE
    // ==========================================
    "azure-blob": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 - 6},${cy - 5} v10 c0,1.4 2.5,2.2 6,2.2 s6,-0.8 6,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx2}" cy="${cy + 1}" r="2" fill="${stroke}"/>
    `;
    },
    "azure-files": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 6} h4 l2,2 h5 a1.5,1.5 0 0 1 1.5,1.5 v7 a1.5,1.5 0 0 1 -1.5,1.5 h-11 a1.5,1.5 0 0 1 -1.5,-1.5 v-9 a1.5,1.5 0 0 1 1.5,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 - 3}" y1="${cy + 2}" x2="${cx2 + 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "azure-queue": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 5}" width="12" height="3" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 - 6}" y="${cy - 0.5}" width="12" height="3" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 - 6}" y="${cy + 4}" width="12" height="3" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-table-storage": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 6}" width="12" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 6}" y1="${cy - 2}" x2="${cx2 + 6}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2}" y1="${cy - 6}" x2="${cx2}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "azure-disks": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy + 2}" x2="${cx2}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-datalake": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 - 6},${cy - 5} v10 c0,1.4 2.5,2.2 6,2.2 s6,-0.8 6,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 - 4},${cy + 2} q4,-2 8,0" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    // ==========================================
    // AZURE DATABASE
    // ==========================================
    "azure-sql": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 2}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">SQL</text>
    `;
    },
    "azure-sql-mi": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 2}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">MI</text>
    `;
    },
    "azure-postgres": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6.5" ry="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6.5},${cy - 5} v10 c0,1.5 3,2.2 6.5,2.2 s6.5,-0.7 6.5,-2.2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 2}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">PG</text>
    `;
    },
    "azure-cosmos": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="3.5" fill="${stroke}"/>
      <ellipse cx="${cx2}" cy="${cy}" rx="7.5" ry="3" fill="none" stroke="${stroke}" stroke-width="1.2" transform="rotate(-25 ${cx2} ${cy})"/>
    `;
    },
    "azure-redis": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 7},${cy} ${cx2},${cy + 7} ${cx2 - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
    },
    // ==========================================
    // AZURE NETWORKING
    // ==========================================
    "azure-vnet": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 3}" cy="${cy - 2}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx2 + 3}" cy="${cy + 2}" r="1.5" fill="${stroke}"/>
      <line x1="${cx2 - 3}" y1="${cy - 2}" x2="${cx2 + 3}" y2="${cy + 2}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-peering": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <line x1="${cx2 - 6}" y1="${cy}" x2="${cx2 + 6}" y2="${cy}" stroke="${stroke}" stroke-width="1.5"/>
      <polygon points="${cx2 - 4},${cy - 2.5} ${cx2 - 7},${cy} ${cx2 - 4},${cy + 2.5}" fill="${stroke}"/>
      <polygon points="${cx2 + 4},${cy - 2.5} ${cx2 + 7},${cy} ${cx2 + 4},${cy + 2.5}" fill="${stroke}"/>
    `;
    },
    "azure-expressroute": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 + 4}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 1}" y1="${cy}" x2="${cx2 + 1}" y2="${cy}" stroke="${stroke}" stroke-width="1.5"/>
    `;
    },
    "azure-dns": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">DNS</text>
    `;
    },
    "azure-app-gw": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 4},${cy} h8 M${cx2 + 2},${cy - 3} l2,3 -2,3" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
    },
    "azure-frontdoor": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 7}" width="12" height="14" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 + 2}" cy="${cy}" r="1.2" fill="${stroke}"/>
    `;
    },
    "azure-firewall": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2}" y1="${cy - 6}" x2="${cx2}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2}" y1="${cy}" x2="${cx2}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "azure-bastion": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 5}" width="12" height="11" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx2 - 6},${cy - 5} ${cx2 - 6},${cy - 8} ${cx2 - 3},${cy - 8} ${cx2 - 3},${cy - 5}" fill="${stroke}"/>
      <polygon points="${cx2 + 3},${cy - 5} ${cx2 + 3},${cy - 8} ${cx2 + 6},${cy - 8} ${cx2 + 6},${cy - 5}" fill="${stroke}"/>
    `;
    },
    // ==========================================
    // AZURE SECURITY
    // ==========================================
    "azure-entra": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 6} h12 l1.5,4 c0,4.5 -4.5,8 -7.5,9 c-3,-1 -7.5,-4.5 -7.5,-9 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy - 2}" r="2" fill="${stroke}"/>
      <path d="M${cx2 - 3},${cy + 4} c0,-1.5 1.5,-2 3,-2 s3,0.5 3,2" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-keyvault": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 5}" width="12" height="11" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2}" y1="${cy + 2}" x2="${cx2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "azure-sentinel": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <polygon points="${cx2},${cy - 3.5} ${cx2 + 5},${cy - 5} ${cx2},${cy}" fill="${stroke}"/>
    `;
    },
    "azure-nsg": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 6} h12 l1,4 c0,4 -4,7 -7,8 c-3,-1 -7,-4 -7,-8 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 - 4}" y1="${cy}" x2="${cx2 + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    // ==========================================
    // AZURE INTEGRATION & MONITORING
    // ==========================================
    "azure-apim": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">API</text>
    `;
    },
    "azure-servicebus": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 5}" width="14" height="10" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 4}" cy="${cy + 3}" r="1.5" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy + 3}" r="1.5" fill="${stroke}"/>
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "azure-eventgrid": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <line x1="${cx2 - 4}" y1="${cy - 4}" x2="${cx2 + 4}" y2="${cy - 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 4}" y1="${cy - 4}" x2="${cx2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 4}" y1="${cy - 4}" x2="${cx2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-eventhubs": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="3" fill="${stroke}"/>
      <path d="M${cx2 - 6},${cy - 5} a8,8 0 0 1 12,0 M${cx2 - 6},${cy + 5} a8,8 0 0 0 12,0" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "azure-logicapps": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 6}" width="5" height="5" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 + 1}" y="${cy + 1}" width="5" height="5" rx="1" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx2 - 1},${cy - 3.5} h4 v4" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-monitor": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 5},${cy + 2} l3,-5 l2,4 l3,-3" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "azure-appinsights": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 1}" cy="${cy - 1}" r="5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 + 3}" y1="${cy + 3}" x2="${cx2 + 7}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M${cx2 - 3},${cy} l2,-2 l2,3" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-loganalytics": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2 - 2}" cy="${cy - 4}" rx="5" ry="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx2 - 7},${cy - 4} v8 c0,1.2 2.2,2 5,2 s5,-0.8 5,-2 v-8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 2}" y1="${cy + 2}" x2="${cx2 + 6}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
    `;
    },
    // ==========================================
    // AZURE DEVOPS & AI
    // ==========================================
    "azure-devops": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 4},${cy} a3,3 0 1 1 0,-0.1 c2,3 6,3 8,0 a3,3 0 1 1 0,0.1 c-2,-3 -6,-3 -8,0 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "azure-pipelines": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2 - 6},${cy - 5} ${cx2 + 4},${cy - 5} ${cx2 + 7},${cy} ${cx2 + 4},${cy + 5} ${cx2 - 6},${cy + 5}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 2}" y1="${cy - 5}" x2="${cx2 + 1}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "azure-repos": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2 - 4}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <path d="M${cx2 - 4},${cy - 2} v4 M${cx2 - 4},${cy} q4,0 6,0" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "azure-acr": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${cx2 - 4}" y="${cy - 3}" width="8" height="6" fill="${stroke}" fill-opacity="0.2"/>
      <text x="${cx2}" y="${cy + 1.5}" font-size="5.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">CR</text>
    `;
    },
    "azure-openai": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2},${cy - 7} Q${cx2},${cy} ${cx2 + 7},${cy} Q${cx2},${cy} ${cx2},${cy + 7} Q${cx2},${cy} ${cx2 - 7},${cy} Q${cx2},${cy} ${cx2},${cy - 7}" fill="${stroke}"/>
      <circle cx="${cx2 + 5}" cy="${cy - 5}" r="1.2" fill="${stroke}"/>
    `;
    },
    "azure-ai-search": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 2}" cy="${cy - 2}" r="5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 + 2}" y1="${cy + 2}" x2="${cx2 + 7}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="${cx2 - 2}" cy="${cy - 2}" r="1.5" fill="${stroke}"/>
    `;
    },
    "azure-datafactory": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2 - 6},${cy + 6} ${cx2 - 6},${cy - 3} ${cx2 - 2},${cy} ${cx2 - 2},${cy - 3} ${cx2 + 2},${cy} ${cx2 + 2},${cy - 3} ${cx2 + 6},${cy} ${cx2 + 6},${cy + 6}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "azure-databricks": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 7},${cy - 2} ${cx2},${cy + 2} ${cx2 - 7},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1"/>
      <polygon points="${cx2},${cy - 2} ${cx2 + 7},${cy + 3} ${cx2},${cy + 7} ${cx2 - 7},${cy + 3}" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-synapse": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 6.5}" y1="${cy}" x2="${cx2 + 6.5}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy - 6.5}" x2="${cx2}" y2="${cy + 6.5}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-fabric": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 7},${cy} ${cx2},${cy + 7} ${cx2 - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx2},${cy - 4} ${cx2 + 4},${cy} ${cx2},${cy + 4} ${cx2 - 4},${cy}" fill="${stroke}"/>
    `;
    },
    "azure-powerbi": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 1}" width="3" height="7" rx="0.5" fill="${stroke}"/>
      <rect x="${cx2 - 1.5}" y="${cy - 4}" width="3" height="10" rx="0.5" fill="${stroke}"/>
      <rect x="${cx2 + 3}" y="${cy - 7}" width="3" height="13" rx="0.5" fill="${stroke}"/>
    `;
    },
    "azure-iothub": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="3" fill="${stroke}"/>
      <path d="M${cx2 - 6},${cy - 4} a7,7 0 0 1 12,0 M${cx2 - 6},${cy + 4} a7,7 0 0 0 12,0" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    // ==========================================
    // GENERIC ARCHITECTURE
    // ==========================================
    "generic-user": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy - 3}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6},${cy + 7} c0,-3.5 3,-5 6,-5 s6,1.5 6,5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "generic-browser": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy - 2}" x2="${cx2 + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.9"/>
      <circle cx="${cx2 - 4.5}" cy="${cy - 4}" r="0.7" fill="${stroke}"/>
      <circle cx="${cx2 - 2.5}" cy="${cy - 4}" r="0.7" fill="${stroke}"/>
    `;
    },
    "generic-mobile": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 5}" y="${cy - 7}" width="10" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy + 4.5}" r="0.8" fill="${stroke}"/>
      <line x1="${cx2 - 2}" y1="${cy - 5}" x2="${cx2 + 2}" y2="${cy - 5}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "generic-frontend": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy - 2}" x2="${cx2 + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <rect x="${cx2 - 5}" y="${cy}" width="4" height="4" fill="${stroke}" fill-opacity="0.3"/>
      <line x1="${cx2 + 1}" y1="${cy}" x2="${cx2 + 5}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2 + 1}" y1="${cy + 2.5}" x2="${cx2 + 5}" y2="${cy + 2.5}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "generic-backend": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy - 3}" x2="${cx2}" y2="${cy - 5}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy + 3}" x2="${cx2}" y2="${cy + 5}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 3}" y1="${cy}" x2="${cx2 - 5}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 3}" y1="${cy}" x2="${cx2 + 5}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "generic-api": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 3}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2},${cy} h5 M${cx2 + 3},${cy - 2.5} l2.5,2.5 -2.5,2.5" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "generic-microservice": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 6},${cy - 3} ${cx2 + 6},${cy + 4} ${cx2},${cy + 8} ${cx2 - 6},${cy + 4} ${cx2 - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="1.5" fill="${stroke}"/>
    `;
    },
    "generic-loadbalancer": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 5}" cy="${cy}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2 + 5}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2 + 5}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <path d="M${cx2 - 3},${cy} h3 q3,0 3,-3 h1 M${cx2},${cy} q3,0 3,3 h1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "generic-gateway": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 3},${cy} h6 M${cx2 + 1},${cy - 2.5} l2.5,2.5 -2.5,2.5" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
    },
    "generic-database": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <ellipse cx="${cx2}" cy="${cy - 5}" rx="6" ry="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6},${cy - 5} v10 c0,1.4 2.7,2 6,2 s6,-0.6 6,-2 v-10" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6},${cy} c0,1.4 2.7,2 6,2 s6,-0.6 6,-2" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "generic-cache": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 7},${cy} ${cx2},${cy + 7} ${cx2 - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 + 1},${cy - 4} l-2.5,4 h3 l-1.5,4 4,-5 h-2.5 z" fill="${stroke}"/>
    `;
    },
    "generic-queue": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 4}" width="3" height="8" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 - 1.5}" y="${cy - 4}" width="3" height="8" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
      <rect x="${cx2 + 3}" y="${cy - 4}" width="3" height="8" rx="0.8" fill="none" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "generic-eventbus": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${cx2 - 4}" cy="${cy - 4}" r="1.8" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy + 4}" r="1.8" fill="${stroke}"/>
      <line x1="${cx2 - 4}" y1="${cy - 4}" x2="${cx2 - 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 4}" y1="${cy + 4}" x2="${cx2 + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "generic-worker": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2},${cy - 6} v3 M${cx2},${cy + 3} v3 M${cx2 - 6},${cy} h3 M${cx2 + 3},${cy} h3" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "generic-scheduler": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polyline points="${cx2},${cy - 4} ${cx2},${cy} ${cx2 + 3},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "generic-cdn": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx2}" cy="${cy}" rx="3" ry="7" fill="none" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "generic-firewall": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2}" y1="${cy - 6}" x2="${cx2}" y2="${cy}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2}" y1="${cy}" x2="${cx2}" y2="${cy + 6}" stroke="${stroke}" stroke-width="0.8"/>
    `;
    },
    "generic-k8s": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 6},${cy - 3} ${cx2 + 6},${cy + 4} ${cx2},${cy + 8} ${cx2 - 6},${cy + 4} ${cx2 - 6},${cy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
      <line x1="${cx2}" y1="${cy - 7}" x2="${cx2}" y2="${cy - 2}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 6}" y1="${cy + 4}" x2="${cx2 + 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 6}" y1="${cy + 4}" x2="${cx2 - 2}" y2="${cy + 1}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "generic-container": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${cx2 - 4}" y="${cy - 4}" width="3.5" height="3.5" fill="${stroke}"/>
      <rect x="${cx2 + 0.5}" y="${cy - 4}" width="3.5" height="3.5" fill="${stroke}"/>
      <rect x="${cx2 - 4}" y="${cy + 0.5}" width="3.5" height="3.5" fill="${stroke}"/>
      <rect x="${cx2 + 0.5}" y="${cy + 0.5}" width="3.5" height="3.5" fill="${stroke}"/>
    `;
    },
    "generic-server": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 7}" y1="${cy - 2}" x2="${cx2 + 7}" y2="${cy - 2}" stroke="${stroke}" stroke-width="0.8"/>
      <line x1="${cx2 - 7}" y1="${cy + 2}" x2="${cx2 + 7}" y2="${cy + 2}" stroke="${stroke}" stroke-width="0.8"/>
      <circle cx="${cx2 + 4}" cy="${cy - 4}" r="0.7" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy}" r="0.7" fill="${stroke}"/>
      <circle cx="${cx2 + 4}" cy="${cy + 4}" r="0.7" fill="${stroke}"/>
    `;
    },
    "generic-vm": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 3}" y1="${cy + 6}" x2="${cx2 + 3}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2}" y1="${cy + 4}" x2="${cx2}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${cx2}" y="${cy + 1.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">VM</text>
    `;
    },
    "generic-monitoring": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 5},${cy + 2} l3,-5 l2,4 l3,-3" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "generic-logging": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 7}" width="12" height="14" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 3}" y1="${cy - 3}" x2="${cx2 + 3}" y2="${cy - 3}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 3}" y1="${cy}" x2="${cx2 + 3}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 3}" y1="${cy + 3}" x2="${cx2 + 1}" y2="${cy + 3}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-loadbalancer": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy - 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx2 - 4}" cy="${cy + 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx2 + 4}" cy="${cy}" r="2.2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 2},${cy - 3} L${cx2 + 2},${cy - 1} M${cx2 - 2},${cy + 3} L${cx2 + 2},${cy + 1}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-nat": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 3},${cy} h6 m-2,-2 l2,2 -2,2" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
    },
    "azure-vpngw": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 2}" width="12" height="8" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 4},${cy - 2} a4,4 0 0 1 8,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy + 2}" r="1" fill="${stroke}"/>
    `;
    },
    "azure-privatelink": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 3},${cy - 2} a3,3 0 0 1 4.5,0 l1,1 a3,3 0 0 1 0,4.5 l-2,2 a3,3 0 0 1 -4.5,0" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 + 3},${cy + 2} a3,3 0 0 1 -4.5,0 l-1,-1 a3,3 0 0 1 0,-4.5 l2,-2 a3,3 0 0 1 4.5,0" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "azure-trafficmanager": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 4},${cy} h8 m-3,-3 l3,3 -3,3" stroke="${stroke}" stroke-width="1"/>
      <path d="M${cx2},${cy - 4} v8" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-managed-id": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy - 2.5}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 5},${cy + 6} a5,5 0 0 1 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 + 4.5}" cy="${cy - 2.5}" r="1.5" fill="${stroke}"/>
    `;
    },
    "azure-defender": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2},${cy - 7} l6,2.5 v4.5 c0,4 -6,7 -6,7 s-6,-3 -6,-7 v-4.5 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 2},${cy} l1.5,2 l3,-3.5" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round"/>
    `;
    },
    "azure-policy": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 7}" width="12" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy - 1}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 3}" y1="${cy + 4}" x2="${cx2 + 3}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-automation": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2},${cy - 6.5} v2 M${cx2},${cy + 4.5} v2 M${cx2 - 6.5},${cy} h2 M${cx2 + 4.5},${cy} h2" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "azure-advisor": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 4.5},${cy - 3} a4.5,4.5 0 1 1 9,0 c0,2.5 -2,3.5 -2,5 h-5 c0,-1.5 -2,-2.5 -2,-5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 - 2}" y1="${cy + 4}" x2="${cx2 + 2}" y2="${cy + 4}" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "azure-artifacts": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 5}" width="12" height="11" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polyline points="${cx2 - 6},${cy - 1} ${cx2},${cy + 2} ${cx2 + 6},${cy - 1}" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2}" y1="${cy + 2}" x2="${cx2}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-ai-foundry": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 7},${cy} ${cx2},${cy + 7} ${cx2 - 7},${cy}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
    `;
    },
    "azure-machine-learning": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2 - 4}" cy="${cy - 3}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx2 + 4}" cy="${cy - 3}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <circle cx="${cx2}" cy="${cy + 4}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 - 2.5}" y1="${cy - 1.5}" x2="${cx2 - 1}" y2="${cy + 2.5}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 2.5}" y1="${cy - 1.5}" x2="${cx2 + 1}" y2="${cy + 2.5}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "azure-doc-intel": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 7}" width="12" height="14" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 + 1}" cy="${cy + 1}" r="3" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="${cx2 + 3.2}" y1="${cy + 3.2}" x2="${cx2 + 5.5}" y2="${cy + 5.5}" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "azure-streamanalytics": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 3} q3,-3 6,0 t6,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 6},${cy + 2} q3,-3 6,0 t6,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "azure-migrate": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 5}" width="7" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2 + 1},${cy} h5 m-2,-2 l2,2 -2,2" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "azure-asr": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="3 1.5"/>
      <polyline points="${cx2 - 2},${cy - 2} ${cx2 + 1},${cy + 1} ${cx2 + 4},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "azure-arc": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx2}" cy="${cy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="${cx2}" cy="${cy}" r="1" fill="${stroke}"/>
    `;
    },
    "azure-digitaltwins": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 5}" width="6" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx2}" y="${cy - 5}" width="6" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2 1"/>
    `;
    },
    "generic-external": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 4}" width="10" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <path d="M${cx2},${cy - 4} h6 v6 M${cx2 + 6},${cy - 4} l-6,6" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
    `;
    },
    "generic-thirdparty": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <text x="${cx2}" y="${cy + 2.5}" font-size="6.5" font-weight="700" fill="${stroke}" text-anchor="middle" font-family="system-ui">3P</text>
    `;
    },
    "generic-reverseproxy": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <line x1="${cx2}" y1="${cy - 7}" x2="${cx2}" y2="${cy + 7}" stroke="${stroke}" stroke-width="1.4"/>
      <path d="M${cx2 + 5},${cy - 3} h-8 m2,-2 l-2,2 2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
      <path d="M${cx2 - 5},${cy + 3} h8 m-2,-2 l2,2 -2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
    `;
    },
    "generic-webserver": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 4}" cy="${cy}" r="1" fill="${stroke}"/>
      <text x="${cx2 + 2}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" font-family="system-ui">WEB</text>
    `;
    },
    "generic-appserver": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 4}" cy="${cy}" r="1" fill="${stroke}"/>
      <text x="${cx2 + 2}" y="${cy + 2.5}" font-size="6" font-weight="700" fill="${stroke}" font-family="system-ui">APP</text>
    `;
    },
    "generic-messagebroker": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 5}" width="14" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy}" r="2" fill="${stroke}"/>
      <line x1="${cx2 - 4}" y1="${cy}" x2="${cx2 - 2}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
      <line x1="${cx2 + 2}" y1="${cy}" x2="${cx2 + 4}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "generic-filestorage": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 5} h4 l2,2 h6 v9 h-12 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "generic-objectstorage": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2 - 6},${cy - 5} h12 l-2,11 h-8 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2 - 6}" y1="${cy - 1}" x2="${cx2 + 6}" y2="${cy - 1}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "generic-idp": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy - 2.5}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 5.5},${cy + 6} a5.5,5.5 0 0 1 11,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polygon points="${cx2 + 3},${cy - 6} ${cx2 + 7},${cy - 6} ${cx2 + 5},${cy - 3}" fill="${stroke}"/>
    `;
    },
    "generic-auth": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 5}" y="${cy - 1}" width="10" height="8" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M${cx2 - 3},${cy - 1} a3,3 0 0 1 6,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy + 3}" r="1" fill="${stroke}"/>
    `;
    },
    "generic-internet": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <circle cx="${cx2}" cy="${cy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <ellipse cx="${cx2}" cy="${cy}" rx="3" ry="7" fill="none" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="${cx2 - 7}" y1="${cy}" x2="${cx2 + 7}" y2="${cy}" stroke="${stroke}" stroke-width="0.9"/>
    `;
    },
    "generic-vpn": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 7}" y="${cy - 4}" width="14" height="8" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2 - 3}" cy="${cy}" r="1.2" fill="${stroke}"/>
      <circle cx="${cx2 + 3}" cy="${cy}" r="1.2" fill="${stroke}"/>
      <line x1="${cx2 - 1}" y1="${cy}" x2="${cx2 + 1}" y2="${cy}" stroke="${stroke}" stroke-width="1"/>
    `;
    },
    "generic-datacenter": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <rect x="${cx2 - 6}" y="${cy - 6}" width="12" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx2 - 6}" y="${cy - 1}" width="12" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
      <rect x="${cx2 - 6}" y="${cy + 4}" width="12" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
    `;
    },
    "generic-backup": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <path d="M${cx2},${cy - 6} a6,6 0 1 1 -5,3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <polyline points="${cx2 - 7},${cy - 5} ${cx2 - 5},${cy - 3} ${cx2 - 3},${cy - 5}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
    `;
    },
    "generic-dr": (bx, by, stroke) => {
      const cx2 = bx + 12, cy = by + 12;
      return `
      <polygon points="${cx2},${cy - 7} ${cx2 + 7},${cy + 6} ${cx2 - 7},${cy + 6}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="${cx2}" y1="${cy - 2}" x2="${cx2}" y2="${cy + 2}" stroke="${stroke}" stroke-width="1.2"/>
      <circle cx="${cx2}" cy="${cy + 4.5}" r="0.8" fill="${stroke}"/>
    `;
    }
  };
  CLOUD_ICONS["ec2-box"] = CLOUD_ICONS["aws-ec2"];
  CLOUD_ICONS["lambda-box"] = CLOUD_ICONS["aws-lambda"];
  CLOUD_ICONS["s3-box"] = CLOUD_ICONS["aws-s3"];
  CLOUD_ICONS["ebs-box"] = CLOUD_ICONS["aws-ebs"];
  CLOUD_ICONS["efs-box"] = CLOUD_ICONS["aws-efs"];
  CLOUD_ICONS["aurora-box"] = CLOUD_ICONS["aws-aurora"];
  CLOUD_ICONS["elasticache-box"] = CLOUD_ICONS["aws-elasticache"];
  CLOUD_ICONS["dynamodb-box"] = CLOUD_ICONS["aws-dynamodb"];
  CLOUD_ICONS["route53-box"] = CLOUD_ICONS["aws-route53"];
  CLOUD_ICONS["cloudfront-box"] = CLOUD_ICONS["aws-cloudfront"];
  CLOUD_ICONS["alb-box"] = CLOUD_ICONS["aws-alb"];
  CLOUD_ICONS["nat-box"] = CLOUD_ICONS["aws-nat"];
  CLOUD_ICONS["vpc-box"] = CLOUD_ICONS["aws-vpc"];
  CLOUD_ICONS["vpc-endpoint-box"] = CLOUD_ICONS["aws-privatelink"];
  CLOUD_ICONS["igw-box"] = CLOUD_ICONS["aws-igw"];
  CLOUD_ICONS["fargate-box"] = CLOUD_ICONS["aws-fargate"];
  CLOUD_ICONS["stepfunc-box"] = CLOUD_ICONS["aws-stepfunctions"];
  CLOUD_ICONS["gateway-box"] = CLOUD_ICONS["aws-apigateway"];
  CLOUD_ICONS["sqs-box"] = CLOUD_ICONS["aws-sqs"];
  CLOUD_ICONS["sns-box"] = CLOUD_ICONS["aws-sns"];
  CLOUD_ICONS["eventbridge-box"] = CLOUD_ICONS["aws-eventbridge"];
  CLOUD_ICONS["amazonmq-box"] = CLOUD_ICONS["aws-amazonmq"];
  CLOUD_ICONS["cloudwatch-box"] = CLOUD_ICONS["aws-cloudwatch"];
  CLOUD_ICONS["cloudtrail-box"] = CLOUD_ICONS["aws-cloudtrail"];
  CLOUD_ICONS["ssm-box"] = CLOUD_ICONS["aws-ssm"];
  CLOUD_ICONS["xray-box"] = CLOUD_ICONS["aws-xray"];
  CLOUD_ICONS["cicd-box"] = CLOUD_ICONS["aws-codepipeline"];
  CLOUD_ICONS["sagemaker-box"] = CLOUD_ICONS["aws-sagemaker"];
  CLOUD_ICONS["ai-box"] = CLOUD_ICONS["aws-bedrock"];
  CLOUD_ICONS["agentcore-box"] = CLOUD_ICONS["aws-bedrock-agents"];
  CLOUD_ICONS["search-box"] = CLOUD_ICONS["aws-opensearch"];
  CLOUD_ICONS["etl-box"] = CLOUD_ICONS["aws-glue"];
  CLOUD_ICONS["warehouse-box"] = CLOUD_ICONS["aws-redshift"];
  CLOUD_ICONS["appsync-box"] = CLOUD_ICONS["aws-apigateway"];
  CLOUD_ICONS["secrets-box"] = CLOUD_ICONS["aws-secrets"];
  CLOUD_ICONS["waf-box"] = CLOUD_ICONS["aws-waf"];
  CLOUD_ICONS["shield-box"] = CLOUD_ICONS["aws-shield"];
  CLOUD_ICONS["cognito-box"] = CLOUD_ICONS["aws-cognito"];
  CLOUD_ICONS["acm-box"] = CLOUD_ICONS["aws-acm"];
  CLOUD_ICONS["aws-transitgateway"] = CLOUD_ICONS["aws-transit-gw"];
  CLOUD_ICONS["aws-directconnect"] = CLOUD_ICONS["aws-direct-connect"];
  CLOUD_ICONS["aws-securityhub"] = CLOUD_ICONS["aws-security-hub"];
  CLOUD_ICONS["aws-iotcore"] = CLOUD_ICONS["aws-iot-core"];
  CLOUD_ICONS["azure-sql-database"] = CLOUD_ICONS["azure-sql"];
  CLOUD_ICONS["azure-postgresql"] = CLOUD_ICONS["azure-postgres"];
  CLOUD_ICONS["azure-cosmosdb"] = CLOUD_ICONS["azure-cosmos"];
  CLOUD_ICONS["azure-managed-redis"] = CLOUD_ICONS["azure-redis"];
  CLOUD_ICONS["azure-vnet-peering"] = CLOUD_ICONS["azure-peering"];
  CLOUD_ICONS["azure-application-gateway"] = CLOUD_ICONS["azure-app-gw"];
  CLOUD_ICONS["azure-appgw"] = CLOUD_ICONS["azure-app-gw"];
  CLOUD_ICONS["azure-front-door"] = CLOUD_ICONS["azure-frontdoor"];
  CLOUD_ICONS["azure-microsoft-entra"] = CLOUD_ICONS["azure-entra"];
  CLOUD_ICONS["azure-managed-identities"] = CLOUD_ICONS["azure-managed-id"];
  CLOUD_ICONS["azure-key-vault"] = CLOUD_ICONS["azure-keyvault"];
  CLOUD_ICONS["azure-defender-for-cloud"] = CLOUD_ICONS["azure-defender"];
  CLOUD_ICONS["azure-microsoft-sentinel"] = CLOUD_ICONS["azure-sentinel"];
  CLOUD_ICONS["azure-network-security-groups"] = CLOUD_ICONS["azure-nsg"];
  CLOUD_ICONS["azure-api-management"] = CLOUD_ICONS["azure-apim"];
  CLOUD_ICONS["azure-service-bus"] = CLOUD_ICONS["azure-servicebus"];
  CLOUD_ICONS["azure-event-grid"] = CLOUD_ICONS["azure-eventgrid"];
  CLOUD_ICONS["azure-event-hubs"] = CLOUD_ICONS["azure-eventhubs"];
  CLOUD_ICONS["azure-logic-apps"] = CLOUD_ICONS["azure-logicapps"];
  CLOUD_ICONS["azure-application-insights"] = CLOUD_ICONS["azure-appinsights"];
  CLOUD_ICONS["azure-log-analytics"] = CLOUD_ICONS["azure-loganalytics"];
  CLOUD_ICONS["azure-container-registry"] = CLOUD_ICONS["azure-acr"];
  CLOUD_ICONS["azure-data-factory"] = CLOUD_ICONS["azure-datafactory"];
  CLOUD_ICONS["azure-synapse-analytics"] = CLOUD_ICONS["azure-synapse"];
  CLOUD_ICONS["azure-stream-analytics"] = CLOUD_ICONS["azure-streamanalytics"];
  CLOUD_ICONS["azure-site-recovery"] = CLOUD_ICONS["azure-asr"];
  CLOUD_ICONS["azure-iot-hub"] = CLOUD_ICONS["azure-iothub"];
  function makeIconPreview(shape, stroke = "currentColor") {
    const iconFn = CLOUD_ICONS[shape];
    if (!iconFn) {
      return `<rect x="6" y="6" width="48" height="26" rx="4" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/>`;
    }
    return `<rect x="6" y="6" width="48" height="26" rx="4" fill="var(--panel-bg)" stroke="${stroke}" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2.5" fill="${stroke}" fill-opacity="0.12"/><g transform="translate(10, 10) scale(0.5)">${iconFn(0, 0, stroke, "none")}</g>`;
  }

  // js/renderer.js
  var markerDefs = /* @__PURE__ */ new Map();
  function resolveFont(e) {
    const fontId = e && e.font || typeof state !== "undefined" && state && state.scene && state.scene.font || "geist";
    return getFontConfig(fontId);
  }
  function getMarkerId(type, color, canvasBg = "#faf9f7") {
    if (!type || type === "none" || !MKD[type]) return null;
    const safeColor = color.replace(/[^\w]/g, "");
    const id = `marker_${type}_${safeColor}`;
    if (!markerDefs.has(id)) {
      const [pathData, fillType] = MKD[type];
      const fill = fillType === 1 ? color : fillType === 2 ? canvasBg : "none";
      markerDefs.set(
        id,
        `<marker id="${id}" viewBox="0 0 12 12" refX="10" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
        <path d="${pathData}" fill="${fill}" stroke="${color}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
      </marker>`
      );
    }
    return id;
  }
  function renderBoxText(e, r) {
    const lns = lines(e.text);
    if (!lns.length || !lns[0].trim()) return "";
    const lineStyles = Array.isArray(e.lineStyles) ? e.lineStyles : [];
    const baseFs = e.fs || 12;
    const cx2 = r.x + r.w / 2;
    const isDark = typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark";
    let textColor = e.tc || (isDark ? "#f0f6fc" : K.ink);
    if (isDark && (textColor === "#1a1a1a" || textColor === "#000000" || textColor === K.ink || textColor === "#0f172a")) {
      textColor = "#f0f6fc";
    }
    const defFont = resolveFont(e);
    const lineMetrics = lns.map((text, i) => {
      const s = lineStyles[i] || {};
      const fs = s.fs != null ? +s.fs : lns.length === 1 ? baseFs : i === 0 ? baseFs : Math.round(baseFs * 0.85);
      const fontId = s.font || e.font;
      const resolvedFont = fontId ? resolveFont({ font: fontId }) : defFont;
      const fontFam = resolvedFont.f1;
      const weight = s.weight || (e.bold ? "700" : lns.length === 1 ? "500" : i === 0 ? "600" : "400");
      const fontStyle = s.italic || (e.italic ? "italic" : "normal");
      const textDecoration = s.underline || (e.underline ? "underline" : "none");
      return { text, fs, fontFam, weight, fontStyle, textDecoration };
    });
    const totalHeight = lineMetrics.reduce((sum, m, i) => sum + m.fs + (i > 0 ? 3 : 0), 0);
    let curY = r.y + r.h / 2 - totalHeight / 2;
    let out = "";
    lineMetrics.forEach((m, i) => {
      const lineY = curY + m.fs * 0.85;
      const fill = textColor;
      out += `<text x="${cx2}" y="${lineY}" text-anchor="middle" font-family="${m.fontFam}" font-size="${m.fs}" font-weight="${m.weight}" font-style="${m.fontStyle}" text-decoration="${m.textDecoration}" fill="${fill}">${esc(m.text)}</text>`;
      curY += m.fs + 3;
    });
    return out;
  }
  function drawElement(e, canvasBg = "#fafbfc", getEl = () => null) {
    const r = G(e);
    const dashAttr = e.dash ? ` stroke-dasharray="${DS[e.dash] || e.dash}"` : "";
    const fnt = resolveFont(e);
    const isDark = typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark";
    let content = "";
    if (e.t === "box") {
      const { x, y, w, h } = r;
      const cx2 = x + w / 2;
      const cy = y + h / 2;
      const iy = y + 20;
      const shape = e.shape || "rect";
      let fill = e.fill || "none";
      let stroke = e.stroke || (isDark ? "#384355" : K.ink);
      if (isDark) {
        if (fill === "#ffffff" || fill === "#fff" || fill === "white") {
          fill = "#1c202c";
        }
        if (stroke === "#1a1a1a" || stroke === "#000000" || stroke === K.ink || stroke === "#0f172a") {
          stroke = "#384355";
        }
        if (shape === "zone") {
          fill = "rgba(255, 255, 255, 0.03)";
          stroke = "rgba(255, 255, 255, 0.2)";
        }
      }
      const sw = e.sw || 1.2;
      const commonOpts = `fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dashAttr}`;
      const iconRenderer = CLOUD_ICONS[shape] || e.icon && CLOUD_ICONS[e.icon];
      if (iconRenderer) {
        const iconStroke = isDark ? stroke === "#384355" ? "#e2e8f0" : stroke : stroke;
        content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                 <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4.5" fill="${stroke}" fill-opacity="${isDark ? "0.16" : "0.08"}"/>
                 ${iconRenderer(x + 8, y + 8, iconStroke, fill)}` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
        return `<g data-id="${e.id}">${content}</g>`;
      }
      switch (shape) {
        case "round":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "ellipse":
          content = `<ellipse cx="${cx2}" cy="${cy}" rx="${w / 2}" ry="${h / 2}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "diamond":
          content = `<polygon points="${cx2},${y} ${x + w},${cy} ${cx2},${y + h} ${x},${cy}" ${commonOpts}/>` + renderBoxText(e, { ...r, x: r.x + 16, w: r.w - 32 });
          break;
        case "parallelogram":
          const skew = Math.min(24, w * 0.15);
          content = `<polygon points="${x + skew},${y} ${x + w},${y} ${x + w - skew},${y + h} ${x},${y + h}" ${commonOpts}/>` + renderBoxText(e, { ...r, x: r.x + skew * 0.5, w: r.w - skew });
          break;
        case "document":
          const waveH = 10;
          const bodyH = h - waveH;
          content = `<path d="M${x},${y} h${w} v${bodyH} c${-w * 0.25} ${-waveH}, ${-w * 0.75} ${waveH}, ${-w} 0 z" ${commonOpts}/>` + renderBoxText(e, { ...r, h: bodyH });
          break;
        case "subroutine":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" ${commonOpts}/>
                   <line x1="${x + 14}" y1="${y}" x2="${x + 14}" y2="${y + h}" stroke="${stroke}" stroke-width="${sw}"/>
                   <line x1="${x + w - 14}" y1="${y}" x2="${x + w - 14}" y2="${y + h}" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, r);
          break;
        case "cyl":
          const rx = w / 2;
          const ry = 10;
          content = `<path d="M${x},${y + ry} a${rx},${ry} 0 0 1 ${w},0 v${h - ry * 2} a${rx},${ry} 0 0 1 ${-w},0 z" ${commonOpts}/>
                   <path d="M${x},${y + ry} a${rx},${ry} 0 0 0 ${w},0" fill="none" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, { ...r, y: r.y + ry + 2, h: r.h - ry * 2 - 2 });
          break;
        case "weak-entity":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ${commonOpts}/>
                   <rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="2" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
          break;
        case "weak-rel":
          content = `<polygon points="${cx2},${y} ${x + w},${cy} ${cx2},${y + h} ${x},${cy}" ${commonOpts}/>
                   <polygon points="${cx2},${y + 5} ${x + w - 7},${cy} ${cx2},${y + h - 5} ${x + 7},${cy}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
          break;
        case "multivalued-attr":
          content = `<ellipse cx="${cx2}" cy="${cy}" rx="${w / 2}" ry="${h / 2}" ${commonOpts}/>
                   <ellipse cx="${cx2}" cy="${cy}" rx="${w / 2 - 4}" ry="${h / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
          break;
        case "milestone":
          content = `<polygon points="${cx2},${y} ${x + w},${cy} ${cx2},${y + h} ${x},${cy}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "phase":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "event-pin":
          content = `<line x1="${cx2}" y1="${y + 14}" x2="${cx2}" y2="${y + h}" stroke="${stroke}" stroke-width="2"/>
                   <circle cx="${cx2}" cy="${y + 10}" r="8" fill="${stroke}"/>
                   <circle cx="${cx2}" cy="${y + 10}" r="3" fill="#ffffff"/>` + renderBoxText(e, { ...r, y: r.y + 14, h: r.h - 14 });
          break;
        case "date-line":
          content = `<line x1="${cx2}" y1="${y + 22}" x2="${cx2}" y2="${y + h}" stroke="${stroke}" stroke-width="1.8" stroke-dasharray="4 3"/>
                   <rect x="${x}" y="${y}" width="${w}" height="22" rx="4" fill="${stroke}"/>
                   <text x="${cx2}" y="${y + 15}" text-anchor="middle" font-family="${F2}" font-size="10" font-weight="700" fill="#ffffff">${esc(lines(e.text)[0] || "TODAY")}</text>`;
          break;
        case "service-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="20" height="20" rx="4" fill="${stroke}" fill-opacity="0.12"/>
                   <circle cx="${x + 18}" cy="${y + 18}" r="4" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "queue":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>
                   <line x1="${x + w * 0.35}" y1="${y}" x2="${x + w * 0.35}" y2="${y + h}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + w * 0.5}" y1="${y}" x2="${x + w * 0.5}" y2="${y + h}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + w * 0.65}" y1="${y}" x2="${x + w * 0.65}" y2="${y + h}" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, r);
          break;
        case "storage":
          content = `<path d="M${x},${y + 10} h${w} v${h - 10} a4 4 0 0 1 -4 4 h${-(w - 8)} a4 4 0 0 1 -4 -4 z" ${commonOpts}/>
                   <rect x="${x - 2}" y="${y}" width="${w + 4}" height="10" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, r);
          break;
        case "client":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h - 8}" rx="6" ${commonOpts}/>
                   <path d="M${cx2 - 16} ${y + h} h32 M${cx2} ${y + h - 8} v8" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>` + renderBoxText(e, { ...r, h: r.h - 8 });
          break;
        case "c4-person":
          const personIconFill = fill === "none" || fill === "#ffffff" || fill === K.white ? stroke : "#ffffff";
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>
                   <circle cx="${cx2}" cy="${y + 18}" r="8" fill="${personIconFill}" fill-opacity="0.85"/>
                   <path d="M${cx2 - 12} ${y + 36} c0 -6 6 -8 12 -8 s12 2 12 8" fill="${personIconFill}" fill-opacity="0.85"/>` + renderBoxText(e, { ...r, y: r.y + 24, h: r.h - 24 });
          break;
        case "c4-system":
        case "c4-external":
        case "c4-container":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "bpmn-start":
          content = `<circle cx="${cx2}" cy="${cy}" r="${w / 2}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "bpmn-intermediate":
          content = `<circle cx="${cx2}" cy="${cy}" r="${w / 2}" ${commonOpts}/>
                   <circle cx="${cx2}" cy="${cy}" r="${w / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
          break;
        case "bpmn-end":
          content = `<circle cx="${cx2}" cy="${cy}" r="${w / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${Math.max(3, sw * 2.5)}"/>` + renderBoxText(e, r);
          break;
        case "bpmn-user-task":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <circle cx="${x + 14}" cy="${y + 14}" r="3" fill="${stroke}"/>
                   <path d="M${x + 8} ${y + 22} c0 -2 3 -3 6 -3 s6 1 6 3" fill="${stroke}"/>` + renderBoxText(e, r);
          break;
        case "bpmn-service-task":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <circle cx="${x + 14}" cy="${y + 14}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.5"/>` + renderBoxText(e, r);
          break;
        case "bpmn-gateway-xor":
          content = `<polygon points="${cx2},${y} ${x + w},${cy} ${cx2},${y + h} ${x},${cy}" ${commonOpts}/>
                   <path d="M${cx2 - 10} ${cy - 10} l20 20 M${cx2 + 10} ${cy - 10} l-20 20" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>` + renderBoxText(e, r);
          break;
        case "bpmn-gateway-and":
          content = `<polygon points="${cx2},${y} ${x + w},${cy} ${cx2},${y + h} ${x},${cy}" ${commonOpts}/>
                   <path d="M${cx2} ${cy - 12} v24 M${cx2 - 12} ${cy} h24" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>` + renderBoxText(e, r);
          break;
        case "bpmn-gateway-or":
          content = `<polygon points="${cx2},${y} ${x + w},${cy} ${cx2},${y + h} ${x},${cy}" ${commonOpts}/>
                   <circle cx="${cx2}" cy="${cy}" r="11" fill="none" stroke="${stroke}" stroke-width="2.2"/>` + renderBoxText(e, r);
          break;
        case "package":
          const tabW = Math.min(80, w * 0.4);
          content = `<path d="M${x},${y + 14} v${h - 14} h${w} v${-(h - 14)} h${-(w - tabW)} l-6 -14 h${-(tabW - 6)} v14 z" ${commonOpts}/>
                   <text x="${x + 10}" y="${y + 10}" font-family="${fnt.f2}" font-size="9" font-weight="600" fill="${stroke}">${esc(lines(e.text)[0] || "package")}</text>`;
          break;
        case "frame":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ${commonOpts}/>
                   <path d="M${x},${y} h50 l8 16 h-58 z" fill="${stroke}" fill-opacity="0.1"/>
                   <text x="${x + 8}" y="${y + 12}" font-family="${fnt.f2}" font-size="9" font-weight="700" fill="${stroke}">${esc(lines(e.text)[0] || "frame")}</text>`;
          break;
        case "callout":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <path d="M${x + 20} ${y + h} l6 8 8 -8" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` + renderBoxText(e, r);
          break;
        case "zone":
          const firstLine = lines(e.text)[0] || "";
          const zoneTextColor = isDark ? "rgba(240, 246, 252, 0.7)" : e.tc || "rgba(30,41,59,0.5)";
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts} pointer-events="stroke"/>
                   <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="transparent" stroke-width="14" pointer-events="stroke"/>
                   <text x="${x + 14}" y="${y + 20}" font-family="${fnt.f2}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${zoneTextColor}">${esc(firstLine.toUpperCase())}</text>`;
          break;
        case "lambda-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <text x="${x + 20}" y="${iy + 5}" font-family="${fnt.f1}" font-size="15" font-weight="700" fill="${stroke}" text-anchor="middle">\u03BB</text>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "agentcore-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 15}" cy="${iy - 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 25}" cy="${iy - 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy + 5}" r="2.5" fill="${stroke}"/>
                   <line x1="${x + 15}" y1="${iy - 4}" x2="${x + 20}" y2="${iy + 5}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 25}" y1="${iy - 4}" x2="${x + 20}" y2="${iy + 5}" stroke="${stroke}" stroke-width="1"/>
                   <circle cx="${x + 20}" cy="${iy}" r="8" fill="none" stroke="${stroke}" stroke-width="1" stroke-dasharray="2 2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "ai-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 20},${iy - 8} Q${x + 20},${iy} ${x + 27},${iy} Q${x + 20},${iy} ${x + 20},${iy + 8} Q${x + 20},${iy} ${x + 13},${iy} Q${x + 20},${iy} ${x + 20},${iy - 8}" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy - 6}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "gateway-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy} h14 M${x + 21},${iy - 4} l5,4 -5,4" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                   <line x1="${x + 13}" y1="${iy - 6}" x2="${x + 13}" y2="${iy + 6}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "cloudfront-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <ellipse cx="${x + 20}" cy="${iy}" rx="3.5" ry="7" fill="none" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 13}" y1="${iy}" x2="${x + 27}" y2="${iy}" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "ecs-box":
        case "k8s-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 20},${iy - 7} ${x + 27},${iy - 3} ${x + 27},${iy + 5} ${x + 20},${iy + 9} ${x + 13},${iy + 5} ${x + 13},${iy - 3}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 20}" y1="${iy + 9}" x2="${x + 20}" y2="${iy + 1}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 13}" y1="${iy - 3}" x2="${x + 20}" y2="${iy + 1}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 27}" y1="${iy - 3}" x2="${x + 20}" y2="${iy + 1}" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "stepfunc-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 14}" cy="${iy - 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy - 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy + 6}" r="2" fill="${stroke}"/>
                   <path d="M${x + 14},${iy - 3} v3 h6 v3 M${x + 26},${iy - 3} v3 h-6" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "ec2-box":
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
        case "alb-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 14}" cy="${iy}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy - 5}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy + 5}" r="2" fill="${stroke}"/>
                   <path d="M${x + 16},${iy} h4 q3,0 3,-5 h1 M${x + 20},${iy} q3,0 3,5 h1" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "dns-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${x + 20},${iy - 5} ${x + 23},${iy} ${x + 20},${iy + 5} ${x + 17},${iy}" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "cache-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 21},${iy - 7} l-5,8 h5 l-2,7 8,-9 h-5 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "eventbridge-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 16}" cy="${iy}" r="3" fill="${stroke}"/>
                   <path d="M${x + 21},${iy - 5} a6 6 0 0 1 0 10 M${x + 24},${iy - 8} a10 10 0 0 1 0 16" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "waf-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy - 6} h12 l2,3 v5 c0,5 -6,8 -8,9 c-2,-1 -8,-4 -8,-9 v-5 z" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <path d="M${x + 20},${iy - 2} v6 M${x + 17},${iy + 1} h6" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "auth-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 18}" cy="${iy - 2}" r="4" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <path d="M${x + 18},${iy + 2} v6 M${x + 18},${iy + 5} h3" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "cloudwatch-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 12},${iy + 2} h3 l2,-6 l3,10 l3,-7 l2,3 h3" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "external-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy + 1} a4 4 0 0 1 7,-3 a3 3 0 0 1 4,3 a2.5 2.5 0 0 1 -1,4 h-10 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "dynamo-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 7}" width="14" height="3" rx="1" fill="${stroke}"/>
                   <rect x="${x + 13}" y="${iy - 1}" width="14" height="3" rx="1" fill="${stroke}"/>
                   <rect x="${x + 13}" y="${iy + 5}" width="14" height="3" rx="1" fill="${stroke}"/>
                   <circle cx="${x + 15}" cy="${iy - 5.5}" r="0.8" fill="#ffffff"/>
                   <circle cx="${x + 15}" cy="${iy + 0.5}" r="0.8" fill="#ffffff"/>
                   <circle cx="${x + 15}" cy="${iy + 6.5}" r="0.8" fill="#ffffff"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "rds-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 1 10,0 v10 a5,2.5 0 0 1 -10,0 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 0 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 23},${iy} a3.5,1.8 0 0 1 7,0 v7 a3.5,1.8 0 0 1 -7,0 z" fill="none" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "eks-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy}" r="2" fill="${stroke}"/>
                   <line x1="${x + 20}" y1="${iy - 9}" x2="${x + 20}" y2="${iy + 9}" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 12}" y1="${iy - 4}" x2="${x + 28}" y2="${iy + 4}" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 12}" y1="${iy + 4}" x2="${x + 28}" y2="${iy - 4}" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "sns-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 14},${iy - 3} ${x + 19},${iy - 6} ${x + 19},${iy + 6} ${x + 14},${iy + 3}" fill="${stroke}"/>
                   <rect x="${x + 12}" y="${iy - 2.5}" width="2.5" height="5" rx="0.5" fill="${stroke}"/>
                   <path d="M${x + 22},${iy - 3} a4,4 0 0 1 0,6 M${x + 25},${iy - 6} a8,8 0 0 1 0,12" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "stream-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 6} h9 l4,3 -4,3 h-9 l4,-3 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <path d="M${x + 13},${iy + 1} h9 l4,3 -4,3 h-9 l4,-3 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "kms-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 14}" y="${iy - 2}" width="12" height="9" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 16},${iy - 2} v-3.5 a4,4 0 0 1 8,0 v3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy + 1.5}" r="1.3" fill="${stroke}"/>
                   <line x1="${x + 20}" y1="${iy + 2.8}" x2="${x + 20}" y2="${iy + 5.5}" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "search-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 18}" cy="${iy - 2}" r="5.5" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <line x1="${x + 22}" y1="${iy + 2}" x2="${x + 27}" y2="${iy + 7}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
                   <circle cx="${x + 17}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy - 1.5}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "appsync-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 20},${iy - 7} ${x + 26},${iy - 3.5} ${x + 26},${iy + 3.5} ${x + 20},${iy + 7} ${x + 14},${iy + 3.5} ${x + 14},${iy - 3.5}" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy - 7}" r="1.5" fill="${stroke}"/>
                   <circle cx="${x + 26}" cy="${iy + 3.5}" r="1.5" fill="${stroke}"/>
                   <circle cx="${x + 14}" cy="${iy + 3.5}" r="1.5" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy}" r="1.5" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "sagemaker-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${x + 20},${iy - 6} ${x + 24},${iy} ${x + 20},${iy + 6} ${x + 16},${iy}" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <circle cx="${x + 20}" cy="${iy}" r="1.5" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "warehouse-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 6}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <rect x="${x + 21}" y="${iy - 6}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <rect x="${x + 13}" y="${iy + 1}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>
                   <rect x="${x + 21}" y="${iy + 1}" width="6" height="5" rx="1" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "etl-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 13},${iy - 7} ${x + 27},${iy - 7} ${x + 22},${iy} ${x + 22},${iy + 7} ${x + 18},${iy + 5} ${x + 18},${iy}" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "nat-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 15}" cy="${iy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 25}" cy="${iy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 18},${iy - 2} h4 M${x + 20},${iy - 4} l2,2 -2,2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>
                   <path d="M${x + 22},${iy + 2} h-4 M${x + 20},${iy + 4} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "ssm-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <line x1="${x + 14}" y1="${iy - 4}" x2="${x + 26}" y2="${iy - 4}" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 14}" y1="${iy + 4}" x2="${x + 26}" y2="${iy + 4}" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 17}" cy="${iy - 4}" r="1.8" fill="${stroke}"/>
                   <circle cx="${x + 23}" cy="${iy + 4}" r="1.8" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "cicd-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 15},${iy - 4} a5,5 0 1 1 0,8 l-2,-2 M${x + 25},${iy + 4} a5,5 0 1 1 0,-8 l2,2" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "vpc-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 6}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 13}" y1="${iy}" x2="${x + 27}" y2="${iy}" stroke="${stroke}" stroke-width="0.8" stroke-dasharray="2 1"/>
                   <circle cx="${x + 17}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 23}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy + 3}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "route53-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="7" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${x + 20},${iy - 5} ${x + 23},${iy} ${x + 20},${iy + 5} ${x + 17},${iy}" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "vpc-endpoint-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy}" r="6.5" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="3 2"/>
                   <circle cx="${x + 20}" cy="${iy}" r="3" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 20}" cy="${iy}" r="1" fill="${stroke}"/>
                   <path d="M${x + 12},${iy} h3 M${x + 25},${iy} h3" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "igw-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 6}" width="14" height="12" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 17}" y1="${iy - 6}" x2="${x + 17}" y2="${iy + 6}" stroke="${stroke}" stroke-width="1"/>
                   <line x1="${x + 23}" y1="${iy - 6}" x2="${x + 23}" y2="${iy + 6}" stroke="${stroke}" stroke-width="1"/>
                   <path d="M${x + 15},${iy} h10 M${x + 23},${iy - 2} l2,2 -2,2 M${x + 17},${iy + 2} l-2,-2 2,-2" stroke="${stroke}" stroke-width="1" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "fargate-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <polygon points="${x + 20},${iy - 7} ${x + 26},${iy - 3.5} ${x + 26},${iy + 3.5} ${x + 20},${iy + 7} ${x + 14},${iy + 3.5} ${x + 14},${iy - 3.5}" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2.5 1.5"/>
                   <path d="M${x + 21},${iy - 5} l-3,5 h3 l-1.5,5 4.5,-6 h-3 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "s3-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy - 6} h12 l-1.5,12 a2,2 0 0 1 -2,1.5 h-5 a2,2 0 0 1 -2,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <ellipse cx="${x + 20}" cy="${iy - 6}" rx="6" ry="2" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 16}" y1="${iy - 1}" x2="${x + 24}" y2="${iy - 1}" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "ebs-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 7}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 13}" y="${iy - 1.5}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 13}" y="${iy + 4}" width="14" height="4" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <circle cx="${x + 16}" cy="${iy - 5}" r="0.8" fill="${stroke}"/>
                   <circle cx="${x + 16}" cy="${iy + 0.5}" r="0.8" fill="${stroke}"/>
                   <circle cx="${x + 16}" cy="${iy + 6}" r="0.8" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "efs-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 6} h5 l2,2 h7 a1.5,1.5 0 0 1 1.5,1.5 v8 a1.5,1.5 0 0 1 -1.5,1.5 h-14 a1.5,1.5 0 0 1 -1.5,-1.5 v-10 a1.5,1.5 0 0 1 1.5,-1.5 z" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <line x1="${x + 16}" y1="${iy + 1}" x2="${x + 24}" y2="${iy + 1}" stroke="${stroke}" stroke-width="0.9"/>
                   <line x1="${x + 16}" y1="${iy + 4}" x2="${x + 21}" y2="${iy + 4}" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "aurora-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 1 10,0 v9 a5,2.5 0 0 1 -10,0 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 13},${iy - 5} a5,2.5 0 0 0 10,0" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 25},${iy - 6} l-3,6 h3.5 l-2,6 5,-7 h-3.5 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "elasticache-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 21},${iy - 7} l-5,8 h5 l-2,7 8,-9 h-5 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "opensearch-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 18}" cy="${iy - 2}" r="5.5" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <line x1="${x + 22}" y1="${iy + 2}" x2="${x + 27}" y2="${iy + 7}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
                   <circle cx="${x + 17}" cy="${iy - 3}" r="1.2" fill="${stroke}"/>
                   <circle cx="${x + 20}" cy="${iy - 1.5}" r="1.2" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "iam-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 20}" cy="${iy - 4}" r="3.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${x + 14},${iy + 6} c0,-3 2.5,-4.5 6,-4.5 s6,1.5 6,4.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 24}" cy="${iy + 4}" r="1.5" fill="${stroke}"/>
                   <path d="M${x + 24},${iy + 5.5} v2.5 M${x + 24},${iy + 7} h1.5" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "secrets-box":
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
        case "shield-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <path d="M${x + 14},${iy - 7} h12 l2,4 c0,6 -5,9 -8,10 c-3,-1 -8,-4 -8,-10 z" fill="none" stroke="${stroke}" stroke-width="1.3"/>
                   <path d="M${x + 20},${iy - 4} l-2,4 h3 l-1.5,4 4.5,-5 h-3 z" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "cognito-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 17}" cy="${iy - 4}" r="2.8" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <path d="M${x + 12},${iy + 5} c0,-2.5 2,-3.5 5,-3.5 s5,1 5,3.5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <circle cx="${x + 23}" cy="${iy - 3}" r="2.3" fill="none" stroke="${stroke}" stroke-width="1.0"/>
                   <path d="M${x + 21},${iy + 4.5} c0.5,-1.5 2,-2.5 4,-2.5 s3.5,0.8 3.5,2.5" fill="none" stroke="${stroke}" stroke-width="1.0"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "acm-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 7}" width="14" height="11" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <line x1="${x + 16}" y1="${iy - 4}" x2="${x + 24}" y2="${iy - 4}" stroke="${stroke}" stroke-width="0.9"/>
                   <line x1="${x + 16}" y1="${iy - 1.5}" x2="${x + 22}" y2="${iy - 1.5}" stroke="${stroke}" stroke-width="0.9"/>
                   <circle cx="${x + 20}" cy="${iy + 4}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1"/>
                   <path d="M${x + 19},${iy + 6} l-2,4 l3,-1.5 l3,1.5 l-2,-4" fill="none" stroke="${stroke}" stroke-width="0.9"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "sqs-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <rect x="${x + 13}" y="${iy - 5}" width="4" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 18}" y="${iy - 5}" width="4" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <rect x="${x + 23}" y="${iy - 5}" width="4" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.1"/>
                   <path d="M${x + 11},${iy} h2 M${x + 27},${iy} h2" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "amazonmq-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <circle cx="${x + 15}" cy="${iy - 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 15}" cy="${iy + 4}" r="2" fill="${stroke}"/>
                   <circle cx="${x + 25}" cy="${iy}" r="2.5" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <circle cx="${x + 25}" cy="${iy}" r="1" fill="${stroke}"/>
                   <path d="M${x + 17},${iy - 4} h3 q2,0 2,3 v1 M${x + 17},${iy + 4} h3 q2,0 2,-3" fill="none" stroke="${stroke}" stroke-width="1.1"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "cloudtrail-box":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <rect x="${x + 8}" y="${y + 8}" width="24" height="24" rx="4" fill="${stroke}" fill-opacity="0.08"/>
                   <ellipse cx="${x + 17}" cy="${iy - 1}" rx="2" ry="3.5" transform="rotate(-20 ${x + 17} ${iy - 1})" fill="${stroke}" fill-opacity="0.8"/>
                   <circle cx="${x + 18.5}" cy="${iy - 5.5}" r="1" fill="${stroke}"/>
                   <ellipse cx="${x + 23}" cy="${iy + 4}" rx="2" ry="3.5" transform="rotate(20 ${x + 23} ${iy + 4})" fill="${stroke}" fill-opacity="0.8"/>
                   <circle cx="${x + 24.5}" cy="${iy - 0.5}" r="1" fill="${stroke}"/>` + renderBoxText(e, { ...r, x: r.x + 14, w: r.w - 14 });
          break;
        case "xray-box":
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
        case "trapezoid":
          const trapSkew = Math.min(20, w * 0.15);
          content = `<polygon points="${x + trapSkew},${y} ${x + w - trapSkew},${y} ${x + w},${y + h} ${x},${y + h}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "delay":
          const rad = h / 2;
          content = `<path d="M${x},${y} h${w - rad} a${rad} ${rad} 0 0 1 0 ${h} h${-(w - rad)} z" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "prep":
          const hexIndent = Math.min(22, w * 0.15);
          content = `<polygon points="${x + hexIndent},${y} ${x + w - hexIndent},${y} ${x + w},${cy} ${x + w - hexIndent},${y + h} ${x + hexIndent},${y + h} ${x},${cy}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "collate":
          content = `<polygon points="${x},${y} ${x + w},${y} ${x},${y + h} ${x + w},${y + h}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "multi-document":
          const docWave = 8;
          const bH = h - docWave;
          content = `<path d="M${x + 6},${y - 4} h${w - 6} v${bH} c${-(w - 6) * 0.25} -${docWave}, ${-(w - 6) * 0.75} ${docWave}, ${-(w - 6)} 0 z" fill="${fill}" stroke="${stroke}" stroke-width="${sw * 0.7}" opacity="0.6"/>
                   <path d="M${x},${y} h${w} v${bH} c${-w * 0.25} -${docWave}, ${-w * 0.75} ${docWave}, ${-w} 0 z" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "associative-entity":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ${commonOpts}/>
                   <polygon points="${cx2},${y + 4} ${x + w - 6},${cy} ${cx2},${y + h - 4} ${x + 6},${cy}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>` + renderBoxText(e, r);
          break;
        case "progress-bar":
          const fillW = Math.max(0, Math.min(w, w * 0.75));
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" ${commonOpts}/>
                   <rect x="${x + 2}" y="${y + 2}" width="${fillW - 4}" height="${h - 4}" rx="${(h - 4) / 2}" fill="${stroke}" fill-opacity="0.18"/>` + renderBoxText(e, r);
          break;
        case "bpmn-timer":
          content = `<circle cx="${cx2}" cy="${cy}" r="${w / 2}" ${commonOpts}/>
                   <circle cx="${cx2}" cy="${cy}" r="${w / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>
                   <path d="M${cx2} ${cy - 8} v8 l6 4" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>` + renderBoxText(e, r);
          break;
        case "bpmn-msg":
          content = `<circle cx="${cx2}" cy="${cy}" r="${w / 2}" ${commonOpts}/>
                   <circle cx="${cx2}" cy="${cy}" r="${w / 2 - 4}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.8}"/>
                   <rect x="${cx2 - 8}" y="${cy - 5}" width="16" height="10" rx="1" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${cx2 - 8} ${cy - 5} l8 6 8 -6" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, r);
          break;
        case "bpmn-manual-task":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>
                   <path d="M${x + 10} ${y + 18} v-6 a2 2 0 0 1 4 0 v6 m0 -4 a2 2 0 0 1 4 0 v4 m0 -3 a2 2 0 0 1 4 0 v5 c0 4 -3 6 -6 6 h-2 c-3 0 -5 -3 -5 -5 v-4 z" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, r);
          break;
        case "bpmn-terminate":
          content = `<circle cx="${cx2}" cy="${cy}" r="${w / 2}" ${commonOpts} stroke-width="${Math.max(3, sw * 2)}"/>
                   <circle cx="${cx2}" cy="${cy}" r="${w / 2 - 6}" fill="${stroke}"/>` + renderBoxText(e, r);
          break;
        case "bpmn-error-end":
          content = `<circle cx="${cx2}" cy="${cy}" r="${w / 2}" ${commonOpts} stroke-width="${Math.max(3, sw * 2)}"/>
                   <polygon points="${cx2 - 4},${cy - 8} ${cx2 + 6},${cy - 8} ${cx2 - 1},${cy} ${cx2 + 5},${cy} ${cx2 - 4},${cy + 8} ${cx2},${cy + 1} ${cx2 - 5},${cy + 1}" fill="${stroke}"/>` + renderBoxText(e, r);
          break;
        case "bpmn-sub-process":
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${commonOpts}/>
                   <rect x="${cx2 - 7}" y="${y + h - 14}" width="14" height="12" rx="2" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M${cx2} ${y + h - 11} v6 M${cx2 - 3} ${y + h - 8} h6" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, { ...r, h: r.h - 14 });
          break;
        case "isa-tri":
          content = `<polygon points="${cx2},${y} ${x + w},${y + h} ${x},${y + h}" ${commonOpts}/>` + renderBoxText(e, r);
          break;
        case "bpmn-gateway-event":
          content = `<polygon points="${cx2},${y} ${x + w},${cy} ${cx2},${y + h} ${x},${cy}" ${commonOpts}/>
                   <circle cx="${cx2}" cy="${cy}" r="11" fill="none" stroke="${stroke}" stroke-width="1.2"/>
                   <polygon points="${cx2},${cy - 7} ${cx2 + 7},${cy - 2} ${cx2 + 4},${cy + 7} ${cx2 - 4},${cy + 7} ${cx2 - 7},${cy - 2}" fill="none" stroke="${stroke}" stroke-width="1.2"/>` + renderBoxText(e, r);
          break;
        case "offpage":
          content = `<polygon points="${x},${y} ${x + w},${y} ${x + w},${y + h * 0.65} ${cx2},${y + h} ${x},${y + h * 0.65}" ${commonOpts}/>` + renderBoxText(e, { ...r, h: r.h * 0.75 });
          break;
        case "destruction":
          content = `<path d="M${x + 4} ${y + 4} L${x + w - 4} ${y + h - 4} M${x + w - 4} ${y + 4} L${x + 4} ${y + h - 4}" stroke="${stroke}" stroke-width="${Math.max(2.5, sw * 2)}" stroke-linecap="round"/>`;
          break;
        default:
          content = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ${commonOpts}/>` + renderBoxText(e, r);
          break;
      }
    } else if (e.t === "table") {
      const { x, y, w, h } = r;
      const lns = lines(e.text);
      const headerTitle = lns[0] || "Table";
      const headerHeight = 28;
      const fs = e.fs || 12;
      const stroke = isDark && (!e.stroke || e.stroke === "#1a1a1a" || e.stroke === K.ink) ? "#384355" : e.stroke || K.ink;
      const sw = e.sw || 1.2;
      const tableBodyFill = isDark ? "#161b22" : "#ffffff";
      const headerFill = e.fill || (isDark ? "rgba(59,130,246,0.18)" : "rgba(37,99,235,0.1)");
      const tableTextColor = isDark && (!e.tc || e.tc === "#1a1a1a" || e.tc === K.ink) ? "#f0f6fc" : e.tc || K.ink;
      content = `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${tableBodyFill}"/>
      <rect x="${x}" y="${y}" width="${w}" height="${headerHeight}" rx="6" fill="${headerFill}"/>
      <rect x="${x}" y="${y + headerHeight - 6}" width="${w}" height="6" fill="${headerFill}"/>
      <line x1="${x}" y1="${y + headerHeight}" x2="${x + w}" y2="${y + headerHeight}" stroke="${stroke}" stroke-width="${sw}"/>
      <text x="${x + 12}" y="${y + 18}" font-family="${fnt.f1}" font-size="${fs}" font-weight="700" fill="${tableTextColor}">${esc(headerTitle)}</text>
    `;
      let curY = y + headerHeight;
      lns.slice(1).forEach((row) => {
        const trimmed = row.trim();
        if (trimmed === "---") {
          const dividerStroke = isDark ? "rgba(255, 255, 255, 0.15)" : stroke;
          content += `<line x1="${x}" y1="${curY + 4}" x2="${x + w}" y2="${curY + 4}" stroke="${dividerStroke}" stroke-width="0.8" stroke-dasharray="2 2"/>`;
          curY += 8;
        } else {
          const parts = row.split("|").map((p) => p.trim());
          const col1 = parts[0] || "";
          const col2 = parts[1] || "";
          const col3 = parts[2] || "";
          content += `<text x="${x + 12}" y="${curY + 15}" font-family="${fnt.f2}" font-size="${fs * 0.8}" font-weight="500" fill="${tableTextColor}">${esc(col1)}</text>`;
          if (col2) {
            const col2Color = isDark ? "#94a3b8" : K.mu;
            content += `<text x="${x + w * 0.52}" y="${curY + 15}" font-family="${fnt.f2}" font-size="${fs * 0.74}" fill="${col2Color}">${esc(col2)}</text>`;
          }
          if (col3) {
            const isPK = col3.includes("PK");
            const isFK = col3.includes("FK");
            const badgeColor = isPK ? "#f59e0b" : isFK ? isDark ? "#60a5fa" : "#2563eb" : isDark ? "#94a3b8" : K.mu;
            content += `<text x="${x + w - 12}" y="${curY + 15}" text-anchor="end" font-family="${fnt.f2}" font-size="${fs * 0.72}" font-weight="700" fill="${badgeColor}">${esc(col3)}</text>`;
          }
          curY += 22;
        }
      });
      content += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${stroke}" stroke-width="${sw}"${dashAttr}/>`;
    } else if (e.t === "life") {
      const { x, y, w, h } = r;
      const cx2 = x + w / 2;
      const headerHeight = 36;
      const stroke = isDark && (!e.stroke || e.stroke === "#1a1a1a" || e.stroke === K.ink) ? "#384355" : e.stroke || K.ink;
      const lifeFill = isDark && (!e.fill || e.fill === "#ffffff") ? "#1c202c" : e.fill || "#ffffff";
      const lifeTextColor = isDark && (!e.tc || e.tc === "#1a1a1a" || e.tc === K.ink) ? "#f0f6fc" : e.tc || K.ink;
      const lineStroke = isDark ? "rgba(255, 255, 255, 0.25)" : K.mu;
      content = `
      <line x1="${cx2}" y1="${y + headerHeight}" x2="${cx2}" y2="${y + h}" stroke="${lineStroke}" stroke-width="1.2" stroke-dasharray="4 3"/>
      <rect x="${cx2 - 10}" y="${y + headerHeight}" width="20" height="${h - headerHeight}" fill="transparent"/>
      <rect x="${x}" y="${y}" width="${w}" height="${headerHeight}" rx="6" fill="${lifeFill}" stroke="${stroke}" stroke-width="${e.sw || 1.2}"${dashAttr}/>
      <text x="${cx2}" y="${y + 22}" text-anchor="middle" font-family="${fnt.f1}" font-size="${e.fs || 12}" font-weight="600" fill="${lifeTextColor}">${esc(lines(e.text)[0] || "Actor")}</text>
    `;
    } else if (e.t === "text") {
      const lns = lines(e.text);
      const fs = e.fs || 12;
      const fontFam = e.font ? resolveFont(e).f1 : e.mono ? fnt.f2 : e.serif ? fnt.f3 : fnt.f1;
      const weight = e.bold ? "700" : e.weight || (e.role && e.role.startsWith("heading") ? "700" : "400");
      const fontStyle = e.italic ? "italic" : e.style || "normal";
      const textDecoration = e.underline ? "underline" : "none";
      const fill = isDark && (e.tc === "#1a1a1a" || e.tc === "#000000" || !e.tc || e.tc === K.ink) ? "#f0f6fc" : e.tc || K.ink;
      content = `
      <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="transparent"/>
      <text x="${e.x}" y="${e.y}" text-anchor="${e.anchor || "start"}" font-family="${fontFam}" font-size="${fs}" font-weight="${weight}" font-style="${fontStyle}" text-decoration="${textDecoration}" fill="${fill}">
        ${lns.map((t, i) => `<tspan x="${e.x}" dy="${i === 0 ? 0 : fs * 1.3}">${esc(t)}</tspan>`).join("")}
      </text>
    `;
    } else if (e.t === "legend") {
      const legendBg = isDark ? "#161b22" : canvasBg;
      const legendBorder = isDark ? "rgba(255,255,255,0.15)" : "rgba(100,116,139,0.2)";
      const legendText = isDark ? "#cbd5e1" : K.mu;
      content = `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="6" fill="${legendBg}" stroke="${legendBorder}" stroke-width="1"/>`;
      if (e.orient === "vertical") {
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
    } else if (e.t === "line") {
      const R = route(e, getEl);
      let color = e.stroke || (isDark ? "#94a3b8" : K.mu);
      if (isDark && (color === "#1a1a1a" || color === "#000000" || color === K.ink || color === K.mu || !e.stroke)) {
        color = "#94a3b8";
      }
      const sw = e.sw || 1.2;
      const pathD = R.d || "M" + R.pts.map((q) => q.map((v) => +v.toFixed(1)).join(",")).join("L");
      const mStart = getMarkerId(e.h1, color, canvasBg);
      const mEnd = getMarkerId(e.h2, color, canvasBg);
      const startAttr = mStart ? ` marker-start="url(#${mStart})"` : "";
      const endAttr = mEnd ? ` marker-end="url(#${mEnd})"` : "";
      content = `
      <path d="${pathD}" fill="none" stroke="${color}" stroke-width="${sw}"${dashAttr} stroke-linejoin="round" stroke-linecap="round"${startAttr}${endAttr}/>
      <path d="${pathD}" fill="none" stroke="transparent" stroke-width="16" pointer-events="stroke"/>
    `;
      const allLabels = getLineLabels(e);
      if (allLabels.length > 0) {
        const fs = e.fs || e.labelFs || 10;
        const labelFont = e.font ? resolveFont(e).f1 : fnt.f2;
        allLabels.forEach((lbl, idx) => {
          const txt = typeof lbl === "string" ? lbl : lbl.text;
          if (!txt || !txt.trim()) return;
          const posRatio = typeof lbl === "object" && lbl.pos != null ? lbl.pos : allLabels.length === 1 ? e.lpRatio != null ? e.lpRatio : 0.5 : (idx + 1) / (allLabels.length + 1);
          const pt = lpoly(R.pts, Math.max(0.05, Math.min(0.95, posRatio)));
          const labelLx = lbl.lx != null ? lbl.lx : idx === 0 && e.lx != null ? e.lx : 0;
          const labelLy = lbl.ly != null ? lbl.ly : idx === 0 && e.ly != null ? e.ly : 0;
          const lx = pt[0] + labelLx;
          const ly = pt[1] + 3 + labelLy;
          let lblColor = typeof lbl === "object" && lbl.color ? lbl.color : e.labelColor || color;
          if (isDark && (lblColor === "#1a1a1a" || lblColor === "#000000" || lblColor === K.ink)) {
            lblColor = "#f0f6fc";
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
  function getLineLabels(line) {
    if (!line) return [];
    if (Array.isArray(line.labels) && line.labels.length > 0) {
      return line.labels;
    }
    if (line.label && String(line.label).trim()) {
      return [{
        text: line.label,
        pos: line.lpRatio != null ? line.lpRatio : line.mid != null ? line.mid : 0.5,
        lx: line.lx || 0,
        ly: line.ly || 0
      }];
    }
    return [];
  }
  function renderOverlayUI(elements, selectedSet, viewport, state2) {
    let out = "";
    const invZoom = 1 / viewport.z;
    const hs = 8 * invZoom;
    const strokeW = 1.5 * invZoom;
    const handle = (kind, x, y, idx = null) => `<rect data-hd="${kind}" ${idx != null ? `data-i="${idx}" ` : ""}x="${x - hs / 2}" y="${y - hs / 2}" width="${hs}" height="${hs}" rx="${hs / 4}" fill="#ffffff" stroke="#2563eb" stroke-width="${strokeW}"/>`;
    const getEl = (id) => elements.find((e) => e.id === id);
    const single = selectedSet.size === 1 ? getEl([...selectedSet][0]) : null;
    const activeScene = state2 && state2.scene ? state2.scene : typeof state2 !== "undefined" && state2 && state2.frame ? state2 : null;
    const fr = activeScene && activeScene.frame;
    if (fr && fr.enabled !== false && fr.w > 0) {
      const isDark = activeScene.bg && (activeScene.bg.toLowerCase() === "#1e1e1e" || activeScene.bg.toLowerCase() === "#0f172a" || activeScene.bg.toLowerCase() === "#18181b" || activeScene.bg.toLowerCase() === "#151515" || activeScene.bg.toLowerCase() === "#111827");
      const isFocused = !!(state2 && state2.frameFocused);
      const fStroke = isFocused ? isDark ? "#60a5fa" : "#2563eb" : isDark ? "rgba(255, 255, 255, 0.22)" : "rgba(0, 0, 0, 0.15)";
      const handleBorder = isDark ? "#60a5fa" : "#2563eb";
      const handleFill = isDark ? "#1e293b" : "#ffffff";
      const fHs = 9 * invZoom;
      out += `<rect data-hd="frame-border" x="${fr.x}" y="${fr.y}" width="${fr.w}" height="${fr.h}" fill="none" stroke="transparent" stroke-width="${14 * invZoom}" pointer-events="stroke" style="cursor:pointer;" title="Click to focus & resize diagram boundary"/>`;
      out += `<rect x="${fr.x}" y="${fr.y}" width="${fr.w}" height="${fr.h}" fill="none" stroke="${fStroke}" stroke-width="${(isFocused ? 1.8 : 1.2) * invZoom}" stroke-dasharray="${isFocused ? "" : `${7 * invZoom} ${5 * invZoom}`}" rx="${12 * invZoom}" pointer-events="none"/>`;
      if (isFocused) {
        const fHandle = (kind, hx, hy) => `<rect data-hd="frame-${kind}" x="${hx - fHs / 2}" y="${hy - fHs / 2}" width="${fHs}" height="${fHs}" rx="${2.5 * invZoom}" fill="${handleFill}" stroke="${handleBorder}" stroke-width="${1.5 * invZoom}" style="cursor:${kind}-resize" title="Drag to resize diagram border"/>`;
        out += fHandle("nw", fr.x, fr.y);
        out += fHandle("ne", fr.x + fr.w, fr.y);
        out += fHandle("sw", fr.x, fr.y + fr.h);
        out += fHandle("se", fr.x + fr.w, fr.y + fr.h);
        out += fHandle("n", fr.x + fr.w / 2, fr.y);
        out += fHandle("s", fr.x + fr.w / 2, fr.y + fr.h);
        out += fHandle("w", fr.x, fr.y + fr.h / 2);
        out += fHandle("e", fr.x + fr.w, fr.y + fr.h / 2);
      }
    }
    selectedSet.forEach((id) => {
      const el = getEl(id);
      if (!el) return;
      if (el.t !== "line") {
        const r = G(el);
        out += `<rect x="${r.x - 3 * invZoom}" y="${r.y - 3 * invZoom}" width="${r.w + 6 * invZoom}" height="${r.h + 6 * invZoom}" fill="none" stroke="#2563eb" stroke-width="${1.2 * invZoom}" stroke-dasharray="${5 * invZoom} ${3 * invZoom}" pointer-events="none"/>`;
      } else {
        const R = route(el, getEl);
        out += `<path d="M${R.pts.join("L")}" fill="none" stroke="#2563eb" stroke-opacity="0.3" stroke-width="${7 * invZoom}" pointer-events="none"/>`;
      }
    });
    if (single && (!state2 || !state2.marq)) {
      const el = single;
      if (el.t === "box") {
        const r = G(el);
        out += handle("nw", r.x, r.y);
        out += handle("ne", r.x + r.w, r.y);
        out += handle("sw", r.x, r.y + r.h);
        out += handle("se", r.x + r.w, r.y + r.h);
      } else if (el.t === "table") {
        const r = G(el);
        out += handle("e", r.x + r.w, r.y + r.h / 2);
      } else if (el.t === "life") {
        const r = G(el);
        out += handle("s", r.x + r.w / 2, r.y + r.h);
      }
      if (el.t !== "line" && el.shape !== "zone") {
        const portItems = getPortList(el);
        const prMid = 5.2 * invZoom;
        const prSide = 4 * invZoom;
        const psw = 1.6 * invZoom;
        portItems.forEach((p) => {
          const pr = p.isMid ? prMid : prSide;
          out += `<circle data-hd="port" data-id="${el.id}" data-port="${p.id}" cx="${p.x}" cy="${p.y}" r="${pr}" fill="#ffffff" stroke="${K.ac}" stroke-width="${psw}" style="cursor:crosshair" title="Connect from ${p.label}"/>`;
        });
      }
      if (el.t === "line") {
        const R = route(el, getEl);
        const q = R.pts;
        out += handle("a", q[0][0], q[0][1]);
        out += handle("b", q[q.length - 1][0], q[q.length - 1][1]);
        for (let i = 1; i < q.length - 1; i++) {
          const v = q[i];
          out += `<circle data-hd="v" data-i="${i}" cx="${v[0]}" cy="${v[1]}" r="${6 * invZoom}" fill="#ffffff" stroke="#1f3a5f" stroke-width="${2 * invZoom}" style="cursor:move" title="Drag to adjust waypoint. Double-click to remove."/>`;
          out += `<circle cx="${v[0]}" cy="${v[1]}" r="${2.5 * invZoom}" fill="#1f3a5f" pointer-events="none"/>`;
        }
        for (let i = 0; i < q.length - 1; i++) {
          const mx = (q[i][0] + q[i + 1][0]) / 2;
          const my = (q[i][1] + q[i + 1][1]) / 2;
          out += `<g data-hd="ins" data-i="${i}" style="cursor:copy" title="Click or drag to add waypoint">
          <circle cx="${mx}" cy="${my}" r="${12 * invZoom}" fill="transparent"/>
          <circle cx="${mx}" cy="${my}" r="${5.5 * invZoom}" fill="#ffffff" stroke="${K.ac}" stroke-width="${1.5 * invZoom}"/>
          <path d="M${mx - 2.5 * invZoom},${my} h${5 * invZoom} M${mx},${my - 2.5 * invZoom} v${5 * invZoom}" stroke="${K.ac}" stroke-width="${1.5 * invZoom}" stroke-linecap="round" pointer-events="none"/>
        </g>`;
        }
        if (q.length === 4 && R.mh && (!el.p || el.p.length <= 2)) {
          out += `<circle data-hd="m" cx="${R.mh[0]}" cy="${R.mh[1]}" r="${4.5 * invZoom}" fill="${K.ac}" stroke="#ffffff" stroke-width="${1.2 * invZoom}" style="cursor:move" title="Drag to adjust elbow trunk position"/>`;
        }
        const lineLabels = getLineLabels(el);
        if (lineLabels.length > 0) {
          lineLabels.forEach((lbl, idx) => {
            const txt = typeof lbl === "string" ? lbl : lbl.text;
            if (!txt || !txt.trim()) return;
            const posRatio = typeof lbl === "object" && lbl.pos != null ? lbl.pos : lineLabels.length === 1 ? el.lpRatio != null ? el.lpRatio : 0.5 : (idx + 1) / (lineLabels.length + 1);
            const pt = lpoly(R.pts, Math.max(0.05, Math.min(0.95, posRatio)));
            const labelLx = lbl.lx != null ? lbl.lx : idx === 0 && el.lx != null ? el.lx : 0;
            const labelLy = lbl.ly != null ? lbl.ly : idx === 0 && el.ly != null ? el.ly : 0;
            const lx = pt[0] + labelLx;
            const ly = pt[1] + labelLy;
            out += `<g data-hd="label" data-id="${el.id}" data-i="${idx}" style="cursor:move" title="Drag 'T' to slide text along line or adjust offset">
            <circle cx="${lx}" cy="${ly}" r="${7.5 * invZoom}" fill="#ffffff" stroke="${K.ac}" stroke-width="${1.6 * invZoom}"/>
            <text x="${lx}" y="${ly + 3 * invZoom}" text-anchor="middle" font-family="${F2}" font-size="${8 * invZoom}" font-weight="700" fill="${K.ac}" pointer-events="none">T</text>
          </g>`;
          });
        } else {
          const midRatio = el.lpRatio != null ? el.lpRatio : el.mid != null ? el.mid : 0.5;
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
    if (state2 && state2.connectSourceId) {
      const srcEl = getEl(state2.connectSourceId);
      if (srcEl) {
        const r = G(srcEl);
        const cx2 = r.x + r.w / 2;
        const cy = r.y + r.h / 2;
        out += `<rect x="${r.x - 4 * invZoom}" y="${r.y - 4 * invZoom}" width="${r.w + 8 * invZoom}" height="${r.h + 8 * invZoom}" fill="none" stroke="${K.ac}" stroke-width="${2 * invZoom}" stroke-dasharray="${5 * invZoom} ${3 * invZoom}"/>`;
        out += `<text x="${cx2}" y="${r.y - 8 * invZoom}" text-anchor="middle" font-family="${F1}" font-size="${11 * invZoom}" font-weight="600" fill="${K.ac}">Click any port or component to connect</text>`;
        const portItems = getPortList(srcEl);
        let startPt = [cx2, cy];
        portItems.forEach((p) => {
          const isSrcPort = state2.connectSourcePort === p.id;
          if (isSrcPort) startPt = [p.x, p.y];
          const pr = (isSrcPort ? 7 : p.isMid ? 5 : 3.8) * invZoom;
          const pFill = isSrcPort ? K.ac : "#ffffff";
          out += `<circle data-hd="port" data-id="${srcEl.id}" data-port="${p.id}" cx="${p.x}" cy="${p.y}" r="${pr}" fill="${pFill}" stroke="${K.ac}" stroke-width="${1.8 * invZoom}" style="cursor:crosshair" title="Connect from ${p.label}"/>`;
        });
        if (state2.connectCurrentPoint) {
          const c2 = state2.connectCurrentPoint;
          out += `<line x1="${startPt[0]}" y1="${startPt[1]}" x2="${c2[0]}" y2="${c2[1]}" stroke="${K.ac}" stroke-width="${1.8 * invZoom}" stroke-dasharray="${6 * invZoom} ${4 * invZoom}" pointer-events="none"/>`;
        }
      }
    }
    if (state2 && state2.connectHoverShape) {
      const hr = G(state2.connectHoverShape);
      out += `<rect x="${hr.x - 4 * invZoom}" y="${hr.y - 4 * invZoom}" width="${hr.w + 8 * invZoom}" height="${hr.h + 8 * invZoom}" fill="none" stroke="#10b981" stroke-width="${2 * invZoom}" stroke-dasharray="${4 * invZoom} ${2 * invZoom}"/>`;
      const targetPorts = getPortList(state2.connectHoverShape);
      targetPorts.forEach((p) => {
        const isHovered = state2.connectHoverPort === p.id;
        const pr = (isHovered ? 7.5 : p.isMid ? 5 : 3.8) * invZoom;
        const pFill = isHovered ? "#10b981" : "#ffffff";
        out += `<circle data-hd="port" data-id="${state2.connectHoverShape.id}" data-port="${p.id}" cx="${p.x}" cy="${p.y}" r="${pr}" fill="${pFill}" stroke="#10b981" stroke-width="${2 * invZoom}" style="cursor:crosshair" title="Attach to ${p.label}"/>`;
        if (isHovered) {
          out += `<circle cx="${p.x}" cy="${p.y}" r="${11 * invZoom}" fill="none" stroke="#10b981" stroke-width="${1.5 * invZoom}" stroke-dasharray="${3 * invZoom} ${2 * invZoom}"/>`;
        }
      });
    }
    if (state2 && state2.hv) {
      const r = G(state2.hv);
      out += `<rect x="${r.x - 4 * invZoom}" y="${r.y - 4 * invZoom}" width="${r.w + 8 * invZoom}" height="${r.h + 8 * invZoom}" fill="none" stroke="#10b981" stroke-width="${2.5 * invZoom}" stroke-dasharray="${4 * invZoom} ${2 * invZoom}" pointer-events="none"/>`;
    }
    if (state2 && state2.k === "mq") {
      const a = state2.s;
      const b = state2.c;
      const minX = Math.min(a[0], b[0]);
      const minY = Math.min(a[1], b[1]);
      const w = Math.abs(a[0] - b[0]);
      const h = Math.abs(a[1] - b[1]);
      out += `<rect x="${minX}" y="${minY}" width="${w}" height="${h}" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="${invZoom}" stroke-dasharray="${4 * invZoom}"/>`;
    }
    return out;
  }

  // js/canvas.js
  function worldPoint(e, svg, V) {
    const r = svg.getBoundingClientRect();
    return [
      V.x + (e.clientX - r.left) / V.z,
      V.y + (e.clientY - r.top) / V.z
    ];
  }
  function renderCanvas() {
    if (typeof document === "undefined") return;
    const svg = document.getElementById("svg-canvas");
    const gd = document.getElementById("canvas-grid-layer");
    const ge = document.getElementById("canvas-elements-layer");
    const gu = document.getElementById("canvas-ui-layer");
    const zoomText = document.getElementById("zoom-level-indicator");
    if (!svg || !gd || !ge || !gu) return;
    const W = svg.clientWidth || 1e3;
    const H = svg.clientHeight || 700;
    const V = state.viewport;
    svg.setAttribute("viewBox", `${V.x} ${V.y} ${W / V.z} ${H / V.z}`);
    markerDefs.clear();
    const isDark = typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark";
    const effectiveBg = isDark && (!state.scene.bg || state.scene.bg === "#faf9f7" || state.scene.bg === "#fafbfc" || state.scene.bg === "#ffffff" || state.scene.bg === "#f8fafc" || state.scene.bg === "#f4f3f0") ? "#12151c" : state.scene.bg || (isDark ? "#12151c" : "#faf9f7");
    const getEl = (id) => getElement(id);
    const elementsSvg = state.scene.els.map((el) => drawElement(el, effectiveBg, getEl)).join("");
    ge.innerHTML = elementsSvg;
    const defsContent = [...markerDefs.values()].join("");
    const dotColor = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(30, 41, 59, 0.12)";
    gd.innerHTML = `
    <defs>
      <pattern id="grid-dots" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.1" fill="${dotColor}"/>
      </pattern>
      ${defsContent}
    </defs>
    <rect x="${V.x}" y="${V.y}" width="${W / V.z}" height="${H / V.z}" fill="${effectiveBg}"/>
    <rect x="${V.x}" y="${V.y}" width="${W / V.z}" height="${H / V.z}" fill="url(#grid-dots)"/>
  `;
    const overlayState = {
      ...state.interaction || {},
      scene: state.scene,
      frameFocused: !!state.frameFocused,
      connectSourceId: state.connectSourceId,
      connectCurrentPoint: state.connectCurrentPoint,
      connectHoverShape: state.connectHoverShape
    };
    gu.innerHTML = renderOverlayUI(state.scene.els, state.selectedIds, V, overlayState);
    if (zoomText) {
      zoomText.textContent = `${Math.round(V.z * 100)}%`;
    }
  }
  function openInlineEditor(el) {
    if (!el) return;
    if (state.inlineEditor) {
      state.inlineEditor.blur();
    }
    const isLine = el.t === "line";
    const R = isLine && route(el, getElement);
    const r = isLine ? { x: R.lp[0] - 80, y: R.lp[1] - 14, w: 160, h: 28 } : G(el);
    const V = state.viewport;
    const svg = document.getElementById("svg-canvas");
    const container = document.getElementById("canvas-viewport");
    const ta = document.createElement("textarea");
    ta.className = "inline-text-editor";
    ta.value = isLine ? el.label || "" : el.text || "";
    ta.spellcheck = false;
    ta.placeholder = isLine ? "Connector label..." : "Title\nSubtitle";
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
      emit("panel");
    };
    ta.onblur = finish;
    ta.onkeydown = (k) => {
      if (k.key === "Escape" || k.key === "Enter" && (k.ctrlKey || k.metaKey)) {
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
  function duplicateSelected() {
    const selected = getSelectedElements();
    if (!selected.length) return;
    const idMap = {};
    const duplicates = selected.map((e) => {
      const copy = JSON.parse(JSON.stringify(e));
      if (copy.t === "line" && copy.route !== "poly") {
        const q = route(copy, getElement).pts;
        copy.p = [q[0], q[q.length - 1]];
      }
      const newId = "e" + (Date.now() + Math.floor(Math.random() * 1e3));
      idMap[e.id] = copy.id = newId;
      return copy;
    });
    duplicates.forEach((copy) => {
      if (copy.p) {
        copy.p = copy.p.map((pt) => [pt[0] + 28, pt[1] + 28]);
        copy.a = idMap[copy.a] || null;
        copy.b = idMap[copy.b] || null;
      } else {
        copy.x += 28;
        copy.y += 28;
      }
    });
    state.scene.els.push(...duplicates);
    state.selectedIds = new Set(duplicates.map((d) => d.id));
    commit();
    renderCanvas();
    emit("panel");
    showToast(`Duplicated ${duplicates.length} item(s)`);
  }
  function connectElements(id1, id2, options = {}) {
    const e1 = getElement(id1);
    const e2 = getElement(id2);
    if (!e1 || !e2 || e1.id === e2.id) return null;
    const opt = getOptimalPorts(e1, e2);
    const aPort = options.aPort && options.aPort !== "auto" ? options.aPort : opt.portA;
    const bPort = options.bPort && options.bPort !== "auto" ? options.bPort : opt.portB;
    const ports1 = getAnchorPorts(e1);
    const ports2 = getAnchorPorts(e2);
    const p1 = ports1[aPort] || opt.ptA;
    const p2 = ports2[bPort] || opt.ptB;
    const line = {
      t: "line",
      id: "e" + Date.now(),
      route: options.route || "step",
      a: e1.id,
      b: e2.id,
      aPort,
      bPort,
      p: [p1, p2],
      stroke: options.stroke || K.lk,
      sw: options.sw || 1.2,
      dash: options.dash || "",
      h1: options.h1 || "none",
      h2: options.h2 || "arrow",
      label: options.label || "",
      mid: options.mid == null ? 0.5 : options.mid
    };
    state.scene.els.push(line);
    state.selectedIds = /* @__PURE__ */ new Set([line.id]);
    commit();
    renderCanvas();
    emit("panel");
    showToast(`Connected ${aPort} \u2192 ${bPort}`);
    return line;
  }
  function deleteSelected() {
    const ids = state.selectedIds;
    if (!ids.size) return;
    state.scene.els.filter((l) => l.t === "line" && !ids.has(l.id) && (ids.has(l.a) || ids.has(l.b))).forEach((l) => {
      const q = route(l, getElement).pts;
      if (l.route !== "poly") l.p = [q[0], q[q.length - 1]];
      if (ids.has(l.a)) l.a = null;
      if (ids.has(l.b)) l.b = null;
    });
    state.scene.els = state.scene.els.filter((e) => !ids.has(e.id));
    state.selectedIds = /* @__PURE__ */ new Set();
    commit();
    renderCanvas();
    emit("panel");
    showToast("Deleted");
  }
  function changeZOrder(action = true) {
    const selected = getSelectedElements();
    if (!selected.length) return;
    const total = state.scene.els.length;
    if (total <= 1) return;
    const isFront = action === true || action === "front";
    const isBack = action === false || action === "back";
    const isForward = action === "forward";
    const isBackward = action === "backward";
    const oldOrder = state.scene.els.map((e) => e.id).join(",");
    const selectedInOrder = state.scene.els.filter((e) => state.selectedIds.has(e.id));
    if (isFront) {
      state.scene.els = state.scene.els.filter((e) => !state.selectedIds.has(e.id));
      state.scene.els.push(...selectedInOrder);
    } else if (isBack) {
      const remaining = state.scene.els.filter((e) => !state.selectedIds.has(e.id));
      const allSelectedAreZones = selectedInOrder.every((e) => e.shape === "zone");
      if (!allSelectedAreZones) {
        let lastZoneIdx = -1;
        for (let i = 0; i < remaining.length; i++) {
          if (remaining[i].shape === "zone") lastZoneIdx = i;
        }
        if (lastZoneIdx >= 0) {
          remaining.splice(lastZoneIdx + 1, 0, ...selectedInOrder);
          state.scene.els = remaining;
        } else {
          remaining.unshift(...selectedInOrder);
          state.scene.els = remaining;
        }
      } else {
        remaining.unshift(...selectedInOrder);
        state.scene.els = remaining;
      }
    } else if (isForward) {
      for (let i = state.scene.els.length - 2; i >= 0; i--) {
        if (state.selectedIds.has(state.scene.els[i].id) && !state.selectedIds.has(state.scene.els[i + 1].id)) {
          const tmp = state.scene.els[i];
          state.scene.els[i] = state.scene.els[i + 1];
          state.scene.els[i + 1] = tmp;
        }
      }
    } else if (isBackward) {
      for (let i = 1; i < state.scene.els.length; i++) {
        if (state.selectedIds.has(state.scene.els[i].id) && !state.selectedIds.has(state.scene.els[i - 1].id)) {
          const tmp = state.scene.els[i];
          state.scene.els[i] = state.scene.els[i - 1];
          state.scene.els[i - 1] = tmp;
        }
      }
    }
    const newOrder = state.scene.els.map((e) => e.id).join(",");
    if (oldOrder === newOrder) {
      showToast(isFront ? "Already at front" : isBack ? "Already at back" : "No z-order change");
    } else {
      showToast(isFront ? "Brought to front" : isBack ? "Sent to back" : isForward ? "Brought forward" : "Sent backward");
      commit();
      renderCanvas();
      emit("panel");
    }
  }
  function initCanvasEvents() {
    const svg = document.getElementById("svg-canvas");
    if (!svg) return;
    svg.addEventListener("pointerdown", (e) => {
      if (state.inlineEditor) {
        state.inlineEditor.blur();
      }
      const p = worldPoint(e, svg, state.viewport);
      const handleEl = e.target.closest("[data-hd]");
      const targetElement = e.target.closest("[data-id]");
      svg.setPointerCapture(e.pointerId);
      if (state.editorMode === "pan" || e.button === 1 || state.spacePressed) {
        state.interaction = {
          k: "pan",
          sx: e.clientX,
          sy: e.clientY,
          v: { ...state.viewport }
        };
        svg.style.cursor = "grabbing";
        return;
      }
      if (handleEl && handleEl.dataset.hd === "port") {
        const elId = handleEl.dataset.id;
        const portName = handleEl.dataset.port;
        const el = getElement(elId);
        if (!state.connectSourceId) {
          state.connectSourceId = elId;
          state.connectSourcePort = portName;
          state.connectCurrentPoint = p;
          state.connectHoverShape = null;
          state.connectHoverPort = null;
          setTool("line");
          showToast(`Connecting from ${portName} port. Click target port or component.`);
          renderCanvas();
          return;
        } else if (elId !== state.connectSourceId) {
          connectElements(state.connectSourceId, elId, {
            aPort: state.connectSourcePort || "auto",
            bPort: portName
          });
          state.connectSourceId = null;
          state.connectSourcePort = null;
          state.connectCurrentPoint = null;
          state.connectHoverShape = null;
          state.connectHoverPort = null;
          setTool("sel");
          renderCanvas();
          return;
        }
      }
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
          setTool("sel");
          renderCanvas();
          return;
        } else {
          state.connectSourceId = null;
          state.connectSourcePort = null;
          state.connectCurrentPoint = null;
          state.connectHoverShape = null;
          state.connectHoverPort = null;
          if (state.currentTool === "line") setTool("sel");
          renderCanvas();
          return;
        }
      }
      if (state.currentTool !== "sel") {
        if (state.currentTool === "line") {
          const clickedShape = shapeAt(p, state.scene.els);
          if (clickedShape) {
            const closest = getClosestPort(clickedShape, p);
            state.connectSourceId = clickedShape.id;
            state.connectSourcePort = closest.port;
            state.connectCurrentPoint = closest.pt;
            state.connectHoverShape = null;
            state.connectHoverPort = null;
            showToast(`Connecting from ${closest.port} port of "${lines(clickedShape.text)[0] || "Component"}". Click target port.`);
            renderCanvas();
            return;
          }
        }
        handleToolDraw(p);
        return;
      }
      if (handleEl) {
        handleHandleDown(handleEl, p);
        renderCanvas();
        return;
      }
      if (targetElement) {
        const elementId = targetElement.dataset.id;
        const el = getElement(elementId);
        const now = Date.now();
        if (!el) return;
        if (state.lastClick && state.lastClick.id === el.id && now - state.lastClick.t < 350) {
          state.lastClick = null;
          state.selectedIds = /* @__PURE__ */ new Set([el.id]);
          state.interaction = null;
          renderCanvas();
          emit("panel");
          setTimeout(() => openInlineEditor(el), 30);
          return;
        }
        state.lastClick = { id: el.id, t: now };
        if (e.altKey && el.t === "line") {
          const R = route(el, getElement);
          if (!el.p || el.p.length <= 2) {
            el.p = R.pts.map((pt) => [Math.round(pt[0]), Math.round(pt[1])]);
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
          state.selectedIds = /* @__PURE__ */ new Set([el.id]);
          state.interaction = { k: "vt", el, i: bestIdx + 1, moved: true };
          commit();
          renderCanvas();
          emit("panel");
          showToast("Waypoint added at cursor. Drag to position.");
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
          state.selectedIds = /* @__PURE__ */ new Set([el.id]);
        }
        initMoveInteraction(p);
      } else {
        state.frameFocused = false;
        if (!e.shiftKey) {
          state.selectedIds = /* @__PURE__ */ new Set();
        }
        state.interaction = {
          k: "mq",
          s: p,
          c: p,
          marq: 1
        };
      }
      renderCanvas();
      emit("panel");
    });
    svg.addEventListener("pointermove", (e) => {
      const p = worldPoint(e, svg, state.viewport);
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
        case "pan":
          state.viewport.x = st.v.x - (e.clientX - st.sx) / state.viewport.z;
          state.viewport.y = st.v.y - (e.clientY - st.sy) / state.viewport.z;
          break;
        case "mq":
          st.c = p;
          break;
        case "dr":
          if (st.el.t === "box") {
            st.el.x = Math.min(st.s[0], sn(p[0]));
            st.el.y = Math.min(st.s[1], sn(p[1]));
            st.el.w = Math.max(20, Math.abs(sn(p[0]) - st.s[0]));
            st.el.h = Math.max(20, Math.abs(sn(p[1]) - st.s[1]));
          }
          break;
        case "ln": {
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
        case "mv": {
          const dx = sn(p[0] - st.s[0]);
          const dy = sn(p[1] - st.s[1]);
          st.o.forEach((item) => {
            const el = getElement(item.id);
            if (!el) return;
            if (el.p) {
              el.p = item.p.map((pt) => [pt[0] + dx, pt[1] + dy]);
            } else {
              el.x = item.x + dx;
              el.y = item.y + dy;
            }
          });
          st.f.forEach((conn) => {
            const l = conn.l;
            const endIdx = conn.p.length - 1;
            l.p = conn.p.map((pt) => [...pt]);
            if (st.ids.has(l.a)) l.p[0] = [conn.p[0][0] + dx, conn.p[0][1] + dy];
            if (st.ids.has(l.b)) l.p[endIdx] = [conn.p[endIdx][0] + dx, conn.p[endIdx][1] + dy];
          });
          st.moved = dx !== 0 || dy !== 0;
          break;
        }
        case "vt":
          st.el.p[st.i] = [sn(p[0]), sn(p[1])];
          st.moved = true;
          break;
        case "ep": {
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
        case "mh": {
          const l = st.el;
          const R = route(l, getElement);
          const i = R.H ? 0 : 1;
          const s = R.pts[0];
          const t = R.pts[R.pts.length - 1];
          l.mid = Math.min(0.95, Math.max(0.05, (p[i] - s[i]) / (t[i] - s[i] || 1)));
          st.moved = true;
          break;
        }
        case "label": {
          const l = st.el;
          const R = route(l, getElement);
          const newRatio = closestRatioOnPoly(R.pts, p);
          const basePt = lpoly(R.pts, newRatio);
          const offsetDist = Math.hypot(p[0] - basePt[0], p[1] - basePt[1]);
          let newLx = 0;
          let newLy = 0;
          if (offsetDist > 16) {
            newLx = Math.round(p[0] - basePt[0]);
            newLy = Math.round(p[1] - basePt[1]);
          }
          l.lpRatio = newRatio;
          l.mid = newRatio;
          l.lx = newLx;
          l.ly = newLy;
          if (Array.isArray(l.labels) && l.labels[st.labelIdx]) {
            l.labels[st.labelIdx].pos = newRatio;
            l.labels[st.labelIdx].lx = newLx;
            l.labels[st.labelIdx].ly = newLy;
            if (st.labelIdx === 0) l.label = l.labels[0].text;
          } else if (l.labels && l.labels[0]) {
            l.labels[0].pos = newRatio;
            l.labels[0].lx = newLx;
            l.labels[0].ly = newLy;
          }
          st.moved = true;
          break;
        }
        case "rs": {
          const e2 = st.el;
          const k = st.h;
          const o = st.o;
          let x = o.x, y = o.y, w = o.w, hh = o.h;
          if (k.includes("e")) w = Math.max(30, sn(p[0]) - o.x);
          if (k.includes("w")) {
            const right = o.x + o.w;
            x = Math.min(sn(p[0]), right - 30);
            w = right - x;
          }
          if (k.includes("s")) hh = Math.max(20, sn(p[1]) - o.y);
          if (k.includes("n")) {
            const bottom = o.y + o.h;
            y = Math.min(sn(p[1]), bottom - 20);
            hh = bottom - y;
          }
          Object.assign(e2, { x, y, w });
          if (e2.t !== "table") e2.h = hh;
          st.moved = true;
          break;
        }
        case "frame-mv": {
          const dx = sn(p[0] - st.s[0]);
          const dy = sn(p[1] - st.s[1]);
          state.scene.frame.x = Math.round(st.o.x + dx);
          state.scene.frame.y = Math.round(st.o.y + dy);
          st.moved = true;
          break;
        }
        case "frame-rs": {
          const fr = state.scene.frame;
          const d = st.dir;
          const o = st.o;
          let x = o.x, y = o.y, w = o.w, h = o.h;
          if (d.includes("e")) w = Math.max(100, sn(p[0]) - o.x);
          if (d.includes("w")) {
            const right = o.x + o.w;
            x = Math.min(sn(p[0]), right - 100);
            w = right - x;
          }
          if (d.includes("s")) h = Math.max(100, sn(p[1]) - o.y);
          if (d.includes("n")) {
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
    const handlePointerEnd = (e) => {
      if (!state.interaction) return;
      const st = state.interaction;
      const p = worldPoint(e, svg, state.viewport);
      state.interaction = null;
      if (st.k === "mq") {
        const a = st.s;
        const b = st.c;
        const minX = Math.min(a[0], b[0]);
        const minY = Math.min(a[1], b[1]);
        const w = Math.abs(a[0] - b[0]);
        const h = Math.abs(a[1] - b[1]);
        const enclosed = state.scene.els.filter((el) => {
          const g = G(el);
          return g.x >= minX && g.y >= minY && g.x + g.w <= minX + w && g.y + g.h <= minY + h;
        }).map((el) => el.id);
        state.selectedIds = /* @__PURE__ */ new Set([...state.selectedIds, ...enclosed]);
      } else if (st.k === "dr") {
        const el = st.el;
        if (el.t === "box" && el.w < 16) {
          Object.assign(
            el,
            el.shape === "zone" ? { w: 320, h: 200 } : el.shape === "diamond" ? { w: 170, h: 90 } : el.shape === "cyl" ? { w: 140, h: 75 } : { w: 150, h: 64 }
          );
        }
        setTool("sel");
        commit();
      } else if (st.k === "ln") {
        const l = st.el;
        if (!st.moved) {
          state.scene.els = state.scene.els.filter((x) => x !== l);
          state.selectedIds = /* @__PURE__ */ new Set();
        } else {
          const target = st.hv || shapeAt(p, state.scene.els, l.id);
          l.b = target ? target.id : null;
          if (target) {
            l.bPort = st.targetPort || "auto";
          }
          commit();
        }
        setTool("sel");
      } else if (st.k === "ep" && st.moved) {
        const l = st.el;
        const target = st.hv;
        if (target) {
          l[st.side] = target.id;
          if (st.side === "a") {
            l.aPort = st.targetPort || "auto";
          } else if (st.side === "b") {
            l.bPort = st.targetPort || "auto";
          }
          if (l.route === "poly") {
            const n = l.p.length;
            l.p[st.j] = edge(target, l.p[st.j ? n - 2 : 1]);
          }
        } else {
          l[st.side] = null;
          if (st.side === "a") l.aPort = "auto";
          if (st.side === "b") l.bPort = "auto";
        }
        commit();
      } else if (st.moved) {
        commit();
      }
      if (state.editorMode === "pan") {
        svg.style.cursor = "grab";
      }
      renderCanvas();
      emit("panel");
    };
    svg.addEventListener("pointerup", handlePointerEnd);
    svg.addEventListener("pointercancel", handlePointerEnd);
    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (state.editorMode === "pan" || e.ctrlKey || e.metaKey) {
        const p = worldPoint(e, svg, state.viewport);
        const r = svg.getBoundingClientRect();
        const zoomMultiplier = Math.exp(-e.deltaY * 18e-4);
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
    svg.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    });
    svg.addEventListener("drop", (e) => {
      e.preventDefault();
      const toolId = e.dataTransfer.getData("application/diagram-tool");
      const componentId = e.dataTransfer.getData("application/diagram-component");
      const p = worldPoint(e, svg, state.viewport);
      if (toolId === "text") {
        const nearLine = findLineNearPoint(p, 25);
        if (nearLine) {
          addOrEditLineLabelAt(nearLine, p);
        } else {
          const q = [sn(p[0]), sn(p[1])];
          const el = {
            t: "text",
            id: "e" + Date.now(),
            x: q[0],
            y: q[1] + 14,
            text: "Text Note",
            fs: 13,
            tc: "#1e293b",
            anchor: "start",
            mono: 0,
            bold: 0
          };
          state.scene.els.push(el);
          state.selectedIds = /* @__PURE__ */ new Set([el.id]);
          commit();
          renderCanvas();
          emit("panel");
          setTimeout(() => openInlineEditor(el), 40);
        }
        return;
      }
      if (!componentId) return;
      emit("drop-component", { id: componentId, x: sn(p[0]), y: sn(p[1]) });
    });
    window.addEventListener("resize", () => {
      renderCanvas();
    });
  }
  function findLineNearPoint(p, maxDist = 24) {
    let closestLine = null;
    let minDist = maxDist;
    const lines2 = state.scene.els.filter((e) => e.t === "line");
    for (const l of lines2) {
      const R = route(l, getElement);
      const d = distToPoly(R.pts, p);
      if (d < minDist) {
        minDist = d;
        closestLine = l;
      }
    }
    return closestLine;
  }
  function addOrEditLineLabelAt(line, p) {
    const R = route(line, getElement);
    const ratio = closestRatioOnPoly(R.pts, p);
    const basePt = lpoly(R.pts, ratio);
    const offsetDist = Math.hypot(p[0] - basePt[0], p[1] - basePt[1]);
    let lx = 0, ly = 0;
    if (offsetDist > 16) {
      lx = Math.round(p[0] - basePt[0]);
      ly = Math.round(p[1] - basePt[1]);
    }
    if (!Array.isArray(line.labels)) {
      line.labels = line.label ? [{ text: line.label, pos: line.lpRatio || 0.5, lx: line.lx || 0, ly: line.ly || 0 }] : [];
    }
    const newLabel = { text: "Label", pos: ratio, lx, ly };
    line.labels.push(newLabel);
    line.label = line.labels[0].text;
    line.lpRatio = ratio;
    line.mid = ratio;
    line.lx = lx;
    line.ly = ly;
    state.selectedIds = /* @__PURE__ */ new Set([line.id]);
    setTool("sel");
    commit();
    renderCanvas();
    emit("panel");
    showToast("Label added to line. Drag to reposition.");
    setTimeout(() => openInlineEditor(line), 40);
  }
  function handleToolDraw(p) {
    const q = [sn(p[0]), sn(p[1])];
    const tool = state.currentTool;
    if (tool === "text") {
      const nearLine = findLineNearPoint(p, 25);
      if (nearLine) {
        addOrEditLineLabelAt(nearLine, p);
        return;
      }
      const el = {
        t: "text",
        id: "e" + Date.now(),
        x: q[0],
        y: q[1] + 14,
        text: "Text Note",
        fs: 13,
        tc: "#1e293b",
        anchor: "start",
        mono: 0,
        bold: 0
      };
      state.scene.els.push(el);
      state.selectedIds = /* @__PURE__ */ new Set([el.id]);
      setTool("sel");
      commit();
      renderCanvas();
      emit("panel");
      setTimeout(() => openInlineEditor(el), 40);
      return;
    }
    if (tool === "line") {
      const src = shapeAt(p, state.scene.els);
      let srcPort = "auto";
      let startPt = [...q];
      if (src) {
        const closest = getClosestPort(src, p);
        srcPort = closest.port;
        startPt = closest.pt;
      }
      const el = {
        t: "line",
        id: "e" + Date.now(),
        route: "step",
        a: src ? src.id : null,
        b: null,
        aPort: srcPort,
        bPort: "auto",
        p: [startPt, [...q]],
        stroke: "#64748b",
        sw: 1.2,
        dash: "",
        h1: "none",
        h2: "arrow",
        label: "",
        mid: 0.5
      };
      state.scene.els.push(el);
      state.selectedIds = /* @__PURE__ */ new Set([el.id]);
      state.interaction = { k: "ln", el, hv: src, srcPort };
      renderCanvas();
      return;
    }
    if (tool === "zone") {
      const el = {
        t: "box",
        id: "e" + Date.now(),
        shape: "zone",
        x: q[0],
        y: q[1],
        w: 0,
        h: 0,
        text: "Zone Boundary",
        fill: "rgba(30, 41, 59, 0.02)",
        stroke: "rgba(30, 41, 59, 0.18)",
        sw: 1,
        fs: 11,
        tc: "rgba(30, 41, 59, 0.6)",
        dash: "dashed"
      };
      state.scene.els.unshift(el);
      state.selectedIds = /* @__PURE__ */ new Set([el.id]);
      state.interaction = { k: "dr", el, s: q };
      renderCanvas();
      return;
    }
  }
  function handleHandleDown(hd, p) {
    const k = hd.dataset.hd;
    if (k && k.startsWith("frame-")) {
      const frame = state.scene.frame;
      if (!frame) return;
      state.frameFocused = true;
      state.selectedIds = /* @__PURE__ */ new Set();
      if (k === "frame-border" || k === "frame-badge") {
        state.interaction = {
          k: "frame-mv",
          s: p,
          o: { x: frame.x, y: frame.y }
        };
      } else {
        const dir = k.replace("frame-", "");
        state.interaction = {
          k: "frame-rs",
          dir,
          s: p,
          o: { x: frame.x, y: frame.y, w: frame.w, h: frame.h }
        };
      }
      return;
    }
    const el = (hd.dataset.id ? getElement(hd.dataset.id) : null) || getSelectedElements()[0];
    const idx = hd.dataset.i != null ? +hd.dataset.i : null;
    if (!el) return;
    state.selectedIds = /* @__PURE__ */ new Set([el.id]);
    if (k === "v") {
      const now = Date.now();
      if (state.lastClick && state.lastClick.id === "v" + idx && now - state.lastClick.t < 400) {
        if (el.p && el.p.length > 2) {
          el.p.splice(idx, 1);
          state.lastClick = null;
          commit();
          renderCanvas();
          emit("panel");
          showToast("Waypoint removed");
          return;
        }
      }
      state.lastClick = { id: "v" + idx, t: now };
      if (!el.p || el.p.length <= 2) {
        const R = route(el, getElement);
        el.p = R.pts.map((pt) => [Math.round(pt[0]), Math.round(pt[1])]);
      }
      state.interaction = { k: "vt", el, i: idx };
      return;
    }
    if (k === "ins") {
      const R = route(el, getElement);
      if (!el.p || el.p.length <= 2) {
        el.p = R.pts.map((pt) => [Math.round(pt[0]), Math.round(pt[1])]);
      }
      const newPt = [sn(p[0]), sn(p[1])];
      el.p.splice(idx + 1, 0, newPt);
      state.interaction = { k: "vt", el, i: idx + 1, moved: true };
      commit();
      renderCanvas();
      emit("panel");
      showToast("Waypoint added. Drag to adjust position.");
      return;
    }
    if (k === "a" || k === "b") {
      state.interaction = {
        k: "ep",
        el,
        j: k === "a" ? 0 : el.p.length - 1,
        side: k
      };
      return;
    }
    if (k === "m") {
      state.interaction = { k: "mh", el };
      return;
    }
    if (k === "add-label") {
      if (!Array.isArray(el.labels)) {
        el.labels = el.label ? [{ text: el.label, pos: el.lpRatio != null ? el.lpRatio : 0.5, lx: el.lx || 0, ly: el.ly || 0 }] : [];
      }
      const newLbl = { text: "Label", pos: el.lpRatio != null ? el.lpRatio : 0.5, lx: el.lx || 0, ly: el.ly || 0 };
      el.labels.push(newLbl);
      el.label = el.labels[0].text;
      commit();
      renderCanvas();
      emit("panel");
      state.interaction = {
        k: "label",
        el,
        labelIdx: el.labels.length - 1,
        startP: p,
        origPos: newLbl.pos,
        origLx: newLbl.lx,
        origLy: newLbl.ly
      };
      return;
    }
    if (k === "label") {
      const labelIdx = hd.dataset.i != null ? +hd.dataset.i : 0;
      const now = Date.now();
      const lblKey = `label_${el.id}_${labelIdx}`;
      if (state.lastClick && state.lastClick.id === lblKey && now - state.lastClick.t < 380) {
        state.lastClick = null;
        openInlineEditor(el);
        return;
      }
      state.lastClick = { id: lblKey, t: now };
      const allLabels = el.labels && el.labels.length > 0 ? el.labels : [{ text: el.label || "", pos: el.lpRatio || 0.5 }];
      const targetLbl = allLabels[labelIdx] || allLabels[0] || {};
      state.interaction = {
        k: "label",
        el,
        labelIdx,
        startP: p,
        origPos: targetLbl.pos != null ? targetLbl.pos : el.lpRatio != null ? el.lpRatio : 0.5,
        origLx: targetLbl.lx != null ? targetLbl.lx : el.lx || 0,
        origLy: targetLbl.ly != null ? targetLbl.ly : el.ly || 0
      };
      return;
    }
    const r = G(el);
    state.interaction = {
      k: "rs",
      el,
      h: k,
      o: { x: r.x, y: r.y, w: r.w, h: r.h }
    };
  }
  function initMoveInteraction(p) {
    const ids = new Set(state.selectedIds);
    state.scene.els.forEach((z) => {
      if (state.selectedIds.has(z.id) && z.shape === "zone") {
        const r = G(z);
        const isInside = (q) => q.x >= r.x && q.y >= r.y && q.x + q.w <= r.x + r.w && q.y + q.h <= r.y + r.h;
        state.scene.els.forEach((c) => {
          if (c !== z && isInside(G(c))) ids.add(c.id);
        });
      }
    });
    state.interaction = {
      k: "mv",
      s: p,
      ids,
      o: [...ids].map((id) => {
        const e = getElement(id);
        return {
          id,
          x: e.x,
          y: e.y,
          p: e.p ? e.p.map((q) => [...q]) : null
        };
      }),
      f: state.scene.els.filter((l) => l.t === "line" && !ids.has(l.id) && (ids.has(l.a) || ids.has(l.b))).map((l) => ({ l, p: l.p.map((q) => [...q]) }))
    };
  }

  // js/shape-definitions.js
  var createBox = (x, y, w, h, text, shape = "rect", options = {}) => ({
    t: "box",
    id: nid(),
    shape,
    x,
    y,
    w,
    h,
    text,
    fill: K.white,
    stroke: K.ink,
    sw: 1.2,
    fs: 12,
    tc: K.ink,
    dash: "",
    ...options
  });
  var createTable = (x, y, w, text, options = {}) => ({
    t: "table",
    id: nid(),
    x,
    y,
    w,
    text,
    fill: "rgba(26, 26, 26, 0.03)",
    stroke: K.ink,
    sw: 1.2,
    fs: 12,
    tc: K.ink,
    dash: "",
    ...options
  });
  var createLifeline = (x, y, text, h = 320, options = {}) => ({
    t: "life",
    id: nid(),
    x,
    y,
    w: 120,
    h,
    text,
    fill: K.white,
    stroke: K.ink,
    sw: 1.2,
    fs: 12,
    tc: K.ink,
    dash: "",
    ...options
  });
  var makeIconComp = (id, name, group, provider, label, shape, w = 160, h = 64) => ({
    id,
    name,
    group,
    provider,
    preview: makeIconPreview(shape),
    create: (x, y) => createBox(x, y, w, h, label, shape, {
      stroke: "#1a1a1a",
      fill: "#ffffff",
      tc: "#1a1a1a",
      sw: 1.2
    })
  });
  var createZone = (x, y, w, h, text, options = {}) => ({
    t: "box",
    id: nid(),
    shape: "zone",
    x,
    y,
    w,
    h,
    text,
    fill: "rgba(26, 26, 26, 0.02)",
    stroke: "rgba(26, 26, 26, 0.12)",
    sw: 1,
    fs: 11,
    tc: "rgba(26, 26, 26, 0.55)",
    dash: "dashed",
    ...options
  });
  var COMMON_TOOLS = [
    {
      id: "tool-select",
      tool: "sel",
      name: "Select",
      shortcut: "V",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l7 18 3-7 7-3L3 3z"/></svg>`
    },
    {
      id: "tool-line",
      tool: "line",
      name: "Connector",
      shortcut: "L",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19L19 5M19 5v6M19 5h-6"/></svg>`
    },
    {
      id: "tool-text",
      tool: "text",
      name: "Text Note",
      shortcut: "T",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7V4h16v3M12 4v16M8 20h8"/></svg>`
    },
    {
      id: "tool-zone",
      tool: "zone",
      name: "Boundary",
      shortcut: "Z",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>`
    }
  ];
  var DIAGRAM_TYPES = {
    // 1. Architecture
    architecture: {
      id: "architecture",
      name: "Architecture",
      description: "Cloud infrastructure, microservices, and system architecture diagrams",
      templateKey: "Architecture",
      components: [
        // ==========================================
        // BASIC SHAPES & COMPONENTS (provider: 'basic')
        // Appears in both AWS and Azure modes
        // ==========================================
        {
          id: "basic-rect",
          name: "Rectangle Box",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
          create: (x, y) => createBox(x, y, 160, 60, "Process Step", "rect", { fs: 13, bold: false })
        },
        {
          id: "basic-round",
          name: "Rounded Node",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
          create: (x, y) => createBox(x, y, 160, 56, "Application Node", "round", { fs: 13, bold: false })
        },
        {
          id: "basic-cylinder",
          name: "Database Store",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<path d="M14 11a16 4 0 0 1 32 0v16a16 4 0 0 1 -32 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M14 11a16 4 0 0 0 32 0" fill="none" stroke="#1a1a1a"/>',
          create: (x, y) => createBox(x, y, 140, 70, "Database Store", "cyl", { fs: 13, bold: false })
        },
        {
          id: "basic-diamond",
          name: "Decision / Router",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
          create: (x, y) => createBox(x, y, 160, 80, "Decision Router", "diamond", { fs: 12, bold: false })
        },
        {
          id: "basic-parallelogram",
          name: "Input / Output",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<polygon points="14,9 52,9 46,29 8,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
          create: (x, y) => createBox(x, y, 160, 60, "Data Payload", "parallelogram", { fs: 13, bold: false })
        },
        {
          id: "basic-document",
          name: "Document / Report",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<path d="M10 9h40v14c-10-4-20 4-40 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>',
          create: (x, y) => createBox(x, y, 150, 70, "Document Report", "document", { fs: 13, bold: false })
        },
        {
          id: "basic-zone",
          name: "Boundary Zone",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">Zone</text>',
          create: (x, y) => createZone(x, y, 460, 280, "System Boundary / Subnet")
        },
        {
          id: "basic-note",
          name: "Note / Remark",
          group: "Basic Shapes & Components",
          provider: "basic",
          preview: '<rect x="10" y="7" width="40" height="24" rx="2" fill="#fffbeb" stroke="#d97706" stroke-width="1"/><line x1="16" y1="14" x2="44" y2="14" stroke="#d97706" stroke-width="1"/><line x1="16" y1="20" x2="36" y2="20" stroke="#d97706" stroke-width="1"/>',
          create: (x, y) => createBox(x, y, 150, 70, "Note: Details here", "rect", {
            fill: "#fffbeb",
            stroke: "#d97706",
            tc: "#92400e",
            sw: 1.2,
            fs: 12
          })
        },
        // ==========================================
        // AWS SERVICES (provider: 'aws')
        // ==========================================
        // AWS Compute
        makeIconComp("aws-ec2", "EC2", "AWS Compute", "aws", "Amazon EC2\nElastic Compute Cloud", "aws-ec2"),
        makeIconComp("aws-lambda", "Lambda", "AWS Compute", "aws", "AWS Lambda\nServerless Function", "aws-lambda"),
        makeIconComp("aws-ecs", "ECS", "AWS Compute", "aws", "Amazon ECS\nElastic Container Service", "aws-ecs"),
        makeIconComp("aws-eks", "EKS", "AWS Compute", "aws", "Amazon EKS\nManaged Kubernetes", "aws-eks"),
        makeIconComp("aws-fargate", "Fargate", "AWS Compute", "aws", "AWS Fargate\nServerless Containers", "aws-fargate"),
        makeIconComp("aws-apprunner", "App Runner", "AWS Compute", "aws", "AWS App Runner\nContainer Web Apps", "aws-apprunner"),
        makeIconComp("aws-beanstalk", "Elastic Beanstalk", "AWS Compute", "aws", "Elastic Beanstalk\nPaaS Web Apps", "aws-beanstalk"),
        // AWS Storage
        makeIconComp("aws-s3", "S3", "AWS Storage", "aws", "Amazon S3\nObject Storage Bucket", "aws-s3"),
        makeIconComp("aws-ebs", "EBS", "AWS Storage", "aws", "Amazon EBS\nBlock Storage Volume", "aws-ebs"),
        makeIconComp("aws-efs", "EFS", "AWS Storage", "aws", "Amazon EFS\nElastic File System", "aws-efs"),
        makeIconComp("aws-glacier", "S3 Glacier", "AWS Storage", "aws", "S3 Glacier\nArchive Cold Storage", "aws-glacier"),
        makeIconComp("aws-fsx", "FSx", "AWS Storage", "aws", "Amazon FSx\nManaged File Storage", "aws-fsx"),
        // AWS Database
        makeIconComp("aws-rds", "RDS", "AWS Database", "aws", "Amazon RDS\nRelational Database", "aws-rds"),
        makeIconComp("aws-aurora", "Aurora", "AWS Database", "aws", "Amazon Aurora\nServerless SQL Cluster", "aws-aurora"),
        makeIconComp("aws-dynamodb", "DynamoDB", "AWS Database", "aws", "Amazon DynamoDB\nNoSQL Key-Value Store", "aws-dynamodb"),
        makeIconComp("aws-elasticache", "ElastiCache", "AWS Database", "aws", "Amazon ElastiCache\nRedis / Memcached", "aws-elasticache"),
        makeIconComp("aws-documentdb", "DocumentDB", "AWS Database", "aws", "Amazon DocumentDB\nMongoDB Compatible", "aws-documentdb"),
        makeIconComp("aws-redshift-db", "Redshift", "AWS Database", "aws", "Amazon Redshift\nCloud Data Warehouse", "aws-redshift"),
        // AWS Networking
        makeIconComp("aws-vpc-box", "Amazon VPC", "AWS Networking", "aws", "Amazon VPC\nIsolated Cloud Network", "aws-vpc"),
        makeIconComp("aws-subnet-box", "VPC Subnet", "AWS Networking", "aws", "VPC Subnet\nCIDR IP Network Range", "aws-subnet"),
        makeIconComp("aws-igw", "Internet Gateway", "AWS Networking", "aws", "Internet Gateway\nVPC Public Ingress/Egress", "aws-igw"),
        makeIconComp("aws-nat", "NAT Gateway", "AWS Networking", "aws", "NAT Gateway\nOutbound IPv4 Subnet Egress", "aws-nat"),
        makeIconComp("aws-transit-gw", "Transit Gateway", "AWS Networking", "aws", "Transit Gateway\nCentral Network Hub", "aws-transit-gw"),
        makeIconComp("aws-route53", "Route 53", "AWS Networking", "aws", "Route 53\nGlobal DNS & Traffic", "aws-route53"),
        makeIconComp("aws-cloudfront", "CloudFront", "AWS Networking", "aws", "Amazon CloudFront\nGlobal Edge CDN", "aws-cloudfront"),
        makeIconComp("aws-alb", "Load Balancer (ALB)", "AWS Networking", "aws", "AWS ALB / NLB\nElastic Load Balancing", "aws-alb"),
        makeIconComp("aws-directconnect", "Direct Connect", "AWS Networking", "aws", "Direct Connect\nDedicated Private Link", "aws-direct-connect"),
        makeIconComp("aws-vpngw", "VPN Gateway", "AWS Networking", "aws", "AWS Site-to-Site VPN\nEncrypted IPSec Tunnel", "aws-vpn"),
        makeIconComp("aws-privatelink", "PrivateLink", "AWS Networking", "aws", "AWS PrivateLink\nVPC Endpoint Interface", "aws-privatelink"),
        makeIconComp("aws-firewall", "Network Firewall", "AWS Networking", "aws", "AWS Network Firewall\nVPC State Guard", "aws-firewall"),
        // AWS Security
        makeIconComp("aws-iam", "IAM", "AWS Security", "aws", "AWS IAM\nIdentity & Access Mgmt", "aws-iam"),
        makeIconComp("aws-cognito", "Cognito", "AWS Security", "aws", "Amazon Cognito\nUser Pool & OAuth2 Auth", "aws-cognito"),
        makeIconComp("aws-kms", "KMS", "AWS Security", "aws", "AWS KMS\nKey Management Service", "aws-kms"),
        makeIconComp("aws-secrets", "Secrets Manager", "AWS Security", "aws", "Secrets Manager\nRotated Credentials", "aws-secrets"),
        makeIconComp("aws-acm", "Certificate Manager", "AWS Security", "aws", "AWS ACM\nSSL/TLS Certificates", "aws-acm"),
        makeIconComp("aws-waf", "AWS WAF", "AWS Security", "aws", "AWS WAF\nWeb App Firewall", "aws-waf"),
        makeIconComp("aws-shield", "Shield", "AWS Security", "aws", "AWS Shield\nDDoS Protection", "aws-shield"),
        makeIconComp("aws-guardduty", "GuardDuty", "AWS Security", "aws", "Amazon GuardDuty\nIntelligent Threat Detect", "aws-guardduty"),
        makeIconComp("aws-securityhub", "Security Hub", "AWS Security", "aws", "AWS Security Hub\nCSPM Security Posture", "aws-security-hub"),
        // AWS Integration
        makeIconComp("aws-apigateway", "API Gateway", "AWS Integration", "aws", "Amazon API Gateway\nREST / WebSocket API", "aws-apigateway"),
        makeIconComp("aws-sqs", "SQS", "AWS Integration", "aws", "Amazon SQS\nStandard / FIFO Queue", "aws-sqs"),
        makeIconComp("aws-sns", "SNS", "AWS Integration", "aws", "Amazon SNS\nPub/Sub Topic Fan-out", "aws-sns"),
        makeIconComp("aws-eventbridge", "EventBridge", "AWS Integration", "aws", "Amazon EventBridge\nServerless Event Bus", "aws-eventbridge"),
        makeIconComp("aws-stepfunctions", "Step Functions", "AWS Integration", "aws", "AWS Step Functions\nServerless State Machine", "aws-stepfunctions"),
        makeIconComp("aws-amazonmq", "Amazon MQ", "AWS Integration", "aws", "Amazon MQ\nActiveMQ / RabbitMQ", "aws-amazonmq"),
        makeIconComp("aws-kinesis", "Kinesis", "AWS Integration", "aws", "Amazon Kinesis\nReal-time Data Streaming", "aws-kinesis"),
        // AWS Monitoring
        makeIconComp("aws-cloudwatch", "CloudWatch", "AWS Monitoring", "aws", "Amazon CloudWatch\nMetrics, Logs & Alarms", "aws-cloudwatch"),
        makeIconComp("aws-cloudtrail", "CloudTrail", "AWS Monitoring", "aws", "AWS CloudTrail\nAPI Audit & Activity Logs", "aws-cloudtrail"),
        makeIconComp("aws-config", "AWS Config", "AWS Monitoring", "aws", "AWS Config\nResource Governance", "aws-config"),
        makeIconComp("aws-xray", "X-Ray", "AWS Monitoring", "aws", "AWS X-Ray\nDistributed Tracing", "aws-xray"),
        makeIconComp("aws-ssm", "Systems Manager", "AWS Monitoring", "aws", "Systems Manager (SSM)\nNode & Ops Management", "aws-ssm"),
        // AWS DevOps
        makeIconComp("aws-ecr", "ECR", "AWS DevOps", "aws", "Amazon ECR\nContainer Registry", "aws-ecr"),
        makeIconComp("aws-codebuild", "CodeBuild", "AWS DevOps", "aws", "AWS CodeBuild\nBuild & Test Automation", "aws-codebuild"),
        makeIconComp("aws-codepipeline", "CodePipeline", "AWS DevOps", "aws", "AWS CodePipeline\nContinuous Delivery CI/CD", "aws-codepipeline"),
        makeIconComp("aws-codedeploy", "CodeDeploy", "AWS DevOps", "aws", "AWS CodeDeploy\nAutomated Deployment", "aws-codedeploy"),
        makeIconComp("aws-cloudformation", "CloudFormation", "AWS DevOps", "aws", "AWS CloudFormation\nInfrastructure as Code", "aws-cloudformation"),
        // AWS AI/ML
        makeIconComp("aws-bedrock", "Amazon Bedrock", "AWS AI/ML", "aws", "Amazon Bedrock\nGenerative AI Models", "aws-bedrock"),
        makeIconComp("aws-bedrock-agents", "Bedrock Agents", "AWS AI/ML", "aws", "Bedrock Agents\nAutonomous Multi-step AI", "aws-bedrock-agents"),
        makeIconComp("aws-knowledge-bases", "Knowledge Bases", "AWS AI/ML", "aws", "Knowledge Bases\nRAG Vector Retrieval", "aws-knowledge-bases"),
        makeIconComp("aws-sagemaker", "SageMaker AI", "AWS AI/ML", "aws", "Amazon SageMaker\nMachine Learning Platform", "aws-sagemaker"),
        makeIconComp("aws-opensearch", "OpenSearch", "AWS AI/ML", "aws", "Amazon OpenSearch\nSearch & Vector Database", "aws-opensearch"),
        // AWS Analytics
        makeIconComp("aws-glue", "AWS Glue", "AWS Analytics", "aws", "AWS Glue\nServerless ETL & Catalog", "aws-glue"),
        makeIconComp("aws-athena", "Athena", "AWS Analytics", "aws", "Amazon Athena\nServerless SQL on S3", "aws-athena"),
        makeIconComp("aws-emr", "Amazon EMR", "AWS Analytics", "aws", "Amazon EMR\nBig Data Spark & Hadoop", "aws-emr"),
        makeIconComp("aws-quicksight", "QuickSight", "AWS Analytics", "aws", "Amazon QuickSight\nCloud BI & Dashboards", "aws-quicksight"),
        makeIconComp("aws-lakeformation", "Lake Formation", "AWS Analytics", "aws", "AWS Lake Formation\nData Lake Governance", "aws-lakeformation"),
        // AWS Hybrid / Migration
        makeIconComp("aws-outposts", "Outposts", "AWS Hybrid / Migration", "aws", "AWS Outposts\nOn-Premises Infrastructure", "aws-outposts"),
        makeIconComp("aws-datasync", "DataSync", "AWS Hybrid / Migration", "aws", "AWS DataSync\nAutomated Data Transfer", "aws-datasync"),
        makeIconComp("aws-dms", "Database Migration (DMS)", "AWS Hybrid / Migration", "aws", "AWS DMS\nDatabase Migration Service", "aws-dms"),
        makeIconComp("aws-mgn", "Application Migration (MGN)", "AWS Hybrid / Migration", "aws", "AWS MGN\nLift-and-Shift Migration", "aws-mgn"),
        // AWS IoT
        makeIconComp("aws-iotcore", "IoT Core", "AWS IoT", "aws", "AWS IoT Core\nDevice Connectivity Hub", "aws-iot-core"),
        makeIconComp("aws-greengrass", "IoT Greengrass", "AWS IoT", "aws", "AWS IoT Greengrass\nEdge Compute & ML", "aws-greengrass"),
        // ==========================================
        // AZURE SERVICES (provider: 'azure')
        // ==========================================
        // Azure Compute
        makeIconComp("azure-vm", "Virtual Machines", "Azure Compute", "azure", "Azure Virtual Machines\nLinux / Windows VMs", "azure-vm"),
        makeIconComp("azure-vmss", "VM Scale Sets (VMSS)", "Azure Compute", "azure", "Azure VMSS\nAuto-scaling VM Sets", "azure-vmss"),
        makeIconComp("azure-functions", "Azure Functions", "Azure Compute", "azure", "Azure Functions\nServerless Compute", "azure-functions"),
        makeIconComp("azure-appservice", "App Service", "Azure Compute", "azure", "Azure App Service\nManaged Web Apps & APIs", "azure-appservice"),
        makeIconComp("azure-aks", "AKS", "Azure Compute", "azure", "Azure Kubernetes (AKS)\nManaged K8s Cluster", "azure-aks"),
        makeIconComp("azure-container-apps", "Container Apps", "Azure Compute", "azure", "Azure Container Apps\nServerless Microservices", "azure-container-apps"),
        makeIconComp("azure-aci", "Container Instances (ACI)", "Azure Compute", "azure", "Azure ACI\nFast Serverless Containers", "azure-aci"),
        // Azure Storage
        makeIconComp("azure-blob", "Blob Storage", "Azure Storage", "azure", "Azure Blob Storage\nObject Storage for Data", "azure-blob"),
        makeIconComp("azure-files", "Azure Files", "Azure Storage", "azure", "Azure Files\nManaged SMB / NFS Shares", "azure-files"),
        makeIconComp("azure-queue", "Queue Storage", "Azure Storage", "azure", "Azure Queue Storage\nSimple Message Queue", "azure-queue"),
        makeIconComp("azure-table-storage", "Table Storage", "Azure Storage", "azure", "Azure Table Storage\nNoSQL Key-Value Store", "azure-table-storage"),
        makeIconComp("azure-disks", "Managed Disks", "Azure Storage", "azure", "Azure Managed Disks\nBlock Storage for VMs", "azure-disks"),
        makeIconComp("azure-datalake", "Data Lake Storage", "Azure Storage", "azure", "Azure Data Lake (ADLS Gen2)\nBig Data Analytics Store", "azure-datalake"),
        // Azure Database
        makeIconComp("azure-sql", "Azure SQL Database", "Azure Database", "azure", "Azure SQL Database\nManaged Relational SQL", "azure-sql"),
        makeIconComp("azure-sql-mi", "SQL Managed Instance", "Azure Database", "azure", "SQL Managed Instance\nFully Managed SQL Server", "azure-sql-mi"),
        makeIconComp("azure-postgres", "Azure PostgreSQL", "Azure Database", "azure", "Azure PostgreSQL\nFlexible Server Database", "azure-postgres"),
        makeIconComp("azure-cosmos", "Cosmos DB", "Azure Database", "azure", "Azure Cosmos DB\nGlobally Distributed NoSQL", "azure-cosmos"),
        makeIconComp("azure-redis", "Azure Managed Redis", "Azure Database", "azure", "Azure Managed Redis\nHigh-Performance In-Memory", "azure-redis"),
        // Azure Networking
        makeIconComp("azure-vnet-box", "Virtual Network (VNet)", "Azure Networking", "azure", "Azure Virtual Network\nIsolated Cloud Network", "azure-vnet"),
        makeIconComp("azure-subnet-box", "Subnet", "Azure Networking", "azure", "Azure VNet Subnet\nNetwork Partition", "aws-subnet"),
        makeIconComp("azure-peering", "VNet Peering", "Azure Networking", "azure", "VNet Peering\nCross-VNet Private Connect", "azure-peering"),
        makeIconComp("azure-vpngw", "VPN Gateway", "Azure Networking", "azure", "Azure VPN Gateway\nCross-Premises IPSec Tunnel", "azure-vpngw"),
        makeIconComp("azure-expressroute", "ExpressRoute", "Azure Networking", "azure", "Azure ExpressRoute\nPrivate Dedicated Link", "azure-expressroute"),
        makeIconComp("azure-nat", "NAT Gateway", "Azure Networking", "azure", "Azure Virtual NAT\nOutbound Internet Gateway", "azure-nat"),
        makeIconComp("azure-dns", "Azure DNS", "Azure Networking", "azure", "Azure DNS\nDomain Name Hosting", "azure-dns"),
        makeIconComp("azure-loadbalancer", "Load Balancer", "Azure Networking", "azure", "Azure Load Balancer\nUltra-Low Latency L4 LB", "azure-loadbalancer"),
        makeIconComp("azure-appgw", "Application Gateway", "Azure Networking", "azure", "Application Gateway\nL7 Ingress & WAF Offload", "azure-app-gw"),
        makeIconComp("azure-frontdoor", "Azure Front Door", "Azure Networking", "azure", "Azure Front Door\nGlobal Web CDN & Routing", "azure-frontdoor"),
        makeIconComp("azure-trafficmanager", "Traffic Manager", "Azure Networking", "azure", "Azure Traffic Manager\nDNS-Based Global Balancing", "azure-trafficmanager"),
        makeIconComp("azure-firewall", "Azure Firewall", "Azure Networking", "azure", "Azure Firewall\nCloud-Native Network Guard", "azure-firewall"),
        makeIconComp("azure-privatelink", "Private Link", "Azure Networking", "azure", "Azure Private Link\nPrivate PaaS Endpoint", "azure-privatelink"),
        makeIconComp("azure-bastion", "Azure Bastion", "Azure Networking", "azure", "Azure Bastion\nSecure Browser RDP/SSH", "azure-bastion"),
        // Azure Security
        makeIconComp("azure-entra", "Microsoft Entra ID", "Azure Security", "azure", "Microsoft Entra ID\nCloud Identity & RBAC", "azure-entra"),
        makeIconComp("azure-managed-id", "Managed Identities", "Azure Security", "azure", "Managed Identities\nPasswordless Azure Auth", "azure-managed-id"),
        makeIconComp("azure-keyvault", "Key Vault", "Azure Security", "azure", "Azure Key Vault\nKeys, Secrets & Certs", "azure-keyvault"),
        makeIconComp("azure-defender", "Defender for Cloud", "Azure Security", "azure", "Defender for Cloud\nCloud Security Posture (CSPM)", "azure-defender"),
        makeIconComp("azure-sentinel", "Microsoft Sentinel", "Azure Security", "azure", "Microsoft Sentinel\nCloud-Native SIEM / SOAR", "azure-sentinel"),
        makeIconComp("azure-nsg", "Network Security Groups (NSG)", "Azure Security", "azure", "Azure NSG\nSubnet / NIC Packet Filters", "azure-nsg"),
        makeIconComp("azure-policy", "Azure Policy", "Azure Security", "azure", "Azure Policy\nCompliance & Governance", "azure-policy"),
        // Azure Integration
        makeIconComp("azure-apim", "API Management (APIM)", "Azure Integration", "azure", "Azure API Management\nGateway, Policies & Portal", "azure-apim"),
        makeIconComp("azure-servicebus", "Service Bus", "Azure Integration", "azure", "Azure Service Bus\nEnterprise Message Broker", "azure-servicebus"),
        makeIconComp("azure-eventgrid", "Event Grid", "Azure Integration", "azure", "Azure Event Grid\nServerless Event Routing", "azure-eventgrid"),
        makeIconComp("azure-eventhubs", "Event Hubs", "Azure Integration", "azure", "Azure Event Hubs\nBig Data Event Streaming", "azure-eventhubs"),
        makeIconComp("azure-logicapps", "Logic Apps", "Azure Integration", "azure", "Azure Logic Apps\nAutomated Workflows", "azure-logicapps"),
        // Azure Monitoring
        makeIconComp("azure-monitor", "Azure Monitor", "Azure Monitoring", "azure", "Azure Monitor\nFull-Stack Observability", "azure-monitor"),
        makeIconComp("azure-appinsights", "Application Insights", "Azure Monitoring", "azure", "App Insights\nAPM Application Telemetry", "azure-appinsights"),
        makeIconComp("azure-loganalytics", "Log Analytics", "Azure Monitoring", "azure", "Log Analytics\nCentralized KQL Workspace", "azure-loganalytics"),
        makeIconComp("azure-automation", "Azure Automation", "Azure Monitoring", "azure", "Azure Automation\nProcess Automation & Runbooks", "azure-automation"),
        makeIconComp("azure-advisor", "Azure Advisor", "Azure Monitoring", "azure", "Azure Advisor\nPersonalized Best Practices", "azure-advisor"),
        // Azure DevOps
        makeIconComp("azure-devops", "Azure DevOps", "Azure DevOps", "azure", "Azure DevOps\nFull Lifecycle Tooling", "azure-devops"),
        makeIconComp("azure-pipelines", "Azure Pipelines", "Azure DevOps", "azure", "Azure Pipelines\nCloud CI/CD Automation", "azure-pipelines"),
        makeIconComp("azure-repos", "Azure Repos", "Azure DevOps", "azure", "Azure Repos\nGit Code Repositories", "azure-repos"),
        makeIconComp("azure-artifacts", "Azure Artifacts", "Azure DevOps", "azure", "Azure Artifacts\nPackage Feeds (npm, NuGet)", "azure-artifacts"),
        makeIconComp("azure-acr", "Container Registry (ACR)", "Azure DevOps", "azure", "Azure ACR\nPrivate Docker Registry", "azure-acr"),
        // Azure AI/ML
        makeIconComp("azure-openai", "Azure OpenAI", "Azure AI/ML", "azure", "Azure OpenAI\nEnterprise GPT & LLMs", "azure-openai"),
        makeIconComp("azure-ai-foundry", "Azure AI Foundry", "Azure AI/ML", "azure", "Azure AI Foundry\nAgentic AI & Studio Platform", "azure-ai-foundry"),
        makeIconComp("azure-ai-search", "Azure AI Search", "Azure AI/ML", "azure", "Azure AI Search\nVector & Semantic Retrieval", "azure-ai-search"),
        makeIconComp("azure-machine-learning", "Azure Machine Learning", "Azure AI/ML", "azure", "Azure Machine Learning\nModel Training & MLOps", "azure-machine-learning"),
        makeIconComp("azure-doc-intel", "Document Intelligence", "Azure AI/ML", "azure", "Document Intelligence\nAI Document Extraction", "azure-doc-intel"),
        // Azure Analytics
        makeIconComp("azure-datafactory", "Azure Data Factory (ADF)", "Azure Analytics", "azure", "Azure Data Factory\nCloud ETL / ELT Pipelines", "azure-datafactory"),
        makeIconComp("azure-databricks", "Azure Databricks", "Azure Analytics", "azure", "Azure Databricks\nApache Spark Analytics", "azure-databricks"),
        makeIconComp("azure-synapse", "Synapse Analytics", "Azure Analytics", "azure", "Azure Synapse\nEnterprise Data Analytics", "azure-synapse"),
        makeIconComp("azure-fabric", "Microsoft Fabric", "Azure Analytics", "azure", "Microsoft Fabric\nUnified Analytics Platform", "azure-fabric"),
        makeIconComp("azure-streamanalytics", "Stream Analytics", "Azure Analytics", "azure", "Stream Analytics\nReal-Time Complex Event Processing", "azure-streamanalytics"),
        makeIconComp("azure-powerbi", "Power BI", "Azure Analytics", "azure", "Power BI\nInteractive Business BI", "azure-powerbi"),
        // Azure Hybrid / Migration
        makeIconComp("azure-migrate", "Azure Migrate", "Azure Hybrid / Migration", "azure", "Azure Migrate\nCentralized Migration Hub", "azure-migrate"),
        makeIconComp("azure-asr", "Site Recovery (ASR)", "Azure Hybrid / Migration", "azure", "Azure Site Recovery\nDisaster Recovery & Failover", "azure-asr"),
        makeIconComp("azure-arc", "Azure Arc", "Azure Hybrid / Migration", "azure", "Azure Arc\nHybrid & Multi-Cloud Control", "azure-arc"),
        // Azure IoT
        makeIconComp("azure-iothub", "Azure IoT Hub", "Azure IoT", "azure", "Azure IoT Hub\nBi-directional Device Messaging", "azure-iothub"),
        makeIconComp("azure-digitaltwins", "Azure Digital Twins", "Azure IoT", "azure", "Azure Digital Twins\nSpatial Intelligence Modeling", "azure-digitaltwins"),
        // ==========================================
        // GENERIC ARCHITECTURE COMPONENTS (provider: 'generic')
        // ==========================================
        makeIconComp("arch-user", "User / Client", "Generic Architecture", "generic", "End User / Client\nBrowser / Mobile User", "generic-user"),
        makeIconComp("arch-browser", "Web Browser", "Generic Architecture", "generic", "Web Browser\nClient Web Application", "generic-browser"),
        makeIconComp("arch-mobile", "Mobile Application", "Generic Architecture", "generic", "Mobile Application\niOS / Android Device", "generic-mobile"),
        makeIconComp("arch-frontend", "Frontend Application", "Generic Architecture", "generic", "Frontend Service\nSingle Page App (SPA)", "generic-frontend"),
        makeIconComp("arch-backend", "Backend Service", "Generic Architecture", "generic", "Backend Service\nApplication Server API", "generic-backend"),
        makeIconComp("arch-api", "API Endpoint", "Generic Architecture", "generic", "API Endpoint\nREST / GraphQL API", "generic-api"),
        makeIconComp("arch-microservice", "Microservice", "Generic Architecture", "generic", "Microservice\nIndependent Domain Service", "generic-microservice"),
        makeIconComp("arch-external", "External Service", "Generic Architecture", "generic", "External Service\nPartner Integration", "generic-external"),
        makeIconComp("arch-thirdparty", "Third-Party API", "Generic Architecture", "generic", "Third-Party API\nExternal SaaS Service", "generic-thirdparty"),
        makeIconComp("arch-reverseproxy", "Reverse Proxy", "Generic Architecture", "generic", "Reverse Proxy\nNginx / Envoy / Traefik", "generic-reverseproxy"),
        makeIconComp("arch-loadbalancer", "Load Balancer", "Generic Architecture", "generic", "Load Balancer\nTraffic Distributor (L4/L7)", "generic-loadbalancer"),
        makeIconComp("arch-apigateway", "API Gateway", "Generic Architecture", "generic", "API Gateway\nAuth & Routing Ingress", "generic-gateway"),
        makeIconComp("arch-webserver", "Web Server", "Generic Architecture", "generic", "Web Server\nHTTP Static & Proxy Host", "generic-webserver"),
        makeIconComp("arch-appserver", "Application Server", "Generic Architecture", "generic", "App Server\nApplication Runtime Host", "generic-appserver"),
        makeIconComp("arch-database", "Database", "Generic Architecture", "generic", "Database\nRelational / Document DB", "generic-database"),
        makeIconComp("arch-cache", "In-Memory Cache", "Generic Architecture", "generic", "Cache Tier\nRedis / Memcached In-Memory", "generic-cache"),
        makeIconComp("arch-messagequeue", "Message Queue", "Generic Architecture", "generic", "Message Queue\nAsynchronous Task Queue", "generic-queue"),
        makeIconComp("arch-messagebroker", "Message Broker", "Generic Architecture", "generic", "Message Broker\nRabbitMQ / Kafka PubSub", "generic-messagebroker"),
        makeIconComp("arch-eventbus", "Event Bus", "Generic Architecture", "generic", "Event Bus\nDecoupled Event Pipeline", "generic-eventbus"),
        makeIconComp("arch-worker", "Background Worker", "Generic Architecture", "generic", "Worker Process\nAsynchronous Background Job", "generic-worker"),
        makeIconComp("arch-scheduler", "Scheduler", "Generic Architecture", "generic", "Scheduler\nCron / Timer Triggers", "generic-scheduler"),
        makeIconComp("arch-filestorage", "File Storage", "Generic Architecture", "generic", "Shared File Storage\nNFS / CIFS Network Volume", "generic-filestorage"),
        makeIconComp("arch-objectstorage", "Object Storage", "Generic Architecture", "generic", "Object Storage\nS3 / Blob Unstructured Data", "generic-objectstorage"),
        makeIconComp("arch-cdn", "CDN Edge", "Generic Architecture", "generic", "CDN Edge Node\nGlobal Static Asset Caching", "generic-cdn"),
        makeIconComp("arch-idp", "Identity Provider (IdP)", "Generic Architecture", "generic", "Identity Provider\nOIDC / SAML SSO / Keycloak", "generic-idp"),
        makeIconComp("arch-auth", "Authentication / AuthZ", "Generic Architecture", "generic", "Auth Service\nOAuth2 / JWT Token Validation", "generic-auth"),
        makeIconComp("arch-firewall", "Firewall", "Generic Architecture", "generic", "Network Firewall\nPacket Filtering & Security", "generic-firewall"),
        makeIconComp("arch-internet", "Internet", "Generic Architecture", "generic", "Public Internet\nExternal World Wide Web", "generic-internet"),
        makeIconComp("arch-vpn", "VPN Gateway", "Generic Architecture", "generic", "VPN Gateway\nEncrypted Tunnel Network", "generic-vpn"),
        makeIconComp("arch-datacenter", "On-Premises Datacenter", "Generic Architecture", "generic", "On-Premises DC\nCorporate Private Infrastructure", "generic-datacenter"),
        makeIconComp("arch-k8s", "Kubernetes Cluster", "Generic Architecture", "generic", "Kubernetes Cluster\nContainer Orchestration", "generic-k8s"),
        makeIconComp("arch-container", "Container", "Generic Architecture", "generic", "Container\nDocker / OCI Microservice", "generic-container"),
        makeIconComp("arch-server", "Dedicated Server", "Generic Architecture", "generic", "Bare-Metal Server\nPhysical Compute Node", "generic-server"),
        makeIconComp("arch-vm", "Virtual Machine", "Generic Architecture", "generic", "Virtual Machine\nGuest OS Hypervisor Instance", "generic-vm"),
        makeIconComp("arch-monitoring", "Monitoring", "Generic Architecture", "generic", "Monitoring\nPrometheus / Grafana Observability", "generic-monitoring"),
        makeIconComp("arch-logging", "Log Aggregator", "Generic Architecture", "generic", "Log Aggregator\nELK / Loki Centralized Logs", "generic-logging"),
        makeIconComp("arch-backup", "Backup System", "Generic Architecture", "generic", "Backup System\nSnapshots & Long-Term Retention", "generic-backup"),
        makeIconComp("arch-dr", "Disaster Recovery (DR)", "Generic Architecture", "generic", "Disaster Recovery\nStandby Secondary Region", "generic-dr"),
        // ==========================================
        // CONTAINERS & BOUNDARIES (provider: 'generic')
        // ==========================================
        {
          id: "arch-boundary-cloud",
          name: "Cloud Boundary",
          group: "Containers & Boundaries",
          provider: "generic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">Cloud</text>',
          create: (x, y) => createZone(x, y, 520, 360, "Cloud Infrastructure Boundary (Global)")
        },
        {
          id: "arch-boundary-region",
          name: "Region Boundary",
          group: "Containers & Boundaries",
          provider: "generic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">Region</text>',
          create: (x, y) => createZone(x, y, 480, 320, "Region (Primary Region)")
        },
        {
          id: "arch-boundary-az",
          name: "Availability Zone",
          group: "Containers & Boundaries",
          provider: "generic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">AZ</text>',
          create: (x, y) => createZone(x, y, 440, 260, "Availability Zone (AZ 1)")
        },
        {
          id: "arch-boundary-public-subnet",
          name: "Public Subnet Zone",
          group: "Containers & Boundaries",
          provider: "generic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="6" font-weight="600" fill="#1a1a1a">Public</text>',
          create: (x, y) => createZone(x, y, 400, 220, "Public Subnet (DMZ / Ingress Tier)")
        },
        {
          id: "arch-boundary-private-subnet",
          name: "Private Subnet Zone",
          group: "Containers & Boundaries",
          provider: "generic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="6" font-weight="600" fill="#1a1a1a">Private</text>',
          create: (x, y) => createZone(x, y, 400, 220, "Private Subnet (Application Tier)")
        },
        {
          id: "arch-boundary-k8s",
          name: "Kubernetes Cluster Zone",
          group: "Containers & Boundaries",
          provider: "generic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="6" font-weight="600" fill="#1a1a1a">K8s</text>',
          create: (x, y) => createZone(x, y, 460, 280, "Kubernetes Cluster (production-cluster)")
        },
        // Legacy backward-compatibility zone
        {
          id: "arch-vpc",
          name: "VPC / Subnet Zone (Legacy)",
          group: "Containers & Boundaries",
          provider: "generic",
          preview: '<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" font-weight="600" fill="#1a1a1a">VPC</text>',
          create: (x, y) => createZone(x, y, 460, 280, "VPC \xB7 Private Subnet (10.0.0.0/16)")
        }
      ]
    },
    // 2. Flowchart
    flowchart: {
      id: "flowchart",
      name: "Flowchart",
      description: "Process flows, decision logic, and algorithmic workflows",
      templateKey: "Flowchart",
      components: [
        {
          id: "flow-terminator",
          name: "Terminator (Start / End)",
          group: "Flow Elements",
          preview: `<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 140, 50, "Start", "round", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-process",
          name: "Process Step",
          group: "Flow Elements",
          preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 160, 60, "Process Step\nExecute operation", "rect", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-decision",
          name: "Decision",
          group: "Flow Elements",
          preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 170, 95, "Is Valid?\nCheck condition", "diamond", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-io",
          name: "Input / Output (Data)",
          group: "Flow Elements",
          preview: `<polygon points="14,9 52,9 46,29 8,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 160, 60, "User Input\nRead data payload", "parallelogram", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-subroutine",
          name: "Predefined Process",
          group: "Specialized Steps",
          preview: `<rect x="8" y="9" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="14" y1="9" x2="14" y2="29" stroke="#1a1a1a"/><line x1="46" y1="9" x2="46" y2="29" stroke="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 170, 60, "Subroutine\nCall external module", "subroutine", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-document",
          name: "Document / Report",
          group: "Specialized Steps",
          preview: `<path d="M10 9h40v14c-10-4-20 4-40 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 150, 70, "Generate Report\nPDF / Invoice", "document", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-database",
          name: "Database Storage",
          group: "Specialized Steps",
          preview: `<path d="M14 11a16 4 0 0 1 32 0v16a16 4 0 0 1 -32 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M14 11a16 4 0 0 0 32 0" fill="none" stroke="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 140, 70, "Save to DB\nPersist record", "cyl", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-connector",
          name: "On-Page Connector",
          group: "Connectors",
          preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="30" y="22" font-size="8" font-weight="600" text-anchor="middle" fill="#1a1a1a">A</text>`,
          create: (x, y) => createBox(x, y, 48, 48, "A", "ellipse", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2,
            fs: 14
          })
        },
        {
          id: "flow-manual",
          name: "Manual Operation",
          group: "Specialized Steps",
          preview: `<polygon points="12,9 48,9 42,29 18,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 160, 60, "Manual Input\nKeyboard / Scan", "trapezoid", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-multidoc",
          name: "Multi-Document",
          group: "Specialized Steps",
          preview: `<path d="M14 7h36v12c-9-3-18 3-36 0z" fill="none" stroke="#1a1a1a" stroke-width="1" opacity="0.4"/><path d="M10 11h36v12c-9-3-18 3-36 0z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 160, 72, "Multi-Document\nBatch Invoices", "multi-document", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-delay",
          name: "Delay / Wait",
          group: "Specialized Steps",
          preview: `<path d="M12 9h24a10 10 0 0 1 0 20h-24z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 140, 54, "Delay\nWait for Response", "delay", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-prep",
          name: "Preparation / Setup",
          group: "Specialized Steps",
          preview: `<polygon points="14,10 46,10 52,19 46,28 14,28 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 150, 56, "Initialize Config\nSet variables & state", "prep", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-collate",
          name: "Collate / Merge",
          group: "Specialized Steps",
          preview: `<polygon points="12,10 48,10 12,28 48,28" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 140, 56, "Collate Data\nMerge payload streams", "collate", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-input",
          name: "Manual Data Input",
          group: "Specialized Steps",
          preview: `<polygon points="12,12 48,8 48,28 12,28" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 160, 56, "Manual Input\nKeyboard / Scan Entry", "trapezoid", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-merge",
          name: "Merge Junction",
          group: "Connectors",
          preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M26 15l4 4-4 4m4-4h-8" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 44, 44, "\u25BC", "ellipse", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2,
            fs: 14
          })
        },
        {
          id: "flow-or",
          name: "Logical OR Node",
          group: "Connectors",
          preview: `<circle cx="30" cy="19" r="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M30 13v12M24 19h12" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 44, 44, "+", "ellipse", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2,
            fs: 16
          })
        },
        {
          id: "flow-display",
          name: "Display / Screen",
          group: "Specialized Steps",
          preview: `<path d="M12 11h36c6 4 6 12 0 16h-36l6-8z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 160, 60, "Display Alert\nShow UI notification", "round", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "flow-offpage",
          name: "Off-Page Connector",
          group: "Connectors",
          preview: `<polygon points="18,8 42,8 42,22 30,32 18,22" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 70, 60, "Page 2\n[A]", "offpage", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2,
            fs: 11
          })
        }
      ]
    },
    // 3. Sequence
    sequence: {
      id: "sequence",
      name: "Sequence",
      description: "Time-ordered object interactions, message exchange, and activation lifelines",
      templateKey: "Sequence",
      components: [
        {
          id: "seq-actor",
          name: "Actor / User",
          group: "Participants",
          preview: `<rect x="12" y="8" width="36" height="16" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="30" y1="24" x2="30" y2="34" stroke="#1a1a1a" stroke-dasharray="2 2"/>`,
          create: (x, y) => createLifeline(x, y, "User\n(Client)", 360, {
            stroke: "#1a1a1a",
            fill: "#ffffff"
          })
        },
        {
          id: "seq-lifeline",
          name: "Service Lifeline",
          group: "Participants",
          preview: `<rect x="10" y="8" width="40" height="16" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="30" y1="24" x2="30" y2="34" stroke="#1a1a1a" stroke-dasharray="2 2"/>`,
          create: (x, y) => createLifeline(x, y, "AuthService", 360, {
            stroke: "#1a1a1a",
            fill: "#ffffff"
          })
        },
        {
          id: "seq-db-lifeline",
          name: "Database Lifeline",
          group: "Participants",
          preview: `<rect x="10" y="8" width="40" height="16" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="30" y1="24" x2="30" y2="34" stroke="#1a1a1a" stroke-dasharray="2 2"/>`,
          create: (x, y) => createLifeline(x, y, "Database", 360, {
            stroke: "#1a1a1a",
            fill: "#ffffff"
          })
        },
        {
          id: "seq-activation",
          name: "Activation Bar",
          group: "Participants",
          preview: `<line x1="30" y1="4" x2="30" y2="34" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="25" y="10" width="10" height="18" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 16, 120, "", "rect", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.2
          })
        },
        {
          id: "seq-destruction",
          name: "Destruction Marker (\u2715)",
          group: "Participants",
          preview: `<line x1="30" y1="4" x2="30" y2="20" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M22 22l16 16M38 22l-16 16" stroke="#1a1a1a" stroke-width="2"/>`,
          create: (x, y) => createBox(x, y, 28, 28, "", "destruction", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            sw: 1.5
          })
        },
        {
          id: "seq-sync-msg",
          name: "Sync Message",
          group: "Messages",
          preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="48,19 40,16 40,22" fill="#1a1a1a"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "straight",
            p: [[x, y], [x + 200, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            dash: "",
            h1: "none",
            h2: "arrow",
            label: "POST /api/login",
            mid: 0.5
          })
        },
        {
          id: "seq-async-msg",
          name: "Async Message",
          group: "Messages",
          preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><path d="M42 15l6 4-6 4" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "straight",
            p: [[x, y], [x + 200, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            dash: "",
            h1: "none",
            h2: "open",
            label: "emitEvent(UserLoggedIn)",
            mid: 0.5
          })
        },
        {
          id: "seq-reply-msg",
          name: "Reply / Return",
          group: "Messages",
          preview: `<line x1="8" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M42 15l6 4-6 4" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "straight",
            p: [[x, y], [x + 200, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            dash: "dashed",
            h1: "none",
            h2: "open",
            label: "200 OK + JWT Token",
            mid: 0.5
          })
        },
        {
          id: "seq-alt-frame",
          name: "Alt / Condition Frame",
          group: "Fragments",
          preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 20,6 24,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="9" y="11" font-size="6" font-weight="700" fill="#1a1a1a">alt</text>`,
          create: (x, y) => createBox(x, y, 320, 160, "alt [valid credentials]", "frame", {
            fill: "rgba(26, 26, 26, 0.02)",
            stroke: "#1a1a1a",
            sw: 1
          })
        },
        {
          id: "seq-loop-frame",
          name: "Loop Frame",
          group: "Fragments",
          preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 22,6 26,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="8" y="11" font-size="6" font-weight="700" fill="#1a1a1a">loop</text>`,
          create: (x, y) => createBox(x, y, 320, 140, "loop [for each item]", "frame", {
            fill: "rgba(26, 26, 26, 0.02)",
            stroke: "#1a1a1a",
            sw: 1
          })
        },
        {
          id: "seq-self-msg",
          name: "Self Message (Loopback)",
          group: "Messages",
          preview: `<path d="M12 14h24v12h-24" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="12,26 18,23 18,29" fill="#1a1a1a"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "poly",
            p: [[x, y], [x + 50, y], [x + 50, y + 30], [x, y + 30]],
            stroke: "#1a1a1a",
            sw: 1.2,
            dash: "",
            h1: "none",
            h2: "arrow",
            label: "verifySignature()",
            mid: 0.5
          })
        },
        {
          id: "seq-critical",
          name: "Critical Region Frame",
          group: "Fragments",
          preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 26,6 30,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="8" y="11" font-size="5" font-weight="700" fill="#1a1a1a">crit</text>`,
          create: (x, y) => createBox(x, y, 320, 140, "critical [atomic lock]", "frame", {
            fill: "rgba(26, 26, 26, 0.02)",
            stroke: "#1a1a1a",
            sw: 1
          })
        },
        {
          id: "seq-par-frame",
          name: "Parallel (Par) Frame",
          group: "Fragments",
          preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 22,6 26,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="9" y="11" font-size="6" font-weight="700" fill="#1a1a1a">par</text>`,
          create: (x, y) => createBox(x, y, 320, 150, "par [concurrent tasks]", "frame", {
            fill: "rgba(26, 26, 26, 0.02)",
            stroke: "#1a1a1a",
            sw: 1
          })
        },
        {
          id: "seq-opt-frame",
          name: "Optional (Opt) Frame",
          group: "Fragments",
          preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 22,6 26,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="9" y="11" font-size="6" font-weight="700" fill="#1a1a1a">opt</text>`,
          create: (x, y) => createBox(x, y, 320, 130, "opt [has discount coupon]", "frame", {
            fill: "rgba(26, 26, 26, 0.02)",
            stroke: "#1a1a1a",
            sw: 1
          })
        },
        {
          id: "seq-break-frame",
          name: "Break (Exception) Frame",
          group: "Fragments",
          preview: `<rect x="6" y="6" width="48" height="26" rx="2" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="6,6 26,6 30,13 6,13" fill="#1a1a1a" fill-opacity="0.08"/><text x="8" y="11" font-size="5" font-weight="700" fill="#1a1a1a">brk</text>`,
          create: (x, y) => createBox(x, y, 320, 120, "break [balance < amount]", "frame", {
            fill: "rgba(26, 26, 26, 0.02)",
            stroke: "#1a1a1a",
            sw: 1
          })
        },
        {
          id: "seq-found-msg",
          name: "Found Message (Inbound)",
          group: "Messages",
          preview: `<circle cx="10" cy="19" r="4" fill="#1a1a1a"/><line x1="14" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="48,19 40,16 40,22" fill="#1a1a1a"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "straight",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            dash: "",
            h1: "circle",
            h2: "arrow",
            label: "externalSignal()",
            mid: 0.5
          })
        }
      ]
    },
    // 4. ER / data model
    er: {
      id: "er",
      name: "ER / data model",
      description: "Entity-relationship diagrams (Chen notation & Crow's foot logical modeling)",
      templateKey: "ER / data model",
      components: [
        {
          id: "er-entity",
          name: "Entity (Chen)",
          group: "Chen Notation",
          preview: `<rect x="8" y="10" width="44" height="18" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 140, 54, "CUSTOMER", "rect", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 13
          })
        },
        {
          id: "er-weak-entity",
          name: "Weak Entity",
          group: "Chen Notation",
          preview: `<rect x="6" y="8" width="48" height="22" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="12" width="40" height="14" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 140, 54, "DEPENDENT", "weak-entity", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "er-relationship",
          name: "Relationship",
          group: "Chen Notation",
          preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 150, 75, "Places", "diamond", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "er-weak-rel",
          name: "Weak Relationship",
          group: "Chen Notation",
          preview: `<polygon points="30,7 53,19 30,31 7,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="30,11 46,19 30,27 14,19" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 150, 75, "Identifies", "weak-rel", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "er-attribute",
          name: "Attribute",
          group: "Attributes",
          preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 110, 44, "email", "ellipse", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        },
        {
          id: "er-key-attr",
          name: "Key Attribute (PK)",
          group: "Attributes",
          preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="18" y1="23" x2="42" y2="23" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 120, 46, "id (PK)", "ellipse", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        },
        {
          id: "er-multi-attr",
          name: "Multivalued Attribute",
          group: "Attributes",
          preview: `<ellipse cx="30" cy="19" rx="23" ry="12" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><ellipse cx="30" cy="19" rx="18" ry="8" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 120, 50, "phone_numbers", "multivalued-attr", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        },
        {
          id: "er-crows-table",
          name: "Crow's Foot Entity Table",
          group: "Crow's Foot Notation",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 210, "Customer\nid | uuid | PK\nfirst_name | text\nlast_name | text\nemail | text | UNIQUE", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "er-crows-line-1m",
          name: "1-to-Many Relationship",
          group: "Crow's Foot Notation",
          preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="18" y1="13" x2="18" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "bar",
            h2: "crow",
            label: "places",
            mid: 0.5
          })
        },
        {
          id: "er-derived-attr",
          name: "Derived Attribute",
          group: "Attributes",
          preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/>`,
          create: (x, y) => createBox(x, y, 110, 44, "age (calc)", "ellipse", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            dash: "dashed",
            fs: 11
          })
        },
        {
          id: "er-assoc-entity",
          name: "Associative Entity",
          group: "Chen Notation",
          preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><polygon points="30,11 48,19 30,27 12,19" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 150, 70, "ORDER_ITEM\n(quantity, price)", "associative-entity", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "er-crows-line-11",
          name: "1-to-1 Relationship",
          group: "Crow's Foot Notation",
          preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="18" y1="13" x2="18" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "bar",
            h2: "bar",
            label: "1 : 1",
            mid: 0.5
          })
        },
        {
          id: "er-crows-line-mm",
          name: "Many-to-Many Relationship",
          group: "Crow's Foot Notation",
          preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><path d="M20 13l-8 6 8 6M20 19l-8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "crow",
            h2: "crow",
            label: "M : N",
            mid: 0.5
          })
        },
        {
          id: "er-composite-attr",
          name: "Composite Attribute",
          group: "Attributes",
          preview: `<ellipse cx="30" cy="19" rx="22" ry="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="22" y1="23" x2="16" y2="29" stroke="#1a1a1a" stroke-width="1.2"/><line x1="38" y1="23" x2="44" y2="29" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 120, 48, "Address\n(street, city, zip)", "ellipse", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        },
        {
          id: "er-cardinality-01",
          name: "Zero-or-One Relationship",
          group: "Crow's Foot Notation",
          preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="20" cy="19" r="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "circle",
            h2: "bar",
            label: "0..1",
            mid: 0.5
          })
        },
        {
          id: "er-cardinality-0m",
          name: "Zero-or-Many Relationship",
          group: "Crow's Foot Notation",
          preview: `<line x1="12" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="20" cy="19" r="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "circle",
            h2: "crow",
            label: "0..N",
            mid: 0.5
          })
        },
        {
          id: "er-isa",
          name: "Generalization (IS-A)",
          group: "Chen Notation",
          preview: `<polygon points="30,9 48,29 12,29" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="30" y="25" font-size="7" font-weight="700" text-anchor="middle" fill="#1a1a1a">IS-A</text>`,
          create: (x, y) => createBox(x, y, 70, 60, "IS-A", "isa-tri", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        }
      ]
    },
    // 5. Timeline
    timeline: {
      id: "timeline",
      name: "Timeline",
      description: "Roadmaps, release schedules, phase bars, and milestone tracking",
      templateKey: "Timeline",
      components: [
        {
          id: "time-milestone",
          name: "Milestone Checkpoint",
          group: "Milestones & Events",
          preview: `<polygon points="30,8 48,19 30,30 12,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 140, 70, "Milestone M1\nBeta Release\n2026-Q1", "milestone", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "time-phase",
          name: "Phase / Interval Bar",
          group: "Phases & Duration",
          preview: `<rect x="6" y="10" width="48" height="18" rx="9" fill="rgba(26,26,26,0.06)" stroke="#1a1a1a" stroke-width="1.2"/><text x="14" y="22" font-size="7" fill="#1a1a1a">Phase</text>`,
          create: (x, y) => createBox(x, y, 220, 50, "Phase 1: Architecture & Design\nDuration: 3 Weeks", "phase", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.04)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "time-event-pin",
          name: "Event Pin Marker",
          group: "Milestones & Events",
          preview: `<circle cx="30" cy="14" r="5" fill="#1a1a1a"/><line x1="30" y1="19" x2="30" y2="30" stroke="#1a1a1a" stroke-width="1.5"/>`,
          create: (x, y) => createBox(x, y, 120, 60, "Security Audit\nApproved", "event-pin", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "time-date-marker",
          name: "Date Line (Today)",
          group: "Markers",
          preview: `<line x1="30" y1="6" x2="30" y2="32" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="18" y="6" width="24" height="10" rx="2" fill="#1a1a1a"/><text x="30" y="13" font-size="6" fill="#ffffff" text-anchor="middle">TODAY</text>`,
          create: (x, y) => createBox(x, y, 80, 200, "TODAY", "date-line", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "time-track",
          name: "Timeline Swimlane Track",
          group: "Tracks & Organization",
          preview: `<rect x="6" y="8" width="48" height="22" rx="3" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 3"/><rect x="6" y="8" width="16" height="22" fill="#1a1a1a" fill-opacity="0.06"/>`,
          create: (x, y) => createZone(x, y, 640, 100, "Backend Stream \xB7 API & Services")
        },
        {
          id: "time-callout",
          name: "Callout Note",
          group: "Annotations",
          preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M22 28l4 4 2-4" fill="#ffffff" stroke="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 150, 60, "Note / Dependency\nRequires approval", "callout", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "time-progress",
          name: "Progress Status Bar",
          group: "Phases & Duration",
          preview: `<rect x="6" y="11" width="48" height="16" rx="8" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="13" width="32" height="12" rx="6" fill="#1a1a1a" fill-opacity="0.15"/>`,
          create: (x, y) => createBox(x, y, 220, 44, "API Integration (75%)\nIn QA Testing", "progress-bar", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "time-version-pill",
          name: "Version Release Pill",
          group: "Milestones & Events",
          preview: `<rect x="8" y="12" width="44" height="14" rx="7" fill="rgba(26,26,26,0.06)" stroke="#1a1a1a" stroke-width="1.2"/><text x="30" y="22" font-size="7" font-weight="700" text-anchor="middle" fill="#1a1a1a">v2.4.0</text>`,
          create: (x, y) => createBox(x, y, 130, 36, "v2.4.0 RELEASE", "round", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.04)",
            tc: "#1a1a1a",
            fs: 11
          })
        },
        {
          id: "time-blocker",
          name: "Blocker / Risk Flag",
          group: "Annotations",
          preview: `<rect x="8" y="8" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M14 13h10l-2 4 2 4h-10v5" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 140, 56, "BLOCKER: API Quota\nAwaiting approval", "callout", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 10
          })
        },
        {
          id: "time-quarter",
          name: "Quarter Container Zone",
          group: "Tracks & Organization",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="rgba(26,26,26,0.02)" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><text x="12" y="16" font-size="7" font-weight="700" fill="#1a1a1a">Q1 2026</text>`,
          create: (x, y) => createZone(x, y, 380, 240, "Q1 2026 \xB7 Foundation & Alpha")
        },
        {
          id: "time-sprint",
          name: "Agile Sprint Bar",
          group: "Phases & Duration",
          preview: `<rect x="6" y="10" width="48" height="18" rx="4" fill="rgba(26,26,26,0.06)" stroke="#1a1a1a" stroke-width="1.2"/><text x="12" y="22" font-size="7" font-weight="600" fill="#1a1a1a">Sprint 24</text>`,
          create: (x, y) => createBox(x, y, 180, 48, "Sprint 42 (2 Weeks)\nAuth & Onboarding", "round", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.04)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "time-release-gate",
          name: "Go / No-Go Decision Gate",
          group: "Milestones & Events",
          preview: `<polygon points="30,8 50,19 30,30 10,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="19" r="3.5" fill="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 150, 80, "Release Gate G2\nGo / No-Go Decision", "diamond", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        }
      ]
    },
    // 6. High-Level
    "high-level": {
      id: "high-level",
      name: "High-Level",
      description: "Executive architecture, system stacks, and end-to-end data flow",
      templateKey: "High-Level",
      components: [
        {
          id: "hl-client",
          name: "Client / Source Feed",
          group: "Clients & Ingress",
          preview: `<rect x="8" y="7" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M22 31h16M30 27v4" stroke="#1a1a1a" stroke-width="1.4" stroke-linecap="round"/>`,
          create: (x, y) => createBox(x, y, 170, 70, "Data Sources\nCensus \xB7 Survey \xB7 APIs", "client", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-person",
          name: "User / Actor",
          group: "Clients & Ingress",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="14" r="4.5" fill="#1a1a1a"/><path d="M22 26c0-4 4-6 8-6s8 2 8 6" fill="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 170, 80, "Banking Customer\n[User / Actor]", "c4-person", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-gateway",
          name: "API Gateway / Ingress",
          group: "Clients & Ingress",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M13 16h6m-2-2l2 2-2 2" stroke="#1a1a1a" stroke-width="1.1" stroke-linecap="round"/><line x1="13" y1="13" x2="13" y2="19" stroke="#1a1a1a" stroke-width="1.1"/>`,
          create: (x, y) => createBox(x, y, 180, 64, "API Gateway\nIngress Router", "gateway-box", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-etl",
          name: "Ingestion / ETL Engine",
          group: "Pipelines & Compute",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><polygon points="12,12 20,12 17,16 17,20 15,19 15,16" fill="none" stroke="#1a1a1a" stroke-width="0.9" stroke-linejoin="round"/>`,
          create: (x, y) => createBox(x, y, 180, 64, "Apache NiFi\nIngestion pipeline", "etl-box", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-service",
          name: "Compute / Service Core",
          group: "Pipelines & Compute",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="3" fill="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 180, 64, "dbt Core\nModels & transformations", "service-box", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-queue",
          name: "Event Broker / Queue",
          group: "Pipelines & Compute",
          preview: `<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="22" y1="9" x2="22" y2="29" stroke="#1a1a1a" stroke-width="1"/><line x1="30" y1="9" x2="30" y2="29" stroke="#1a1a1a" stroke-width="1"/><line x1="38" y1="9" x2="38" y2="29" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createBox(x, y, 180, 64, "Event Broker\nReal-time stream queue", "queue", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-storage",
          name: "Object Storage Lake",
          group: "Storage & Query",
          preview: `<rect x="6" y="7" width="48" height="8" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M8 15h44v14a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 190, 64, "MinIO Object Lake\nRaw storage bucket", "storage", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-db",
          name: "Database / SQL Engine",
          group: "Storage & Query",
          preview: `<ellipse cx="30" cy="11" rx="18" ry="4.5" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M12 11v16a18 4.5 0 0 0 36 0v-16" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 190, 68, "Trino Query Engine\nDistributed SQL cluster", "cyl", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-cache",
          name: "Cache / In-Memory Store",
          group: "Storage & Query",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M13 16h6M13 13h6M13 19h4" stroke="#1a1a1a" stroke-width="1" stroke-linecap="round"/>`,
          create: (x, y) => createBox(x, y, 180, 64, "Redis Cache\nIn-memory key/value", "cache-box", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-dashboard",
          name: "Analytics / BI Dashboard",
          group: "Presentation",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><circle cx="16" cy="16" r="3.5" fill="none" stroke="#1a1a1a" stroke-width="0.9"/><line x1="16" y1="16" x2="18" y2="14" stroke="#1a1a1a" stroke-width="0.9"/>`,
          create: (x, y) => createBox(x, y, 180, 64, "Apache Superset\nDashboards & reporting", "cloudwatch-box", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "hl-external",
          name: "External SaaS Platform",
          group: "Presentation",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="4 2"/><rect x="10" y="10" width="12" height="12" rx="2" fill="#1a1a1a" fill-opacity="0.08"/><path d="M14 17 a2.5 2.5 0 0 1 4 -2 a2 2 0 0 1 3 2 z" fill="none" stroke="#1a1a1a" stroke-width="0.8"/>`,
          create: (x, y) => createBox(x, y, 180, 64, "External SaaS API\nThird-party platform", "external-box", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            dash: "4 3"
          })
        },
        {
          id: "hl-boundary",
          name: "System / Stack Boundary",
          group: "Boundaries",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><text x="10" y="15" font-size="6" font-weight="600" fill="#1a1a1a">ZONE</text>`,
          create: (x, y) => createZone(x, y, 520, 260, "SYSTEM BOUNDARY \xB7 PLATFORM CORE")
        },
        {
          id: "hl-security-zone",
          name: "Security / Auth Perimeter",
          group: "Boundaries",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="4 2"/><text x="10" y="15" font-size="6" font-weight="600" fill="#1a1a1a">SEC ZONE</text>`,
          create: (x, y) => createZone(x, y, 520, 260, "SECURE PERIMETER \xB7 DMZ / AUTH", {
            stroke: "rgba(26, 26, 26, 0.25)",
            dash: "dashed"
          })
        }
      ]
    },
    // 7. Process
    process: {
      id: "process",
      name: "Process",
      description: "Process flows, swimlane handoffs, and workflow steps",
      templateKey: "Process",
      components: [
        {
          id: "proc-swimlane",
          name: "Process Swimlane",
          group: "Organization",
          preview: `<rect x="6" y="8" width="48" height="22" rx="3" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><text x="10" y="16" font-size="6" font-weight="700" fill="#1a1a1a">LANE</text>`,
          create: (x, y) => createZone(x, y, 720, 68, "TEAM / ACTOR LANE")
        },
        {
          id: "proc-step-pill",
          name: "Process Step (Pill)",
          group: "Activities",
          preview: `<rect x="8" y="9" width="44" height="20" rx="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><text x="18" y="21" font-size="7" fill="#1a1a1a">Step</text>`,
          create: (x, y) => createBox(x, y, 140, 48, "1. Process Step\nAction flow", "round", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-step-card",
          name: "Process Step (Card)",
          group: "Activities",
          preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><text x="18" y="21" font-size="7" fill="#1a1a1a">Card</text>`,
          create: (x, y) => createBox(x, y, 150, 56, "Task Activity\nOperation details", "rect", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-decision",
          name: "Decision / Gateway",
          group: "Gateways",
          preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><text x="27" y="21" font-size="7" fill="#1a1a1a">?</text>`,
          create: (x, y) => createBox(x, y, 140, 74, "Valid Order?\nCondition check", "diamond", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-parallel",
          name: "Parallel Gateway (AND)",
          group: "Gateways",
          preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M30 13v12M24 19h12" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round"/>`,
          create: (x, y) => createBox(x, y, 70, 70, "", "bpmn-gateway-and", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-exclusive",
          name: "Exclusive Gateway (XOR)",
          group: "Gateways",
          preview: `<polygon points="30,8 52,19 30,30 8,19" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><path d="M25 14l10 10M35 14l-10 10" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round"/>`,
          create: (x, y) => createBox(x, y, 70, 70, "", "bpmn-gateway-xor", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-start",
          name: "Start Event",
          group: "Events",
          preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.8"/><circle cx="30" cy="19" r="4" fill="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 54, 54, "Order\nReceived", "bpmn-start", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 10
          })
        },
        {
          id: "proc-intermediate",
          name: "Intermediate Event",
          group: "Events",
          preview: `<circle cx="30" cy="19" r="13" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="19" r="10" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 60, 60, "Catch Event\nSignal / Msg", "bpmn-intermediate", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 10
          })
        },
        {
          id: "proc-timer",
          name: "Timer Catch Event",
          group: "Events",
          preview: `<circle cx="30" cy="19" r="13" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="30" cy="19" r="10" fill="none" stroke="#1a1a1a" stroke-width="1.2"/><path d="M30 13v6l4 3" stroke="#1a1a1a" stroke-width="1.2" stroke-linecap="round"/>`,
          create: (x, y) => createBox(x, y, 60, 60, "Wait Timer\n24 Hours", "bpmn-timer", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 10
          })
        },
        {
          id: "proc-end",
          name: "End / Complete Event",
          group: "Events",
          preview: `<circle cx="30" cy="19" r="11" fill="#ffffff" stroke="#1a1a1a" stroke-width="3.2"/>`,
          create: (x, y) => createBox(x, y, 54, 54, "Order\nFulfilled", "bpmn-end", {
            stroke: "#1a1a1a",
            sw: 3.2,
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 10
          })
        },
        {
          id: "proc-sub",
          name: "Sub-Process / Handoff",
          group: "Activities",
          preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><rect x="26" y="22" width="8" height="5" rx="1" fill="none" stroke="#1a1a1a"/><line x1="30" y1="23" x2="30" y2="26" stroke="#1a1a1a"/><line x1="28" y1="24.5" x2="32" y2="24.5" stroke="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 160, 64, "Fulfill Order\n[Sub-Process]", "bpmn-sub-process", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-auto",
          name: "Automated Service Task",
          group: "Activities",
          preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="15" cy="15" r="3" fill="none" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 150, 60, "Notify Customer\nSend email / SMS", "bpmn-service-task", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-user",
          name: "User / Manual Task",
          group: "Activities",
          preview: `<rect x="8" y="9" width="44" height="20" rx="3" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="15" cy="15" r="2.5" fill="#1a1a1a"/><path d="M11 22c0-2 2-3 4-3s4 1 4 3" fill="#1a1a1a"/>`,
          create: (x, y) => createBox(x, y, 150, 60, "Review Request\nManual Approval", "bpmn-user-task", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a"
          })
        },
        {
          id: "proc-doc",
          name: "Data Artifact / Document",
          group: "Data & Artifacts",
          preview: `<path d="M14 9 h32 v14 c-8 -3, -16 3, -24 0 c-4 -1.5, -6 0, -8 0 z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => createBox(x, y, 130, 54, "Invoice [Doc]\nPDF payload", "document", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        }
      ]
    },
    // 8. Database schema
    "database-schema": {
      id: "database-schema",
      name: "Database schema",
      description: "Relational database schemas, tables, primary/foreign keys, and data types",
      templateKey: "Database schema",
      components: [
        {
          id: "db-table",
          name: "Database Table",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 230, "users\nid | uuid | PK\nusername | varchar(50) | UNIQUE\nemail | varchar(255)\npassword_hash | text\ncreated_at | timestamp", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "db-fk-table",
          name: "Table with Foreign Keys",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 230, "orders\nid | uuid | PK\nuser_id | uuid | FK\ntotal_amount | numeric(10,2)\nstatus | varchar(20)\ncreated_at | timestamp", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "db-join-table",
          name: "Join / Bridge Table",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 230, "order_items\nid | uuid | PK\norder_id | uuid | FK\nproduct_id | uuid | FK\nquantity | integer\nunit_price | numeric(10,2)", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "db-view",
          name: "SQL View",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 220, "v_active_user_orders [VIEW]\norder_id | uuid\nusername | varchar\ntotal | numeric", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a",
            dash: "dashed"
          })
        },
        {
          id: "db-rel-fk",
          name: "Foreign Key (1 to N)",
          group: "Relationships",
          preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="16" y1="13" x2="16" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><path d="M40 13l8 6-8 6M40 19l8 0" stroke="#1a1a1a" stroke-width="1.2" fill="none"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "bar",
            h2: "crow",
            label: "FK: user_id",
            mid: 0.5
          })
        },
        {
          id: "db-schema-zone",
          name: "Schema / Namespace Zone",
          group: "Boundaries",
          preview: `<rect x="6" y="6" width="48" height="26" rx="4" fill="none" stroke="#1a1a1a" stroke-width="1.2" stroke-dasharray="4 2"/><text x="10" y="14" font-size="7" fill="#1a1a1a">Schema</text>`,
          create: (x, y) => createZone(x, y, 540, 360, "public schema")
        },
        {
          id: "db-index-note",
          name: "Index / Constraint Note",
          group: "Annotations",
          preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="12" y="20" font-size="7" fill="#1a1a1a">INDEX</text>`,
          create: (x, y) => createBox(x, y, 180, 60, "INDEX idx_users_email\nCREATE UNIQUE INDEX ON users(email)", "callout", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        },
        {
          id: "db-mat-view",
          name: "Materialized View",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 230, "mv_monthly_sales [MAT VIEW]\nyear_month | varchar(7)\ntotal_sales | numeric(12,2)\nrefreshed_at | timestamp", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "db-audit-table",
          name: "Audit Log Table",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 230, "audit_logs [APPEND ONLY]\nid | bigint | PK\nevent_type | varchar(50)\nactor_id | uuid\npayload | jsonb\nrecorded_at | timestamp", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "db-rel-11",
          name: "1-to-1 Unique FK",
          group: "Relationships",
          preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><line x1="16" y1="13" x2="16" y2="25" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "bar",
            h2: "bar",
            label: "1 : 1 UNIQUE FK",
            mid: 0.5
          })
        },
        {
          id: "db-enum-table",
          name: "Enum / Reference Lookup",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 210, "enum_order_status\ncode | varchar(20) | PK\nlabel | varchar(50)\nis_active | boolean", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "db-partitioned-table",
          name: "Partitioned Parent Table",
          group: "Tables",
          preview: `<rect x="8" y="7" width="44" height="24" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><rect x="8" y="7" width="44" height="8" fill="rgba(26,26,26,0.08)"/><line x1="8" y1="15" x2="52" y2="15" stroke="#1a1a1a" stroke-width="1"/>`,
          create: (x, y) => createTable(x, y, 240, "events [PARTITION BY RANGE]\nevent_id | uuid | PK\ncreated_at | timestamp | PK\npayload | jsonb", {
            stroke: "#1a1a1a",
            fill: "rgba(26, 26, 26, 0.08)",
            tc: "#1a1a1a"
          })
        },
        {
          id: "db-rel-01",
          name: "Zero-to-One Optional FK",
          group: "Relationships",
          preview: `<line x1="10" y1="19" x2="48" y2="19" stroke="#1a1a1a" stroke-width="1.2"/><circle cx="16" cy="19" r="4" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><line x1="42" y1="13" x2="42" y2="25" stroke="#1a1a1a" stroke-width="1.2"/>`,
          create: (x, y) => ({
            t: "line",
            id: nid(),
            route: "elbow",
            p: [[x, y], [x + 180, y]],
            stroke: "#1a1a1a",
            sw: 1.2,
            h1: "circle",
            h2: "bar",
            label: "0..1 optional FK",
            mid: 0.5
          })
        },
        {
          id: "db-trigger-note",
          name: "Trigger / Stored Proc",
          group: "Annotations",
          preview: `<rect x="8" y="8" width="44" height="20" rx="2" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/><text x="11" y="20" font-size="6" fill="#1a1a1a">TRIGGER</text>`,
          create: (x, y) => createBox(x, y, 200, 60, "TRIGGER trg_update_timestamp\nBEFORE UPDATE ON users\nEXECUTE FUNCTION update_ts()", "callout", {
            stroke: "#1a1a1a",
            fill: "#ffffff",
            tc: "#1a1a1a",
            fs: 11
          })
        }
      ]
    }
  };

  // js/templates.js
  var B = (x, y, w, h, text, shape = "rect", o = {}) => ({
    t: "box",
    id: nid(),
    shape,
    x,
    y,
    w,
    h,
    text,
    fill: K.white,
    stroke: K.ink,
    sw: 1.2,
    fs: 12,
    tc: K.ink,
    dash: "",
    ...o
  });
  var getCenter = (obj) => {
    if (!obj) return [0, 0];
    if (Array.isArray(obj)) return obj;
    const w = obj.w || (obj.t === "table" ? 220 : 140);
    const h = obj.h || (obj.t === "table" ? 120 : 60);
    return [obj.x + w / 2, obj.y + h / 2];
  };
  var L = (a, b, o = {}) => {
    const isObjA = a && typeof a === "object" && a.id;
    const isObjB = b && typeof b === "object" && b.id;
    const pA = getCenter(a);
    const pB = getCenter(b);
    return {
      t: "line",
      id: nid(),
      route: o.route || "step",
      a: isObjA ? a.id : null,
      b: isObjB ? b.id : null,
      p: o.p || [pA, pB],
      stroke: o.stroke || "#1f3a5f",
      sw: o.sw || 1.2,
      dash: o.dash || "",
      h1: o.h1 || "none",
      h2: o.h2 || "arrow",
      label: o.label || "",
      mid: o.mid == null ? 0.5 : o.mid,
      ...o
    };
  };
  var TB = (x, y, w, text, o = {}) => ({
    t: "table",
    id: nid(),
    x,
    y,
    w,
    text,
    fill: "rgba(26,26,26,0.03)",
    stroke: K.ink,
    sw: 1.2,
    fs: 12,
    tc: K.ink,
    dash: "",
    ...o
  });
  var LIFE = (x, y, name, h = 300, o = {}) => ({
    t: "life",
    id: nid(),
    x,
    y,
    w: 140,
    h,
    text: name,
    fill: K.white,
    stroke: K.ink,
    sw: 1.2,
    fs: 12,
    tc: K.ink,
    ...o
  });
  var ZN = (x, y, w, h, text, o = {}) => ({
    t: "box",
    id: nid(),
    shape: "zone",
    x,
    y,
    w,
    h,
    text,
    fill: "rgba(26,26,26,0.02)",
    stroke: "rgba(26,26,26,0.12)",
    sw: 0.8,
    fs: 10,
    tc: "rgba(26,26,26,0.45)",
    dash: "dashed",
    ...o
  });
  var HEADER = (eyebrow, title) => [
    {
      t: "text",
      id: nid(),
      x: 30,
      y: 35,
      text: eyebrow,
      mono: true,
      fs: 10,
      bold: true,
      tc: "#5a5a5a"
    },
    {
      t: "text",
      id: nid(),
      x: 30,
      y: 65,
      text: title,
      serif: true,
      fs: 24,
      bold: false,
      tc: "#1a1a1a"
    }
  ];
  var LEG = (x, y, items) => ({
    t: "legend",
    id: nid(),
    x,
    y,
    items
  });
  var TEMPLATES = {
    // 1. Architecture: React Frontend + 4-Lambda AI Chatbot (Okta auth, single VPC)
    Architecture() {
      const hdr = HEADER("ARCHITECTURE \xB7 DIAGRAM DESIGN", "React Frontend + 4-Lambda AI Chatbot (Okta auth, single VPC)");
      const vpc = ZN(700, 140, 480, 430, "VPC \xB7 PRIVATE SUBNET");
      const user = B(30, 330, 110, 64, "User\n(Browser)", "client", {
        stroke: "#5a5a5a",
        fill: "rgba(90,90,90,0.08)"
      });
      const okta = B(380, 130, 160, 64, "Okta\nIdentity provider (OIDC)", "rect", {
        stroke: "#5a5a5a",
        fill: "rgba(26,26,26,0.03)"
      });
      const cloudfront = B(220, 330, 160, 64, "Amazon CloudFront\nCDN", "round", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const s3 = B(220, 470, 160, 64, "Amazon S3\nReact build (static)", "storage", {
        stroke: "#5a5a5a",
        fill: "rgba(26,26,26,0.04)"
      });
      const apiGateway = B(460, 330, 160, 64, "API Gateway\nREST / WebSocket", "gateway-box", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const authorizer = B(730, 330, 170, 64, "Lambda Authorizer\nValidates Okta JWT", "lambda-box", {
        stroke: "#c8102e",
        fill: "rgba(200,16,46,0.08)",
        tc: "#c8102e",
        sw: 1.4
      });
      const chatLambda = B(980, 180, 170, 64, "Chat Handler\nAWS Lambda", "lambda-box", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const sessionLambda = B(980, 270, 170, 64, "Session Manager\nAWS Lambda", "lambda-box", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const historyLambda = B(980, 390, 170, 64, "History Retrieval\nAWS Lambda", "lambda-box", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const feedbackLambda = B(980, 480, 170, 64, "Feedback / Analytics\nAWS Lambda", "lambda-box", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const bedrock = B(1230, 180, 160, 64, "Bedrock AgentCore\nOrchestration & LLM", "agentcore-box", {
        stroke: "#5a5a5a",
        fill: "rgba(26,26,26,0.03)"
      });
      const dynamodb = B(1230, 340, 160, 70, "DynamoDB\nSessions & history", "cyl", {
        stroke: "#5a5a5a",
        fill: "rgba(26,26,26,0.04)"
      });
      const leg = LEG(30, 600, [
        ["#c8102e", "Focal \u2014 Lambda Authorizer"],
        ["#1f3a5f", "HTTP / OIDC / API call"],
        ["#5a5a5a", "Internal AWS call"]
      ]);
      return [
        ...hdr,
        vpc,
        user,
        okta,
        cloudfront,
        s3,
        apiGateway,
        authorizer,
        chatLambda,
        sessionLambda,
        historyLambda,
        feedbackLambda,
        bedrock,
        dynamodb,
        leg,
        // User & CloudFront & S3
        L(user, cloudfront, { p: [[140, 362], [220, 362]], stroke: "#1f3a5f", label: "loads app" }),
        L(cloudfront, s3, { p: [[300, 394], [300, 470]], stroke: "#5a5a5a", dash: "4 3", label: "serves build" }),
        // Auth flow: User to Okta (routes up from user top at x=85 and turns into Okta left)
        L(user, okta, { p: [[85, 330], [85, 162], [380, 162]], aPort: "top", bPort: "left", stroke: "#1f3a5f", label: "OIDC login", route: "elbow" }),
        // Okta to Authorizer (routes horizontally along y=162 to x=815 and turns down into Authorizer top)
        L(okta, authorizer, { p: [[540, 162], [815, 162], [815, 330]], aPort: "right", bPort: "top", stroke: "#1f3a5f", label: "validate JWT (JWKS)", route: "elbow" }),
        // API call & authorize
        L(cloudfront, apiGateway, { p: [[380, 362], [460, 362]], stroke: "#1f3a5f", label: "fetch /chat" }),
        L(apiGateway, authorizer, { p: [[620, 362], [730, 362]], stroke: "#1f3a5f", label: "authorize request", sw: 1.4 }),
        // Authorizer fan-out to 4 Lambdas with distinct non-overlapping corridors
        L(authorizer, chatLambda, { p: [[900, 344], [940, 344], [940, 212], [980, 212]], stroke: "#5a5a5a", dash: "4 3", label: "authorized route \xD74", route: "elbow" }),
        L(authorizer, sessionLambda, { p: [[900, 356], [952, 356], [952, 302], [980, 302]], stroke: "#5a5a5a", dash: "4 3", route: "elbow" }),
        L(authorizer, historyLambda, { p: [[900, 368], [964, 368], [964, 422], [980, 422]], stroke: "#5a5a5a", dash: "4 3", route: "elbow" }),
        L(authorizer, feedbackLambda, { p: [[900, 380], [968, 380], [968, 512], [980, 512]], stroke: "#5a5a5a", dash: "4 3", route: "elbow" }),
        // Lambdas to Backends
        L(chatLambda, bedrock, { p: [[1150, 212], [1230, 212]], stroke: "#1f3a5f", label: "invoke model", sw: 1.4 }),
        L(sessionLambda, dynamodb, { p: [[1150, 302], [1190, 302], [1190, 355], [1230, 355]], stroke: "#5a5a5a", label: "read / write history", route: "elbow" }),
        L(historyLambda, dynamodb, { p: [[1150, 422], [1202, 422], [1202, 375], [1230, 375]], stroke: "#5a5a5a", route: "elbow" }),
        L(feedbackLambda, dynamodb, { p: [[1150, 512], [1214, 512], [1214, 398], [1230, 398]], stroke: "#5a5a5a", route: "elbow" })
      ];
    },
    // 2. Flowchart: Should you write this as a skill?
    Flowchart() {
      const hdr = HEADER("FLOWCHART \xB7 DIAGRAM DESIGN", "Should you write this as a skill?");
      const start = B(50, 140, 140, 54, "New workflow\nTask identified", "round", {
        stroke: "#10b981",
        fill: "rgba(16,185,129,0.06)"
      });
      const step1 = B(240, 137, 160, 60, "Do it manually once\nValidate the steps", "rect", {
        stroke: "#2d3142"
      });
      const dec1 = B(450, 122, 160, 90, "Will you repeat\nit >3 times?", "diamond", {
        stroke: "#f59e0b",
        fill: "rgba(245,158,11,0.06)"
      });
      const branch1 = B(450, 260, 160, 54, "One-off\nKeep manual", "round", {
        stroke: "#64748b",
        fill: "#f8fafc"
      });
      const dec2 = B(670, 122, 160, 90, "Reusable across\nprojects?", "diamond", {
        stroke: "#f59e0b",
        fill: "rgba(245,158,11,0.06)"
      });
      const branch2 = B(670, 260, 160, 54, "Project note\nProject-scoped", "round", {
        stroke: "#64748b",
        fill: "#f8fafc"
      });
      const focalTerminal = B(890, 137, 160, 60, "Write a skill\nReusable + assets", "round", {
        stroke: "#c8102e",
        fill: "rgba(200,16,46,0.08)",
        tc: "#c8102e"
      });
      const leg = LEG(50, 360, [
        ["#10b981", "Trigger"],
        ["#2d3142", "Step"],
        ["#f59e0b", "Decision"],
        ["#c8102e", "Target skill (Focal)"]
      ]);
      return [
        ...hdr,
        start,
        step1,
        dec1,
        branch1,
        dec2,
        branch2,
        focalTerminal,
        leg,
        L(start, step1, { stroke: "#2d3142" }),
        L(step1, dec1, { stroke: "#2d3142" }),
        L(dec1, branch1, { stroke: "#64748b", label: "NO" }),
        L(dec1, dec2, { stroke: "#2d3142", label: "YES" }),
        L(dec2, branch2, { stroke: "#64748b", label: "NO" }),
        L(dec2, focalTerminal, { stroke: "#c8102e", label: "YES", sw: 1.5 })
      ];
    },
    // 3. Sequence: Article request, cold cache
    Sequence() {
      const hdr = HEADER("SEQUENCE \xB7 DIAGRAM DESIGN", "Article request, cold cache");
      const reader = LIFE(70, 120, "Reader\n(Browser)", 280, { stroke: "#2d3142" });
      const cloudflare = LIFE(310, 120, "Cloudflare\n(Pages \xB7 cache)", 280, { stroke: "#4f5d75" });
      const astro = LIFE(550, 120, "Astro Origin\n(SSR + MDX)", 280, {
        stroke: "#c8102e",
        fill: "rgba(200,16,46,0.08)"
      });
      const analytics = LIFE(790, 120, "Analytics\n(Beacon \xB7 async)", 280, { stroke: "#64748b" });
      const leg = LEG(70, 440, [
        ["#c8102e", "Focal origin"],
        ["#2d3142", "Synchronous message"],
        ["#64748b", "Return / Beacon"]
      ]);
      return [
        ...hdr,
        reader,
        cloudflare,
        astro,
        analytics,
        leg,
        L([140, 180], [380, 180], { stroke: "#2d3142", route: "straight", label: "GET /articles/slug" }),
        L([380, 220], [620, 220], { stroke: "#c8102e", route: "straight", label: "Cache miss \xB7 forward origin", sw: 1.5 }),
        L([620, 260], [380, 260], { stroke: "#4f5d75", route: "straight", label: "200 \xB7 HTML + max-age", dash: "dashed", h2: "open" }),
        L([380, 300], [140, 300], { stroke: "#4f5d75", route: "straight", label: "200 \xB7 Edge-cached HTML", dash: "dashed", h2: "open" }),
        L([140, 340], [860, 340], { stroke: "#64748b", route: "straight", label: "POST /beacon (pageview)", h2: "open" })
      ];
    },
    // 4. ER / data model: Content platform · data model
    "ER / data model"() {
      const hdr = HEADER("ER / DATA MODEL \xB7 DIAGRAM DESIGN", "Content platform \xB7 data model");
      const author = TB(50, 140, 220, "Author\n# id | uuid | PK\nhandle | text | UQ\nname | text\nbio | text\nsite_url | text", {
        stroke: "#2d3142"
      });
      const article = TB(340, 110, 250, "Article [AGGREGATE ROOT]\n# id | uuid | PK\ntitle | text\nslug | text | UQ\nbody_mdx | text\npublished_at | timestamptz\n-> author_id | uuid | FK\nstatus | text", {
        stroke: "#c8102e",
        fill: "rgba(200,16,46,0.08)"
      });
      const tag = TB(670, 140, 210, "Tag\n# id | uuid | PK\nslug | text | UQ\nname | text\ndescription | text", {
        stroke: "#2d3142"
      });
      const articleTag = TB(500, 340, 220, "ArticleTag [JOIN]\n-> article_id | uuid | FK\n-> tag_id | uuid | FK", {
        stroke: "#4f5d75",
        fill: "rgba(79,93,117,0.06)"
      });
      const leg = LEG(50, 450, [
        ["#c8102e", "Aggregate root (Focal)"],
        ["#2d3142", "Entity table"],
        ["#4f5d75", "Join relation"]
      ]);
      return [
        ...hdr,
        author,
        article,
        tag,
        articleTag,
        leg,
        L(author, article, { stroke: "#2d3142", h1: "bar", h2: "crow", label: "WRITES (1:N)" }),
        L(article, articleTag, { stroke: "#c8102e", h1: "bar", h2: "crow", label: "TAGGED (1:N)" }),
        L(tag, articleTag, { stroke: "#2d3142", h1: "bar", h2: "crow", label: "1:N" })
      ];
    },
    // 5. Timeline: Product launch · fourteen months
    Timeline() {
      const hdr = HEADER("TIMELINE \xB7 DIAGRAM DESIGN", "Product launch \xB7 fourteen months");
      const feb = B(80, 135, 140, 54, "FEB 2025\nFirst post", "milestone", {
        stroke: "#4f5d75"
      });
      const apr = B(260, 255, 140, 54, "APR 2025\nDesign v1", "round", {
        stroke: "#4f5d75"
      });
      const sep = B(440, 130, 150, 60, "SEP 2025\nDesign v2\nTypography pass", "round", {
        stroke: "#2d3142"
      });
      const jan = B(630, 255, 150, 60, "JAN 2026\nDesign v3\nComplexity budget", "round", {
        stroke: "#2d3142"
      });
      const now = B(810, 125, 170, 65, "APR 2026 \xB7 NOW\nSchematic skill\n42 diagram types", "round", {
        stroke: "#c8102e",
        fill: "rgba(200,16,46,0.08)",
        tc: "#c8102e"
      });
      const leg = LEG(80, 360, [
        ["#c8102e", "Current launch \xB7 NOW (Focal)"],
        ["#2d3142", "Major release"],
        ["#4f5d75", "Iterative milestone"]
      ]);
      return [
        ...hdr,
        feb,
        apr,
        sep,
        jan,
        now,
        leg,
        // Main chronological backbone axis
        L([60, 215], [990, 215], { stroke: "#2d3142", route: "straight", h2: "none", sw: 1.5 }),
        // Connector pins from milestones to axis
        L([150, 189], [150, 215], { stroke: "#4f5d75", route: "straight", h2: "none" }),
        L([330, 255], [330, 215], { stroke: "#4f5d75", route: "straight", h2: "none" }),
        L([515, 190], [515, 215], { stroke: "#2d3142", route: "straight", h2: "none" }),
        L([705, 255], [705, 215], { stroke: "#2d3142", route: "straight", h2: "none" }),
        L([895, 190], [895, 215], { stroke: "#c8102e", route: "straight", h2: "none", sw: 1.5 })
      ];
    },
    // 6. High-Level: End-to-end stack (Differentiated purely by shapes and vector icons)
    "High-Level"() {
      const hdr = HEADER("ARCHITECTURE \xB7 DIAGRAM DESIGN", "High-level architecture \xB7 End-to-end stack");
      const z1 = ZN(40, 110, 220, 230, "DATA SOURCES & INGESTION");
      const z2 = ZN(290, 110, 260, 230, "STORAGE & PLATFORM");
      const z3 = ZN(580, 110, 340, 230, "TRANSFORMATION & ANALYSIS");
      const zBottom = ZN(40, 360, 880, 46, "ORCHESTRATION & METADATA \xB7 APACHE AIRFLOW");
      const sources = B(60, 140, 180, 56, "Data Sources\nCensus \xB7 Survey \xB7 APIs", "client", {
        stroke: "#1f3a5f",
        fill: "#ffffff",
        tc: "#1a1a1a"
      });
      const nifi = B(60, 230, 180, 56, "Apache NiFi\nIngestion pipeline", "etl-box", {
        stroke: "#1f3a5f",
        fill: "#ffffff",
        tc: "#1a1a1a"
      });
      const minio = B(315, 140, 210, 58, "MinIO Object Lake\nRaw storage bucket", "storage", {
        stroke: "#1f3a5f",
        fill: "#ffffff",
        tc: "#1a1a1a"
      });
      const trino = B(315, 230, 210, 58, "Trino Query Engine\nDistributed SQL cluster", "cyl", {
        stroke: "#1f3a5f",
        fill: "#ffffff",
        tc: "#1a1a1a"
      });
      const dbt = B(610, 140, 180, 56, "dbt Core\nModels & transformations", "service-box", {
        stroke: "#1f3a5f",
        fill: "#ffffff",
        tc: "#1a1a1a"
      });
      const superset = B(610, 230, 180, 56, "Apache Superset\nDashboards & reporting", "cloudwatch-box", {
        stroke: "#1f3a5f",
        fill: "#ffffff",
        tc: "#1a1a1a"
      });
      return [
        ...hdr,
        z1,
        z2,
        z3,
        zBottom,
        sources,
        nifi,
        minio,
        trino,
        dbt,
        superset,
        L(sources, nifi, { stroke: "#1f3a5f", label: "poll / stream" }),
        L(nifi, minio, { stroke: "#1f3a5f", label: "write parquet" }),
        L(minio, trino, { stroke: "#1f3a5f", label: "read raw" }),
        L(trino, dbt, { stroke: "#1f3a5f", label: "execute SQL", sw: 1.4 }),
        L(dbt, superset, { stroke: "#1f3a5f", label: "query views" })
      ];
    },
    // 7. Process: Order fulfillment across four teams
    Process() {
      const hdr = HEADER("PROCESS \xB7 DIAGRAM DESIGN", "Order fulfillment across four teams");
      const customerLane = ZN(40, 115, 920, 64, "CUSTOMER");
      const supportLane = ZN(40, 187, 920, 64, "SUPPORT");
      const warehouseLane = ZN(40, 259, 920, 64, "WAREHOUSE");
      const financeLane = ZN(40, 331, 920, 64, "FINANCE");
      const s1 = B(140, 123, 130, 48, "1. Place Order\nCheckout flow", "round", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const s2 = B(300, 195, 130, 48, "2. Verify Order\nFraud & address", "round", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const s3 = B(460, 267, 140, 48, "3. Allocate & Pick\nStock reserved", "round", {
        stroke: "#c8102e",
        fill: "rgba(200,16,46,0.08)",
        tc: "#c8102e"
      });
      const s4 = B(630, 267, 130, 48, "4. Pack & Ship\nTracking issued", "round", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      const s5 = B(790, 339, 130, 48, "5. Close Invoice\nLedger booked", "round", {
        stroke: "#1a1a1a",
        fill: "#ffffff"
      });
      return [
        ...hdr,
        customerLane,
        supportLane,
        warehouseLane,
        financeLane,
        s1,
        s2,
        s3,
        s4,
        s5,
        L(s1, s2, { stroke: "#1a1a1a" }),
        L(s2, s3, { stroke: "#c8102e", sw: 1.4 }),
        L(s3, s4, { stroke: "#c8102e", sw: 1.4 }),
        L(s4, s5, { stroke: "#1a1a1a" })
      ];
    },
    // 8. Database schema: Commerce schema · public + billing
    "Database schema"() {
      const hdr = HEADER("DATABASE SCHEMA \xB7 DIAGRAM DESIGN", "Commerce schema \xB7 public + billing");
      const billingZone = ZN(690, 245, 260, 175, "BILLING SCHEMA");
      const customers = TB(40, 110, 220, "public.customers [TABLE]\nid | uuid | PK\nemail | text | UQ\ncreated_at | timestamptz", {
        stroke: "#2d3142"
      });
      const orders = TB(350, 110, 240, "public.orders [TABLE]\nid | uuid | PK\ncustomer_id | uuid | FK\nstatus | text\ntotal | numeric(12,2)\nplaced_at | timestamptz", {
        stroke: "#2d3142"
      });
      const products = TB(700, 110, 240, "public.products [TABLE]\nid | uuid | PK\nsku | text | UQ\nname | text\nprice | numeric(12,2)", {
        stroke: "#2d3142"
      });
      const orderItems = TB(350, 275, 240, "public.order_items [TABLE]\nid | uuid | PK\norder_id | uuid | FK\nproduct_id | uuid | FK\nqty | integer\nunit_price | numeric(12,2)", {
        stroke: "#c8102e",
        fill: "rgba(200,16,46,0.08)"
      });
      const invoices = TB(710, 275, 220, "billing.invoices [TABLE]\nid | uuid | PK\norder_id | uuid | FK\nissued_at | timestamptz", {
        stroke: "#4f5d75"
      });
      const leg = LEG(40, 460, [
        ["#c8102e", "Focal table (CASCADE delete)"],
        ["#2d3142", "Public commerce table"],
        ["#4f5d75", "Billing domain table"]
      ]);
      return [
        ...hdr,
        billingZone,
        customers,
        orders,
        products,
        orderItems,
        invoices,
        leg,
        L(orders, customers, { stroke: "#4f5d75", h1: "bar", h2: "crow", label: "FK (RESTRICT)" }),
        L(orderItems, orders, { stroke: "#c8102e", h1: "bar", h2: "crow", label: "FK (CASCADE)", sw: 1.5 }),
        L(orderItems, products, { stroke: "#4f5d75", h1: "bar", h2: "crow", label: "FK (RESTRICT)" }),
        L(invoices, orders, { stroke: "#4f5d75", h1: "bar", h2: "crow", label: "FK (RESTRICT)" })
      ];
    }
  };

  // js/palette.js
  var searchQuery = "";
  function initPalette() {
    const typeSelect = document.getElementById("diagram-type-select");
    const providerSelect = document.getElementById("cloud-provider-select");
    const searchInput = document.getElementById("palette-search-input");
    if (typeSelect) {
      typeSelect.innerHTML = "";
      Object.values(DIAGRAM_TYPES).forEach((dtype) => {
        const opt = document.createElement("option");
        opt.value = dtype.id;
        opt.textContent = dtype.name;
        if (dtype.id === state.currentDiagramType) {
          opt.selected = true;
        }
        typeSelect.appendChild(opt);
      });
      typeSelect.addEventListener("change", (e) => {
        switchDiagramType(e.target.value);
      });
    }
    if (providerSelect) {
      providerSelect.value = state.cloudProvider === "azure" ? "azure" : "aws";
      providerSelect.addEventListener("change", (e) => {
        setCloudProvider(e.target.value);
        renderPaletteItems();
        showToast(`Showing ${e.target.value.toUpperCase()} Services`);
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderPaletteItems();
      });
    }
    renderCommonTools();
    renderPaletteItems();
    on("palette", () => {
      if (providerSelect && providerSelect.value !== state.cloudProvider) {
        providerSelect.value = state.cloudProvider === "azure" ? "azure" : "aws";
      }
      renderCommonTools();
      renderPaletteItems();
    });
    on("drop-component", ({ id, x, y }) => {
      addComponentToCanvas(id, x, y);
    });
  }
  function switchDiagramType(typeId) {
    if (!DIAGRAM_TYPES[typeId]) return;
    state.currentDiagramType = typeId;
    const typeSelect = document.getElementById("diagram-type-select");
    if (typeSelect && typeSelect.value !== typeId) {
      typeSelect.value = typeId;
    }
    renderPaletteItems();
    emit("panel");
    showToast(`Switched to ${DIAGRAM_TYPES[typeId].name}`);
  }
  function renderCommonTools() {
    const container = document.getElementById("palette-common-tools");
    if (!container) return;
    container.innerHTML = "";
    COMMON_TOOLS.forEach((toolDef) => {
      const btn = document.createElement("button");
      btn.className = `tool-chip-btn ${state.currentTool === toolDef.tool ? "active" : ""}`;
      btn.title = `${toolDef.name} (${toolDef.shortcut})`;
      btn.innerHTML = `${toolDef.icon}<span>${toolDef.name}</span>`;
      btn.addEventListener("click", () => {
        setTool(toolDef.tool);
        renderCommonTools();
      });
      if (toolDef.tool === "text") {
        btn.draggable = true;
        btn.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("application/diagram-tool", "text");
          e.dataTransfer.setData("text/plain", "text");
        });
      }
      container.appendChild(btn);
    });
  }
  function renderPaletteItems() {
    const container = document.getElementById("palette-content");
    const typeBadge = document.getElementById("palette-category-badge");
    const currentDef = DIAGRAM_TYPES[state.currentDiagramType];
    if (!container || !currentDef) return;
    if (typeBadge) {
      typeBadge.textContent = currentDef.name;
    }
    container.innerHTML = "";
    const banner = document.createElement("div");
    banner.className = "palette-template-banner";
    banner.innerHTML = `
    <div class="palette-template-banner-header">
      <span>${currentDef.name} Template</span>
      <button class="btn btn-sm btn-primary" id="btn-load-type-template">Load</button>
    </div>
    <div class="palette-template-banner-text">
      ${currentDef.description}
    </div>
  `;
    banner.querySelector("#btn-load-type-template").addEventListener("click", () => {
      if (TEMPLATES[currentDef.templateKey]) {
        loadScene({
          bg: "#faf9f7",
          theme: "red-focus",
          diagramType: currentDef.id,
          els: TEMPLATES[currentDef.templateKey]()
        });
        showToast(`${currentDef.name} template loaded`);
      }
    });
    container.appendChild(banner);
    const providerCont = document.getElementById("cloud-provider-container");
    const providerDiv = document.getElementById("cloud-provider-divider");
    const isArch = state.currentDiagramType === "architecture";
    if (providerCont) providerCont.style.display = isArch ? "flex" : "none";
    if (providerDiv) providerDiv.style.display = isArch ? "block" : "none";
    let components = currentDef.components;
    if (isArch) {
      const cp = state.cloudProvider === "azure" ? "azure" : "aws";
      components = components.filter(
        (c) => c.provider === "basic" || c.provider === "both" || c.provider === "generic" || c.provider === cp || !c.provider
      );
    }
    if (searchQuery) {
      components = components.filter(
        (c) => c.name.toLowerCase().includes(searchQuery) || c.group.toLowerCase().includes(searchQuery)
      );
    }
    if (!components.length) {
      const emptyMsg = document.createElement("p");
      emptyMsg.className = "inspector-help-text";
      emptyMsg.style.textAlign = "center";
      emptyMsg.style.padding = "20px 0";
      emptyMsg.textContent = "No matching shapes found.";
      container.appendChild(emptyMsg);
      return;
    }
    const groups = {};
    components.forEach((c) => {
      if (!groups[c.group]) groups[c.group] = [];
      groups[c.group].push(c);
    });
    Object.entries(groups).forEach(([groupName, items]) => {
      const groupEl = document.createElement("div");
      groupEl.className = "palette-group";
      const titleEl = document.createElement("div");
      titleEl.className = "palette-group-title";
      titleEl.textContent = groupName;
      groupEl.appendChild(titleEl);
      const gridEl = document.createElement("div");
      gridEl.className = "palette-items-grid";
      items.forEach((comp) => {
        const card = document.createElement("div");
        card.className = "component-card";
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
        card.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("application/diagram-component", comp.id);
          e.dataTransfer.effectAllowed = "copy";
        });
        card.addEventListener("click", () => {
          const svg = document.getElementById("svg-canvas");
          const W = svg ? svg.clientWidth : 1e3;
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
  function addComponentToCanvas(componentId, x, y) {
    const currentDef = DIAGRAM_TYPES[state.currentDiagramType];
    if (!currentDef) return;
    const comp = currentDef.components.find((c) => c.id === componentId);
    if (!comp) return;
    const newEl = comp.create(x, y);
    if (newEl.shape === "zone") {
      state.scene.els.unshift(newEl);
    } else {
      state.scene.els.push(newEl);
    }
    state.selectedIds = /* @__PURE__ */ new Set([newEl.id]);
    setTool("sel");
    commit();
    renderCanvas();
    emit("panel");
    showToast(`Added ${comp.name}`);
  }

  // js/properties.js
  var esc2 = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function getActiveTheme() {
    const themeId = state.scene.theme || "spectrum-15";
    return COLOR_THEMES.find((t) => t.id === themeId || t.name.toLowerCase() === themeId.toLowerCase() || themeId.startsWith("spectrum") && t.id === "spectrum-15") || COLOR_THEMES[0];
  }
  function applyColorTheme(theme) {
    state.scene.theme = theme.id || theme.name.toLowerCase().replace(/\s+/g, "-");
    if (!state.scene.bg) {
      state.scene.bg = "#faf9f7";
    }
    state.scene.els.forEach((el) => {
      if (el.t === "box") {
        if (el.shape === "zone") {
          el.stroke = theme.primary;
          el.tc = theme.primary;
        } else {
          el.stroke = theme.ink;
          if (el.fill && el.fill !== "none" && el.fill !== "#ffffff" && el.fill !== "white") {
            el.fill = theme.fill || css(theme.primary, 0.08);
          }
        }
      } else if (el.t === "line") {
        if (el.dash) {
          el.stroke = theme.mu;
        } else {
          el.stroke = theme.secondary || theme.primary;
        }
      } else if (el.t === "table") {
        el.stroke = theme.ink;
        el.fill = theme.fill || css(theme.primary, 0.08);
      } else if (el.t === "text") {
        if (el.bold) el.tc = theme.ink;
        else el.tc = theme.mu;
      }
    });
    commit();
    renderCanvas();
    renderPropertiesPanel();
    emit("theme-change", theme);
  }
  function alignSelected(direction) {
    const selected = getSelectedElements();
    if (selected.length < 2) return;
    const b = bounds(selected);
    if (!b) return;
    selected.forEach((e) => {
      if (e.t === "line") {
        const lb = bounds([e]);
        if (!lb) return;
        let dx = 0, dy = 0;
        if (direction === "left") dx = b.x - lb.x;
        else if (direction === "center") dx = b.x + (b.w - lb.w) / 2 - lb.x;
        else if (direction === "right") dx = b.x + b.w - (lb.x + lb.w);
        else if (direction === "top") dy = b.y - lb.y;
        else if (direction === "middle") dy = b.y + (b.h - lb.h) / 2 - lb.y;
        else if (direction === "bottom") dy = b.y + b.h - (lb.y + lb.h);
        e.p = e.p.map(([px, py]) => [px + dx, py + dy]);
      } else if (e.x != null) {
        const w = e.w || 0;
        const h = e.h || 0;
        if (direction === "left") e.x = b.x;
        else if (direction === "center") e.x = b.x + (b.w - w) / 2;
        else if (direction === "right") e.x = b.x + b.w - w;
        else if (direction === "top") e.y = b.y;
        else if (direction === "middle") e.y = b.y + (b.h - h) / 2;
        else if (direction === "bottom") e.y = b.y + b.h - h;
      }
    });
    commit();
    renderCanvas();
    renderPropertiesPanel();
  }
  function distributeSelected(axis) {
    const selected = getSelectedElements().filter((e) => e.t !== "line" && e.x != null);
    if (selected.length < 3) return;
    if (axis === "horizontal") {
      selected.sort((a, b) => a.x - b.x);
      const first = selected[0];
      const last = selected[selected.length - 1];
      const totalSpan = last.x + (last.w || 0) - first.x;
      const totalItemWidth = selected.reduce((sum, e) => sum + (e.w || 0), 0);
      const gap = (totalSpan - totalItemWidth) / (selected.length - 1);
      let curX = first.x;
      selected.forEach((e) => {
        e.x = curX;
        curX += (e.w || 0) + gap;
      });
    } else {
      selected.sort((a, b) => a.y - b.y);
      const first = selected[0];
      const last = selected[selected.length - 1];
      const totalSpan = last.y + (last.h || 0) - first.y;
      const totalItemHeight = selected.reduce((sum, e) => sum + (e.h || 0), 0);
      const gap = (totalSpan - totalItemHeight) / (selected.length - 1);
      let curY = first.y;
      selected.forEach((e) => {
        e.y = curY;
        curY += (e.h || 0) + gap;
      });
    }
    commit();
    renderCanvas();
    renderPropertiesPanel();
  }
  function setProp(prop, val, commitAction = false) {
    getSelectedElements().forEach((e) => {
      e[prop] = val;
    });
    renderCanvas();
    if (commitAction) commit();
  }
  function buildRow(label, ...controls) {
    const row = document.createElement("div");
    row.className = "prop-row";
    const lbl = document.createElement("span");
    lbl.className = "prop-label";
    lbl.textContent = label;
    row.appendChild(lbl);
    const ctrlWrap = document.createElement("div");
    ctrlWrap.className = "prop-control";
    controls.forEach((c) => ctrlWrap.appendChild(c));
    row.appendChild(ctrlWrap);
    return row;
  }
  function buildFontSelect(label, currentFont, onChange) {
    const select = document.createElement("select");
    select.className = "prop-select";
    const activeSceneFont = getFontConfig(state.scene.font);
    const defOpt = document.createElement("option");
    defOpt.value = "";
    defOpt.textContent = `Diagram Default (${activeSceneFont.name})`;
    if (!currentFont) defOpt.selected = true;
    select.appendChild(defOpt);
    FONT_OPTIONS.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f.id;
      opt.textContent = f.name;
      opt.style.fontFamily = f.f1;
      if (currentFont === f.id) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener("change", (e) => onChange(e.target.value));
    return buildRow(label, select);
  }
  function buildThemeColorPicker({ label, value, onChange, isFill = false, compact = false }) {
    const activeTheme = getActiveTheme();
    let paletteList = [];
    if (Array.isArray(activeTheme.palette) && activeTheme.palette.length > 0) {
      paletteList = activeTheme.palette;
    } else {
      const primary = activeTheme.primary || "#1d4ed8";
      const secondary = activeTheme.secondary || "#0284c7";
      const ink = activeTheme.ink || "#0f172a";
      const mu = activeTheme.mu || "#64748b";
      const bg = activeTheme.bg || "#f8fafc";
      paletteList = [
        { name: "Primary", c: primary },
        { name: "Secondary", c: secondary },
        { name: "Ink (Dark)", c: ink },
        { name: "Muted (Slate)", c: mu },
        { name: "Canvas BG", c: bg }
      ];
    }
    const themeColors = [
      // 1. Theme Palette (Solid)
      ...paletteList.map((item) => ({ c: item.c, name: item.name, group: "Theme Palette" })),
      // 2. Default Solids (Always available)
      { c: "#000000", name: "Black", group: "Defaults" },
      { c: "#ffffff", name: "White", group: "Defaults" },
      // 3. Light Tints (~8-10% soft wash)
      ...paletteList.map((item) => ({ c: css(item.c, 0.08), name: `Light Tint (${item.name})`, group: "Light Tints" })),
      // 4. Dark Tints (~22% richer wash)
      ...paletteList.map((item) => ({ c: css(item.c, 0.22), name: `Dark Tint (${item.name})`, group: "Dark Tints" }))
    ];
    const findMatch = (colorVal) => {
      if (!colorVal || colorVal === "none") return { name: "None (Transparent)", c: "none" };
      const cv = String(colorVal).trim().toLowerCase();
      for (const tc of themeColors) {
        if (tc.c.toLowerCase() === cv) return tc;
      }
      const normTarget = norm(colorVal);
      for (const tc of themeColors) {
        const ntc = norm(tc.c);
        if (ntc.h.toLowerCase() === normTarget.h.toLowerCase() && Math.abs(ntc.a - normTarget.a) < 0.03) {
          return tc;
        }
      }
      if (normTarget.h.toLowerCase() === "#000000" && normTarget.a >= 0.95) return { name: "Black", c: "#000000" };
      if (normTarget.h.toLowerCase() === "#ffffff" && normTarget.a >= 0.95) return { name: "White", c: "#ffffff" };
      if (normTarget.a < 0.15) return { name: `Light Tint (${normTarget.h.toUpperCase()})`, c: colorVal };
      if (normTarget.a < 0.85) return { name: `Dark Tint (${normTarget.h.toUpperCase()})`, c: colorVal };
      return { name: normTarget.h.toUpperCase(), c: colorVal };
    };
    const matched = findMatch(value);
    const container = document.createElement("div");
    container.className = "theme-color-control-wrapper";
    const pickerBtn = document.createElement("button");
    pickerBtn.type = "button";
    pickerBtn.className = "theme-color-btn" + (compact ? " compact" : "");
    pickerBtn.title = `${label}: ${matched.name}. Click to choose color.`;
    const swatch = document.createElement("span");
    swatch.className = "theme-color-swatch" + (value === "none" ? " is-none" : "");
    if (value && value !== "none") {
      swatch.style.backgroundColor = value;
    }
    pickerBtn.appendChild(swatch);
    if (!compact) {
      const nameSpan = document.createElement("span");
      nameSpan.className = "theme-color-label";
      nameSpan.textContent = matched.name;
      pickerBtn.appendChild(nameSpan);
      const caret = document.createElement("span");
      caret.className = "theme-color-caret";
      caret.innerHTML = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>`;
      pickerBtn.appendChild(caret);
    }
    const popover = document.createElement("div");
    popover.className = "theme-color-popover";
    popover.style.display = "none";
    let activeTab = "solid";
    if (value && value !== "none") {
      const nv = norm(value);
      if (nv.a < 0.15) activeTab = "light";
      else if (nv.a < 0.85) activeTab = "dark";
    }
    const statusBar = document.createElement("div");
    statusBar.className = "theme-color-status-bar";
    statusBar.textContent = `${matched.name} ${matched.c !== "none" ? `(${matched.c.startsWith("rgba") ? "Tint" : matched.c.toUpperCase()})` : ""}`;
    const setStatus = (name, val) => {
      statusBar.textContent = `${name} ${val && val !== "none" ? `(${val.startsWith("rgba") ? "Tint" : val.toUpperCase()})` : ""}`;
    };
    const tabBar = document.createElement("div");
    tabBar.className = "theme-color-tab-bar";
    const tabs = [
      { id: "solid", label: "Solid" },
      { id: "light", label: "Light Tint" },
      { id: "dark", label: "Dark Tint" }
    ];
    const gridContainer = document.createElement("div");
    gridContainer.className = "theme-color-swatches-grid";
    const renderSwatchesGrid = (tabId) => {
      gridContainer.innerHTML = "";
      const items = paletteList.map((item) => {
        if (tabId === "light") {
          return { c: css(item.c, 0.08), name: `Light Tint (${item.name})` };
        } else if (tabId === "dark") {
          return { c: css(item.c, 0.22), name: `Dark Tint (${item.name})` };
        } else {
          return { c: item.c, name: item.name };
        }
      });
      items.forEach((item) => {
        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "theme-color-swatch-btn";
        sBtn.title = `${item.name} (${item.c})`;
        const isSelected = value !== "none" && (String(value).toLowerCase() === item.c.toLowerCase() || norm(value).h.toLowerCase() === norm(item.c).h.toLowerCase() && Math.abs(norm(value).a - norm(item.c).a) < 0.03);
        sBtn.style.backgroundColor = item.c;
        const n = norm(item.c);
        const isDark = (n.h === "#000000" || n.h === "#0f172a" || n.h === "#1d4ed8" || n.h === "#2563eb" || n.h === "#78350f") && n.a > 0.5;
        sBtn.classList.add(isDark ? "dot-light" : "dot-dark");
        if (isSelected) sBtn.classList.add("is-selected");
        sBtn.addEventListener("mouseenter", () => setStatus(item.name, item.c));
        sBtn.addEventListener("mouseleave", () => setStatus(matched.name, matched.c));
        sBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          popover.style.display = "none";
          onChange(item.c);
        });
        gridContainer.appendChild(sBtn);
      });
    };
    tabs.forEach((t) => {
      const tabBtn = document.createElement("button");
      tabBtn.type = "button";
      tabBtn.dataset.tab = t.id;
      tabBtn.className = "theme-color-tab" + (t.id === activeTab ? " is-active" : "");
      tabBtn.textContent = t.label;
      tabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        tabBar.querySelectorAll(".theme-color-tab").forEach((b) => b.classList.remove("is-active"));
        tabBtn.classList.add("is-active");
        activeTab = t.id;
        renderSwatchesGrid(activeTab);
      });
      tabBar.appendChild(tabBtn);
    });
    renderSwatchesGrid(activeTab);
    const defaultsRow = document.createElement("div");
    defaultsRow.className = "theme-color-defaults-row";
    const defLabel = document.createElement("span");
    defLabel.className = "theme-color-defaults-label";
    defLabel.textContent = "Default:";
    defaultsRow.appendChild(defLabel);
    const defItems = [
      ...isFill ? [{ c: "none", name: "None (Transparent)" }] : [],
      { c: "#000000", name: "Black" },
      { c: "#ffffff", name: "White" }
    ];
    defItems.forEach((item) => {
      const sBtn = document.createElement("button");
      sBtn.type = "button";
      sBtn.className = "theme-color-swatch-btn";
      sBtn.title = `${item.name} (${item.c})`;
      const isNone = item.c === "none";
      const isSelected = isNone ? value === "none" : value !== "none" && (String(value).toLowerCase() === item.c.toLowerCase() || norm(value).h.toLowerCase() === norm(item.c).h.toLowerCase() && Math.abs(norm(value).a - norm(item.c).a) < 0.03);
      if (isNone) {
        sBtn.classList.add("is-none");
      } else {
        sBtn.style.backgroundColor = item.c;
        const isDark = item.c === "#000000";
        sBtn.classList.add(isDark ? "dot-light" : "dot-dark");
      }
      if (isSelected) sBtn.classList.add("is-selected");
      sBtn.addEventListener("mouseenter", () => setStatus(item.name, item.c));
      sBtn.addEventListener("mouseleave", () => setStatus(matched.name, matched.c));
      sBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        popover.style.display = "none";
        onChange(item.c);
      });
      defaultsRow.appendChild(sBtn);
    });
    popover.appendChild(tabBar);
    popover.appendChild(gridContainer);
    popover.appendChild(defaultsRow);
    popover.appendChild(statusBar);
    pickerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = popover.style.display === "block";
      document.querySelectorAll(".theme-color-popover").forEach((p) => p.style.display = "none");
      document.querySelectorAll(".theme-color-control-wrapper").forEach((w) => w.classList.remove("is-open"));
      document.querySelectorAll(".prop-row").forEach((r) => r.classList.remove("has-open-popover"));
      document.querySelectorAll(".prop-card").forEach((c) => c.classList.remove("has-open-popover"));
      if (isOpen) {
        popover.style.display = "none";
        container.classList.remove("is-open");
        const propRow = container.closest(".prop-row");
        if (propRow) propRow.classList.remove("has-open-popover");
        const propCard = container.closest(".prop-card");
        if (propCard) propCard.classList.remove("has-open-popover");
      } else {
        const rect = pickerBtn.getBoundingClientRect();
        const sidebar = document.getElementById("sidebar-properties") || document.body;
        const sidebarRect = sidebar && sidebar.getBoundingClientRect ? sidebar.getBoundingClientRect() : { left: 0, right: window.innerWidth, top: 0, bottom: window.innerHeight };
        const parentScroll = sidebar;
        const parentRect = parentScroll && parentScroll.getBoundingClientRect ? parentScroll.getBoundingClientRect() : sidebarRect;
        const spaceBelow = parentRect.bottom - rect.bottom;
        const spaceAbove = rect.top - parentRect.top;
        const popoverHeight = 190;
        if (spaceBelow < popoverHeight + 10 && spaceAbove > spaceBelow) {
          popover.classList.add("open-up");
        } else {
          popover.classList.remove("open-up");
        }
        const popWidth = 196;
        const spaceRight = sidebarRect.right - rect.left - 8;
        const spaceLeft = rect.right - sidebarRect.left - 8;
        if (spaceRight >= popWidth) {
          popover.style.left = "0";
          popover.style.right = "auto";
        } else if (spaceLeft >= popWidth) {
          popover.style.left = "auto";
          popover.style.right = "0";
        } else {
          const offsetLeft = Math.max(4, sidebarRect.left + 8 - rect.left);
          popover.style.left = `${offsetLeft}px`;
          popover.style.right = "auto";
        }
        popover.style.display = "block";
        container.classList.add("is-open");
        const propRow = container.closest(".prop-row");
        if (propRow) propRow.classList.add("has-open-popover");
        const propCard = container.closest(".prop-card");
        if (propCard) propCard.classList.add("has-open-popover");
        if (typeof pickerBtn.scrollIntoView === "function" && spaceBelow < popoverHeight + 10) {
          pickerBtn.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }
    });
    const closeListener = (e) => {
      if (!container.contains(e.target)) {
        popover.style.display = "none";
        container.classList.remove("is-open");
        const propRow = container.closest(".prop-row");
        if (propRow) propRow.classList.remove("has-open-popover");
        const propCard = container.closest(".prop-card");
        if (propCard) propCard.classList.remove("has-open-popover");
      }
    };
    document.addEventListener("pointerdown", closeListener);
    container.appendChild(pickerBtn);
    container.appendChild(popover);
    return container;
  }
  function buildColorControl(label, prop) {
    const selected = getSelectedElements()[0];
    const defaultVal = prop === "fill" ? "none" : prop === "tc" ? getActiveTheme().ink || "#0f172a" : "#1d4ed8";
    const val = selected ? selected[prop] || defaultVal : defaultVal;
    const picker = buildThemeColorPicker({
      label,
      value: val,
      isFill: prop === "fill",
      onChange: (newColor) => {
        setProp(prop, newColor, true);
        renderPropertiesPanel();
      }
    });
    return buildRow(label, picker);
  }
  function getShapesForCurrentDiagram(diagramTypeId, currentShape) {
    const currentDef = DIAGRAM_TYPES[diagramTypeId] || DIAGRAM_TYPES.architecture;
    const groupsMap = /* @__PURE__ */ new Map();
    const seenShapes = /* @__PURE__ */ new Set();
    const isArch = diagramTypeId === "architecture";
    const cp = state.cloudProvider || "aws";
    (currentDef.components || []).forEach((comp) => {
      if (isArch && comp.provider && comp.provider !== "basic" && comp.provider !== "both" && comp.provider !== "generic" && comp.provider !== cp) {
        return;
      }
      const sample = comp.create(0, 0);
      if (sample.t === "box" || sample.shape) {
        const sh = sample.shape || "rect";
        const grp = comp.group || "Components";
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
    if (currentShape && !seenShapes.has(currentShape)) {
      const formatted = currentShape.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
      categories.push({
        group: "Current Shape",
        options: [[currentShape, formatted]]
      });
    }
    return categories;
  }
  function renderPropertiesPanel() {
    if (typeof document === "undefined") return;
    const panel = document.getElementById("sidebar-properties");
    if (!panel) return;
    panel.innerHTML = "";
    const selected = getSelectedElements();
    const container = document.createElement("div");
    container.className = "inspector-panel";
    const topNav = document.createElement("div");
    topNav.className = "props-panel-topbar";
    topNav.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:10px 14px 6px 14px;border-bottom:1px solid var(--panel-border);margin-bottom:6px;";
    topNav.innerHTML = `
    <span class="props-panel-heading" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);">Inspector</span>
    <button id="btn-collapse-props" class="btn-icon btn-ghost btn-sm" title="Minimize sidebar" aria-label="Minimize sidebar">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18l6-6-6-6"/>
      </svg>
    </button>
  `;
    const btnCollapse = topNav.querySelector("#btn-collapse-props");
    if (btnCollapse) {
      btnCollapse.addEventListener("click", () => {
        if (typeof window.setPropsCollapsed === "function") {
          window.setPropsCollapsed(true);
        } else {
          const propsSidebar = document.getElementById("sidebar-properties");
          if (propsSidebar) {
            propsSidebar.classList.add("collapsed");
          }
          document.body.classList.add("props-collapsed");
          const btnExp = document.getElementById("btn-expand-props");
          if (btnExp) btnExp.style.display = "inline-flex";
          localStorage.setItem("diagram_props_collapsed", "1");
        }
      });
    }
    container.appendChild(topNav);
    if (!selected.length) {
      const header2 = document.createElement("div");
      header2.className = "prop-header-bar";
      header2.innerHTML = `
      <h3 class="inspector-title">Canvas Settings</h3>
      <button class="btn btn-sm" id="btn-fit-screen" title="Fit diagram to screen">Fit Screen</button>
    `;
      header2.querySelector("#btn-fit-screen").addEventListener("click", fitToScreen);
      container.appendChild(header2);
      const currentDef = DIAGRAM_TYPES[state.currentDiagramType] || DIAGRAM_TYPES.architecture;
      const diagInfoCard = document.createElement("div");
      diagInfoCard.className = "prop-card";
      const isArch = state.currentDiagramType === "architecture";
      const badgeText = isArch ? state.cloudProvider ? state.cloudProvider.toUpperCase() : "AWS" : currentDef.name;
      const compCount = state.scene.els.filter((e) => e.t === "box" || e.t === "life" || e.t === "table").length;
      const lineCount = state.scene.els.filter((e) => e.t === "line").length;
      const textCount = state.scene.els.filter((e) => e.t === "text").length;
      diagInfoCard.innerHTML = `
      <div class="prop-card-title" style="display:flex;justify-content:space-between;align-items:center;">
        <span>Active Diagram</span>
        <span class="prop-badge" style="font-size:9.5px;padding:2px 7px;background:var(--accent-light);color:var(--accent-primary);font-weight:600;">
          ${badgeText}
        </span>
      </div>
      <div style="font-size:12px;font-weight:600;color:var(--text-primary);margin-top:2px;">${currentDef.name}</div>
      <div style="font-size:11px;color:var(--text-muted);margin-top:3px;line-height:1.4;">${currentDef.description}</div>
      <div style="display:flex;gap:12px;margin-top:10px;padding-top:8px;border-top:1px solid var(--panel-border-subtle);font-size:11px;color:var(--text-secondary);">
        <div><strong style="color:var(--text-primary);">${compCount}</strong> nodes</div>
        <div><strong style="color:var(--text-primary);">${lineCount}</strong> lines</div>
        <div><strong style="color:var(--text-primary);">${textCount}</strong> text</div>
      </div>
    `;
      container.appendChild(diagInfoCard);
      const activeTheme = getActiveTheme();
      const isDefault = isDefaultTheme(activeTheme.id || activeTheme.name);
      const themeCard = document.createElement("div");
      themeCard.className = "prop-card";
      const themeTitle = document.createElement("div");
      themeTitle.className = "prop-card-title";
      themeTitle.innerHTML = `
      <span>Color Theme</span>
      <span class="prop-badge" style="font-size:9px;padding:2px 6px;border-radius:4px;background:${isDefault ? "rgba(0,0,0,0.06)" : "rgba(37,99,235,0.1)"};color:${isDefault ? "var(--text-secondary)" : "#2563eb"};">
        ${isDefault ? "Standard" : "Custom"}
      </span>
    `;
      themeCard.appendChild(themeTitle);
      const themeSelect = document.createElement("select");
      themeSelect.className = "prop-select";
      COLOR_THEMES.forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t.id;
        opt.textContent = t.name;
        if (t.id === activeTheme.id || t.name === activeTheme.name) opt.selected = true;
        themeSelect.appendChild(opt);
      });
      themeSelect.addEventListener("change", (e) => {
        const selectedTheme = COLOR_THEMES.find((t) => (t.id || t.name.toLowerCase().replace(/\s+/g, "-")) === e.target.value);
        if (selectedTheme) applyColorTheme(selectedTheme);
      });
      themeCard.appendChild(themeSelect);
      if (!isDefault) {
        const delThemeBtn = document.createElement("button");
        delThemeBtn.className = "btn btn-sm btn-ghost";
        delThemeBtn.style.color = "#dc2626";
        delThemeBtn.style.alignSelf = "flex-start";
        delThemeBtn.style.fontSize = "11px";
        delThemeBtn.style.padding = "2px 6px";
        delThemeBtn.textContent = "Delete Custom Theme";
        delThemeBtn.addEventListener("click", () => {
          if (confirm(`Delete custom theme "${activeTheme.name}"?`)) {
            deleteCustomTheme(activeTheme.id);
            applyColorTheme(DEFAULT_COLOR_THEMES[0]);
            showToast(`Deleted theme "${activeTheme.name}"`);
          }
        });
        themeCard.appendChild(delThemeBtn);
      }
      const btnAddJsonTheme = document.createElement("button");
      btnAddJsonTheme.className = "btn btn-sm";
      btnAddJsonTheme.style.width = "100%";
      btnAddJsonTheme.style.marginTop = "4px";
      btnAddJsonTheme.textContent = "+ Add Custom Theme (JSON)";
      const jsonForm = document.createElement("div");
      jsonForm.style.display = "none";
      jsonForm.style.flexDirection = "column";
      jsonForm.style.gap = "6px";
      jsonForm.style.marginTop = "6px";
      jsonForm.style.padding = "8px";
      jsonForm.style.background = "var(--bg-app)";
      jsonForm.style.borderRadius = "var(--radius-sm)";
      jsonForm.style.border = "1px solid var(--panel-border-subtle)";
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
      btnAddJsonTheme.addEventListener("click", () => {
        const isVisible = jsonForm.style.display === "flex";
        jsonForm.style.display = isVisible ? "none" : "flex";
        btnAddJsonTheme.textContent = isVisible ? "+ Add Custom Theme (JSON)" : "\u25B2 Close Theme Editor";
        if (!isVisible && !jsonForm.querySelector("#theme-json-textarea").value) {
          jsonForm.querySelector("#theme-json-textarea").value = sampleThemeJSON;
        }
      });
      jsonForm.querySelector("#btn-load-sample-theme").addEventListener("click", () => {
        jsonForm.querySelector("#theme-json-textarea").value = sampleThemeJSON;
        jsonForm.querySelector("#theme-json-error").style.display = "none";
      });
      jsonForm.querySelector("#btn-cancel-custom-theme").addEventListener("click", () => {
        jsonForm.style.display = "none";
        btnAddJsonTheme.textContent = "+ Add Custom Theme (JSON)";
      });
      jsonForm.querySelector("#btn-save-custom-theme").addEventListener("click", () => {
        const val = jsonForm.querySelector("#theme-json-textarea").value;
        const errBox = jsonForm.querySelector("#theme-json-error");
        const res = addCustomTheme(val);
        if (!res.valid) {
          errBox.textContent = res.error;
          errBox.style.display = "block";
          return;
        }
        errBox.style.display = "none";
        applyColorTheme(res.theme);
        showToast(`Custom theme "${res.theme.name}" added successfully!`);
      });
      themeCard.appendChild(btnAddJsonTheme);
      themeCard.appendChild(jsonForm);
      container.appendChild(themeCard);
      const bgInput = document.createElement("input");
      bgInput.type = "color";
      bgInput.className = "prop-color-input";
      bgInput.value = norm(state.scene.bg || "#faf9f7").h;
      bgInput.addEventListener("input", (e) => {
        state.scene.bg = e.target.value;
        renderCanvas();
      });
      container.appendChild(buildRow("Canvas BG", bgInput));
      const actionsCard = document.createElement("div");
      actionsCard.className = "prop-card";
      actionsCard.innerHTML = `<div class="prop-card-title">${currentDef.name} Quick Actions</div>`;
      const actionsList = document.createElement("div");
      actionsList.style.cssText = "display:flex;flex-direction:column;gap:6px;";
      const btnLegend = document.createElement("button");
      btnLegend.className = "btn btn-sm";
      btnLegend.style.width = "100%";
      btnLegend.textContent = "+ Add Diagram Legend";
      btnLegend.addEventListener("click", () => {
        const b = bounds(state.scene.els) || { x: 40, y: 40, w: 200, h: 100 };
        const newLegend = {
          t: "legend",
          id: "e" + Date.now(),
          x: b.x,
          y: b.y + b.h + 40,
          items: [
            [activeTheme.primary, "Primary Flow"],
            [activeTheme.secondary, "Internal Flow"],
            [activeTheme.mu, "Muted / Auxiliary"]
          ]
        };
        state.scene.els.push(newLegend);
        state.selectedIds = /* @__PURE__ */ new Set([newLegend.id]);
        commit();
        renderCanvas();
        renderPropertiesPanel();
        showToast("Added Diagram Legend");
      });
      actionsList.appendChild(btnLegend);
      const btnZone = document.createElement("button");
      btnZone.className = "btn btn-sm";
      btnZone.style.width = "100%";
      btnZone.textContent = "+ Add Boundary Zone";
      btnZone.addEventListener("click", () => {
        const b = bounds(state.scene.els) || { x: 50, y: 50, w: 240, h: 160 };
        const newZone = {
          t: "box",
          id: "e" + Date.now(),
          shape: "zone",
          x: Math.max(20, b.x - 20),
          y: Math.max(20, b.y - 20),
          w: b.w + 40,
          h: b.h + 40,
          text: "System Boundary",
          fill: "rgba(26, 26, 26, 0.02)",
          stroke: "rgba(26, 26, 26, 0.15)",
          sw: 1,
          fs: 11,
          tc: "rgba(26, 26, 26, 0.55)",
          dash: "dashed"
        };
        state.scene.els.unshift(newZone);
        state.selectedIds = /* @__PURE__ */ new Set([newZone.id]);
        commit();
        renderCanvas();
        renderPropertiesPanel();
        showToast("Added Boundary Zone");
      });
      actionsList.appendChild(btnZone);
      actionsCard.appendChild(actionsList);
      container.appendChild(actionsCard);
      const scCard = document.createElement("div");
      scCard.className = "prop-card";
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
    if (selected.length > 1) {
      const header2 = document.createElement("div");
      header2.className = "prop-header-bar";
      header2.innerHTML = `
      <h3 class="inspector-title">${selected.length} Items Selected</h3>
      <span class="prop-badge">Multi</span>
    `;
      container.appendChild(header2);
      const actBar2 = document.createElement("div");
      actBar2.className = "prop-action-grid";
      actBar2.innerHTML = `
      <button class="btn" id="m-dup">Duplicate</button>
      <button class="btn" id="m-front">Front</button>
      <button class="btn" id="m-back">Back</button>
      <button class="btn btn-danger-soft" id="m-del">Delete</button>
    `;
      actBar2.querySelector("#m-dup").addEventListener("click", duplicateSelected);
      actBar2.querySelector("#m-front").addEventListener("click", () => changeZOrder(true));
      actBar2.querySelector("#m-back").addEventListener("click", () => changeZOrder(false));
      actBar2.querySelector("#m-del").addEventListener("click", deleteSelected);
      container.appendChild(actBar2);
      if (selected.length === 2 && selected.every((e) => e.t !== "line")) {
        const connBtn = document.createElement("button");
        connBtn.className = "btn btn-primary btn-conn-full";
        connBtn.textContent = "Connect Selected (L)";
        connBtn.title = "Automatically connect these two components with a connector line";
        connBtn.addEventListener("click", () => connectElements(selected[0].id, selected[1].id));
        container.appendChild(connBtn);
      }
      const alignCard = document.createElement("div");
      alignCard.className = "prop-card";
      alignCard.innerHTML = `<div class="prop-card-title">Align & Distribute</div>`;
      const alignToolbar = document.createElement("div");
      alignToolbar.className = "align-toolbar";
      const alignBtns = [
        { id: "left", title: "Align Left", svg: '<line x1="4" y1="4" x2="4" y2="20" stroke="currentColor" stroke-width="2"/><rect x="8" y="6" width="10" height="4" fill="currentColor"/><rect x="8" y="14" width="6" height="4" fill="currentColor"/>' },
        { id: "center", title: "Align Center", svg: '<line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" stroke-width="2"/><rect x="7" y="6" width="10" height="4" fill="currentColor"/><rect x="9" y="14" width="6" height="4" fill="currentColor"/>' },
        { id: "right", title: "Align Right", svg: '<line x1="20" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="6" y="6" width="10" height="4" fill="currentColor"/><rect x="10" y="14" width="6" height="4" fill="currentColor"/>' },
        { id: "top", title: "Align Top", svg: '<line x1="4" y1="4" x2="20" y2="4" stroke="currentColor" stroke-width="2"/><rect x="6" y="8" width="4" height="10" fill="currentColor"/><rect x="14" y="8" width="4" height="6" fill="currentColor"/>' },
        { id: "middle", title: "Align Middle", svg: '<line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2"/><rect x="6" y="7" width="4" height="10" fill="currentColor"/><rect x="14" y="9" width="4" height="6" fill="currentColor"/>' },
        { id: "bottom", title: "Align Bottom", svg: '<line x1="4" y1="20" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="6" y="6" width="4" height="10" fill="currentColor"/><rect x="14" y="10" width="4" height="6" fill="currentColor"/>' },
        { id: "dist-h", title: "Distribute Horizontally", svg: '<line x1="4" y1="4" x2="4" y2="20" stroke="currentColor" stroke-width="2"/><line x1="20" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="10" y="8" width="4" height="8" fill="currentColor"/>' },
        { id: "dist-v", title: "Distribute Vertically", svg: '<line x1="4" y1="4" x2="20" y2="4" stroke="currentColor" stroke-width="2"/><line x1="4" y1="20" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><rect x="8" y="10" width="8" height="4" fill="currentColor"/>' }
      ];
      alignBtns.forEach((b) => {
        const btn = document.createElement("button");
        btn.className = "align-btn";
        btn.title = b.title;
        btn.innerHTML = `<svg viewBox="0 0 24 24">${b.svg}</svg>`;
        btn.addEventListener("click", () => {
          if (b.id === "dist-h") distributeSelected("horizontal");
          else if (b.id === "dist-v") distributeSelected("vertical");
          else alignSelected(b.id);
        });
        alignToolbar.appendChild(btn);
      });
      alignCard.appendChild(alignToolbar);
      container.appendChild(alignCard);
      container.appendChild(buildColorControl("Stroke", "stroke"));
      container.appendChild(buildColorControl("Fill", "fill", true));
      panel.appendChild(container);
      return;
    }
    const el = selected[0];
    if (el.t === "line") {
      const normalizedRoute = el.route === "elbow" || el.route === "poly" || !el.route ? "step" : el.route === "arc" ? "curve" : el.route;
      const header2 = document.createElement("div");
      header2.className = "prop-header-bar";
      header2.innerHTML = `
      <h3 class="inspector-title">Connector Line</h3>
      <span class="prop-badge">${normalizedRoute}</span>
    `;
      container.appendChild(header2);
      const actBar2 = document.createElement("div");
      actBar2.className = "prop-action-grid";
      actBar2.innerHTML = `
      <button class="btn" id="l-rev" title="Reverse direction and arrowheads">\u21C4 Reverse</button>
      <button class="btn" id="l-dup" title="Duplicate line">Duplicate</button>
      <button class="btn" id="l-front" title="Bring line to front">Front</button>
      <button class="btn" id="l-back" title="Send line to back">Back</button>
      <button class="btn btn-danger-soft" id="l-del" style="grid-column: span 2;" title="Delete line">Delete</button>
    `;
      actBar2.querySelector("#l-rev").addEventListener("click", () => {
        [el.a, el.b] = [el.b, el.a];
        [el.aPort, el.bPort] = [el.bPort, el.aPort];
        [el.h1, el.h2] = [el.h2, el.h1];
        el.p.reverse();
        if (el.mid != null) el.mid = 1 - el.mid;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      actBar2.querySelector("#l-dup").addEventListener("click", duplicateSelected);
      actBar2.querySelector("#l-front").addEventListener("click", () => changeZOrder("front"));
      actBar2.querySelector("#l-back").addEventListener("click", () => changeZOrder("back"));
      actBar2.querySelector("#l-del").addEventListener("click", deleteSelected);
      container.appendChild(actBar2);
      const routeCard = document.createElement("div");
      routeCard.className = "prop-card";
      routeCard.innerHTML = `<div class="prop-card-title">Routing Type</div>`;
      const segmentedWrap = document.createElement("div");
      segmentedWrap.className = "segmented-control";
      const routes = [
        { id: "step", label: "Step", title: "Step: Orthogonal routing with corners" },
        { id: "straight", label: "Straight", title: "Straight: Direct point-to-point line" },
        { id: "curve", label: "Curve", title: "Curve: Smooth continuous cubic B\xE9zier spline" }
      ];
      const currentRoute = el.route === "elbow" || el.route === "poly" || el.route === "step" || !el.route ? "step" : el.route === "arc" || el.route === "curve" ? "curve" : "straight";
      routes.forEach((r) => {
        const btn = document.createElement("button");
        btn.className = "segmented-btn" + (currentRoute === r.id ? " active" : "");
        btn.textContent = r.label;
        btn.title = r.title;
        btn.addEventListener("click", () => {
          el.route = r.id;
          commit();
          renderCanvas();
          renderPropertiesPanel();
        });
        segmentedWrap.appendChild(btn);
      });
      routeCard.appendChild(segmentedWrap);
      container.appendChild(routeCard);
      const styleCard = document.createElement("div");
      styleCard.className = "prop-card";
      styleCard.innerHTML = `<div class="prop-card-title">Style & Arrowheads</div>`;
      const presetSelect = document.createElement("select");
      presetSelect.className = "prop-select";
      const defOpt = document.createElement("option");
      defOpt.value = "";
      defOpt.textContent = "Custom / Line Presets...";
      presetSelect.appendChild(defOpt);
      LINE_PRESETS.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name;
        presetSelect.appendChild(opt);
      });
      presetSelect.addEventListener("change", (e) => {
        const p = LINE_PRESETS.find((x) => x.id === e.target.value);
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
      styleCard.appendChild(buildRow("Preset", presetSelect));
      styleCard.appendChild(buildColorControl("Color", "stroke"));
      const swRange = document.createElement("input");
      swRange.type = "range";
      swRange.className = "prop-range";
      swRange.min = "0.5";
      swRange.max = "6";
      swRange.step = "0.2";
      swRange.value = String(el.sw || 1.2);
      swRange.addEventListener("input", (e) => setProp("sw", +e.target.value));
      swRange.addEventListener("change", () => commit());
      styleCard.appendChild(buildRow("Width", swRange));
      const dashSelect = document.createElement("select");
      dashSelect.className = "prop-select";
      LINE_STYLE_OPTIONS.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = s.label;
        if ((el.dash || "") === s.id || el.dash === "dashed" && s.id === "4 3" || el.dash === "dotted" && s.id === "2 4") {
          opt.selected = true;
        }
        dashSelect.appendChild(opt);
      });
      dashSelect.addEventListener("change", (e) => setProp("dash", e.target.value, true));
      styleCard.appendChild(buildRow("Line Style", dashSelect));
      const h1Select = document.createElement("select");
      h1Select.className = "prop-select";
      MARKER_OPTIONS.forEach(([val, label]) => {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = label;
        if (el.h1 === val) opt.selected = true;
        h1Select.appendChild(opt);
      });
      h1Select.addEventListener("change", (e) => setProp("h1", e.target.value, true));
      const h2Select = document.createElement("select");
      h2Select.className = "prop-select";
      MARKER_OPTIONS.forEach(([val, label]) => {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = label;
        if (el.h2 === val) opt.selected = true;
        h2Select.appendChild(opt);
      });
      h2Select.addEventListener("change", (e) => setProp("h2", e.target.value, true));
      styleCard.appendChild(buildRow("Start Arrow", h1Select));
      styleCard.appendChild(buildRow("End Arrow", h2Select));
      container.appendChild(styleCard);
      const labelCard = document.createElement("div");
      labelCard.className = "prop-card";
      labelCard.innerHTML = `
      <div class="prop-card-title" style="display:flex;justify-content:space-between;align-items:center;">
        <span>Line Labels</span>
        <span style="font-size:10px;text-transform:none;font-weight:normal;color:var(--text-muted);">Multiple labels along line</span>
      </div>
    `;
      if (!Array.isArray(el.labels)) {
        el.labels = el.label ? [{ text: el.label, pos: el.lpRatio != null ? el.lpRatio : el.mid != null ? el.mid : 0.5 }] : [];
      }
      const labelsList = document.createElement("div");
      labelsList.style.display = "flex";
      labelsList.style.flexDirection = "column";
      labelsList.style.gap = "8px";
      labelsList.style.marginBottom = "8px";
      el.labels.forEach((lbl, i) => {
        const item = document.createElement("div");
        item.style.padding = "8px";
        item.style.background = "var(--bg-app)";
        item.style.borderRadius = "var(--radius-sm)";
        item.style.border = "1px solid var(--panel-border-subtle)";
        item.style.display = "flex";
        item.style.flexDirection = "column";
        item.style.gap = "6px";
        const headerRow = document.createElement("div");
        headerRow.style.display = "flex";
        headerRow.style.justifyContent = "space-between";
        headerRow.style.alignItems = "center";
        const tagWrap = document.createElement("div");
        tagWrap.style.display = "flex";
        tagWrap.style.alignItems = "center";
        tagWrap.style.gap = "6px";
        const tag = document.createElement("span");
        tag.style.fontSize = "10px";
        tag.style.fontWeight = "700";
        tag.style.color = "var(--accent-primary)";
        tag.textContent = `Label #${i + 1}`;
        tagWrap.appendChild(tag);
        const lblColorPicker = buildThemeColorPicker({
          label: `Label #${i + 1} Color`,
          value: lbl.color || el.labelColor || el.stroke || getActiveTheme().ink,
          compact: true,
          onChange: (newColor) => {
            lbl.color = newColor;
            commit();
            renderCanvas();
            renderPropertiesPanel();
          }
        });
        tagWrap.appendChild(lblColorPicker);
        headerRow.appendChild(tagWrap);
        const btnRemove = document.createElement("button");
        btnRemove.type = "button";
        btnRemove.className = "btn btn-xs btn-ghost";
        btnRemove.textContent = "\u2715 Remove";
        btnRemove.style.color = "var(--text-muted)";
        btnRemove.style.fontSize = "10px";
        btnRemove.addEventListener("click", () => {
          el.labels.splice(i, 1);
          el.label = el.labels[0] ? el.labels[0].text : "";
          commit();
          renderCanvas();
          renderPropertiesPanel();
        });
        headerRow.appendChild(btnRemove);
        item.appendChild(headerRow);
        const txtInput = document.createElement("input");
        txtInput.type = "text";
        txtInput.className = "prop-input";
        txtInput.placeholder = "e.g. POST /order, OIDC login, 200 OK...";
        txtInput.value = lbl.text || "";
        txtInput.addEventListener("input", (e) => {
          lbl.text = e.target.value;
          if (i === 0) el.label = lbl.text;
          renderCanvas();
        });
        txtInput.addEventListener("change", () => commit());
        item.appendChild(buildRow("Text", txtInput));
        const posWrap = document.createElement("div");
        posWrap.style.display = "flex";
        posWrap.style.alignItems = "center";
        posWrap.style.gap = "6px";
        posWrap.style.width = "100%";
        const curPct = Math.round((lbl.pos != null ? lbl.pos : 0.5) * 100);
        const posRange = document.createElement("input");
        posRange.type = "range";
        posRange.className = "prop-range";
        posRange.min = "5";
        posRange.max = "95";
        posRange.step = "1";
        posRange.value = String(curPct);
        const posVal = document.createElement("span");
        posVal.style.fontSize = "10px";
        posVal.style.minWidth = "28px";
        posVal.textContent = `${curPct}%`;
        posRange.addEventListener("input", (e) => {
          lbl.pos = +e.target.value / 100;
          if (i === 0) el.lpRatio = lbl.pos;
          posVal.textContent = `${e.target.value}%`;
          renderCanvas();
        });
        posRange.addEventListener("change", () => commit());
        posWrap.appendChild(posRange);
        posWrap.appendChild(posVal);
        item.appendChild(buildRow("Position", posWrap));
        const chipsRow = document.createElement("div");
        chipsRow.style.display = "flex";
        chipsRow.style.gap = "4px";
        chipsRow.style.marginTop = "2px";
        [
          { name: "Start", val: 0.2 },
          { name: "Mid", val: 0.5 },
          { name: "End", val: 0.8 }
        ].forEach((p) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "btn btn-xs";
          chip.style.padding = "2px 6px";
          chip.style.fontSize = "9.5px";
          chip.textContent = `${p.name} (${Math.round(p.val * 100)}%)`;
          chip.addEventListener("click", () => {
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
      const btnAddLabel = document.createElement("button");
      btnAddLabel.type = "button";
      btnAddLabel.className = "btn btn-sm";
      btnAddLabel.style.width = "100%";
      btnAddLabel.style.marginBottom = "8px";
      btnAddLabel.textContent = "+ Add Label Along Line";
      btnAddLabel.addEventListener("click", () => {
        const len = el.labels.length;
        let nextPos = 0.5;
        if (len === 1) nextPos = el.labels[0].pos > 0.4 ? 0.2 : 0.8;
        else if (len === 2) nextPos = 0.8;
        else nextPos = Math.min(0.9, Math.max(0.1, len / (len + 1)));
        el.labels.push({ text: `Step ${len + 1}`, pos: nextPos });
        el.label = el.labels[0].text;
        commit();
        renderCanvas();
        renderPropertiesPanel();
        showToast(`Added label #${len + 1} along line`);
      });
      labelCard.appendChild(btnAddLabel);
      labelCard.appendChild(buildRow("Label Color", buildThemeColorPicker({
        label: "Line Label Color",
        value: el.labelColor || el.stroke || getActiveTheme().ink,
        onChange: (newColor) => {
          el.labelColor = newColor;
          commit();
          renderCanvas();
          renderPropertiesPanel();
        }
      })));
      const fsInput = document.createElement("input");
      fsInput.type = "number";
      fsInput.className = "prop-input";
      fsInput.min = "7";
      fsInput.max = "36";
      fsInput.value = String(el.fs || el.labelFs || 10);
      fsInput.addEventListener("input", (e) => {
        el.fs = +e.target.value;
        el.labelFs = +e.target.value;
        renderCanvas();
      });
      fsInput.addEventListener("change", () => commit());
      labelCard.appendChild(buildRow("Font Size", fsInput));
      labelCard.appendChild(buildFontSelect("Font", el.font, (val) => {
        el.font = val || void 0;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      }));
      container.appendChild(labelCard);
      panel.appendChild(container);
      return;
    }
    if (el.t === "box") {
      const shapeLabel = lines(el.text)[0] || el.shape || "Component";
      const header2 = document.createElement("div");
      header2.className = "prop-header-bar";
      header2.innerHTML = `
      <h3 class="inspector-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px;">${shapeLabel}</h3>
      <span class="prop-badge">${el.shape || "box"}</span>
    `;
      container.appendChild(header2);
      const actBar2 = document.createElement("div");
      actBar2.className = "prop-action-bar";
      actBar2.innerHTML = `
      <button class="btn btn-primary btn-conn-full" id="b-conn" title="Click to connect this component to another">Connect</button>
      <div class="prop-action-grid">
        <button class="btn" id="b-dup">Duplicate</button>
        <button class="btn" id="b-front">Front</button>
        <button class="btn" id="b-back">Back</button>
        <button class="btn btn-danger-soft" id="b-del">Delete</button>
      </div>
    `;
      actBar2.querySelector("#b-conn").addEventListener("click", () => {
        state.connectSourceId = el.id;
        state.connectSourcePort = "auto";
        state.connectHoverShape = null;
        setTool("line");
        showToast("Click target component to connect");
        renderCanvas();
      });
      actBar2.querySelector("#b-dup").addEventListener("click", duplicateSelected);
      actBar2.querySelector("#b-front").addEventListener("click", () => changeZOrder(true));
      actBar2.querySelector("#b-back").addEventListener("click", () => changeZOrder(false));
      actBar2.querySelector("#b-del").addEventListener("click", deleteSelected);
      container.appendChild(actBar2);
      const shapeCard = document.createElement("div");
      shapeCard.className = "prop-card";
      shapeCard.innerHTML = `<div class="prop-card-title">Shape / Component Type</div>`;
      const shapeSelect = document.createElement("select");
      shapeSelect.className = "prop-select";
      const shapeCategories = getShapesForCurrentDiagram(state.currentDiagramType, el.shape);
      shapeCategories.forEach((cat) => {
        const optgroup = document.createElement("optgroup");
        optgroup.label = cat.group;
        cat.options.forEach(([val, label]) => {
          const opt = document.createElement("option");
          opt.value = val;
          opt.textContent = label;
          if (el.shape === val) opt.selected = true;
          optgroup.appendChild(opt);
        });
        shapeSelect.appendChild(optgroup);
      });
      shapeSelect.addEventListener("change", (e) => {
        setProp("shape", e.target.value, true);
        renderPropertiesPanel();
      });
      shapeCard.appendChild(shapeSelect);
      container.appendChild(shapeCard);
      const appCard = document.createElement("div");
      appCard.className = "prop-card";
      appCard.innerHTML = `<div class="prop-card-title">Appearance</div>`;
      appCard.appendChild(buildColorControl("Fill", "fill", true));
      appCard.appendChild(buildColorControl("Stroke", "stroke"));
      const swRange = document.createElement("input");
      swRange.type = "range";
      swRange.className = "prop-range";
      swRange.min = "0.5";
      swRange.max = "6";
      swRange.step = "0.2";
      swRange.value = String(el.sw || 1.2);
      swRange.addEventListener("input", (e) => setProp("sw", +e.target.value));
      swRange.addEventListener("change", () => commit());
      appCard.appendChild(buildRow("Border", swRange));
      const dashSelect = document.createElement("select");
      dashSelect.className = "prop-select";
      LINE_STYLE_OPTIONS.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = s.label;
        if ((el.dash || "") === s.id || el.dash === "dashed" && s.id === "4 3" || el.dash === "dotted" && s.id === "2 4") {
          opt.selected = true;
        }
        dashSelect.appendChild(opt);
      });
      dashSelect.addEventListener("change", (e) => setProp("dash", e.target.value, true));
      appCard.appendChild(buildRow("Border Style", dashSelect));
      container.appendChild(appCard);
      const textCard = document.createElement("div");
      textCard.className = "prop-card";
      textCard.innerHTML = `<div class="prop-card-title">Text & Typography</div>`;
      const editBtn = document.createElement("button");
      editBtn.className = "btn";
      editBtn.style.width = "100%";
      editBtn.textContent = "Edit Text Content";
      editBtn.title = "Or double-click on canvas";
      editBtn.addEventListener("click", () => openInlineEditor(el));
      textCard.appendChild(editBtn);
      textCard.appendChild(buildColorControl("Text Color", "tc"));
      const boxFmtGroup = document.createElement("div");
      boxFmtGroup.className = "format-btn-group";
      const bBold = document.createElement("button");
      bBold.type = "button";
      bBold.className = "format-btn" + (el.bold ? " active" : "");
      bBold.innerHTML = "<b>B</b>";
      bBold.title = "Bold";
      bBold.addEventListener("click", () => {
        el.bold = !el.bold;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      const bItalic = document.createElement("button");
      bItalic.type = "button";
      bItalic.className = "format-btn" + (el.italic ? " active" : "");
      bItalic.innerHTML = "<i>I</i>";
      bItalic.title = "Italic";
      bItalic.addEventListener("click", () => {
        el.italic = !el.italic;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      const bUnderline = document.createElement("button");
      bUnderline.type = "button";
      bUnderline.className = "format-btn" + (el.underline ? " active" : "");
      bUnderline.innerHTML = "<u>U</u>";
      bUnderline.title = "Underline";
      bUnderline.addEventListener("click", () => {
        el.underline = !el.underline;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      boxFmtGroup.appendChild(bBold);
      boxFmtGroup.appendChild(bItalic);
      boxFmtGroup.appendChild(bUnderline);
      textCard.appendChild(buildRow("Format", boxFmtGroup));
      const lns = lines(el.text);
      if (!Array.isArray(el.lineStyles)) el.lineStyles = [];
      while (el.lineStyles.length < lns.length) {
        const idx = el.lineStyles.length;
        el.lineStyles.push({
          fs: idx === 0 ? el.fs || 12 : Math.round((el.fs || 12) * 0.8),
          font: idx === 0 ? el.font || "" : "geist-mono"
        });
      }
      const linesHeader = document.createElement("div");
      linesHeader.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-top:10px;margin-bottom:6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-muted);";
      linesHeader.innerHTML = `<span>Line Typography (${lns.length} ${lns.length === 1 ? "Line" : "Lines"})</span>`;
      textCard.appendChild(linesHeader);
      const linesSection = document.createElement("div");
      linesSection.className = "line-typography-section";
      lns.forEach((lineText, i) => {
        const lineRow = document.createElement("div");
        lineRow.className = "prop-line-row";
        lineRow.style.cssText = "padding:8px;background:var(--bg-app);border-radius:var(--radius-sm);margin-bottom:8px;border:1px solid var(--panel-border);";
        const lineMeta = document.createElement("div");
        lineMeta.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;";
        const safeSnippet = esc2(lineText.trim() || `(Empty Line ${i + 1})`);
        lineMeta.innerHTML = `
        <span style="font-size:11px;font-weight:600;color:var(--accent-primary);">Line ${i + 1}</span>
        <span style="font-size:10px;color:var(--text-muted);max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${safeSnippet}">"${safeSnippet}"</span>
      `;
        lineRow.appendChild(lineMeta);
        const controlsGrid = document.createElement("div");
        controlsGrid.style.cssText = "display:grid;grid-template-columns:64px 1fr;gap:6px;align-items:center;";
        const curFs = el.lineStyles[i]?.fs != null ? el.lineStyles[i].fs : i === 0 ? el.fs || 12 : Math.round((el.fs || 12) * 0.8);
        const curFont = el.lineStyles[i]?.font != null ? el.lineStyles[i].font : i === 0 ? el.font || "" : "geist-mono";
        const fsInp = document.createElement("input");
        fsInp.type = "number";
        fsInp.className = "prop-input";
        fsInp.min = "8";
        fsInp.max = "48";
        fsInp.value = String(curFs);
        fsInp.title = `Line ${i + 1} font size`;
        fsInp.addEventListener("input", (e) => {
          if (!el.lineStyles[i]) el.lineStyles[i] = {};
          const newFs = +e.target.value;
          el.lineStyles[i].fs = newFs;
          if (i === 0) el.fs = newFs;
          renderCanvas();
        });
        fsInp.addEventListener("change", () => commit());
        const fontSel = document.createElement("select");
        fontSel.className = "prop-select";
        fontSel.title = `Line ${i + 1} font type`;
        const activeSceneFont = getFontConfig(state.scene.font);
        const defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = `Default (${activeSceneFont.name})`;
        if (!curFont) defOpt.selected = true;
        fontSel.appendChild(defOpt);
        FONT_OPTIONS.forEach((f) => {
          const opt = document.createElement("option");
          opt.value = f.id;
          opt.textContent = f.name;
          if (curFont === f.id) opt.selected = true;
          fontSel.appendChild(opt);
        });
        fontSel.addEventListener("change", (e) => {
          if (!el.lineStyles[i]) el.lineStyles[i] = {};
          el.lineStyles[i].font = e.target.value || void 0;
          if (i === 0) el.font = e.target.value || void 0;
          commit();
          renderCanvas();
        });
        controlsGrid.appendChild(fsInp);
        controlsGrid.appendChild(fontSel);
        lineRow.appendChild(controlsGrid);
        linesSection.appendChild(lineRow);
      });
      textCard.appendChild(linesSection);
      container.appendChild(textCard);
      panel.appendChild(container);
      return;
    }
    if (el.t === "table") {
      const firstLine = lines(el.text)[0] || "Database Table";
      const header2 = document.createElement("div");
      header2.className = "prop-header-bar";
      header2.innerHTML = `
      <h3 class="inspector-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px;">${firstLine}</h3>
      <span class="prop-badge">Table</span>
    `;
      container.appendChild(header2);
      const actBar2 = document.createElement("div");
      actBar2.className = "prop-action-bar";
      actBar2.innerHTML = `
      <button class="btn btn-primary btn-conn-full" id="t-conn" title="Click to connect this table to another">Connect</button>
      <div class="prop-action-grid">
        <button class="btn" id="t-dup">Duplicate</button>
        <button class="btn" id="t-front">Front</button>
        <button class="btn" id="t-back">Back</button>
        <button class="btn btn-danger-soft" id="t-del">Delete</button>
      </div>
    `;
      actBar2.querySelector("#t-conn").addEventListener("click", () => {
        state.connectSourceId = el.id;
        state.connectSourcePort = "auto";
        state.connectHoverShape = null;
        setTool("line");
        showToast("Click target component or table to connect");
        renderCanvas();
      });
      actBar2.querySelector("#t-dup").addEventListener("click", duplicateSelected);
      actBar2.querySelector("#t-front").addEventListener("click", () => changeZOrder(true));
      actBar2.querySelector("#t-back").addEventListener("click", () => changeZOrder(false));
      actBar2.querySelector("#t-del").addEventListener("click", deleteSelected);
      container.appendChild(actBar2);
      const textCard = document.createElement("div");
      textCard.className = "prop-card";
      textCard.innerHTML = `<div class="prop-card-title">Columns & Schema</div>`;
      const editBtn = document.createElement("button");
      editBtn.className = "btn";
      editBtn.style.width = "100%";
      editBtn.textContent = "Edit Table Columns & Schema";
      editBtn.title = "Double-click table on canvas to edit inline";
      editBtn.addEventListener("click", () => openInlineEditor(el));
      textCard.appendChild(editBtn);
      textCard.appendChild(buildColorControl("Text Color", "tc"));
      const fsInput = document.createElement("input");
      fsInput.type = "number";
      fsInput.className = "prop-input";
      fsInput.min = "8";
      fsInput.max = "24";
      fsInput.value = String(el.fs || 12);
      fsInput.addEventListener("input", (e) => setProp("fs", +e.target.value));
      fsInput.addEventListener("change", () => commit());
      textCard.appendChild(buildRow("Font Size", fsInput));
      textCard.appendChild(buildFontSelect("Font", el.font, (val) => {
        el.font = val || void 0;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      }));
      container.appendChild(textCard);
      const appCard = document.createElement("div");
      appCard.className = "prop-card";
      appCard.innerHTML = `<div class="prop-card-title">Appearance</div>`;
      appCard.appendChild(buildColorControl("Header Fill", "fill", true));
      appCard.appendChild(buildColorControl("Border Stroke", "stroke"));
      const swRange = document.createElement("input");
      swRange.type = "range";
      swRange.className = "prop-range";
      swRange.min = "0.5";
      swRange.max = "6";
      swRange.step = "0.2";
      swRange.value = String(el.sw || 1.2);
      swRange.addEventListener("input", (e) => setProp("sw", +e.target.value));
      swRange.addEventListener("change", () => commit());
      appCard.appendChild(buildRow("Border Width", swRange));
      const wRange = document.createElement("input");
      wRange.type = "range";
      wRange.className = "prop-range";
      wRange.min = "120";
      wRange.max = "450";
      wRange.step = "10";
      wRange.value = String(el.w || 180);
      wRange.addEventListener("input", (e) => setProp("w", +e.target.value));
      wRange.addEventListener("change", () => commit());
      appCard.appendChild(buildRow("Table Width", wRange));
      container.appendChild(appCard);
      panel.appendChild(container);
      return;
    }
    if (el.t === "life") {
      const firstLine = lines(el.text)[0] || "Lifeline";
      const header2 = document.createElement("div");
      header2.className = "prop-header-bar";
      header2.innerHTML = `
      <h3 class="inspector-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px;">${firstLine}</h3>
      <span class="prop-badge">Lifeline</span>
    `;
      container.appendChild(header2);
      const actBar2 = document.createElement("div");
      actBar2.className = "prop-action-bar";
      actBar2.innerHTML = `
      <button class="btn btn-primary btn-conn-full" id="li-conn" title="Click to connect message from this lifeline">Connect</button>
      <div class="prop-action-grid">
        <button class="btn" id="li-dup">Duplicate</button>
        <button class="btn" id="li-front">Front</button>
        <button class="btn" id="li-back">Back</button>
        <button class="btn btn-danger-soft" id="li-del">Delete</button>
      </div>
    `;
      actBar2.querySelector("#li-conn").addEventListener("click", () => {
        state.connectSourceId = el.id;
        state.connectSourcePort = "auto";
        state.connectHoverShape = null;
        setTool("line");
        showToast("Click target lifeline to send message");
        renderCanvas();
      });
      actBar2.querySelector("#li-dup").addEventListener("click", duplicateSelected);
      actBar2.querySelector("#li-front").addEventListener("click", () => changeZOrder(true));
      actBar2.querySelector("#li-back").addEventListener("click", () => changeZOrder(false));
      actBar2.querySelector("#li-del").addEventListener("click", deleteSelected);
      container.appendChild(actBar2);
      const textCard = document.createElement("div");
      textCard.className = "prop-card";
      textCard.innerHTML = `<div class="prop-card-title">Participant Label</div>`;
      const editBtn = document.createElement("button");
      editBtn.className = "btn";
      editBtn.style.width = "100%";
      editBtn.textContent = "Edit Participant Name";
      editBtn.addEventListener("click", () => openInlineEditor(el));
      textCard.appendChild(editBtn);
      textCard.appendChild(buildColorControl("Text Color", "tc"));
      const fsInput = document.createElement("input");
      fsInput.type = "number";
      fsInput.className = "prop-input";
      fsInput.min = "8";
      fsInput.max = "24";
      fsInput.value = String(el.fs || 12);
      fsInput.addEventListener("input", (e) => setProp("fs", +e.target.value));
      fsInput.addEventListener("change", () => commit());
      textCard.appendChild(buildRow("Font Size", fsInput));
      container.appendChild(textCard);
      const appCard = document.createElement("div");
      appCard.className = "prop-card";
      appCard.innerHTML = `<div class="prop-card-title">Appearance</div>`;
      appCard.appendChild(buildColorControl("Header Box Fill", "fill", true));
      appCard.appendChild(buildColorControl("Stroke Color", "stroke"));
      const swRange = document.createElement("input");
      swRange.type = "range";
      swRange.className = "prop-range";
      swRange.min = "0.5";
      swRange.max = "6";
      swRange.step = "0.2";
      swRange.value = String(el.sw || 1.2);
      swRange.addEventListener("input", (e) => setProp("sw", +e.target.value));
      swRange.addEventListener("change", () => commit());
      appCard.appendChild(buildRow("Stroke Width", swRange));
      const hRange = document.createElement("input");
      hRange.type = "range";
      hRange.className = "prop-range";
      hRange.min = "120";
      hRange.max = "800";
      hRange.step = "20";
      hRange.value = String(el.h || 360);
      hRange.addEventListener("input", (e) => setProp("h", +e.target.value));
      hRange.addEventListener("change", () => commit());
      appCard.appendChild(buildRow("Lifeline Length", hRange));
      container.appendChild(appCard);
      panel.appendChild(container);
      return;
    }
    const header = document.createElement("div");
    header.className = "prop-header-bar";
    header.innerHTML = `
    <h3 class="inspector-title">${el.t === "text" ? "Text Note" : el.t === "legend" ? "Legend" : "Element"}</h3>
    <span class="prop-badge">${el.t}</span>
  `;
    container.appendChild(header);
    const actBar = document.createElement("div");
    actBar.className = "prop-action-grid";
    actBar.innerHTML = `
    <button class="btn" id="o-dup">Duplicate</button>
    <button class="btn" id="o-front">Front</button>
    <button class="btn" id="o-back">Back</button>
    <button class="btn btn-danger-soft" id="o-del">Delete</button>
  `;
    actBar.querySelector("#o-dup").addEventListener("click", duplicateSelected);
    actBar.querySelector("#o-front").addEventListener("click", () => changeZOrder(true));
    actBar.querySelector("#o-back").addEventListener("click", () => changeZOrder(false));
    actBar.querySelector("#o-del").addEventListener("click", deleteSelected);
    container.appendChild(actBar);
    if (el.t === "text") {
      const textCard = document.createElement("div");
      textCard.className = "prop-card";
      textCard.innerHTML = `<div class="prop-card-title">Typography & Style</div>`;
      const editBtn = document.createElement("button");
      editBtn.className = "btn";
      editBtn.style.width = "100%";
      editBtn.textContent = "Edit Text Content";
      editBtn.title = "Double-click text on canvas to edit inline";
      editBtn.addEventListener("click", () => openInlineEditor(el));
      textCard.appendChild(editBtn);
      const roleSelect = document.createElement("select");
      roleSelect.className = "prop-select";
      const textRoles = [
        { id: "heading-1", label: "Heading 1 (24px, Bold)", fs: 24, bold: true },
        { id: "heading-2", label: "Heading 2 (18px, Bold)", fs: 18, bold: true },
        { id: "heading-3", label: "Heading 3 (14px, Bold)", fs: 14, bold: true },
        { id: "paragraph", label: "Paragraph (12px, Regular)", fs: 12, bold: false },
        { id: "caption", label: "Caption / Note (10px, Regular)", fs: 10, bold: false }
      ];
      const currentRole = el.role || (el.fs >= 22 ? "heading-1" : el.fs >= 16 ? "heading-2" : el.fs >= 14 ? "heading-3" : "paragraph");
      textRoles.forEach((r) => {
        const opt = document.createElement("option");
        opt.value = r.id;
        opt.textContent = r.label;
        if (currentRole === r.id) opt.selected = true;
        roleSelect.appendChild(opt);
      });
      roleSelect.addEventListener("change", (e) => {
        const found = textRoles.find((r) => r.id === e.target.value);
        if (found) {
          el.role = found.id;
          el.fs = found.fs;
          el.bold = found.bold;
          commit();
          renderCanvas();
          renderPropertiesPanel();
        }
      });
      textCard.appendChild(buildRow("Type", roleSelect));
      const fmtGroup = document.createElement("div");
      fmtGroup.className = "format-btn-group";
      const btnBold = document.createElement("button");
      btnBold.type = "button";
      btnBold.className = "format-btn" + (el.bold ? " active" : "");
      btnBold.innerHTML = "<b>B</b>";
      btnBold.title = "Bold";
      btnBold.addEventListener("click", () => {
        el.bold = !el.bold;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      const btnItalic = document.createElement("button");
      btnItalic.type = "button";
      btnItalic.className = "format-btn" + (el.italic ? " active" : "");
      btnItalic.innerHTML = "<i>I</i>";
      btnItalic.title = "Italic";
      btnItalic.addEventListener("click", () => {
        el.italic = !el.italic;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      const btnUnderline = document.createElement("button");
      btnUnderline.type = "button";
      btnUnderline.className = "format-btn" + (el.underline ? " active" : "");
      btnUnderline.innerHTML = "<u>U</u>";
      btnUnderline.title = "Underline";
      btnUnderline.addEventListener("click", () => {
        el.underline = !el.underline;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      fmtGroup.appendChild(btnBold);
      fmtGroup.appendChild(btnItalic);
      fmtGroup.appendChild(btnUnderline);
      textCard.appendChild(buildRow("Format", fmtGroup));
      textCard.appendChild(buildColorControl("Color", "tc"));
      const fsInput = document.createElement("input");
      fsInput.type = "number";
      fsInput.className = "prop-input";
      fsInput.min = "8";
      fsInput.max = "72";
      fsInput.value = String(el.fs || 13);
      fsInput.addEventListener("input", (e) => setProp("fs", +e.target.value));
      fsInput.addEventListener("change", () => commit());
      textCard.appendChild(buildRow("Size", fsInput));
      const alignSelect = document.createElement("select");
      alignSelect.className = "prop-select";
      [["start", "Left"], ["middle", "Center"], ["end", "Right"]].forEach(([val, label]) => {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = label;
        if (el.anchor === val) opt.selected = true;
        alignSelect.appendChild(opt);
      });
      alignSelect.addEventListener("change", (e) => setProp("anchor", e.target.value, true));
      textCard.appendChild(buildRow("Align", alignSelect));
      textCard.appendChild(buildFontSelect("Font", el.font, (val) => {
        el.font = val || void 0;
        commit();
        renderCanvas();
        renderPropertiesPanel();
      }));
      container.appendChild(textCard);
    } else if (el.t === "legend") {
      const legCard = document.createElement("div");
      legCard.className = "prop-card";
      legCard.innerHTML = `<div class="prop-card-title">Legend Settings</div>`;
      const orientRow = document.createElement("div");
      orientRow.className = "prop-row";
      orientRow.innerHTML = `<span class="prop-label">Layout</span>`;
      const orientCtrl = document.createElement("div");
      orientCtrl.className = "segmented-control";
      const isVert = el.orient === "vertical";
      const btnHoriz = document.createElement("button");
      btnHoriz.className = `segmented-btn ${!isVert ? "active" : ""}`;
      btnHoriz.textContent = "Horizontal";
      btnHoriz.addEventListener("click", () => {
        el.orient = "horizontal";
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      const btnVert = document.createElement("button");
      btnVert.className = `segmented-btn ${isVert ? "active" : ""}`;
      btnVert.textContent = "Vertical";
      btnVert.addEventListener("click", () => {
        el.orient = "vertical";
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      orientCtrl.appendChild(btnHoriz);
      orientCtrl.appendChild(btnVert);
      orientRow.appendChild(orientCtrl);
      legCard.appendChild(orientRow);
      const itemsTitle = document.createElement("div");
      itemsTitle.style.fontSize = "10px";
      itemsTitle.style.fontWeight = "700";
      itemsTitle.style.textTransform = "uppercase";
      itemsTitle.style.color = "var(--text-muted)";
      itemsTitle.style.marginTop = "4px";
      itemsTitle.textContent = "Legend Items";
      legCard.appendChild(itemsTitle);
      (el.items || []).forEach((it, idx) => {
        const legRow = document.createElement("div");
        legRow.className = "legend-row";
        const colPicker = buildThemeColorPicker({
          label: `Legend Item ${idx + 1} Color`,
          value: it[0],
          compact: true,
          onChange: (newColor) => {
            it[0] = newColor;
            commit();
            renderCanvas();
            renderPropertiesPanel();
          }
        });
        const lblInp = document.createElement("input");
        lblInp.className = "prop-input";
        lblInp.value = it[1];
        lblInp.style.flex = "1";
        lblInp.addEventListener("input", (x) => {
          it[1] = x.target.value;
          renderCanvas();
        });
        lblInp.addEventListener("change", () => commit());
        const delBtn = document.createElement("button");
        delBtn.className = "legend-delete-btn";
        delBtn.textContent = "\xD7";
        delBtn.title = "Remove item";
        delBtn.addEventListener("click", () => {
          el.items.splice(idx, 1);
          commit();
          renderCanvas();
          renderPropertiesPanel();
        });
        legRow.appendChild(colPicker);
        legRow.appendChild(lblInp);
        legRow.appendChild(delBtn);
        legCard.appendChild(legRow);
      });
      const addLegBtn = document.createElement("button");
      addLegBtn.className = "btn btn-sm";
      addLegBtn.textContent = "+ Add Item";
      addLegBtn.addEventListener("click", () => {
        el.items = el.items || [];
        const activeTheme = getActiveTheme();
        el.items.push([activeTheme.primary, "New Legend Item"]);
        commit();
        renderCanvas();
        renderPropertiesPanel();
      });
      legCard.appendChild(addLegBtn);
      container.appendChild(legCard);
    }
    panel.appendChild(container);
  }
  function initPropertiesPanel() {
    on("panel", renderPropertiesPanel);
    renderPropertiesPanel();
  }

  // js/export.js
  function getExportFilename(extension) {
    const title = (state.diagramTitle || "diagram").trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "diagram";
    return `${slug}.${extension}`;
  }
  async function downloadFile(filename, content, mimeType = "text/plain") {
    if (window.claude && typeof window.claude.use === "function") {
      try {
        const d = await window.claude.use("downloads");
        if (d) {
          await d.save({ filename, data: content });
          showToast(`Saved ${filename}`);
          return;
        }
      } catch (e) {
        console.warn("Claude download failed, falling back to browser download", e);
      }
    }
    const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 200);
    showToast(`Exported ${filename}`);
  }
  function generateSVGString(scale = 1) {
    const frame = state.scene.frame && state.scene.frame.enabled !== false && state.scene.frame.w > 0 ? state.scene.frame : null;
    const b = frame || bounds(state.scene.els) || { x: 0, y: 0, w: 400, h: 300 };
    const padding = frame ? 0 : 40;
    const minX = b.x - padding;
    const minY = b.y - padding;
    const w = b.w + 2 * padding;
    const h = b.h + 2 * padding;
    const activeFont = getFontConfig(state.scene.font);
    markerDefs.clear();
    const getEl = (id) => state.scene.els.find((x) => x.id === id);
    const elementsBody = state.scene.els.map((el) => drawElement(el, state.scene.bg, getEl)).join("\n");
    const defsContent = [...markerDefs.values()].join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="${minX} ${minY} ${w} ${h}"
     width="${w * scale}"
     height="${h * scale}">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&amp;family=DM+Sans:wght@400;500;700&amp;family=Fira+Code:wght@400;500;600&amp;family=Geist:wght@400;500;600;700&amp;family=Geist+Mono:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600;700&amp;family=Instrument+Serif:ital@0;1&amp;family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@400;500;600&amp;family=Lato:wght@400;700&amp;family=Manrope:wght@400;500;600;700&amp;family=Merriweather:wght@400;700&amp;family=Montserrat:wght@400;500;600;700&amp;family=Nunito:wght@400;600;700&amp;family=Open+Sans:wght@400;500;600;700&amp;family=Outfit:wght@400;500;600;700&amp;family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;family=Poppins:wght@400;500;600;700&amp;family=Raleway:wght@400;500;600;700&amp;family=Roboto:wght@400;500;700&amp;family=Source+Sans+3:wght@400;600;700&amp;family=Space+Grotesk:wght@400;500;600;700&amp;family=Space+Mono:wght@400;700&amp;family=Work+Sans:wght@400;500;600;700&amp;display=swap');
      text { font-family: ${activeFont.f1}; }
    </style>
    ${defsContent}
  </defs>
  <rect x="${minX}" y="${minY}" width="${w}" height="${h}" fill="${state.scene.bg}"/>
  ${elementsBody}
</svg>`;
  }
  function exportJSON() {
    const payload = {
      title: state.diagramTitle || "Diagram",
      bg: state.scene.bg,
      theme: state.scene.theme,
      font: state.scene.font,
      frame: state.scene.frame,
      els: state.scene.els
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    downloadFile(getExportFilename("json"), jsonStr, "application/json");
  }
  function exportSVG() {
    const svgStr = generateSVGString(1);
    downloadFile(getExportFilename("svg"), svgStr, "image/svg+xml");
  }
  function exportPNG(scale = 2) {
    const svgStr = generateSVGString(scale);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) {
          downloadFile(getExportFilename("png"), blob, "image/png");
        } else {
          showToast("PNG generation failed");
        }
      }, "image/png");
    };
    img.onerror = () => {
      showToast("Failed to render PNG image");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
  }
  function exportHTML() {
    const svgStr = generateSVGString(1);
    const activeFont = getFontConfig(state.scene.font);
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(state.diagramTitle || "Exported Diagram")}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=DM+Sans:wght@400;500;700&family=Fira+Code:wght@400;500;600&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lato:wght@400;700&family=Manrope:wght@400;500;600;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;500;600;700&family=Nunito:wght@400;600;700&family=Open+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Source+Sans+3:wght@400;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=Work+Sans:wght@400;500;600;700&display=swap">
  <style>
    body {
      margin: 0;
      padding: 2rem;
      background: ${state.scene.bg};
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      box-sizing: border-box;
      font-family: ${activeFont.f1};
    }
    .diagram-container {
      max-width: 1400px;
      width: 100%;
      background: #ffffff;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }
    svg {
      width: 100%;
      height: auto;
      display: block;
    }
  </style>
</head>
<body>
  <div class="diagram-container">
    ${svgStr}
  </div>
</body>
</html>`;
    downloadFile("diagram.html", htmlContent, "text/html");
  }
  function parseSvgPath(d) {
    if (!d) return [];
    const cmdRegex = /([a-df-z])([^a-df-z]*)/gi;
    const rawPoints = [];
    let cx2 = 0, cy = 0;
    let match;
    while ((match = cmdRegex.exec(d)) !== null) {
      const type = match[1];
      const rawArgs = match[2].trim();
      const args = rawArgs.length ? rawArgs.split(/[\s,]+/).filter(Boolean).map(Number) : [];
      switch (type) {
        case "M":
          for (let i = 0; i < args.length; i += 2) {
            cx2 = args[i];
            cy = args[i + 1];
            rawPoints.push([cx2, cy]);
          }
          break;
        case "m":
          for (let i = 0; i < args.length; i += 2) {
            cx2 += args[i];
            cy += args[i + 1];
            rawPoints.push([cx2, cy]);
          }
          break;
        case "L":
          for (let i = 0; i < args.length; i += 2) {
            cx2 = args[i];
            cy = args[i + 1];
            rawPoints.push([cx2, cy]);
          }
          break;
        case "l":
          for (let i = 0; i < args.length; i += 2) {
            cx2 += args[i];
            cy += args[i + 1];
            rawPoints.push([cx2, cy]);
          }
          break;
        case "H":
          for (const x of args) {
            cx2 = x;
            rawPoints.push([cx2, cy]);
          }
          break;
        case "h":
          for (const dx of args) {
            cx2 += dx;
            rawPoints.push([cx2, cy]);
          }
          break;
        case "V":
          for (const y of args) {
            cy = y;
            rawPoints.push([cx2, cy]);
          }
          break;
        case "v":
          for (const dy of args) {
            cy += dy;
            rawPoints.push([cx2, cy]);
          }
          break;
        case "Q":
          for (let i = 0; i < args.length; i += 4) {
            const cpx = args[i];
            const cpy = args[i + 1];
            cx2 = args[i + 2];
            cy = args[i + 3];
            rawPoints.push([cpx, cpy]);
            rawPoints.push([cx2, cy]);
          }
          break;
        case "q":
          for (let i = 0; i < args.length; i += 4) {
            const cpx = cx2 + args[i];
            const cpy = cy + args[i + 1];
            cx2 += args[i + 2];
            cy += args[i + 3];
            rawPoints.push([cpx, cpy]);
            rawPoints.push([cx2, cy]);
          }
          break;
        case "C":
          for (let i = 0; i < args.length; i += 6) {
            cx2 = args[i + 4];
            cy = args[i + 5];
            rawPoints.push([cx2, cy]);
          }
          break;
        case "c":
          for (let i = 0; i < args.length; i += 6) {
            cx2 += args[i + 4];
            cy += args[i + 5];
            rawPoints.push([cx2, cy]);
          }
          break;
        case "Z":
        case "z":
          if (rawPoints.length > 0) {
            rawPoints.push([rawPoints[0][0], rawPoints[0][1]]);
          }
          break;
      }
    }
    return cleanPolyPoints(rawPoints);
  }
  function cleanPolyPoints(p) {
    if (p.length <= 2) return p;
    const out = [p[0]];
    for (let i = 1; i < p.length - 1; i++) {
      const prev = out[out.length - 1];
      const curr = p[i];
      const next = p[i + 1];
      const isSmallSegment = Math.hypot(curr[0] - prev[0], curr[1] - prev[1]) <= 12;
      const isOrthogonalTurn = prev[1] === curr[1] && curr[0] === next[0] || prev[0] === curr[0] && curr[1] === next[1];
      if (isSmallSegment && isOrthogonalTurn) {
        out.pop();
        out.push([curr[0], curr[1]]);
        continue;
      }
      const cross = (curr[0] - prev[0]) * (next[1] - curr[1]) - (curr[1] - prev[1]) * (next[0] - curr[0]);
      if (Math.abs(cross) < 1e-3) {
        continue;
      }
      out.push(curr);
    }
    out.push(p[p.length - 1]);
    return out;
  }
  function distToBox2(p, b) {
    const dx = Math.max(b.x - p[0], 0, p[0] - (b.x + b.w));
    const dy = Math.max(b.y - p[1], 0, p[1] - (b.y + b.h));
    return Math.hypot(dx, dy);
  }
  function parseSvgElements(svgDoc, htmlDoc = null) {
    const allNodes = [...svgDoc.querySelectorAll("*")].filter(
      (n) => !n.closest("defs,marker,style,script,title,desc,foreignObject")
    );
    const getAttr = (n, a, d = "") => n.getAttribute(a) || d;
    const getNum = (n, a, d = 0) => {
      const v = parseFloat(n.getAttribute(a));
      return isNaN(v) ? d : v;
    };
    const normHex = (c) => (c || "").toLowerCase().trim();
    let bg = "#fafbfc";
    const bgRect = allNodes.find(
      (n) => n.localName === "rect" && (/%/.test(getAttr(n, "width")) || getNum(n, "width") >= 1e3 && getNum(n, "height") >= 500)
    );
    if (bgRect) {
      const f = getAttr(bgRect, "fill");
      if (f && f !== "none") bg = f;
      bgRect._consumed = true;
    }
    const legendItems = [];
    let legendX = 1e9, legendY = 1e9;
    allNodes.forEach((n, idx) => {
      if (n._consumed || n.localName !== "rect") return;
      const w = getNum(n, "width");
      const h = getNum(n, "height");
      const x = getNum(n, "x");
      const y = getNum(n, "y");
      const fill = getAttr(n, "fill");
      if (w > 0 && w <= 22 && h > 0 && h <= 22 && fill && fill !== "none" && normHex(fill) !== normHex(bg)) {
        for (let j = idx + 1; j < Math.min(allNodes.length, idx + 4); j++) {
          const next = allNodes[j];
          if (next.localName === "text" && !next._consumed) {
            const tx = getNum(next, "x");
            const ty = getNum(next, "y");
            if (tx >= x + w && tx <= x + 350 && Math.abs(ty - (y + h / 2)) < 22) {
              legendItems.push([fill, next.textContent.trim()]);
              n._consumed = true;
              next._consumed = true;
              legendX = Math.min(legendX, x);
              legendY = Math.min(legendY, y);
              break;
            }
          }
        }
      }
    });
    const out = [];
    if (legendItems.length >= 2) {
      out.push({
        t: "legend",
        id: nid(),
        x: legendX,
        y: legendY,
        items: legendItems
      });
    }
    allNodes.forEach((n, idx) => {
      if (n._consumed) return;
      if (n.localName === "line" || n.localName === "path") {
        for (let j = idx + 1; j < Math.min(allNodes.length, idx + 4); j++) {
          const next = allNodes[j];
          if (next._consumed) continue;
          if (next.localName === "rect") {
            const h = getNum(next, "height");
            if (h <= 20) {
              next._consumed = true;
            }
          } else if (next.localName === "text") {
            const textVal = next.textContent.trim();
            if (textVal) {
              n._label = textVal;
              next._consumed = true;
              break;
            }
          } else {
            break;
          }
        }
      }
    });
    const boxes = [];
    allNodes.forEach((n, idx) => {
      if (n._consumed || n.localName !== "rect") return;
      const w = getNum(n, "width");
      const h = getNum(n, "height");
      const x = getNum(n, "x");
      const y = getNum(n, "y");
      if (h <= 18 && (normHex(getAttr(n, "fill")) === normHex(bg) || !getAttr(n, "fill") || getAttr(n, "fill") === "none")) {
        n._consumed = true;
        return;
      }
      const isZone = w * h >= 4e4;
      const rx = getNum(n, "rx");
      const shape = isZone ? "zone" : rx >= h / 2 - 2 && h < 80 ? "round" : "rect";
      const boxObj = {
        t: "box",
        id: nid(),
        _order: idx,
        shape,
        x,
        y,
        w,
        h,
        text: "",
        fill: getAttr(n, "fill", "none"),
        stroke: getAttr(n, "stroke", "#1e293b"),
        sw: getNum(n, "stroke-width", 1.2),
        fs: 12,
        tc: "#1e293b",
        dash: getAttr(n, "stroke-dasharray") ? "dashed" : "",
        _isZone: isZone,
        _childTexts: []
      };
      if (isZone) {
        for (let j = idx + 1; j < Math.min(allNodes.length, idx + 4); j++) {
          const next = allNodes[j];
          if (next._consumed) continue;
          if (next.localName === "rect") {
            const nh = getNum(next, "height");
            if (nh <= 22) next._consumed = true;
          } else if (next.localName === "text") {
            const tx = getNum(next, "x");
            const ty = getNum(next, "y");
            if (tx >= x && tx <= x + w && ty >= y && ty <= y + 60) {
              boxObj.text = next.textContent.trim();
              next._consumed = true;
              break;
            }
          }
        }
      }
      n._consumed = true;
      boxes.push(boxObj);
    });
    allNodes.forEach((t) => {
      if (t._consumed || t.localName !== "text") return;
      const tx = getNum(t, "x");
      const ty = getNum(t, "y");
      let bestBox = null;
      let minArea = 1e12;
      boxes.filter((b) => !b._isZone).forEach((b) => {
        if (tx >= b.x - 6 && tx <= b.x + b.w + 6 && ty >= b.y - 6 && ty <= b.y + b.h + 12) {
          const area = b.w * b.h;
          if (area < minArea) {
            minArea = area;
            bestBox = b;
          }
        }
      });
      if (bestBox) {
        bestBox._childTexts.push(t);
        t._consumed = true;
      }
    });
    boxes.forEach((b) => {
      if (!b._isZone) {
        b._childTexts.sort((a, b2) => getNum(a, "y") - getNum(b2, "y"));
        b.text = b._childTexts.map((ct) => ct.textContent.trim()).join("\n");
        if (b._childTexts[0]) {
          b.fs = getNum(b._childTexts[0], "font-size", 12);
          b.tc = getAttr(b._childTexts[0], "fill", "#1e293b");
        }
      }
      delete b._childTexts;
      delete b._isZone;
      out.push(b);
    });
    const regularBoxes = out.filter((e) => e.t === "box" && e.shape !== "zone");
    allNodes.forEach((n, idx) => {
      if (n._consumed || n.localName !== "line" && n.localName !== "path") return;
      let pts = [];
      if (n.localName === "line") {
        pts = [
          [getNum(n, "x1"), getNum(n, "y1")],
          [getNum(n, "x2"), getNum(n, "y2")]
        ];
      } else {
        pts = parseSvgPath(getAttr(n, "d"));
      }
      if (pts.length < 2) return;
      let startBox = null, endBox = null;
      let minStartDist = 26, minEndDist = 26;
      const startPt = pts[0];
      const endPt = pts[pts.length - 1];
      regularBoxes.forEach((b) => {
        const d1 = distToBox2(startPt, b);
        if (d1 < minStartDist) {
          minStartDist = d1;
          startBox = b;
        }
        const d2 = distToBox2(endPt, b);
        if (d2 < minEndDist) {
          minEndDist = d2;
          endBox = b;
        }
      });
      const isOrthogonal = pts.every((pt, i) => {
        if (i === 0) return true;
        const prev = pts[i - 1];
        return Math.abs(pt[0] - prev[0]) < 1.5 || Math.abs(pt[1] - prev[1]) < 1.5;
      });
      const routeType = pts.length === 2 ? "straight" : isOrthogonal ? "elbow" : "straight";
      out.push({
        t: "line",
        id: nid(),
        _order: idx,
        route: routeType,
        p: pts,
        a: startBox ? startBox.id : null,
        b: endBox ? endBox.id : null,
        stroke: getAttr(n, "stroke", "#64748b"),
        sw: getNum(n, "stroke-width", 1.2),
        dash: getAttr(n, "stroke-dasharray") ? "dashed" : "",
        h1: n.hasAttribute("marker-start") ? "arrow" : "none",
        h2: n.hasAttribute("marker-end") ? "arrow" : "none",
        label: n._label || "",
        mid: 0.5
      });
    });
    allNodes.forEach((t, idx) => {
      if (t._consumed || t.localName !== "text") return;
      const txt = t.textContent.trim();
      if (!txt) return;
      out.push({
        t: "text",
        id: nid(),
        _order: idx,
        x: getNum(t, "x"),
        y: getNum(t, "y"),
        text: txt,
        fs: getNum(t, "font-size", 12),
        tc: getAttr(t, "fill", "#1e293b"),
        anchor: getAttr(t, "text-anchor", "start"),
        mono: /mono/i.test(getAttr(t, "font-family")) ? 1 : 0,
        bold: getNum(t, "font-weight", 400) >= 600 ? 1 : 0
      });
    });
    let eyebrowText = "";
    let titleText = "";
    if (htmlDoc) {
      const eyebrowEl = htmlDoc.querySelector('.eyebrow, [class*="eyebrow"], p.eyebrow, span.eyebrow');
      if (eyebrowEl) eyebrowText = eyebrowEl.textContent.trim();
      const h1El = htmlDoc.querySelector('h1, h2, [class*="title"]:not(svg *), header h1');
      if (h1El) {
        titleText = h1El.textContent.trim();
      } else if (htmlDoc.title && !/^(Untitled|Diagram|Exported)/i.test(htmlDoc.title)) {
        titleText = htmlDoc.title.split("\u2014")[0].split("-")[0].trim();
      }
    }
    if (!titleText) {
      const svgTitle = svgDoc.querySelector("title");
      if (svgTitle && svgTitle.textContent.trim()) {
        titleText = svgTitle.textContent.trim();
      }
    }
    if (titleText) {
      setDiagramTitle(titleText);
    }
    if (eyebrowText || titleText) {
      const minX = boxes.length ? Math.min(...boxes.map((b) => b.x)) : 30;
      const minY = boxes.length ? Math.min(...boxes.map((b) => b.y)) : 100;
      const startX = Math.max(30, minX);
      const occupiedTopLeft = boxes.some((b) => b.x < startX + 380 && b.y < 120);
      let eyebrowY = 45;
      let titleY = 76;
      if (occupiedTopLeft) {
        if (minY >= 100) {
          eyebrowY = Math.max(20, minY - 60);
          titleY = eyebrowY + 28;
        } else {
          eyebrowY = minY - 55;
          titleY = minY - 25;
        }
      }
      if (eyebrowText) {
        out.push({
          t: "text",
          id: nid(),
          _order: -20,
          x: startX,
          y: eyebrowY,
          text: eyebrowText,
          fs: 11,
          tc: "#5a5a5a",
          anchor: "start",
          mono: 1,
          bold: 1
        });
      }
      if (titleText) {
        out.push({
          t: "text",
          id: nid(),
          _order: -19,
          x: startX,
          y: titleY,
          text: titleText,
          fs: 18,
          tc: "#1a1a1a",
          anchor: "start",
          mono: 0,
          bold: 1
        });
      }
    }
    out.sort((a, b) => (a._order || 0) - (b._order || 0));
    out.forEach((e) => delete e._order);
    return { bg, els: out };
  }
  function importDiagramFromText(rawText) {
    const trimmed = rawText.trim();
    try {
      if (trimmed.startsWith("{")) {
        const parsed = JSON.parse(trimmed);
        if (parsed.els && Array.isArray(parsed.els)) {
          if (parsed.title) setDiagramTitle(parsed.title);
          loadScene(parsed);
          showToast(`Imported ${parsed.els.length} elements from JSON`);
          return;
        }
      }
      const doc = new DOMParser().parseFromString(trimmed, "text/html");
      const svgEl = doc.querySelector("svg");
      if (!svgEl) {
        showToast("No valid diagram SVG or JSON found");
        return;
      }
      const scene = parseSvgElements(svgEl, doc);
      loadScene(scene);
      const hasHtmlContent = doc.querySelector("body p, body h1, body div");
      showToast(`Imported ${scene.els.length} elements from ${hasHtmlContent ? "HTML" : "SVG"}`);
    } catch (err) {
      console.error("Import failed", err);
      showToast("Could not parse diagram file");
    }
  }

  // js/app.js
  function initApp() {
    const savedTheme = localStorage.getItem("diagram_editor_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeToggleIcon(savedTheme);
    const isDark = savedTheme === "dark";
    const initialBg = isDark ? "#12151c" : "#faf9f7";
    initCanvasEvents();
    on("render", renderCanvas);
    initPalette();
    initPropertiesPanel();
    bindTopbarControls();
    bindKeyboardShortcuts();
    bindFloatingControls();
    bindCollapsibleSidebar();
    bindCollapsibleProperties();
    bindMobileDrawers();
    bindModeToggle();
    loadScene({
      bg: initialBg,
      theme: isDark ? "slate-dark" : "red-focus",
      els: TEMPLATES.Architecture()
    });
    renderCanvas();
    emit("panel");
    window.__diagramStudioLoaded = true;
  }
  function bindTopbarControls() {
    const appBrand = document.querySelector(".app-brand");
    if (appBrand) {
      appBrand.addEventListener("click", () => {
        fitToScreen();
        showToast("Diagram fit to view");
      });
      appBrand.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fitToScreen();
        }
      });
    }
    const titleContainer = document.querySelector(".diagram-title-container");
    const titleInput = document.getElementById("diagram-title-input");
    if (titleContainer && titleInput) {
      titleContainer.addEventListener("click", (e) => {
        if (e.target !== titleInput) {
          titleInput.focus();
          titleInput.select();
        }
      });
    }
    if (titleInput) {
      titleInput.addEventListener("input", (e) => {
        state.diagramTitle = e.target.value || "Untitled Diagram";
      });
      titleInput.addEventListener("blur", () => {
        if (!titleInput.value.trim()) {
          titleInput.value = "Untitled Diagram";
          state.diagramTitle = "Untitled Diagram";
        }
      });
      titleInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          titleInput.blur();
        }
      });
    }
    const btnNew = document.getElementById("btn-new-diagram");
    if (btnNew) {
      btnNew.addEventListener("click", () => {
        const isDarkNow = document.documentElement.getAttribute("data-theme") === "dark";
        loadScene({
          bg: isDarkNow ? "#12151c" : "#f8fafc",
          theme: "modern-blue",
          title: "Untitled Diagram",
          els: [],
          frame: {
            enabled: true,
            x: 40,
            y: 40,
            w: 960,
            h: 640
          }
        });
        showToast("Created new diagram with automatic boundary");
      });
    }
    const btnOpen = document.getElementById("btn-open-file");
    const fileInput = document.getElementById("file-input-hidden");
    if (btnOpen && fileInput) {
      btnOpen.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
          file.text().then(importDiagramFromText);
        }
        fileInput.value = "";
      });
    }
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) {
        file.text().then(importDiagramFromText);
      }
    });
    const exportDropdown = document.getElementById("export-dropdown-wrapper");
    const btnExportToggle = document.getElementById("btn-export-toggle");
    if (exportDropdown && btnExportToggle) {
      btnExportToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        exportDropdown.classList.toggle("open");
      });
      document.addEventListener("click", () => {
        exportDropdown.classList.remove("open");
      });
    }
    const btnExportJSON = document.getElementById("btn-export-json");
    const btnExportSVG = document.getElementById("btn-export-svg");
    const btnExportPNG = document.getElementById("btn-export-png");
    const btnExportHTML = document.getElementById("btn-export-html");
    if (btnExportJSON) btnExportJSON.addEventListener("click", exportJSON);
    if (btnExportSVG) btnExportSVG.addEventListener("click", exportSVG);
    if (btnExportPNG) btnExportPNG.addEventListener("click", () => exportPNG(2));
    if (btnExportHTML) btnExportHTML.addEventListener("click", exportHTML);
    const fontSelect = document.getElementById("header-font-select");
    if (fontSelect) {
      FONT_OPTIONS.forEach((f) => {
        const opt = document.createElement("option");
        opt.value = f.id;
        opt.textContent = f.name;
        opt.style.fontFamily = f.f1;
        fontSelect.appendChild(opt);
      });
      const activeFont = getFontConfig(state.scene.font);
      fontSelect.value = activeFont.id;
      fontSelect.addEventListener("change", (e) => {
        state.scene.font = e.target.value;
        commit();
        renderCanvas();
        const cfg = getFontConfig(e.target.value);
        showToast(`Font changed to "${cfg.name}"`);
      });
      on("render", () => {
        if (state.scene && state.scene.font && fontSelect.value !== state.scene.font) {
          fontSelect.value = state.scene.font;
        }
      });
    }
    const btnThemeToggle = document.getElementById("btn-theme-toggle");
    if (btnThemeToggle) {
      btnThemeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("diagram_editor_theme", newTheme);
        updateThemeToggleIcon(newTheme);
        if (newTheme === "dark") {
          if (!state.scene.bg || state.scene.bg === "#faf9f7" || state.scene.bg === "#fafbfc" || state.scene.bg === "#ffffff" || state.scene.bg === "#f8fafc" || state.scene.bg === "#f4f3f0") {
            state.scene.bg = "#12151c";
          }
        } else {
          if (!state.scene.bg || state.scene.bg === "#12151c" || state.scene.bg === "#15171e" || state.scene.bg === "#18181b") {
            state.scene.bg = "#faf9f7";
          }
        }
        renderCanvas();
        emit("render");
        emit("panel");
      });
    }
  }
  function bindMobileDrawers() {
    const btnPalToggle = document.getElementById("btn-mobile-palette-toggle");
    const btnPropsToggle = document.getElementById("btn-mobile-props-toggle");
    const palette = document.getElementById("sidebar-palette");
    const properties = document.getElementById("sidebar-properties");
    const backdrop = document.getElementById("drawer-backdrop");
    function closeDrawers() {
      if (palette) palette.classList.remove("drawer-open");
      if (properties) properties.classList.remove("drawer-open");
      if (backdrop) backdrop.classList.remove("active");
    }
    function openPalette() {
      if (properties) properties.classList.remove("drawer-open");
      if (palette) palette.classList.add("drawer-open");
      if (backdrop) backdrop.classList.add("active");
    }
    function openProperties() {
      if (palette) palette.classList.remove("drawer-open");
      if (properties) properties.classList.add("drawer-open");
      if (backdrop) backdrop.classList.add("active");
    }
    if (btnPalToggle) {
      btnPalToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.innerWidth <= 860) {
          if (palette && palette.classList.contains("drawer-open")) {
            closeDrawers();
          } else {
            openPalette();
          }
        } else {
          const sidebar = document.getElementById("sidebar-palette");
          if (sidebar) {
            const isCollapsed = sidebar.classList.contains("collapsed");
            sidebar.classList.toggle("collapsed", !isCollapsed);
            localStorage.setItem("diagram_sidebar_collapsed", !isCollapsed ? "1" : "0");
            setTimeout(() => renderCanvas(), 240);
          }
        }
      });
    }
    if (btnPropsToggle) {
      btnPropsToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.innerWidth <= 860) {
          if (properties && properties.classList.contains("drawer-open")) {
            closeDrawers();
          } else {
            openProperties();
          }
        } else {
          const propsSidebar = document.getElementById("sidebar-properties");
          if (propsSidebar) {
            const isCollapsed = propsSidebar.classList.contains("collapsed");
            setPropsCollapsed(!isCollapsed);
          }
        }
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", closeDrawers);
    }
    if (palette) {
      palette.addEventListener("click", (e) => {
        if (window.innerWidth <= 860 && e.target.closest(".component-card")) {
          closeDrawers();
        }
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawers();
    });
  }
  function bindCollapsibleSidebar() {
    const sidebar = document.getElementById("sidebar-palette");
    const btnCollapse = document.getElementById("btn-collapse-sidebar");
    const btnExpand = document.getElementById("btn-expand-sidebar");
    function setSidebarCollapsed(collapse) {
      if (!sidebar) return;
      sidebar.classList.toggle("collapsed", collapse);
      localStorage.setItem("diagram_sidebar_collapsed", collapse ? "1" : "0");
      setTimeout(() => {
        renderCanvas();
      }, 240);
    }
    if (btnCollapse) {
      btnCollapse.addEventListener("click", () => setSidebarCollapsed(true));
    }
    if (btnExpand) {
      btnExpand.addEventListener("click", () => setSidebarCollapsed(false));
    }
    if (localStorage.getItem("diagram_sidebar_collapsed") === "1") {
      setSidebarCollapsed(true);
    }
  }
  function bindModeToggle() {
    const btnEdit = document.getElementById("btn-mode-edit");
    const btnPan = document.getElementById("btn-mode-pan");
    if (btnEdit) {
      btnEdit.addEventListener("click", () => {
        setEditorMode("edit");
        showToast("Switched to Edit Mode");
      });
    }
    if (btnPan) {
      btnPan.addEventListener("click", () => {
        setEditorMode("pan");
        showToast("Switched to Pan Mode \u2014 drag canvas to move across, wheel to zoom");
      });
    }
  }
  function setPropsCollapsed(collapse) {
    const propsSidebar = document.getElementById("sidebar-properties");
    const btnExpand = document.getElementById("btn-expand-props");
    const workspace = document.getElementById("workspace");
    if (propsSidebar) {
      propsSidebar.classList.toggle("collapsed", collapse);
    }
    document.body.classList.toggle("props-collapsed", collapse);
    if (workspace) {
      workspace.classList.toggle("props-collapsed", collapse);
    }
    if (btnExpand) {
      btnExpand.style.display = collapse ? "inline-flex" : "none";
    }
    localStorage.setItem("diagram_props_collapsed", collapse ? "1" : "0");
    setTimeout(() => {
      renderCanvas();
    }, 240);
  }
  if (typeof window !== "undefined") {
    window.setPropsCollapsed = setPropsCollapsed;
  }
  function bindCollapsibleProperties() {
    const btnExpand = document.getElementById("btn-expand-props");
    if (btnExpand) {
      btnExpand.addEventListener("click", () => setPropsCollapsed(false));
    }
    if (localStorage.getItem("diagram_props_collapsed") === "1") {
      setPropsCollapsed(true);
    } else {
      if (btnExpand) btnExpand.style.display = "none";
    }
  }
  function updateThemeToggleIcon(theme) {
    const btn = document.getElementById("btn-theme-toggle");
    if (!btn) return;
    if (theme === "dark") {
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
      btn.title = "Switch to Light Mode";
    } else {
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
      btn.title = "Switch to Dark Mode";
    }
  }
  function bindFloatingControls() {
    const btnUndo = document.getElementById("btn-undo");
    const btnRedo = document.getElementById("btn-redo");
    const btnZoomIn = document.getElementById("btn-zoom-in");
    const btnZoomOut = document.getElementById("btn-zoom-out");
    const btnFit = document.getElementById("btn-zoom-fit");
    if (btnUndo) btnUndo.addEventListener("click", undo);
    if (btnRedo) btnRedo.addEventListener("click", redo);
    if (btnZoomIn) btnZoomIn.addEventListener("click", () => zoomCanvas(1.2));
    if (btnZoomOut) btnZoomOut.addEventListener("click", () => zoomCanvas(1 / 1.2));
    if (btnFit) btnFit.addEventListener("click", fitToScreen);
  }
  function bindKeyboardShortcuts() {
    window.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      if (key === " ") {
        state.spacePressed = true;
        e.preventDefault();
        return;
      }
      if (isCtrlOrMeta && key === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
        return;
      }
      if (isCtrlOrMeta && key === "y") {
        e.preventDefault();
        redo();
        return;
      }
      if (isCtrlOrMeta && key === "d") {
        e.preventDefault();
        duplicateSelected();
        return;
      }
      if (isCtrlOrMeta && key === "a") {
        e.preventDefault();
        state.selectedIds = new Set(state.scene.els.map((el) => el.id));
        renderCanvas();
        emit("panel");
        return;
      }
      if (key === "delete" || key === "backspace") {
        e.preventDefault();
        deleteSelected();
        return;
      }
      if (key === "escape") {
        state.selectedIds = /* @__PURE__ */ new Set();
        setTool("sel");
        renderCanvas();
        emit("panel");
        return;
      }
      if (isCtrlOrMeta && key === "b" || key === "\\") {
        e.preventDefault();
        const sidebar = document.getElementById("sidebar-palette");
        if (sidebar) {
          const isCollapsed = sidebar.classList.contains("collapsed");
          sidebar.classList.toggle("collapsed", !isCollapsed);
          localStorage.setItem("diagram_sidebar_collapsed", !isCollapsed ? "1" : "0");
          setTimeout(() => renderCanvas(), 240);
          showToast(!isCollapsed ? "Sidebar collapsed" : "Sidebar expanded");
        }
        return;
      }
      if (key === "[" || key === "]") {
        e.preventDefault();
        if (isCtrlOrMeta) {
          changeZOrder(key === "]" ? "front" : "back");
        } else {
          changeZOrder(key === "]" ? "forward" : "backward");
        }
        return;
      }
      if (!isCtrlOrMeta) {
        if (key === "v") {
          setEditorMode("edit");
          setTool("sel");
        } else if (key === "h") {
          setEditorMode("pan");
          showToast("Switched to Pan Mode \u2014 drag canvas to move across, wheel to zoom");
        } else if (key === "l") {
          const selected = getSelectedElements().filter((e2) => e2.t !== "line");
          if (selected.length === 2) {
            connectElements(selected[0].id, selected[1].id);
          } else if (selected.length === 1) {
            state.connectSourceId = selected[0].id;
            state.connectHoverShape = null;
            setTool("line");
            showToast("Selected component. Click target component to connect.");
            renderCanvas();
          } else {
            setTool("line");
          }
        } else if (key === "t") setTool("text");
        else if (key === "z") setTool("zone");
      }
      if (key.startsWith("arrow") && state.selectedIds.size > 0) {
        e.preventDefault();
        const step = e.shiftKey ? 20 : 4;
        const dx = key === "arrowleft" ? -step : key === "arrowright" ? step : 0;
        const dy = key === "arrowup" ? -step : key === "arrowdown" ? step : 0;
        state.scene.els.forEach((el) => {
          if (state.selectedIds.has(el.id)) {
            if (el.p) {
              el.p = el.p.map((pt) => [pt[0] + dx, pt[1] + dy]);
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
    window.addEventListener("keyup", (e) => {
      if (e.key === " ") {
        state.spacePressed = false;
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
