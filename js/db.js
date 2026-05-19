// BuildFlow India — IndexedDB Storage Engine
// All data stays in browser. Zero server. Zero cloud.

const BFdb = (() => {
  const DB_NAME = 'BuildFlowIndia';
  const DB_VER = 1;
  let db = null;

  async function open() {
    if (db) return db;
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = e => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains('projects'))
          d.createObjectStore('projects', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('settings'))
          d.createObjectStore('settings', { keyPath: 'key' });
        if (!d.objectStoreNames.contains('rates'))
          d.createObjectStore('rates', { keyPath: 'key' });
      };
      req.onsuccess = e => { db = e.target.result; resolve(db); };
      req.onerror = () => reject(req.error);
    });
  }

  async function tx(store, mode, fn) {
    const d = await open();
    return new Promise((resolve, reject) => {
      const t = d.transaction(store, mode);
      const s = t.objectStore(store);
      const req = fn(s);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // Projects
  async function saveProject(project) {
    project.updatedAt = new Date().toISOString();
    if (!project.id) project.id = 'proj_' + Date.now();
    if (!project.createdAt) project.createdAt = project.updatedAt;
    return tx('projects', 'readwrite', s => s.put(project));
  }

  async function getProject(id) {
    return tx('projects', 'readonly', s => s.get(id));
  }

  async function listProjects() {
    const d = await open();
    return new Promise((resolve, reject) => {
      const t = d.transaction('projects', 'readonly');
      const req = t.objectStore('projects').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function deleteProject(id) {
    return tx('projects', 'readwrite', s => s.delete(id));
  }

  // Settings
  async function setSetting(key, value) {
    return tx('settings', 'readwrite', s => s.put({ key, value }));
  }

  async function getSetting(key, def = null) {
    try {
      const r = await tx('settings', 'readonly', s => s.get(key));
      return r ? r.value : def;
    } catch { return def; }
  }

  // Rates (master rates store)
  async function setRate(key, value) {
    return tx('rates', 'readwrite', s => s.put({ key, value }));
  }

  async function getRate(key, def = 0) {
    try {
      const r = await tx('rates', 'readonly', s => s.get(key));
      return r ? r.value : def;
    } catch { return def; }
  }

  async function getAllRates() {
    const d = await open();
    return new Promise((resolve, reject) => {
      const t = d.transaction('rates', 'readonly');
      const req = t.objectStore('rates').getAll();
      req.onsuccess = () => {
        const obj = {};
        (req.result || []).forEach(r => obj[r.key] = r.value);
        resolve(obj);
      };
      req.onerror = () => reject(req.error);
    });
  }

  // Export full DB to JSON
  async function exportAll() {
    const projects = await listProjects();
    const d = await open();
    const settings = await new Promise((res, rej) => {
      const t = d.transaction('settings', 'readonly');
      const req = t.objectStore('settings').getAll();
      req.onsuccess = () => res(req.result || []);
      req.onerror = () => rej(req.error);
    });
    const rates = await new Promise((res, rej) => {
      const t = d.transaction('rates', 'readonly');
      const req = t.objectStore('rates').getAll();
      req.onsuccess = () => res(req.result || []);
      req.onerror = () => rej(req.error);
    });
    return { exportedAt: new Date().toISOString(), version: 1, projects, settings, rates };
  }

  // Import from JSON
  async function importAll(data) {
    for (const p of (data.projects || [])) await saveProject(p);
    for (const s of (data.settings || [])) await setSetting(s.key, s.value);
    for (const r of (data.rates || [])) await setRate(r.key, r.value);
  }

  return { open, saveProject, getProject, listProjects, deleteProject, setSetting, getSetting, setRate, getRate, getAllRates, exportAll, importAll };
})();

// DEFAULT RATES — loaded if no rates saved yet
const DEFAULT_RATES = {
  cement_per_bag: 420,
  steel_per_mt: 68000,
  sand_per_cft: 45,
  agg_per_cft: 38,
  brick_per_1000: 7500,
  labour_per_sqft: 180,
  contractor_margin: 15,
  tds_pct: 1,
  security_deposit_pct: 5,
  regional_multiplier: 1.08,
  paint_primer_sqm_per_litre: 11,
  paint_emulsion_sqm_per_litre: 13,
};

async function loadDefaultRates() {
  const existing = await BFdb.getAllRates();
  if (Object.keys(existing).length === 0) {
    for (const [k, v] of Object.entries(DEFAULT_RATES))
      await BFdb.setRate(k, v);
  }
}

// Auto-init
document.addEventListener('DOMContentLoaded', () => loadDefaultRates().catch(console.error));
