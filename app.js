/* ================================================================
   LineWatch — app.js
   B1: Data Schema | B2: State Store | B3: Seed Data | B4: Aggregations
   F2-F3: Navigation | F4-F8: Report Form | F9-F13: Feed
   F14-F17: Dashboard | F18-F21: Reinforcements | F22: FAB
================================================================ */

'use strict';

// ── B1: DATA SCHEMA ─────────────────────────────────────────────
// incident: { id, category, categoryLabel, gate, gateLabel, notes,
//             photoUrl, urgency, status, timestamp }
// AppState: { incidents[], strikeStartTime, reinforcementAlerts[], _activeFilter, _activeUrgency }

const CATEGORY_LABELS = {
  'replacement-worker':   '🚫 Replacement Worker (Scab)',
  'unauthorized-delivery':'📦 Unauthorized Delivery',
  'management-labor':     '👔 Management Doing Labor',
  'safety-violation':     '⚠️ Safety Violation',
  'intimidation':         '😤 Picket Line Intimidation',
  'law-enforcement':      '🚔 Law Enforcement Escalation',
};

const GATE_LABELS = {
  'gate-a':   'Gate A — Main Entrance',
  'gate-b':   'Gate B — North Side',
  'gate-c':   'Gate C — Loading Dock',
  'gate-d':   'Gate D — South Exit',
  'gate-e':   'Gate E — Rear Access',
  'perimeter':'Perimeter / Street',
  'other':    'Other Location',
};

const GATE_KEYS = ['gate-a','gate-b','gate-c','gate-d','gate-e','perimeter'];

// ── B2: STATE STORE ─────────────────────────────────────────────
const LS_KEY = 'linewatch_state';

let AppState = {
  incidents: [],
  strikeStartTime: Date.now() - (6 * 60 * 60 * 1000), // 6 hours ago
  reinforcementAlerts: [],
  _activeFilter: 'all',
  _activeUrgency: 'normal',
  _photoData: null,
};

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      AppState.incidents = saved.incidents || [];
      AppState.strikeStartTime = saved.strikeStartTime || AppState.strikeStartTime;
      AppState.reinforcementAlerts = saved.reinforcementAlerts || [];
    }
  } catch(e) { console.warn('LineWatch: Failed to load state', e); }
}

function saveState() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      incidents: AppState.incidents,
      strikeStartTime: AppState.strikeStartTime,
      reinforcementAlerts: AppState.reinforcementAlerts,
    }));
  } catch(e) { console.warn('LineWatch: Failed to save state', e); }
}

function addIncident(incident) {
  AppState.incidents.unshift(incident);
  saveState();
  renderAll();
}

function updateIncidentStatus(id, status) {
  const inc = AppState.incidents.find(i => i.id === id);
  if (inc) { inc.status = status; saveState(); renderAll(); }
}

// ── B3: SEED MOCK DATA ──────────────────────────────────────────
function seedMockData() {
  const now = Date.now();
  const hr  = 60 * 60 * 1000;
  const min = 60 * 1000;

  const seeds = [
    { category:'replacement-worker',    gate:'gate-a', urgency:'critical', status:'active',
      notes:'White cargo van, plate TXK-4421. Driver entered facility 06:14. At least 3 workers inside.',
      timestamp: now - 12*min },
    { category:'management-labor',      gate:'gate-c', urgency:'urgent',   status:'verified',
      notes:'Plant manager Riordan seen operating forklift in loading dock. Badge #0042.',
      timestamp: now - 28*min },
    { category:'unauthorized-delivery', gate:'gate-b', urgency:'urgent',   status:'active',
      notes:'FedEx Freight 18-wheeler. Driver refused to turn around. Crossed line at 07:42.',
      timestamp: now - 45*min },
    { category:'replacement-worker',    gate:'gate-c', urgency:'critical', status:'active',
      notes:'Bus arrived — approximately 20 non-union workers offloaded via rear access. Called steward.',
      timestamp: now - 1.1*hr },
    { category:'intimidation',          gate:'gate-a', urgency:'urgent',   status:'verified',
      notes:'Security guard photographing picketers without consent. Badge #S-017.',
      timestamp: now - 1.5*hr },
    { category:'safety-violation',      gate:'gate-d', urgency:'normal',   status:'resolved',
      notes:'Blocked emergency exit on south side. Fire marshal notified. Exit now clear.',
      timestamp: now - 2.2*hr },
    { category:'replacement-worker',    gate:'perimeter', urgency:'normal', status:'resolved',
      notes:'Rideshare driver dropped 2 workers at perimeter. Both turned back after speaking with steward.',
      timestamp: now - 3*hr },
    { category:'law-enforcement',       gate:'gate-a', urgency:'critical', status:'verified',
      notes:'2 squad cars arrived. Officers speaking with management. Steward requested immediately.',
      timestamp: now - 3.8*hr },
    { category:'unauthorized-delivery', gate:'gate-e', urgency:'normal',   status:'resolved',
      notes:'Amazon Logistics truck. Driver educated on strike action. Refused delivery and left.',
      timestamp: now - 4.5*hr },
    { category:'management-labor',      gate:'gate-b', urgency:'urgent',   status:'resolved',
      notes:'HR director running production line equipment. Documented on video.',
      timestamp: now - 5.7*hr },
  ];

  AppState.incidents = seeds.map((s, i) => ({
    id: 'seed-' + i,
    category: s.category,
    categoryLabel: CATEGORY_LABELS[s.category],
    gate: s.gate,
    gateLabel: GATE_LABELS[s.gate],
    notes: s.notes,
    photoUrl: null,
    urgency: s.urgency,
    status: s.status,
    timestamp: s.timestamp,
  }));
  saveState();
}

