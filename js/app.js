// ============================================================
// APPLICATION — Carta Arthuriana
// ============================================================

(() => {
  'use strict';

  const PLACEHOLDER_HTML = '<div class="placeholder">Cliquez sur un lieu pour afficher les sources et personnages associés</div>';

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[char]));

  const renderTags = (items, className) => (items || [])
    .map((item) => `<span class="${className}">${escapeHTML(item)}</span>`)
    .join('');

// ============================================================
// CARTE DÉLIMITÉE AUX POINTS D'INTÉRÊT
// ============================================================

const map = L.map('map', {
  dragging: false,
  touchZoom: false,
  scrollWheelZoom: false,
  doubleClickZoom: false,
  boxZoom: false,
  keyboard: false,
  zoomControl: false,
  attributionControl: false
});

// ============================================================
// TERRAIN — style calligraphique médiéval
// ============================================================

// ── Style de base des terres ─────────────────────────────────
const LS = {
  fillColor: '#1A1006',
  color: '#5A3818',
  weight: 1.4,
  fillOpacity: 1,
  interactive: false,
  smoothFactor: 1.8
};

// Ajoute terres + hachures côtières (portolan style)
function addLand(coords) {
  L.polygon(coords, LS).addTo(map);
  [[3.5, 0.45], [6.5, 0.28], [10, 0.13]].forEach(([w, o]) => {
    L.polygon(coords, {
      fillOpacity: 0, color: '#060301',
      weight: w, opacity: o,
      interactive: false, smoothFactor: 2.5
    }).addTo(map);
  });
}

// ── Terres ────────────────────────────────────────────────────
addLand([
  [50.07,-5.71],[50.12,-5.03],[50.34,-4.14],[50.22,-3.65],
  [50.52,-2.46],[50.72,-1.88],[50.74,-0.06],[50.91, 0.98],
  [51.13, 1.32],[51.38, 1.44],[51.46, 0.88],[51.74, 1.18],
  [52.10, 1.58],[52.48, 1.75],[52.95, 0.30],[53.09, 0.34],
  [53.58, 0.11],[54.12,-0.08],[54.49,-0.62],[55.01,-1.43],
  [55.77,-2.01],[55.98,-2.23],[56.28,-2.61],[57.17,-2.06],
  [57.70,-2.01],[58.35,-2.57],[58.64,-3.07],[58.62,-5.01],
  [57.93,-5.17],[57.27,-5.74],[56.73,-6.22],[56.01,-5.53],
  [55.64,-5.43],[55.31,-5.77],[55.14,-5.01],[54.63,-4.84],
  [54.87,-3.42],[54.52,-3.63],[54.12,-3.22],[53.83,-3.07],
  [53.34,-3.84],[52.80,-4.78],[52.14,-4.73],[51.99,-4.97],
  [51.68,-5.07],[51.57,-4.30],[51.39,-3.41],[51.21,-4.11],
  [51.01,-4.54],[50.83,-4.57],[50.42,-5.08],[50.07,-5.71]
]);

addLand([
  [53.33,-6.15],[52.19,-6.04],[51.88,-6.54],[51.84,-7.53],
  [51.50,-8.47],[51.55,-9.76],[52.05,-10.11],[52.62,-9.93],
  [53.11,-9.91],[53.80,-9.97],[54.28,-10.10],[54.65,-8.76],
  [55.23,-7.24],[55.25,-6.21],[54.66,-5.93],[54.03,-6.06],
  [53.33,-6.15]
]);

addLand([
  [51.10, 2.60],[50.57, 1.59],[49.91, 0.24],[49.29,-0.36],
  [49.29,-1.61],[49.73,-1.89],[48.64,-2.01],[48.44,-2.57],
  [48.68,-3.01],[48.44,-4.63],[47.78,-4.42],[47.36,-2.86],
  [47.16,-2.22],[47.09,-1.77],[47.20, 0.01],
  [45.00,-2.00],[43.65,-1.80],[43.00,-9.00],[37.00,-12.50],
  [37.00, 7.50],[43.50, 7.60],[44.40, 8.55],
  [45.50, 7.00],[47.00, 8.00],[48.50, 8.00],[49.50, 6.50],
  [50.80, 4.00],[51.10, 3.50],[51.10, 2.60]
]);

