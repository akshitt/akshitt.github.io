/* Akshitt App Studio — Bold Swiss Kinetic Poster Hub */
const APPS = [
  {
    id: 'pyq-vault',
    index: '01',
    tier: 'featured',
    span: 'span-7',
    name: 'PYQ Vault',
    subtitle: 'UPSC & UPPSC Mains PYQs with Info Banks.',
    url: 'https://akshitt.github.io/pyq-vault/',
    repo: 'https://github.com/akshitt/pyq-vault',
    icon: './assets/icons/pyq-vault.png',
    accent: '#F5B942',
    tags: ['UPSC', 'UPPSC', 'Info Banks']
  },
  {
    id: 'ca-vault',
    index: '02',
    tier: 'featured',
    span: 'span-5',
    name: 'CA Vault',
    subtitle: 'Current affairs notes & revision cards.',
    url: 'https://akshitt.github.io/ca-vault/',
    repo: 'https://github.com/akshitt/ca-vault',
    icon: './assets/icons/ca-vault.png',
    accent: '#8DA4F7',
    tags: ['Current Affairs', 'Revision']
  },
  {
    id: 'mp-prelims',
    index: '03',
    tier: 'featured',
    span: 'span-5',
    name: 'MP Prelims',
    subtitle: '450 themes, 900 PYQs & 55-district map.',
    url: 'https://akshitt.github.io/MPPSC-Prelims-Prep/',
    repo: 'https://github.com/akshitt/MPPSC-Prelims-Prep',
    icon: './assets/icons/mp-prelims.png?v=2',
    accent: '#D96846',
    tags: ['MPPSC', '55 Districts', 'Atlas']
  },
  {
    id: 'cinespace',
    index: '04',
    tier: 'featured',
    span: 'span-7',
    name: 'CineSpace',
    subtitle: 'Cinema discovery & personal watchlist.',
    url: 'https://akshitt.github.io/CineSpace/',
    repo: 'https://github.com/akshitt/CineSpace',
    icon: './assets/icons/cinespace.png',
    accent: '#A994FF',
    tags: ['Cinema', 'Watchlist', 'Discovery']
  },
  {
    id: 'up-special-atlas',
    index: '05',
    tier: 'featured',
    name: 'UP Special Atlas',
    subtitle: 'Map-backed revision atlas for Uttar Pradesh.',
    url: 'https://akshitt.github.io/up-special-atlas/',
    repo: 'https://github.com/akshitt/up-special-atlas',
    icon: './assets/icons/up-special-atlas.svg',
    accent: '#C2413B',
    tags: ['Atlas', 'UPPSC']
  },
  {
    id: 'taigatv',
    index: '06',
    tier: 'featured',
    name: 'TaigaTV Launcher',
    subtitle: 'Ad-free Fire TV home launcher with 40 wallpapers & weather.',
    url: 'https://github.com/akshitt/TaigaTV',
    repo: 'https://github.com/akshitt/TaigaTV',
    icon: './assets/icons/taigatv.png',
    accent: '#2DD4BF',
    tags: ['Fire TV', 'Android', 'Launcher']
  },
  {
    id: 'omnicontrol',
    index: '07',
    tier: 'featured',
    category: 'tools',
    name: 'OmniControl',
    subtitle: 'Universal Bluetooth trackpad, voice mic, keyboard & video remote for Windows.',
    details: 'Turn any Android phone or Wear OS watch into a low-latency wireless trackpad, voice-typing mic, swipe keyboard, and media remote over Bluetooth RFCOMM — zero cloud, zero lag.',
    url: 'https://github.com/akshitt/OmniControl',
    repo: 'https://github.com/akshitt/OmniControl',
    icon: './assets/icons/omnicontrol.png',
    accent: '#E6C16C',
    tags: ['Windows', 'Android', 'Wear OS', 'Bluetooth']
  },
  {
    id: 'ai-2026',
    index: '08',
    tier: 'featured',
    category: 'decks',
    name: 'AI 2026 Keynote',
    subtitle: 'Interactive Jaipur Heritage bilingual deck: LLMs, Agents, Nano Banana 3 & safety.',
    details: 'Standalone mobile + laptop family presentation in English & Devanagari Hindi covering 2023–2026 AI evolution (Gemini Helium & Neon), live MoE & Task Mode GIFs, Nano Banana 3 tiger slider, real app connectors, 5 Mumbai HTML skills, Shastra Kosh, and safety rules.',
    url: 'https://akshitt.github.io/ai-2026/',
    repo: 'https://github.com/akshitt/akshitt.github.io/tree/master/ai-2026',
    icon: './assets/icons/ai-2026.png',
    accent: '#E0B84E',
    tags: ['Keynote', 'Hindi + EN', 'Standalone']
  },
  {
    id: 'trace-journal',
    index: '09',
    tier: 'secondary',
    category: 'tools',
    name: 'Trace Journal',
    subtitle: 'Quiet weekly reflection and personal log workspace.',
    details: 'Minimal, distraction-free weekly journaling space designed for calm long-form reflections and habit continuity.',
    url: 'https://akshitt.github.io/trace-journal/',
    repo: 'https://github.com/akshitt/trace-journal',
    accent: '#38BDF8',
    glyph: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>',
    tags: ['Journal', 'Notes']
  },
  {
    id: 'ujjayini-3d',
    index: '10',
    tier: 'secondary',
    category: 'decks',
    name: 'Ujjayani Simulator',
    subtitle: 'Playable Three.js slice of ancient Avanti (c. 500 BCE).',
    details: 'Interactive 3D browser vertical slice reconstructing the ancient Mahajanapada capital of Ujjayini in Three.js.',
    url: 'https://akshitt.github.io/ujjayini-mahajanapada-3js/',
    repo: 'https://github.com/akshitt/ujjayini-mahajanapada-3js',
    accent: '#FBBF24',
    glyph: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"></path><path d="M12 12l8-4.5"></path><path d="M12 12v9"></path><path d="M12 12L4 7.5"></path></svg>',
    tags: ['Three.js', 'History', '3D']
  },
  {
    id: 'firewatch',
    index: '11',
    tier: 'secondary',
    category: 'media',
    name: 'FireWatch Remote',
    subtitle: 'Galaxy Watch touchpad & D-Pad remote for Amazon Fire TV.',
    details: 'Smooth Wear OS companion remote + Fire TV receiver giving effortless wrist control over navigation and playback.',
    url: 'https://github.com/akshitt/FireWatch',
    repo: 'https://github.com/akshitt/FireWatch',
    accent: '#FB923C',
    glyph: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="6" width="10" height="12" rx="3"></rect><path d="M9 6V3h6v3"></path><path d="M9 18v3h6v3"></path><circle cx="12" cy="12" r="1.5"></circle></svg>',
    tags: ['Wear OS', 'Galaxy Watch', 'Fire TV']
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'exams', label: 'Exams' },
  { id: 'media', label: 'Media & TV' },
  { id: 'tools', label: 'Tools' },
  { id: 'decks', label: '3D & Decks' }
];
const APP_CAT_MAP = {
  'pyq-vault': 'exams',
  'ca-vault': 'exams',
  'mp-prelims': 'exams',
  'up-special-atlas': 'exams',
  'cinespace': 'media',
  'taigatv': 'media',
  'firewatch': 'media',
  'omnicontrol': 'tools',
  'trace-journal': 'tools',
  'ai-2026': 'decks',
  'ujjayini-3d': 'decks'
};
const INFO_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>`;
let activeCategory = 'all';

const ARROW_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M8 7h9v9"></path></svg>`;
const GITHUB_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`;
const SEARCH_SVG = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>`;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const auraLayer = document.getElementById('auraLayer');
const posterDot = document.querySelector('.poster-dot');
const launchRipple = document.getElementById('launchRipple');