// ── B4: AGGREGATIONS ────────────────────────────────────────────
function getStats() {
  const incidents = AppState.incidents;
  return {
    total:    incidents.length,
    critical: incidents.filter(i => i.urgency === 'critical').length,
    resolved: incidents.filter(i => i.status  === 'resolved').length,
  };
}

function getGatePressure() {
  const counts = {};
  GATE_KEYS.forEach(k => counts[k] = 0);
  AppState.incidents
    .filter(i => i.status !== 'resolved')
    .forEach(i => { if (counts[i.gate] !== undefined) counts[i.gate]++; });
  return counts;
}

function getCategoryBreakdown() {
  const counts = {};
  Object.keys(CATEGORY_LABELS).forEach(k => counts[k] = 0);
  AppState.incidents.forEach(i => { if (counts[i.category] !== undefined) counts[i.category]++; });
  return counts;
}

// ── F2/F3: TAB NAVIGATION ───────────────────────────────────────
function switchTab(name) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected','false');
  });
  const panel = document.getElementById('panel-' + name);
  const tab   = document.getElementById('tab-' + name);
  if (panel) panel.classList.add('active');
  if (tab)   { tab.classList.add('active'); tab.setAttribute('aria-selected','true'); }

  // F22: FAB visibility
  const fab = document.getElementById('fab-btn');
  if (fab) fab.classList.toggle('hidden', name === 'report');

  // Refresh dashboard on switch
  if (name === 'dashboard') { renderDashboard(); }
}

// ── F7: URGENCY TOGGLE ──────────────────────────────────────────
function setUrgency(level) {
  AppState._activeUrgency = level;
  ['normal','urgent','critical'].forEach(l => {
    const btn = document.getElementById('urgency-btn-' + l);
    if (!btn) return;
    btn.classList.toggle('active', l === level);
    btn.setAttribute('aria-pressed', l === level ? 'true' : 'false');
  });
}

// ── F6: PHOTO UPLOAD ────────────────────────────────────────────
function handlePhotoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    AppState._photoData = e.target.result;
    const wrap = document.getElementById('upload-preview-wrap');
    const img  = document.getElementById('upload-preview-img');
    if (wrap) wrap.classList.remove('hidden');
    if (img)  img.src = AppState._photoData;
    const zone = document.getElementById('upload-zone');
    if (zone) zone.style.borderColor = 'var(--green)';
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  AppState._photoData = null;
  const wrap = document.getElementById('upload-preview-wrap');
  const input = document.getElementById('photo-upload');
  const zone  = document.getElementById('upload-zone');
  if (wrap)  wrap.classList.add('hidden');
  if (input) input.value = '';
  if (zone)  zone.style.borderColor = '';
}

// ── F4–F8: SUBMIT REPORT ────────────────────────────────────────
function submitReport() {
  const category = document.getElementById('incident-category').value;
  const gate     = document.getElementById('incident-gate').value;
  const notes    = document.getElementById('incident-notes').value.trim();

  // Validation
  if (!category || !gate) {
    showToast('report-error-toast', 3000);
    return;
  }

  const incident = {
    id:            'inc-' + Date.now() + '-' + Math.random().toString(36).slice(2,7),
    category,
    categoryLabel: CATEGORY_LABELS[category],
    gate,
    gateLabel:     GATE_LABELS[gate] || gate,
    notes:         notes || '(No notes provided)',
    photoUrl:      AppState._photoData || null,
    urgency:       AppState._activeUrgency,
    status:        AppState._activeUrgency === 'critical' ? 'active' : 'active',
    timestamp:     Date.now(),
  };

  addIncident(incident);

  // Reset form
  document.getElementById('report-form').reset();
  removePhoto();
  setUrgency('normal');

  showToast('report-toast', 3500);
}