addLand([
  [44.40, 8.55],[43.20,10.60],[42.63,10.60],
  [41.90,12.50],[41.10,13.00],[41.00,14.50],
  [41.80,14.80],[43.50,13.50],[44.40,12.20],
  [45.50,13.80],[46.50,13.60],[46.00,13.50],
  [45.50, 7.00],[44.40, 8.55]
]);

addLand([
  [58.72,-3.50],[58.90,-3.10],[59.20,-2.80],[59.45,-2.90],
  [59.30,-3.20],[59.00,-3.40],[58.72,-3.50]
]);

addLand([
  [54.05,-4.50],[54.18,-4.57],[54.32,-4.72],[54.42,-4.55],
  [54.37,-4.31],[54.20,-4.38],[54.05,-4.50]
]);

map.fitBounds([[46.0,-12.5],[61.5,4.5]]);

// ── FILTRE PARCHEMIN sur les terres (SVG filter injection) ────
setTimeout(() => {
  const svgPane = map.getPanes().overlayPane.querySelector('svg');
  if (svgPane) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
      <filter id="landtex" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.65 0.75" numOctaves="3" seed="7" stitchTiles="stitch" result="noise"/>
        <feColorMatrix type="saturate" values="0" in="noise" result="gray"/>
        <feBlend in="SourceGraphic" in2="gray" mode="soft-light" result="blended"/>
        <feComposite in="blended" in2="SourceGraphic" operator="in"/>
      </filter>`;
    svgPane.prepend(defs);
    svgPane.querySelectorAll('path').forEach(p => {
      if (p.getAttribute('fill-opacity') !== '0') {
        p.setAttribute('filter', 'url(#landtex)');
      }
    });
  }
}, 80);

// ── LIGNES RHUMB (portolan) ───────────────────────────────────
// Rayonnent depuis la position de la rose des vents (coin bas-gauche)
const compassOrigin = [60.0, -12.5];
[
  [61.5, 0.0],[61.5,-6.0],
  [58.0, 4.5],[52.0, 4.5],[46.5, 4.5],
  [46.0,-2.0],[46.0,-8.5],[46.0,-12.5],
  [51.5,-12.5],[56.5,-12.5],[61.5,-9.0],
  [47.0, 1.5],[53.5, 1.0]
].forEach(pt => {
  L.polyline([compassOrigin, pt], {
    color: '#4A3010', weight: 0.6, opacity: 0.22, interactive: false
  }).addTo(map);
});

// ── ICÔNES MONTAGNES (style Tolkien — oblique, ombré) ─────────
function makeMtnSVG(sc) {
  const w = Math.round(72 * sc), h = Math.round(44 * sc);
  const svg = `<svg viewBox="0 0 72 44" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">
    <polygon points="16,44 10,28 22,28" fill="#130B03" stroke="#3A2410" stroke-width="0.5" opacity="0.7"/>
    <polygon points="57,44 51,30 63,30" fill="#130B03" stroke="#3A2410" stroke-width="0.5" opacity="0.7"/>
    <polygon points="19,8 9,40 29,40" fill="#1C1208" stroke="#5A3818" stroke-width="1"/>
    <line x1="19" y1="8" x2="29" y2="40" stroke="#3A2008" stroke-width="0.7" opacity="0.75"/>
    <line x1="22" y1="18" x2="28" y2="40" stroke="#3A2008" stroke-width="0.5" opacity="0.55"/>
    <polygon points="53,10 43,40 63,40" fill="#1C1208" stroke="#5A3818" stroke-width="1"/>
    <line x1="53" y1="10" x2="63" y2="40" stroke="#3A2008" stroke-width="0.7" opacity="0.75"/>
    <line x1="56" y1="19" x2="62" y2="40" stroke="#3A2008" stroke-width="0.5" opacity="0.55"/>
    <polygon points="36,0 24,40 48,40" fill="#221508" stroke="#6B4A20" stroke-width="1.2"/>
    <polygon points="36,0 31,11 36,9 41,11" fill="#DDD0A8" opacity="0.3"/>
    <line x1="36" y1="0" x2="48" y2="40" stroke="#4A3018" stroke-width="0.8" opacity="0.72"/>
    <line x1="39" y1="10" x2="47" y2="40" stroke="#3A2410" stroke-width="0.5" opacity="0.52"/>
    <line x1="43" y1="20" x2="46" y2="40" stroke="#3A2410" stroke-width="0.4" opacity="0.38"/>
  </svg>`;
  return L.divIcon({ html: svg, className: '', iconSize: [w, h], iconAnchor: [w/2, h] });
}

[
  [57.1, -4.5, 1.05],
  [53.1, -3.9, 0.82],
  [54.5, -2.1, 0.70],
  [51.9, -3.4, 0.65],
  [50.55,-3.85, 0.60],
  [42.8,  0.1,  1.15],
].forEach(([lat, lng, sc]) => {
  L.marker([lat, lng], { icon: makeMtnSVG(sc), interactive: false, zIndexOffset: -800 }).addTo(map);
});

// ── ICÔNES FORÊTS (style Tolkien — rangées de boules ovales) ──
function makeForestSVG(sc) {
  const w = Math.round(82 * sc), h = Math.round(40 * sc);
  const svg = `<svg viewBox="0 0 82 40" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="17" cy="22" rx="6.5" ry="8.5" fill="#0A1507" stroke="#1C3208" stroke-width="0.6"/>
    <ellipse cx="41" cy="20" rx="7.5" ry="9.5" fill="#0A1507" stroke="#1C3208" stroke-width="0.6"/>
    <ellipse cx="65" cy="22" rx="6.5" ry="8.5" fill="#0A1507" stroke="#1C3208" stroke-width="0.6"/>
    <line x1="9"  y1="32" x2="9"  y2="40" stroke="#253A0E" stroke-width="1.2"/>
    <ellipse cx="9"  cy="26" rx="7"   ry="9.5" fill="#0D1E08" stroke="#254010" stroke-width="0.9"/>
    <line x1="30" y1="30" x2="30" y2="40" stroke="#253A0E" stroke-width="1.2"/>
    <ellipse cx="30" cy="23" rx="8"   ry="10.5" fill="#0D1E08" stroke="#254010" stroke-width="0.9"/>
    <line x1="53" y1="31" x2="53" y2="40" stroke="#253A0E" stroke-width="1.2"/>
    <ellipse cx="53" cy="24" rx="7.5" ry="10" fill="#0D1E08" stroke="#254010" stroke-width="0.9"/>
    <line x1="74" y1="32" x2="74" y2="40" stroke="#253A0E" stroke-width="1.2"/>
    <ellipse cx="74" cy="26" rx="6.5" ry="9" fill="#0D1E08" stroke="#254010" stroke-width="0.9"/>
  </svg>`;
  return L.divIcon({ html: svg, className: '', iconSize: [w, h], iconAnchor: [w/2, h] });
}

[
  [47.92, -2.05, 0.95],
  [50.40, -4.70, 0.78],
  [51.72, -2.50, 0.72],
  [55.10, -4.40, 0.82],
].forEach(([lat, lng, sc]) => {
  L.marker([lat, lng], { icon: makeForestSVG(sc), interactive: false, zIndexOffset: -850 }).addTo(map);
});

// ── LABELS MERS & RÉGIONS (style Mappa Mundi) ─────────────────
function makeLabel(html, cls) {
  return L.divIcon({ html: `<div class="${cls}">${html}</div>`, className: '', iconSize: [0,0], iconAnchor: [0,0] });
}

[
  [53.6, -5.8, 'MER D\'IRLANDE', 'md'],
  [50.0,  0.5, 'LA MANCHE',      'md'],
  [53.5, -9.8, 'ATLANTIQUE',     'lg'],
  [49.5, -7.0, 'MER CELTIQUE',   'sm'],
  [59.5,  0.5, 'MER DU NORD',    'sm'],
].forEach(([lat, lng, txt, sz]) => {
  L.marker([lat, lng], { icon: makeLabel(txt, `map-label-sea ${sz}`), interactive: false, zIndexOffset: -1000 }).addTo(map);
});

[
  [52.7, -1.3, 'ANGLETERRE'],
  [56.5, -4.2, 'ÉCOSSE'],
  [52.0, -3.7, 'GALLES'],
  [48.3, -2.7, 'BRETAGNE'],
  [46.8,  1.8, 'FRANCE'],
  [53.2, -8.2, 'IRLANDE'],
  [50.3, -4.8, 'CORNOUAILLES'],
  [54.8, -1.5, 'NORTHUMBRIE'],
].forEach(([lat, lng, txt]) => {
  L.marker([lat, lng], { icon: makeLabel(txt, 'map-label-region'), interactive: false, zIndexOffset: -950 }).addTo(map);
});

  // ============================================================
  // ÉTAT & INTERACTIONS
  // ============================================================

  let activeFilters = new Set(Object.keys(CATS));
  const markers = [];
  const markerById = new Map();

  // Décale très légèrement les lieux aux coordonnées identiques
  // pour éviter que deux marqueurs se masquent totalement.
  const coordinateGroups = LOCS.reduce((groups, loc) => {
    const key = `${Number(loc.lat).toFixed(3)},${Number(loc.lng).toFixed(3)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(loc);
    return groups;
  }, new Map());

  function displayLatLng(loc) {
    const key = `${Number(loc.lat).toFixed(3)},${Number(loc.lng).toFixed(3)}`;
    const group = coordinateGroups.get(key) || [];
    if (group.length <= 1) return [loc.lat, loc.lng];

    const index = group.findIndex((item) => item.id === loc.id);
    const angle = (Math.PI * 2 * index) / group.length;
    const radius = 0.035;
    const latitudeOffset = Math.sin(angle) * radius;
    const longitudeOffset = (Math.cos(angle) * radius) / Math.max(0.4, Math.cos((loc.lat * Math.PI) / 180));
    return [loc.lat + latitudeOffset, loc.lng + longitudeOffset];
  }

  function lighten(hex) {
    const normalized = /^#[0-9a-f]{6}$/i.test(hex) ? hex : '#FFFFFF';
    const r = parseInt(normalized.slice(1, 3), 16);
    const g = parseInt(normalized.slice(3, 5), 16);
    const b = parseInt(normalized.slice(5, 7), 16);
    return `rgb(${Math.min(255, r + 80)},${Math.min(255, g + 80)},${Math.min(255, b + 80)})`;
  }

  // ── CREATE MARKER ICON ──────────────────────────────────────
  function makeIcon(cat, size = 14) {
    const c = CATS[cat] || CATS.arthur;
    return L.divIcon({
      html: `<div style="
        width:${size}px; height:${size}px;
        background:${c.color};
        border: 2px solid ${lighten(c.color)};
        border-radius: 50%;
        box-shadow: 0 0 8px ${c.color}88, 0 2px 6px rgba(0,0,0,0.7);
      " aria-hidden="true"></div>`,
      className: '',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -(size / 2 + 4)]
    });
  }

  // ── POPUP HTML ──────────────────────────────────────────────
  function makePopupHTML(loc) {
    const c = CATS[loc.cat] || CATS.arthur;
    const chars = renderTags(loc.chars, 'popup-tag');
    const events = renderTags(loc.events, 'popup-tag');
    const sources = (loc.sources || []).map(escapeHTML).join(' · ');
    return `
      <div class="popup-name">${escapeHTML(loc.name)}</div>
      <span class="popup-cat-badge" style="background:${c.color}22;color:${c.text};border-color:${c.color}66">${escapeHTML(c.label)}</span>
      <div class="popup-region">📍 ${escapeHTML(loc.region)}</div>
      <div class="popup-desc">${escapeHTML(loc.desc)}</div>
      <div class="popup-label">Personnages</div>
      <div class="popup-tags">${chars}</div>
      <div class="popup-label">Événements clés</div>
      <div class="popup-tags">${events}</div>
      <div class="popup-sources"><strong>Sources :</strong> ${sources}</div>`;
  }

  // ── INFO PANEL HTML ─────────────────────────────────────────
  function makeInfoHTML(loc) {
    const charTags = renderTags(loc.chars, 'info-tag');
    const evTags = renderTags(loc.events, 'info-tag');
    const sources = (loc.sources || []).map(escapeHTML).join(' · ');
    return `
      <div class="info-name">${escapeHTML(loc.name)}</div>
      <div class="info-region">📍 ${escapeHTML(loc.region)}</div>
      <div class="info-desc">${escapeHTML(loc.desc)}</div>
      <div class="info-section-title">Personnages associés</div>
      <div class="info-tags">${charTags}</div>
      <div class="info-section-title">Événements clés</div>
      <div class="info-tags">${evTags}</div>
      <div class="info-sources"><strong>Sources :</strong> ${sources}</div>`;
  }

  const sidebar = document.getElementById('sidebar');
  const infoPanel = document.getElementById('info-panel');
  const legendToggleButton = document.getElementById('legend-toggle-btn');

  function setSidebarOpen(isOpen) {
    sidebar.classList.toggle('open', isOpen);
    legendToggleButton.setAttribute('aria-expanded', String(isOpen));
  }

  function openLoc(id, options = {}) {
    const loc = LOCS.find((item) => item.id === Number(id));
    if (!loc) return;

    infoPanel.innerHTML = makeInfoHTML(loc);
    infoPanel.scrollTop = 0;
    setSidebarOpen(true);

    const marker = markerById.get(loc.id);
    if (marker && map.hasLayer(marker) && options.openPopup) {
      marker.openPopup();
    }
  }

  document.getElementById('close-btn').addEventListener('click', () => {
    setSidebarOpen(false);
  });

  legendToggleButton.addEventListener('click', () => {
    const willOpen = !sidebar.classList.contains('open');
    setSidebarOpen(willOpen);
    if (willOpen) infoPanel.innerHTML = PLACEHOLDER_HTML;
  });

  // ── ADD MARKERS ─────────────────────────────────────────────
  LOCS.forEach((loc) => {
    if (INSET_IDS.has(loc.id)) return;

    const marker = L.marker(displayLatLng(loc), {
      icon: makeIcon(loc.cat, 14),
      title: loc.name,
      keyboard: true
    }).addTo(map);

    marker.bindPopup(makePopupHTML(loc));
    marker.on('click', () => openLoc(loc.id));

    markers.push({ loc, marker });
    markerById.set(loc.id, marker);
  });

  // Wire inset buttons: on clique l'encart entier, pas seulement le point SVG.
  document.querySelectorAll('.inset-box[data-id]').forEach((inset) => {
    inset.addEventListener('click', () => openLoc(Number(inset.dataset.id)));
  });

  // ── FILTERS ─────────────────────────────────────────────────
  const filterGrid = document.getElementById('filter-grid');

  function updateMarkers() {
    markers.forEach(({ loc, marker }) => {
      if (activeFilters.has(loc.cat)) {
        if (!map.hasLayer(marker)) map.addLayer(marker);
      } else if (map.hasLayer(marker)) {
        map.removeLayer(marker);
      }
    });

    document.querySelectorAll('.inset-box[data-id]').forEach((inset) => {
      const loc = LOCS.find((item) => item.id === Number(inset.dataset.id));
      inset.classList.toggle('is-hidden-by-filter', loc ? !activeFilters.has(loc.cat) : false);
    });
  }

  Object.entries(CATS).forEach(([key, cat]) => {
    const locCount = LOCS.filter((loc) => loc.cat === key).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn active';
    btn.dataset.cat = key;
    btn.innerHTML = `
      <span class="filter-dot" style="background:${cat.color};box-shadow:0 0 5px ${cat.color}88"></span>
      <span style="flex:1">${escapeHTML(cat.label)}</span>
      <span class="filter-count">${locCount}</span>`;
    btn.addEventListener('click', () => {
      if (activeFilters.has(key)) {
        activeFilters.delete(key);
        btn.classList.remove('active');
      } else {
        activeFilters.add(key);
        btn.classList.add('active');
      }
      updateMarkers();
    });
    filterGrid.appendChild(btn);
  });

  // ── LEGEND LIST ─────────────────────────────────────────────
  const legendContent = document.getElementById('legend-content');

  Object.entries(CATS).forEach(([key, cat]) => {
    const group = document.createElement('div');
    group.className = 'legend-group';

    const title = document.createElement('div');
    title.className = 'legend-group-title';
    title.innerHTML = `<span class="legend-group-dot" style="background:${cat.color}"></span>${escapeHTML(cat.label)}`;
    group.appendChild(title);

    LOCS.filter((loc) => loc.cat === key).forEach((loc) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'legend-item';
      item.innerHTML = `
        <span class="legend-item-dot" style="background:${cat.color}"></span>
        <span>
          <span class="legend-item-name">${escapeHTML(loc.name)}</span>
          <span class="legend-item-region">${escapeHTML(loc.region)}</span>
        </span>`;
      item.addEventListener('click', () => openLoc(loc.id, { openPopup: true }));
      group.appendChild(item);
    });

    legendContent.appendChild(group);
  });

  // ── All-filter toggle ──────────────────────────────────────
  const filterTitle = document.getElementById('filter-title');
  filterTitle.addEventListener('dblclick', () => {
    if (activeFilters.size === Object.keys(CATS).length) {
      activeFilters.clear();
      document.querySelectorAll('.filter-btn').forEach((button) => button.classList.remove('active'));
    } else {
      Object.keys(CATS).forEach((key) => activeFilters.add(key));
      document.querySelectorAll('.filter-btn').forEach((button) => button.classList.add('active'));
    }
    updateMarkers();
  });
})();
