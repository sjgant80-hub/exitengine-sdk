// exitengine SDK · sovereign single-file library · MIT · AI-Native Solutions
// Extracted from exitengine/index.html · 19189 bytes of source logic
// Public-safe: no primes/glyphs/dyad references

'use strict';
const NODE = {
  id: 'exitengine',
  name: 'ExitEngine',
  prime: 617,
  domain: 'sovereign business OS · for the laid off',
  version: '2.0.0',
  built: '2026-06-05',
};
/* ═══════════ TOOL REGISTRY ═══════════ */
const TOOLS = [
  { id: 'tutor',      ico: '🎓', title: 'AI Tutor',     desc: '5-phase Jungian journey from laid-off to sovereign', href: 'tutor.html', external: false },
  { id: 'crm',        ico: '🎯', title: 'CRM',           desc: 'Client pipeline · follow-ups · win/loss tracking', href: 'tools/crm.html', external: false },
  { id: 'accounts',   ico: '💷', title: 'Accounts',      desc: 'Invoicing · tax · expenses · multi-currency', href: 'tools/accounts.html', external: false },
  { id: 'site',       ico: '🌐', title: 'Website',       desc: 'Generate a one-page portfolio from your config', href: 'tools/site.html', external: false },
  { id: 'analytics',  ico: '📊', title: 'Analytics',     desc: 'Live cross-tool dashboard · revenue · pipeline', href: 'tools/analytics.html', external: false },
  { id: 'scheduler',  ico: '📅', title: 'Scheduler',     desc: 'Booking + calendar · obsolete Calendly', href: 'tools/scheduler.html', external: false },
  { id: 'email',      ico: '📧', title: 'Email Lists',   desc: 'Sequences + follow-ups · obsolete Mailchimp', href: 'tools/email.html', external: false },
  { id: 'forms',      ico: '📝', title: 'Forms',         desc: 'Intake forms + lead capture · obsolete Typeform', href: 'tools/forms.html', external: false },
  { id: 'proposals',  ico: '📄', title: 'Proposals',     desc: 'Quote + proposal generator', href: 'tools/proposals.html', external: false },
  { id: 'legal',      ico: '⚖',  title: 'Legal',         desc: 'GroundLevel · 60 templates · contracts · disputes', href: 'tools/legal.html', external: false },
  { id: 'social',     ico: '📱', title: 'Social',        desc: 'LinkedIn strategy + posting (FallPost)', href: 'tools/social.html', external: false },
];
const LEARN = [
  { id: 'start',    ico: '🌱', title: 'Just got laid off, now what?', desc: 'The first 72 hours · what to do · what NOT to do', href: 'learn/start.html' },
  { id: 'pricing',  ico: '💰', title: 'How to price yourself',         desc: 'Hourly · day · project · the rate that makes sense', href: 'learn/pricing.html' },
  { id: 'clients',  ico: '🤝', title: 'How to find your first client', desc: '10 contacts from your last role · the warm-network method', href: 'learn/clients.html' },
  { id: 'money',    ico: '💷', title: 'Invoicing, tax, getting paid',   desc: 'First invoice · VAT · LBA · keeping it simple', href: 'learn/money.html' },
  { id: 'grow',     ico: '📈', title: 'From 1 client to 10',             desc: 'Pipeline · referrals · repeat business · sustainability', href: 'learn/grow.html' },
];
/* ═══════════ CONFIG · single source of truth ═══════════ */
const STORE_KEY = 'exitengine.config';
const DEFAULT_CONFIG = {
  name: '',
  business: '',
  industry: '',
  currency: 'GBP',
  tax_region: 'UK',
  vat_registered: false,
  hourly_rate: 100,
  day_rate: 800,
  api_provider: '',
  api_key: '',
  email: '',
  linkedin: '',
  payment_details: { bank: '', sort_code: '', account_number: '' },
  _meta: { version: NODE.version, prime: NODE.prime, tutor_phase: 1, lessons_completed: [], first_run: true }
};
let CONFIG = DEFAULT_CONFIG;
function loadConfig() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      CONFIG = { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
      CONFIG._meta = { ...DEFAULT_CONFIG._meta, ...(CONFIG._meta || {}) };
      return;
    }
  } catch (_) {}
  // first run — try the bundled config.json
  fetch('config.json').then(r => r.ok ? r.json() : null).then(j => {
    if (j) {
      const cleaned = {};
      for (const [k, v] of Object.entries(j)) {
        if (!k.startsWith('_') || k === '_meta') cleaned[k] = v;
      }
      CONFIG = { ...DEFAULT_CONFIG, ...cleaned };
      CONFIG._meta = { ...DEFAULT_CONFIG._meta, ...(CONFIG._meta || {}) };
      saveConfigSilent();
    }
  }).catch(() => {});
}
function saveConfigSilent() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(CONFIG)); } catch (_) {}
  emitMesh('config:update', CONFIG);
}
function saveConfig() {
  if (CONFIG._meta) CONFIG._meta.first_run = false;
  saveConfigSilent();
  toast('saved · everything updates', 'success');
  renderDashboard();
  goTab('dashboard');
}
function fillConfigForm() {
  set('cfg_name', CONFIG.name);
  set('cfg_business', CONFIG.business);
  set('cfg_industry', CONFIG.industry);
  set('cfg_currency', CONFIG.currency);
  set('cfg_hourly', CONFIG.hourly_rate);
  set('cfg_day', CONFIG.day_rate);
  set('cfg_email', CONFIG.email);
  set('cfg_linkedin', CONFIG.linkedin);
  set('cfg_apiprov', CONFIG.api_provider);
  set('cfg_apikey', CONFIG.api_key);
  set('cfg_bank', CONFIG.payment_details?.bank);
  set('cfg_sort', CONFIG.payment_details?.sort_code);
  set('cfg_acct', CONFIG.payment_details?.account_number);
}
function exportConfig() {
  const blob = new Blob([JSON.stringify(CONFIG, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'config.json'; a.click();
  URL.revokeObjectURL(url);
  toast('config.json downloaded', 'success');
}
function importConfig() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'application/json';
  input.onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(r.result);
        CONFIG = { ...DEFAULT_CONFIG, ...j };
        CONFIG._meta = { ...DEFAULT_CONFIG._meta, ...(CONFIG._meta || {}) };
        saveConfigSilent();
        fillConfigForm();
        toast('config imported', 'success');
        renderDashboard();
      } catch (_) {
        toast('invalid config.json', 'error');
      }
    };
    r.readAsText(f);
  };
  input.click();
}
/* ═══════════ DOWNLOAD BUNDLE ═══════════ */
async function downloadBundle() {
  modal({
    title: 'Download offline bundle',
    body: `<p>This downloads the canonical ExitEngine ZIP from GitHub — the same files you forked, plus your current <code>config.json</code> seeded with your data.</p>
    <p>Unzip to a folder or USB stick. Open <code>index.html</code> in any browser. Run forever.</p>
    <p class="small dim">If you have customised any tool files in your fork, download from your own GitHub repo's "Download ZIP" button instead — that way your customisations come with you.</p>`,
    actions: [
      { label: 'Open canonical download', kind: 'primary', onClick: () => {
        closeModal();
      }},
      { label: 'Just download my config', kind: 'ghost', onClick: () => { exportConfig(); closeModal(); }},
      { label: 'Cancel', kind: 'ghost', onClick: closeModal },
    ]
  });
}
/* ═══════════ MESH (fall-signal) ═══════════ */
let MESH = null;
const STATE = { leads: [], invoices: [], deals: [], events: [] };
function emitMesh(kind, payload) {
  try {
    if (!MESH) MESH = new BroadcastChannel('fall-signal');
    MESH.postMessage({ source: NODE.id, kind, payload });
  } catch (_) {}
}
function listenMesh() {
  try {
    const ch = new BroadcastChannel('fall-signal');
    ch.onmessage = (e) => {
      const m = e.data || {};
      if (m.source === NODE.id) return;
      handleMeshMessage(m);
    };
  } catch (_) {}
}
function handleMeshMessage(m) {
  // listen for events emitted by sibling tools
  if (m.kind === 'crm:lead_added' || m.kind === 'crm:deal_added') {
    STATE.leads.push(m.payload);
    renderDashboard();
  }
  if (m.kind === 'accounts:invoice_sent') {
    STATE.invoices.push(m.payload);
    renderDashboard();
  }
}
/* ═══════════ DASHBOARD render ═══════════ */
function loadDashboardState() {
  // each tool stores its data in localStorage under its own key
  try {
    STATE.leads = JSON.parse(localStorage.getItem('exitengine.crm.leads') || '[]');
  } catch (_) { STATE.leads = []; }
  try {
    STATE.invoices = JSON.parse(localStorage.getItem('exitengine.accounts.invoices') || '[]');
  } catch (_) { STATE.invoices = []; }
}
function fmtMoney(n) {
  const symbols = { GBP: '£', USD: '$', EUR: '€', AUD: 'A$', THB: '฿', SGD: 'S$', AED: 'د.إ' };
  const s = symbols[CONFIG.currency] || CONFIG.currency + ' ';
  const v = Number(n) || 0;
  return s + v.toLocaleString(undefined, { maximumFractionDigits: 0 });
}
function renderDashboard() {
  loadDashboardState();
  // Stats
  const pipeline = STATE.leads.filter(l => !['won', 'lost'].includes(l.stage)).reduce((s, l) => s + (+l.value || 0), 0);
  const now = new Date(); const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const revenue = STATE.invoices.filter(i => i.status === 'paid' && new Date(i.paid_at || i.created) >= monthStart).reduce((s, i) => s + (+i.amount || 0), 0);
  const overdue = STATE.invoices.filter(i => i.status === 'sent' && new Date(i.due_date) < now).reduce((s, i) => s + (+i.amount || 0), 0);
  const activeLeads = STATE.leads.filter(l => !['won', 'lost'].includes(l.stage)).length;
  // Welcome / next action
  renderWelcome();
  renderNextAction();
  renderTutorCta();
  // Config chip
  if (CONFIG._meta?.first_run || !CONFIG.name) {
    chip.textContent = 'configure';
    dot.style.background = 'var(--amber)';
  } else {
    chip.textContent = CONFIG.business || CONFIG.name;
    dot.style.background = 'var(--success)';
  }
  // Tools grid
  tg.innerHTML = '';
  TOOLS.forEach(t => {
    const card = document.createElement('a');
    card.className = 'tool-card';
    card.href = t.href;
    if (t.external) { card.target = '_blank'; card.rel = 'noopener'; }
    card.innerHTML = `
      <span class="ico">${t.ico}</span>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
      ${t.external ? '<span class="ext">↗ estate</span>' : ''}
    `;
    tg.appendChild(card);
  });
  // Learn grid
  lg.innerHTML = '';
  LEARN.forEach(l => {
    const card = document.createElement('a');
    card.className = 'tool-card';
    card.href = l.href;
    card.innerHTML = `
      <span class="ico">${l.ico}</span>
      <h3>${l.title}</h3>
      <p>${l.desc}</p>
    `;
    lg.appendChild(card);
  });
}
function renderWelcome() {
  if (CONFIG._meta?.first_run || !CONFIG.name) {
    mount.innerHTML = `
      <div class="hero">
        <h1>You just got laid off.<br>Here's your company.</h1>
        <p class="lead">10 tools. Connected. Free. Sovereign. Configure once below — every tool reads from one file. Or jump straight to the Tutor and let her walk you through it.</p>
      </div>
    `;
  } else {
    const greeting = greetingForTime();
    mount.innerHTML = `
      <div class="hero">
        <h1>${greeting}, ${escapeHtml(CONFIG.name.split(' ')[0])}.</h1>
        <p class="lead">Your company's running. Here's where it stands today.</p>
      </div>
    `;
  }
}
function renderTutorCta() {
  const phase = CONFIG._meta?.tutor_phase || 1;
  const phaseNames = ['', 'wound', 'shadow', 'rebirth', 'integration', 'sovereign'];
  if (phase >= 5) {
    mount.innerHTML = '';
    return;
  }
  const headlines = {
    1: 'Phase 1 · the wound',
    2: 'Phase 2 · the shadow',
    3: 'Phase 3 · the rebirth',
    4: 'Phase 4 · the integration',
    5: 'Phase 5 · the sovereign',
  };
  const subs = {
    1: 'Acknowledge the loss. Sit with it. The tutor opens with this — no rushing past the grief.',
    2: 'The skills belonged to you, not the company. The tutor reframes 12 years of work as portable equity.',
    3: 'Build the company. Set up the CRM. Pick a price. Send the first outreach. Action erodes grief.',
    4: 'You\'re not an ex-employee anymore. You\'re a business owner. The tutor shifts to coaching.',
    5: 'You don\'t need the tutor anymore. Take it offline. Run from USB. The middleman is gone.',
  };
  mount.innerHTML = `
    <div class="tutor-cta">
      <div class="phase">${headlines[phase]}</div>
      <h2>The tutor is here when you're ready.</h2>
      <p>${subs[phase]}</p>
      <div class="btn-row">
        <a href="tutor.html" class="btn btn-primary">Open the tutor</a>
        <a href="learn/start.html" class="btn btn-ghost">Read first · "just got laid off"</a>
      </div>
    </div>
  `;
}
function renderNextAction() {
  const action = computeNextAction();
  if (!action) { mount.innerHTML = ''; return; }
  mount.innerHTML = `
    <div class="next-action">
      <div class="icon">${action.icon}</div>
      <div class="body">
        <h3>next action</h3>
        <p>${action.text}</p>
      </div>
      ${action.href ? `<a class="btn btn-amber btn-sm" href="${action.href}">do it</a>` : ''}
    </div>
  `;
}
function computeNextAction() {
  if (CONFIG._meta?.first_run || !CONFIG.name) {
    return { icon: '👋', text: 'Open the tutor · she\'ll ask what you did for a living, and configure everything around that.', href: 'tutor.html' };
  }
  const now = new Date();
  // overdue invoice first
  const od = STATE.invoices.find(i => i.status === 'sent' && new Date(i.due_date) < now);
  if (od) return { icon: '💸', text: `Invoice ${od.id || ''} is overdue · chase it. (Legal tab has the Letter Before Action template.)`, href: 'https://sjgant80-hub.github.io/groundlevel/' };
  // stale lead
  const stale = STATE.leads.find(l => l.stage && !['won', 'lost'].includes(l.stage) && l.last_touch && (now - new Date(l.last_touch)) / 86400000 > 7);
  if (stale) return { icon: '🤝', text: `${stale.name || 'A lead'} hasn't heard from you in over a week. Re-engage.`, href: 'tools/crm.html' };
  // no leads
  if (STATE.leads.length === 0) {
    return { icon: '📇', text: 'Add your top 10 contacts to the CRM. The first client is almost always already in your phone.', href: 'tools/crm.html' };
  }
  // no invoices
  if (STATE.invoices.length === 0 && STATE.leads.some(l => l.stage === 'won')) {
    return { icon: '🧾', text: 'You have a won deal but no invoice yet. Open Accounts and send the first invoice.', href: 'tools/accounts.html' };
  }
  // no website
  if (!CONFIG.linkedin && !CONFIG.website) {
    return { icon: '🌐', text: 'Generate your one-page site from the Website tool. Two minutes.', href: 'tools/site.html' };
  }
  return null;
}
function greetingForTime() {
  const h = new Date().getHours();
  if (h < 5) return 'Late night';
  if (h < 12) return 'Morning';
  if (h < 18) return 'Afternoon';
  return 'Evening';
}
/* ═══════════ helpers ═══════════ */
function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function goTab(tab) {
  if (v) v.classList.add('active');
  if (tab === 'dashboard') renderDashboard();
  if (tab === 'config') { fillConfigForm(); }
}
let toastTimer;
function toast(msg, kind) {
  t.className = 'toast ' + (kind || '');
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}
function modal(opts) {
  actions.innerHTML = '';
  (opts.actions || [{ label: 'Close', kind: 'ghost', onClick: closeModal }]).forEach(a => {
    const b = document.createElement('button');
    b.className = `btn btn-${a.kind || 'ghost'}`;
    b.textContent = a.label;
    b.onclick = () => (a.onClick || closeModal)();
    actions.appendChild(b);
  });
}
/* expose tutor → window so tutor.html can read config too */
  getConfig: () => CONFIG,
  setConfig: (c) => { CONFIG = { ...CONFIG, ...c }; saveConfigSilent(); renderDashboard(); },
  setPhase: (n) => { if (!CONFIG._meta) CONFIG._meta = {}; CONFIG._meta.tutor_phase = n; saveConfigSilent(); renderDashboard(); },
  addCompletedLesson: (id) => {
    if (!CONFIG._meta) CONFIG._meta = {};
    if (!CONFIG._meta.lessons_completed) CONFIG._meta.lessons_completed = [];
    if (!CONFIG._meta.lessons_completed.includes(id)) CONFIG._meta.lessons_completed.push(id);
    saveConfigSilent(); renderDashboard();
  },
  version: NODE.version,
};
/* ═══════════ BOOT ═══════════ */
loadConfig();
listenMesh();
renderDashboard();

// Named exports for the primary API surface
export { loadConfig };
export { saveConfigSilent };
export { saveConfig };
export { fillConfigForm };
export { exportConfig };
export { importConfig };
export { downloadBundle };
export { emitMesh };
export { listenMesh };
export { handleMeshMessage };

export { NODE };
export { TOOLS };
export { LEARN };
export { STORE_KEY };
export { DEFAULT_CONFIG };
export { STATE };
