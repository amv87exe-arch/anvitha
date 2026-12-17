/* Sync progress between devices through a secret GitHub Gist.
   Each device keeps working offline; whenever it can reach GitHub it merges its copy with the online copy:
   best scores keep the higher one, activity logs are combined, plan ticks keep the latest change,
   stars earned on each device add up, and the streak counts study days from either device.
   A reset or a restored backup starts a new "epoch", which replaces the older data everywhere. */
(() => {
  const A = window.A;
  const TKEY = 'anvitha-sync-token', GKEY = 'anvitha-sync-gist';
  const FILE = 'line-home-progress.json', DESC = 'Line Home: Anvitha progress sync (keep this)';
  const SHARED = ['epoch', 'stars', 'starsBy', 'best', 'bestT', 'reset', 'lessonRev', 'plan', 'planT', 'streak', 'lastDay', 'log'];
  const DEV = localStorage.getItem('anvitha-device') || (() => { const d = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); localStorage.setItem('anvitha-device', d); return d; })();
  const TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Line%20Home%20sync';

  const token = () => localStorage.getItem(TKEY) || '';
  const sync = A.sync = { status: token() ? 'waiting' : 'off', at: 0, tokenUrl: TOKEN_URL, listeners: new Set() };
  const set = s => { sync.status = s; if (s === 'ok') sync.at = Date.now(); sync.listeners.forEach(f => f()); };

  const api = (path, opt = {}) => fetch('https://api.github.com' + path, {
    method: opt.method || 'GET', cache: 'no-store', body: opt.body,
    headers: Object.assign({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + (opt.token || token()) },
      opt.body ? { 'Content-Type': 'application/json' } : {})
  }).then(r => {
    if (!r.ok) { const e = new Error('GitHub ' + r.status); e.status = r.status; throw e; }
    return r.json();
  });

  const pick = s => { const o = {}; SHARED.forEach(k => { o[k] = s[k]; }); o.stars = s.stars || 0; o.starsBy = s.starsBy || {}; o.best = s.best || {}; o.bestT = s.bestT || {}; o.reset = s.reset || {}; o.lessonRev = s.lessonRev || {}; return o; };
  const total = by => Object.values(by || {}).reduce((a, n) => a + (n || 0), 0);
  // Stars are counted per device; each device only ever raises its own counter, so merging is a per-device max.
  // That way a failed upload or a repeated sync can never lose or double-count stars.
  const fold = s => {
    s.starsBy = Object.assign({}, s.starsBy);
    s.starsBy[DEV] = Math.max(0, (s.starsBy[DEV] || 0) + (s.stars || 0) - (s.starsBase || 0));
    s.starsBase = s.stars = total(s.starsBy);
  };
  const dayBefore = d => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() - 1); return A.dayStr(x); };

  function merge(L, R) {
    const le = L.epoch || 0, re = R.epoch || 0;
    if (re > le) { const o = pick(R); o.stars = o.starsBase = total(o.starsBy); return o; }
    if (le > re) return Object.assign(pick(L), { starsBase: L.stars || 0 });

    // A lesson reset on either device wins over any score taken before it; scores taken after it still count.
    const reset = Object.assign({}, R.reset);
    for (const [k, t] of Object.entries(L.reset || {})) reset[k] = Math.max(reset[k] || 0, t || 0);
    const lessonRev = Object.assign({}, R.lessonRev);
    const outdatedL = new Set(), outdatedR = new Set();
    const leftRev = L.lessonRev || {}, rightRev = R.lessonRev || {};
    for (const k of new Set([...Object.keys(leftRev), ...Object.keys(rightRev)])) {
      const lv = leftRev[k], rv = rightRev[k];
      if (lv != null && rv != null && lv !== rv) {
        if (lv < rv) outdatedL.add(k); else outdatedR.add(k);
      }
      if (lv != null || rv != null) lessonRev[k] = Math.max(Number(lv) || 0, Number(rv) || 0);
    }
    const best = {}, bestT = {};
    for (const k of new Set([...Object.keys(L.best || {}), ...Object.keys(R.best || {})])) {
      for (const S of [L, R]) {
        const v = (S.best || {})[k], t = (S.bestT || {})[k] || 0;
        if ((S === L && outdatedL.has(k)) || (S === R && outdatedR.has(k))) continue;
        if (v == null || (reset[k] != null && t <= reset[k])) continue;
        best[k] = best[k] == null ? v : Math.max(best[k], v);
        bestT[k] = Math.max(bestT[k] || 0, t);
      }
    }

    const seen = new Set(), log = [];
    for (const e of [...(L.log || []), ...(R.log || [])]) {
      const id = e.t + '|' + e.key;
      if (!seen.has(id)) { seen.add(id); log.push(e); }
    }
    log.sort((a, b) => b.t - a.t); log.length = Math.min(log.length, 300);

    const plan = {}, planT = {}, lp = L.plan || {}, rp = R.plan || {}, lt = L.planT || {}, rt = R.planT || {};
    for (const k of new Set([...Object.keys(lp), ...Object.keys(rp)])) {
      const tl = lt[k] || 0, tr = rt[k] || 0;
      plan[k] = tl === tr ? !!lp[k] || !!rp[k] : tl > tr ? !!lp[k] : !!rp[k];
      planT[k] = Math.max(tl, tr);
    }

    const starsBy = Object.assign({}, R.starsBy);
    for (const [k, v] of Object.entries(L.starsBy || {})) starsBy[k] = Math.max(starsBy[k] || 0, v || 0);
    const stars = total(starsBy);

    const lastDay = [L.lastDay || '', R.lastDay || ''].sort().pop();
    const days = new Set(log.map(e => A.dayStr(new Date(e.t))));
    [L.lastDay, R.lastDay].forEach(d => d && days.add(d));
    let run = 0;
    for (let d = lastDay; d && days.has(d); d = dayBefore(d)) run++;
    const streak = Math.max(run, L.lastDay === lastDay ? L.streak || 0 : 0, R.lastDay === lastDay ? R.streak || 0 : 0);

    return { epoch: le, stars, starsBy, best, bestT, reset, lessonRev, plan, planT, streak, lastDay, log, starsBase: stars };
  }

  async function findGist() {
    for (let page = 1; page <= 5; page++) {
      const list = await api(`/gists?per_page=100&page=${page}`);
      const g = list.find(x => x.files && x.files[FILE]);
      if (g) return g.id;
      if (list.length < 100) break;
    }
    return '';
  }

  const saveLocal = A.save;
  const QUIET = /\/(quiz|express|hop|match|build|sprint|daily)|^#\/daily/;
  let busy = false, again = false, timer = 0;

  async function syncNow() {
    if (!token()) { set('off'); return; }
    if (busy) { again = true; return; }
    if (!navigator.onLine) { set('offline'); return; }
    busy = true; set('syncing');
    try {
      let id = localStorage.getItem(GKEY) || await findGist(), remote = null;
      if (id) {
        try {
          const f = (await api('/gists/' + id)).files[FILE];
          remote = f ? JSON.parse(f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content) : null;
        } catch (e) { if (e.status !== 404) throw e; id = ''; }
      }
      const before = JSON.stringify(pick(A.state));
      fold(A.state);
      if (remote) Object.assign(A.state, merge(A.state, remote));
      saveLocal();
      const body = JSON.stringify(pick(A.state));
      const files = { [FILE]: { content: body } };
      if (!id) id = (await api('/gists', { method: 'POST', body: JSON.stringify({ description: DESC, public: false, files }) })).id;
      else if (!remote || body !== JSON.stringify(pick(remote))) await api('/gists/' + id, { method: 'PATCH', body: JSON.stringify({ files }) });
      localStorage.setItem(GKEY, id);
      if (body !== before) {
        A.drawStats();
        if (!QUIET.test(location.hash)) A.render();
      }
      set('ok');
    } catch (e) {
      set(e.status === 401 || e.status === 403 ? 'auth' : navigator.onLine ? 'error' : 'offline');
    } finally {
      busy = false;
      if (again) { again = false; schedule(500); }
    }
  }
  const schedule = (ms = 4000) => { if (!token()) return; clearTimeout(timer); timer = setTimeout(syncNow, ms); };

  A.save = () => { saveLocal(); schedule(); };
  sync.now = syncNow;

  sync.connect = async key => {
    key = (key || '').trim();
    if (!key) throw new Error('empty');
    await api('/gists?per_page=1', { token: key });
    localStorage.setItem(TKEY, key);
    localStorage.removeItem(GKEY);
    await syncNow();
  };
  sync.disconnect = () => { localStorage.removeItem(TKEY); localStorage.removeItem(GKEY); set('off'); };

  // A reset or restored backup must win over the online copy, not merge with it.
  A.newEpoch = () => { A.state.epoch = Date.now(); A.state.starsBy = {}; A.state.starsBase = 0; };
  A.resetProgress = () => {
    Object.assign(A.state, { stars: 0, starsBy: {}, best: {}, bestT: {}, reset: {}, plan: {}, planT: {}, streak: 0, lastDay: '', log: [] });
    A.newEpoch();
    saveLocal();
    A.drawStats();
    A.render();
    A.toast('All progress reset on this device');
    if (token()) syncNow();
  };

  sync.label = () => ({
    off: 'Not connected. Progress stays on this device only.',
    waiting: 'Connecting…',
    syncing: 'Syncing…',
    ok: `Up to date${sync.at ? ' · synced at ' + new Date(sync.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}`,
    offline: 'Offline. Will sync when back online.',
    auth: 'The sync key was refused (expired or deleted?). Disconnect and connect again with a new key.',
    error: 'Could not reach GitHub. Will try again shortly.'
  })[sync.status];

  window.addEventListener('online', () => schedule(500));
  window.addEventListener('offline', () => token() && set('offline'));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') schedule(300); });
  setInterval(() => { if (document.visibilityState === 'visible') syncNow(); }, 3 * 60 * 1000);
  if (token()) setTimeout(syncNow, 300);
})();