function setAura(color) {
  if (!color) {
    auraLayer.classList.remove('is-active');
    if (posterDot) posterDot.style.backgroundColor = '';
    return;
  }
  auraLayer.style.setProperty('--aura-color', color);
  auraLayer.classList.add('is-active');
  if (posterDot) posterDot.style.backgroundColor = color;
}

function triggerLaunch(url, accent, x, y) {
  if (reducedMotion) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  launchRipple.style.left = `${x}px`;
  launchRipple.style.top = `${y}px`;
  launchRipple.style.background = accent;
  launchRipple.classList.remove('is-expanding');
  void launchRipple.offsetWidth;
  launchRipple.classList.add('is-expanding');
  window.open(url, '_blank', 'noopener,noreferrer');
}

/* Render Featured 4 Bento Cards */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  grid.innerHTML = APPS.filter(a => a.tier === 'featured').map((app, idx) => `
    <a class="app-card" href="${app.url}" target="_blank" rel="noopener noreferrer" data-app-id="${app.id}" data-cat="${APP_CAT_MAP[app.id] || 'tools'}" style="--accent:${app.accent};animation-delay:${idx * 45}ms">
      <span class="card-sheen" aria-hidden="true"></span>
      <span class="card-foil" aria-hidden="true"></span>
      <div class="card-top">
        <div class="icon-well">
          <img src="${app.icon}" alt="${app.name} icon" loading="eager" decoding="async" />
        </div>
        <div class="card-index-wrap">
          <div class="index-row">
            <button type="button" class="info-btn" data-info-id="${app.id}" aria-label="Preview ${app.name}" title="Details">
              ${INFO_SVG}
            </button>
            <span class="repo-link" role="link" tabindex="0" data-repo-url="${app.repo}" aria-label="${app.name} GitHub repository" title="GitHub">
              ${GITHUB_SVG}
            </span>
            <span class="card-index">${app.index}</span>
          </div>
          <span class="status-pill" data-status-for="${app.id}">
            <span class="s-dot" aria-hidden="true"></span>
            <span class="s-txt">Checking</span>
          </span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-title">${app.name}</h3>
          <span class="launch-arrow" aria-hidden="true">${ARROW_SVG}</span>
        </div>
        <p class="card-desc">${app.subtitle}</p>
      </div>
    </a>
  `).join('');

  grid.querySelectorAll('.app-card').forEach(card => {
    const app = APPS.find(a => a.id === card.dataset.appId);
    let rafId = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    function animateTilt() {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      card.style.transform = `perspective(950px) rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`;
      if (Math.abs(tx - cx) > 0.04 || Math.abs(ty - cy) > 0.04) {
        rafId = requestAnimationFrame(animateTilt);
      } else {
        rafId = null;
      }
    }

    card.addEventListener('pointerenter', () => setAura(app.accent));
    card.addEventListener('focus', () => setAura(app.accent));
    card.addEventListener('blur', () => setAura(null));

    card.addEventListener('pointermove', e => {
      if (reducedMotion || e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      tx = (px - 0.5) * 9.5;
      ty = (0.5 - py) * 7.5;
      if (!rafId) rafId = requestAnimationFrame(animateTilt);
    });

    card.addEventListener('pointerleave', () => {
      setAura(null);
      tx = 0;
      ty = 0;
      if (!reducedMotion && !rafId) rafId = requestAnimationFrame(animateTilt);
    });

    card.addEventListener('click', e => {
      const infoTrigger = e.target.closest('[data-info-id]');
      if (infoTrigger) {
        e.preventDefault();
        e.stopPropagation();
        openSpotlight(infoTrigger.dataset.infoId);
        return;
      }
      const repoTrigger = e.target.closest('[data-repo-url]');
      if (repoTrigger) {
        e.preventDefault();
        e.stopPropagation();
        window.open(repoTrigger.dataset.repoUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      triggerLaunch(app.url, app.accent, e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
    });

    card.querySelector('[data-repo-url]')?.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        window.open(app.repo, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

/* Render Secondary "Also Live" Cards */
function renderSecondary() {
  const grid = document.getElementById('secondaryGrid');
  grid.innerHTML = APPS.filter(a => a.tier === 'secondary').map((app, idx) => `
    <a class="mini-card" href="${app.url}" target="_blank" rel="noopener noreferrer" data-app-id="${app.id}" data-cat="${APP_CAT_MAP[app.id] || 'tools'}" style="--accent:${app.accent};animation-delay:${220 + idx * 45}ms">
      <div class="mini-glyph ${app.icon ? 'has-icon' : ''}" aria-hidden="true">${app.icon ? `<img src="${app.icon}" alt="${app.name} icon" />` : app.glyph}</div>
      <div class="mini-text">
        <h3 class="mini-title">${app.name}</h3>
        <p class="mini-sub">${app.subtitle}</p>
      </div>
      <span class="mini-actions">
        <button type="button" class="info-btn" data-info-id="${app.id}" aria-label="Preview ${app.name}" title="Details">${INFO_SVG}</button>
        <span class="mini-arrow" aria-hidden="true">${ARROW_SVG}</span>
      </span>
    </a>
  `).join('');

  grid.querySelectorAll('.mini-card').forEach(card => {
    const app = APPS.find(a => a.id === card.dataset.appId);
    card.addEventListener('pointerenter', () => setAura(app.accent));
    card.addEventListener('pointerleave', () => setAura(null));
    card.addEventListener('click', e => {
      const infoTrigger = e.target.closest('[data-info-id]');
      if (infoTrigger) {
        e.preventDefault();
        e.stopPropagation();
        openSpotlight(infoTrigger.dataset.infoId);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      triggerLaunch(app.url, app.accent, e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
    });
  });
}

/* Render Tactile Bottom App Dock */
function renderDock() {
  const dock = document.getElementById('appDock');
  const featured = APPS.filter(a => a.tier === 'featured');
  dock.innerHTML = featured.map(app => `
    <a class="dock-item" href="${app.url}" target="_blank" rel="noopener noreferrer" data-label="${app.name}" data-app-id="${app.id}" aria-label="${app.name}">
      <img src="${app.icon}" alt="" loading="eager" />
    </a>
  `).join('') + `
    <span class="dock-divider" aria-hidden="true"></span>
    <button type="button" class="dock-search-btn" id="dockSearchBtn" aria-label="Search apps">${SEARCH_SVG}</button>
  `;

  dock.querySelectorAll('.dock-item').forEach(item => {
    const app = APPS.find(a => a.id === item.dataset.appId);
    item.addEventListener('pointerenter', () => setAura(app.accent));
    item.addEventListener('pointerleave', () => setAura(null));
    item.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      triggerLaunch(app.url, app.accent, e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight - 40);
    });
  });

  dock.querySelector('#dockSearchBtn')?.addEventListener('click', openPalette);
}

/* Non-blocking Live Micro-Status Probes */
function probeStatuses() {
  APPS.filter(a => a.tier === 'featured').forEach(app => {
    const pill = document.querySelector(`[data-status-for="${app.id}"]`);
    const txt = pill?.querySelector('.s-txt');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    fetch(app.url, { method: 'HEAD', mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
      .then(() => {
        pill?.classList.add('is-online');
        if (txt) txt.textContent = 'Online';
      })
      .catch(() => {
        if (txt) txt.textContent = 'Ready';
      })
      .finally(() => {
        clearTimeout(timer);
      });
  });
}

/* Command Palette Launcher */
const paletteBackdrop = document.getElementById('paletteBackdrop');
const paletteInput = document.getElementById('paletteInput');
const paletteResults = document.getElementById('paletteResults');
let filteredApps = [...APPS];
let selectedIndex = 0;

function renderPaletteResults() {
  if (!filteredApps.length) {
    paletteResults.innerHTML = `<div class="pal-empty">No matching apps found.</div>`;
    return;
  }
  paletteResults.innerHTML = filteredApps.map((app, i) => `
    <a class="pal-item ${i === selectedIndex ? 'is-selected' : ''}" href="${app.url}" target="_blank" rel="noopener noreferrer" data-pal-idx="${i}" role="option" aria-selected="${i === selectedIndex}">
      <span class="pal-icon" style="background:${app.icon ? 'transparent' : `color-mix(in srgb, ${app.accent} 18%, transparent)`};color:${app.accent}">
        ${app.icon ? `<img src="${app.icon}" alt="" />` : app.glyph}
      </span>
      <span class="pal-meta">
        <div class="pal-name">${app.name}</div>
        <div class="pal-desc">${app.subtitle}</div>
      </span>
    </a>
  `).join('');

  paletteResults.querySelectorAll('.pal-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      selectedIndex = Number(el.dataset.palIdx);
      updatePaletteSelection();
    });
    el.addEventListener('click', e => {
      const app = filteredApps[Number(el.dataset.palIdx)];
      if (!app || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      closePalette();
      triggerLaunch(app.url, app.accent, window.innerWidth / 2, window.innerHeight / 2);
    });
  });
}

function updatePaletteSelection() {
  paletteResults.querySelectorAll('.pal-item').forEach((el, i) => {
    el.classList.toggle('is-selected', i === selectedIndex);
    el.setAttribute('aria-selected', String(i === selectedIndex));
  });
}

function openPalette() {
  closeGear();
  paletteBackdrop.hidden = false;
  paletteInput.value = '';
  filteredApps = [...APPS];
  selectedIndex = 0;
  renderPaletteResults();
  setTimeout(() => paletteInput.focus(), 10);
}

function closePalette() {
  paletteBackdrop.hidden = true;
}

paletteInput.addEventListener('input', () => {
  const q = paletteInput.value.trim().toLowerCase();
  filteredApps = !q ? [...APPS] : APPS.filter(a =>
    a.name.toLowerCase().includes(q) ||
    a.subtitle.toLowerCase().includes(q) ||
    a.tags.some(t => t.toLowerCase().includes(q))
  );
  selectedIndex = 0;
  renderPaletteResults();
});

paletteInput.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (filteredApps.length) {
      selectedIndex = (selectedIndex + 1) % filteredApps.length;
      updatePaletteSelection();
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (filteredApps.length) {
      selectedIndex = (selectedIndex - 1 + filteredApps.length) % filteredApps.length;
      updatePaletteSelection();
    }
  } else if (e.key === 'Enter' && filteredApps[selectedIndex]) {
    e.preventDefault();
    const app = filteredApps[selectedIndex];
    closePalette();
    triggerLaunch(app.url, app.accent, window.innerWidth / 2, window.innerHeight / 2);
  }
});

document.getElementById('openPaletteBtn').addEventListener('click', openPalette);
document.getElementById('paletteCloseBtn').addEventListener('click', closePalette);
paletteBackdrop.addEventListener('click', e => {
  if (e.target === paletteBackdrop) closePalette();
});

/* Gear Popover & Dual-Hue Theme Engine */
const gearBtn = document.getElementById('gearBtn');
const gearPopover = document.getElementById('gearPopover');
const gearWrap = document.getElementById('gearWrap');
const lightHueSlider = document.getElementById('lightHueSlider');
const darkHueSlider = document.getElementById('darkHueSlider');
const lightHueVal = document.getElementById('lightHueVal');
const darkHueVal = document.getElementById('darkHueVal');
const dockToggle = document.getElementById('dockToggle');
const metaThemeColor = document.getElementById('metaThemeColor');

function syncThemeColor() {
  const theme = document.documentElement.getAttribute('data-theme');
  const lh = Number(lightHueSlider.value);
  const dh = Number(darkHueSlider.value);
  const color = theme === 'dark' ? `hsl(${dh}, 24%, 8%)` : `hsl(${lh}, 30%, 95.5%)`;
  metaThemeColor.setAttribute('content', color);
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.setTheme === theme);
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('hub_theme', theme); } catch (e) {}
  syncThemeColor();
}

function initSettings() {
  const lh = localStorage.getItem('hub_light_hue') ?? '32';
  const dh = localStorage.getItem('hub_dark_hue') ?? '232';
  lightHueSlider.value = lh;
  darkHueSlider.value = dh;
  lightHueVal.textContent = `${lh}°`;
  darkHueVal.textContent = `${dh}°`;
  document.documentElement.style.setProperty('--light-hue', lh);
  document.documentElement.style.setProperty('--dark-hue', dh);

  const dockOn = localStorage.getItem('hub_dock') !== 'off';
  dockToggle.setAttribute('aria-checked', String(dockOn));
  document.body.classList.toggle('dock-hidden', !dockOn);
  syncThemeColor();
}

function openGear() {
  gearPopover.hidden = false;
  gearBtn.setAttribute('aria-expanded', 'true');
}

function closeGear() {
  gearPopover.hidden = true;
  gearBtn.setAttribute('aria-expanded', 'false');
}

gearBtn.addEventListener('click', e => {
  e.stopPropagation();
  gearPopover.hidden ? openGear() : closeGear();
});

document.addEventListener('click', e => {
  if (!gearPopover.hidden && !gearWrap.contains(e.target)) closeGear();
});

window.addEventListener('blur', closeGear);

document.querySelectorAll('.seg-btn').forEach(btn => {
  btn.addEventListener('click', () => setTheme(btn.dataset.setTheme));
});

lightHueSlider.addEventListener('input', () => {
  const v = lightHueSlider.value;
  lightHueVal.textContent = `${v}°`;
  document.documentElement.style.setProperty('--light-hue', v);
  try { localStorage.setItem('hub_light_hue', v); } catch (e) {}
  syncThemeColor();
});

darkHueSlider.addEventListener('input', () => {
  const v = darkHueSlider.value;
  darkHueVal.textContent = `${v}°`;
  document.documentElement.style.setProperty('--dark-hue', v);
  try { localStorage.setItem('hub_dark_hue', v); } catch (e) {}
  syncThemeColor();
});

dockToggle.addEventListener('click', () => {
  const next = dockToggle.getAttribute('aria-checked') !== 'true';
  dockToggle.setAttribute('aria-checked', String(next));
  document.body.classList.toggle('dock-hidden', !next);
  try { localStorage.setItem('hub_dock', next ? 'on' : 'off'); } catch (e) {}
});

/* Silent keyboard shortcuts (never printed anywhere in the UI) */
document.addEventListener('keydown', e => {
  const tag = (e.target && e.target.tagName) || '';
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    paletteBackdrop.hidden ? openPalette() : closePalette();
    return;
  }
  if (e.key === 'Escape') {
    if (!paletteBackdrop.hidden) closePalette();
    if (!gearPopover.hidden) closeGear();
    if (!spotlightBackdrop.hidden) closeSpotlight();
    return;
  }
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === '/') {
    e.preventDefault();
    openPalette();
  } else if (e.key.toLowerCase() === 'd') {
    const cur = document.documentElement.getAttribute('data-theme');
    setTheme(cur === 'dark' ? 'light' : 'dark');
  }
});

/* Online-Only PWA Install & Update Flow */
const installAppBtn = document.getElementById('installAppBtn');
const iosInstallHint = document.getElementById('iosInstallHint');
let deferredPrompt = null;

const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

if (isIOS && !isStandalone) {
  iosInstallHint.hidden = false;
}

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  if (!isStandalone) installAppBtn.hidden = false;
});

installAppBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installAppBtn.hidden = true;
  closeGear();
});

window.addEventListener('appinstalled', () => {
  installAppBtn.hidden = true;
  iosInstallHint.hidden = true;
});

const updateToast = document.getElementById('updateToast');
const reloadUpdateBtn = document.getElementById('reloadUpdateBtn');
let waitingWorker = null;

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      if (reg.waiting && navigator.serviceWorker.controller) {
        waitingWorker = reg.waiting;
        updateToast.hidden = false;
      }
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            waitingWorker = nw;
            updateToast.hidden = false;
          }
        });
      });
    }).catch(() => {});
  });

  reloadUpdateBtn.addEventListener('click', () => {
    if (waitingWorker) waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    location.reload();
  });
}

/* Category Filter Pills */
function renderFilters() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map(cat => {
    const count = cat.id === 'all'
      ? APPS.length
      : APPS.filter(a => (APP_CAT_MAP[a.id] || 'tools') === cat.id).length;
    return `<button type="button" class="filter-pill ${cat.id === activeCategory ? 'is-active' : ''}" data-filter="${cat.id}">${cat.label}<span class="f-count">${count}</span></button>`;
  }).join('');

  bar.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter;
      bar.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('is-active', b === btn));
      applyFilter();
    });
  });
}