function showToast(id, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), duration);
}

// ── F9–F13: LIVE FEED ───────────────────────────────────────────
function filterFeed(filter) {
  AppState._activeFilter = filter;
  document.querySelectorAll('.filter-chip').forEach(chip => {
    const isActive = chip.id === 'filter-' + filter;
    chip.classList.toggle('active', isActive);
    chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
  renderFeed();
}

function getFilteredIncidents() {
  const f = AppState._activeFilter;
  if (f === 'all')      return AppState.incidents;
  if (f === 'urgent')   return AppState.incidents.filter(i => i.urgency === 'urgent');
  if (f === 'critical') return AppState.incidents.filter(i => i.urgency === 'critical');
  return AppState.incidents.filter(i => i.status === f);
}

function getBadgeClass(incident) {
  if (incident.status === 'resolved') return 'badge-resolved';
  if (incident.status === 'verified') return 'badge-verified';
  if (incident.urgency === 'critical') return 'badge-critical';
  if (incident.urgency === 'urgent')   return 'badge-urgent';
  return 'badge-active';
}

function getBadgeLabel(incident) {
  if (incident.status === 'resolved') return '✅ RESOLVED';
  if (incident.status === 'verified') return '✓ VERIFIED';
  if (incident.urgency === 'critical') return '🚨 CRITICAL';
  if (incident.urgency === 'urgent')   return '⚡ URGENT';
  return '● ACTIVE';
}

function formatTime(ts) {
  const diff = Date.now() - ts;
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  if (mins < 1)    return 'Just now';
  if (mins < 60)   return mins + 'm ago';
  if (hours < 24)  return hours + 'h ' + (mins % 60) + 'm ago';
  return new Date(ts).toLocaleDateString();
}

function renderFeed() {
  const list     = document.getElementById('feed-list');
  const countEl  = document.getElementById('incident-count');
  if (!list) return;

  const filtered = getFilteredIncidents();
  if (countEl) countEl.textContent = AppState.incidents.length;

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="empty-state" role="listitem">
        <div class="empty-state-icon">📭</div>
        <div class="empty-state-title">No incidents found</div>
        <div class="empty-state-sub">Adjust the filter or submit a report.</div>
      </div>`;
    return;
  }

  list.innerHTML = filtered.map(inc => {
    const isResolved = inc.status === 'resolved';
    const canVerify  = inc.status === 'active';
    const canResolve = inc.status !== 'resolved';
    const photoHtml  = inc.photoUrl
      ? `<img src="${inc.photoUrl}" style="max-height:80px;border-radius:8px;border:2px solid var(--green);margin-bottom:8px;" alt="Evidence photo" />`
      : '';

    return `
      <article class="incident-card urgency-${inc.urgency} ${isResolved ? 'status-resolved' : ''}" role="listitem" aria-label="${inc.categoryLabel} at ${inc.gateLabel}">
        <div class="incident-top">
          <div class="incident-category">${inc.categoryLabel}</div>
          <span class="incident-badge ${getBadgeClass(inc)}">${getBadgeLabel(inc)}</span>
        </div>
        <div class="incident-gate">📍 ${inc.gateLabel}</div>
        ${photoHtml}
        <div class="incident-notes">${escHtml(inc.notes)}</div>
        <div class="incident-footer">
          <span class="incident-time">🕐 ${formatTime(inc.timestamp)}</span>
          <div class="incident-actions">
            ${canVerify  ? `<button class="action-btn verify"  onclick="updateIncidentStatus('${inc.id}','verified')" aria-label="Verify incident">Verify</button>` : ''}
            ${canResolve ? `<button class="action-btn resolve" onclick="updateIncidentStatus('${inc.id}','resolved')" aria-label="Resolve incident">Resolve</button>` : ''}
          </div>
        </div>
      </article>`;
  }).join('');
}

function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

// ── F14–F17: DASHBOARD ───────────────────────────────────────────
function renderDashboard() {
  renderStats();
  renderGateMap();
  renderBreakdown();
}

// F15
function renderStats() {
  const s = getStats();
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  set('dash-total',    s.total);
  set('dash-critical', s.critical);
  set('dash-resolved', s.resolved);
}

// F16
function renderGateMap() {
  const container = document.getElementById('gate-map');
  if (!container) return;
  const pressure = getGatePressure();
  const maxCount = Math.max(1, ...Object.values(pressure));
  const lowAlerts = AppState.reinforcementAlerts;

  const rows = GATE_KEYS.map(key => {
    const count = pressure[key] || 0;
    const pct   = Math.round((count / maxCount) * 100);
    const isLow = lowAlerts.includes(key);

    let heatClass = 'heat-0';
    if (count >= 5)      heatClass = 'heat-max';
    else if (count >= 3) heatClass = 'heat-high';
    else if (count >= 1) heatClass = 'heat-mid';
    else if (count > 0)  heatClass = 'heat-low';

    const lowBadge = isLow ? `<span class="gate-low-badge">⚠ LOW COVERAGE</span>` : '';
    const shortName = GATE_LABELS[key].split('—')[0].trim();

    return `
      <div class="gate-row" role="listitem">
        <div class="gate-name">${shortName}</div>
        <div class="gate-bar-wrap" aria-label="${count} incidents">
          <div class="gate-bar ${heatClass}" style="width:${pct || (count > 0 ? 8 : 0)}%"></div>
        </div>
        <div class="gate-count">${count}</div>
        ${lowBadge}
      </div>`;
  });

  container.innerHTML = rows.join('');
}

// F17
function renderBreakdown() {
  const container = document.getElementById('breakdown-list');
  if (!container) return;
  const breakdown = getCategoryBreakdown();
  const maxCount  = Math.max(1, ...Object.values(breakdown));

  const rows = Object.entries(breakdown)
    .filter(([,c]) => c > 0)
    .sort((a,b) => b[1] - a[1])
    .map(([key, count]) => {
      const pct = Math.round((count / maxCount) * 100);
      return `
        <div class="breakdown-row" role="listitem">
          <div class="breakdown-label">${CATEGORY_LABELS[key]}</div>
          <div class="breakdown-bar-wrap"><div class="breakdown-bar" style="width:${pct}%"></div></div>
          <div class="breakdown-count">${count}</div>
        </div>`;
    });

  container.innerHTML = rows.length
    ? rows.join('')
    : '<div style="color:var(--text-muted);font-size:13px;">No incidents yet.</div>';
}

// F14 — STRIKE CLOCK
function formatDuration(ms) {
  const totalSecs = Math.floor(ms / 1000);
  const h = Math.floor(totalSecs / 3600);
  const m = Math.floor((totalSecs % 3600) / 60);
  const s = totalSecs % 60;
  return [h, m, s].map(n => String(n).padStart(2,'0')).join(':');
}

function startStrikeClock() {
  const el = document.getElementById('strike-timer');
  function tick() {
    if (el) el.textContent = formatDuration(Date.now() - AppState.strikeStartTime);
  }
  tick();
  setInterval(tick, 1000);
}

// ── F18–F21: CALL FOR REINFORCEMENTS ────────────────────────────
function callReinforcements() {
  const gateEl = document.getElementById('reinforce-gate');
  const gate   = gateEl ? gateEl.value : '';
  if (!gate) {
    gateEl && gateEl.focus();
    return;
  }

  // F21 — Add to alert list (powers LOW COVERAGE badge on gate map)
  if (!AppState.reinforcementAlerts.includes(gate)) {
    AppState.reinforcementAlerts.push(gate);
  }
  saveState();

  // F20 — Show alert banner
  const alertEl   = document.getElementById('reinforce-alert');
  const gateNameEl = document.getElementById('reinforce-gate-name');
  const gateLabel  = (GATE_LABELS[gate] || gate).split('—')[0].trim();

  if (gateNameEl) gateNameEl.textContent = gateLabel;
  if (alertEl)    alertEl.classList.remove('hidden');

  // Auto-hide after 8s
  setTimeout(() => { if (alertEl) alertEl.classList.add('hidden'); }, 8000);

  // Re-render gate map with LOW COVERAGE badge
  renderGateMap();

  // Reset selector
  if (gateEl) gateEl.value = '';
}

// ── MASTER RENDER ────────────────────────────────────────────────
function renderAll() {
  renderFeed();
  renderDashboard();
}

// ── INIT ─────────────────────────────────────────────────────────
(function init() {
  loadState();
  if (AppState.incidents.length === 0) seedMockData();
  startStrikeClock();
  renderAll();
  switchTab('report');
})();