function applyFilter() {
  let featVisible = 0, secVisible = 0;
  document.querySelectorAll('#featuredGrid .app-card').forEach(el => {
    const show = activeCategory === 'all' || el.dataset.cat === activeCategory;
    el.classList.toggle('is-filtered-out', !show);
    if (show) featVisible++;
  });
  document.querySelectorAll('#secondaryGrid .mini-card').forEach(el => {
    const show = activeCategory === 'all' || el.dataset.cat === activeCategory;
    el.classList.toggle('is-filtered-out', !show);
    if (show) secVisible++;
  });
  document.getElementById('featuredSection').style.display = featVisible ? '' : 'none';
  document.getElementById('secondarySection').style.display = secVisible ? '' : 'none';
}

/* Tactile App Spotlight / Quick-Preview Modal */
const spotlightBackdrop = document.getElementById('spotlightBackdrop');
function openSpotlight(id) {
  const app = APPS.find(a => a.id === id);
  if (!app) return;
  const catObj = CATEGORIES.find(c => c.id === (APP_CAT_MAP[app.id] || 'tools'));
  const iconBox = document.getElementById('spotIcon');
  iconBox.innerHTML = app.icon
    ? `<img src="${app.icon}" alt="${app.name}" />`
    : `<span style="color:${app.accent};display:grid;place-items:center;">${app.glyph}</span>`;
  document.getElementById('spotCat').textContent = catObj ? catObj.label : app.tier;
  document.getElementById('spotTitle').textContent = app.name;
  document.getElementById('spotDesc').textContent = app.details || app.subtitle;
  document.getElementById('spotTags').innerHTML = (app.tags || []).map(t => `<span class="spot-tag">${t}</span>`).join('');
  document.getElementById('spotOpenLink').href = app.url;
  const repoEl = document.getElementById('spotRepoLink');
  if (app.repo) { repoEl.href = app.repo; repoEl.style.display = ''; } else { repoEl.style.display = 'none'; }
  const stPill = document.querySelector(`[data-status-for="${app.id}"] .s-txt`);
  document.getElementById('spotStatusTxt').textContent = stPill ? stPill.textContent : 'Live';
  spotlightBackdrop.hidden = false;
}
function closeSpotlight() { spotlightBackdrop.hidden = true; }
document.getElementById('spotCloseBtn').addEventListener('click', closeSpotlight);
spotlightBackdrop.addEventListener('click', e => { if (e.target === spotlightBackdrop) closeSpotlight(); });

/* Decorative Rotating Mandalas */
['hubMandala1', 'hubMandala2'].forEach(id => {
  const g = document.getElementById(id);
  if (!g) return;
  for (let i = 0; i < 12; i++) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M100 8 C112 34, 118 58, 100 78 C82 58, 88 34, 100 8 Z');
    p.setAttribute('transform', `rotate(${i * 30} 100 100)`);
    g.appendChild(p);
  }
});

/* Floating Scroll-to-Top Pill */
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('is-visible', window.scrollY > 260);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* Boot */
renderFilters();
renderFeatured();
renderSecondary();
renderDock();
initSettings();
probeStatuses();
