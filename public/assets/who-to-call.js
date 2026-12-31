/* The directory inside the map: how many are listed in each state, "Who to call" in the panel of a state, and in the panel of a deal.
   app.js calls LM.call.at() each time it draws and leaves one empty box, .wtc, in the list of a state. deal-view.js calls LM.call.deal().
   Every number comes from the database (pros_count is only the numbers, so opening the map stays light). If it can't be read, nothing is shown: no number is ever made up. */
(() => {
const LM = window.LM = window.LM || {}, D = document, DB = 'https://dtrneunnejtkykmnkbhf.supabase.co/rest/v1/', KEY = 'sb_publishable_Ii8v7k7N8uohqbDw80m8mw_1APFI622';
const E = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bare = (c) => String(c || '').replace(/\s+(county|parish|borough|census area|municipality)$/i, '').trim().toLowerCase();
const cty = (c, s) => !c ? s : /( county| parish| city| borough)$/i.test(c || '') ? c : c + (s === 'LA' ? ' Parish' : ' County');

/* ---- how many are listed ---- */
let cnt = null, asked = 0;
const wait = new Set(), get = (p) => fetch(DB + p, { headers: { apikey: KEY } }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
const load = () => { if (cnt || asked) return; asked = 1;
  get('pros_count?select=s,n').then((r) => { cnt = {}; r.forEach((q) => { cnt[q.s] = (cnt[q.s] || 0) + q.n; }); wait.forEach((f) => f()); wait.clear(); if (app && app.alive) app.setState({}); }).catch(() => { setTimeout(() => { asked = 0; }, 20000); }); };
const inSt = (p, s) => (p.areas || []).some((a) => a.s === s), inCo = (p, s, c) => (p.areas || []).some((a) => a.s === s && (!a.c || bare(a.c) === bare(c)));
const buyers = (s) => { const g = LM.geo || {}; return (g.real || g.boxes || []).filter((b) => b.s === s && !b.uc).length; };

/* ---- on the map ---- */
let app = null, box = null, hung = null, raf = 0, marks = [], sig = '', cur = null, wide = null;
const NEAR = [[0, 0], [8, 0], [0, 8], [-8, 0], [0, -8], [14, 4], [14, -4], [6, 13]];
const place = () => { raf = 0; if (!box || !app || !marks.length) return;
  const cam = app.cam && app.cam(); if (!cam || !cam.project) return;
  const small = app.narrow && app.narrow(), used = [], w = app.w || innerWidth, h = app.h || innerHeight;
  box.classList.toggle('sm', !!small);
  for (const m of marks) { const p = cam.project(m.ll), hit = (w1, h1, x = 0, y = 0) => used.some((u) => Math.abs(u[0] - p.x - x) < u[2] + w1 + 2 && Math.abs(u[1] - p.y - y) < u[3] + h1 + 2);
    let bw = small ? 13 : 19, bh = small ? 12 : 17, off = [0, 0];
    let on = p.x > -40 && p.y > -20 && p.x < w + 40 && p.y < h + 20 && !(cam.transform && cam.transform.isLocationOccluded && cam.transform.isLocationOccluded(m.ll));
    /* two states that touch: one of them moves a little to the side. If there is no room for that either, it shows up closer in */
    if (on && hit(bw, bh)) { off = NEAR.slice(0, small ? 5 : 9).find((o) => !hit(bw, bh, o[0], o[1])); on = !!off; }
    if (on) { p.x += off[0]; p.y += off[1]; used.push([p.x, p.y, bw, bh]); }
    m.el.hidden = !on; if (on) m.el.style.transform = `translate(${Math.round(p.x)}px,${Math.round(p.y)}px) translate(-50%,-50%)`; } };
const soon = () => { if (!raf) raf = requestAnimationFrame(place); };
const sync = () => { const t = app && app.state, map = app && app.map; if (!t || !map || !map.getCanvasContainer) return;
  if (hung !== map) { hung = map; box = D.createElement('div'); box.className = 'wtc-m'; map.getCanvasContainer().append(box); map.on('move', soon); map.on('resize', () => { const w = (app.w || 1440) > 1335; if (wide !== null && w !== wide) app.setState({}); wide = w; soon(); }); wide = (app.w || 1440) > 1335; sig = ''; }
  const S = LM.shops, on = t.view === 'explore' && t.tab === 'p' && !t.sel && !t.st && !t.near && S && S.rows && LM.geo && LM.geo.pros && LM.geo.states && LM.inv, w = t.pk === 'contractor' ? t.wk : '', k = on ? t.pk + w + LM.geo.pros.length : '';
  if (k !== sig) { sig = k; box.textContent = ''; marks = [];
    if (on) { const all = {}, own = {}; LM.geo.pros.forEach((d) => { if (!app.inK(d)) return; all[d.s] = (all[d.s] || 0) + 1; if (!d.gray) own[d.s] = 1; });
      for (const s of LM.geo.states) { const n = all[s.a]; if (!n) continue; const at = LM.inv(s.c[0], s.c[1]), el = D.createElement('button');
        el.type = 'button'; el.hidden = true; el.className = own[s.a] ? '' : 'no'; el.innerHTML = `<i class="dsy ${t.pk}${own[s.a] ? '' : ' gy'}"></i><b>${n}</b>`; el.dataset.s = s.a;
        el.setAttribute('aria-label', `${s.n}: ${S.pl(n, t.pk, w)}`);
        let at0 = null; el.addEventListener('pointerdown', (e) => { at0 = [e.clientX, e.clientY]; });
        el.addEventListener('click', (e) => { e.stopPropagation(); if (e.detail && at0 && Math.hypot(e.clientX - at0[0], e.clientY - at0[1]) > 6) return; app.lead(''); app.openState(s.a); });
        el.addEventListener('mouseenter', () => app.lead(s.a)); el.addEventListener('mouseleave', () => app.lead(''));
        el.addEventListener('dblclick', (e) => e.stopPropagation());
        box.append(el); marks.push({ el, ll: new maplibregl.LngLat(at[0], at[1]), z: s.a === 'DC' ? -1 : buyers(s.a) }); }
      marks.sort((a, b) => b.z - a.z); } }
  soon(); };

/* ---- in the panel of a state ---- */
const draw = () => { const el = cur && cur.el, t = app && app.state; if (!el || !cnt || !app.byS || !app.byS[cur.s]) { if (el) el.hidden = true; return; }
  const n = cnt[cur.s] || 0;
  el.hidden = false;
  el.innerHTML = `<button type="button"><i class="lm-g p"></i><span><b>Who to call in ${E(app.byS[cur.s].n)}</b><small>Realtors, title, surveyors, septic and more</small></span><em>${n ? n + ' listed' : 'Open'}</em></button>`; };
const refs = {}, box0 = (s) => refs[s] || (refs[s] = (el) => { if (!el) { if (cur && cur.s === s) cur = null; return; }
  cur = { el, s }; el.onclick = (e) => { const b = e.target.closest('button'); if (b) app.openDir({ s }); };
  if (cnt) draw(); else { el.hidden = true; load(); wait.add(draw); } });

/* ---- in the panel of a deal: the ones who joined and work there first, then the closest ones ---- */
const T = {}, title = (s) => T[s] || (T[s] = Promise.all(['pros_public?kind=eq.title&select=slug,name,phone,areas,reviews,stars&areas=cs.', 'pros_gray?kind=eq.title&select=slug,name,phone,areas,city,lat,lng,reviews,stars&areas=cs.'].map((q) => get(q + encodeURIComponent(JSON.stringify([{ s }]))).catch(() => []))).then(([m, g]) => { if (!m.length && !g.length) delete T[s]; return [m, g]; }));
const mi = (a, p) => { const k = Math.PI / 180, x = (p.lng - a.lng) * k * Math.cos((p.lat + a.lat) / 2 * k), y = (p.lat - a.lat) * k; return Math.hypot(x, y) * 3959; }, tel = (v) => { const d = String(v || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); return d.length === 10 ? d : ''; };
const PH = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 3.500h3l1.600 4.300-2.200 1.500a12.500 12.500 0 0 0 5.800 5.800l1.500-2.200 4.300 1.600v3a2 2 0 0 1-2.200 2A17.500 17.500 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z"/></svg>';
const dealHTML = (a, m, g) => { const c = cty(a.c, a.s), at = a.lat != null && a.lng != null, near = at ? g.map((p) => ({ ...p, m: mi(a, p) })).sort((x, y) => x.m - y.m) : g, l = [...m.filter((p) => inCo(p, a.s, a.c)).sort((x, y) => (+y.stars || 0) - (+x.stars || 0)), ...near].slice(0, 3);
  const row = (p) => { const t = tel(p.phone), s = [p.reviews ? (+p.stars).toFixed(1) + ' stars, ' + p.reviews + (+p.reviews === 1 ? ' review' : ' reviews') : '', p.m != null ? p.city + ', ' + (p.m < 1.5 ? 'right there' : Math.round(p.m) + ' mi away') : p.city || (p.reviews ? '' : 'New here')].filter(Boolean).join('. '); return `<div class="wt-r"><a href="/pro/${E(p.slug)}"><b>${E(p.name)}</b><small>${E(s)}</small></a>${t ? `<a class="t" href="tel:+1${t}" aria-label="Call ${E(p.name)}">${PH}${E(`(${t.slice(0, 3)}) ${t.slice(3, 6)}-${t.slice(6)}`)}</a>` : ''}</div>`; };
  return `<h3>${l.length ? 'Title companies close to it' : `Need a title company in ${E(c)}?`}</h3>${l.length ? `<div class="wt-l">${l.map(row).join('')}</div>` : `<p class="dv-n">No title company is listed here yet. Know one that closes land?</p>`}
<div class="dv-b">${l.length ? '' : '<button type="button" data-w="rec">Recommend one</button>'}<button type="button" data-w="dir">Everybody to call in ${E(a.s)}</button></div>${l.some((p) => p.lat != null) ? '<p class="dv-src">From public listings. Before you wire money, call the number on their own website.</p>' : ''}`; };

LM.call = {
  /* how many are listed, in one state or in all of them */ n: (s) => (!cnt ? '' : s ? cnt[s] || 0 : Object.values(cnt).reduce((a, b) => a + b, 0)),
  at(a, t) { if (LM.map && LM.map !== a) return null; app = a; const ex = t.view === 'explore'; if (ex) load(); requestAnimationFrame(sync); return ex && t.st && !t.sel && t.tab !== 'p' && t.tab !== 'u' && !t.near ? box0(t.st) : null; },
  buyers,
  deal(el, a) { el.hidden = true; el.onclick = (e) => { const b = e.target.closest('[data-w]'); if (!b) return; e.stopPropagation();
      if (b.dataset.w === 'rec') LM.after(() => LM.flow.rec({ k: 'title', s: a.s, c: a.c })); else if (app) app.openDir({ k: 'title', s: a.s }); };
    title(a.s).then(([m, g]) => { if (el.isConnected) { el.innerHTML = dealHTML(a, m, g); el.hidden = false; } }); },
};

const css = D.createElement('style'); css.textContent = `.wtc-m{position:absolute;inset:0;z-index:3;overflow:hidden;pointer-events:none}
.lm .wtc-m button{position:absolute;left:0;top:0;width:44px;height:44px;padding:0;border:0;border-radius:12px;background:none;color:#fff;font:inherit;cursor:pointer;pointer-events:auto}.lm .wtc-m button[hidden]{display:none}.wtc-m .dsy{width:44px;height:44px;transition:transform .2s}.lm .wtc-m b{position:absolute;right:-1px;bottom:0;display:grid;place-items:center;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#f4f8ff;box-shadow:0 0 0 2px #0a1326;font-size:12px;font-weight:760;line-height:1;color:#0f2145}.lm .wtc-m .no b{background:#c4cbd7;color:#141a26}
.lm .wtc-m button:hover{z-index:2}.wtc-m button:hover .dsy{transform:scale(1.18)}.wtc-m button:focus-visible,.wtc button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.lm .wtc-m.sm button,.wtc-m.sm .dsy{width:30px;height:30px}.lm .wtc-m.sm b{right:-3px;bottom:-1px;min-width:13px;height:13px;padding:0 2px;font-size:9.5px;box-shadow:0 0 0 1.5px #0a1326}
.wtc{margin:0 0 9px}.wtc[hidden]{display:none}.lm .wtc button{display:flex;align-items:center;gap:12px;width:100%;padding:10px 14px;border:1px solid #2b3d63;border-radius:16px;background:#111a2b;color:#fff;font:inherit;text-align:left;cursor:pointer}.lm .wtc button:hover{border-color:#5c9bff;background:#16223a}
.wtc span{flex:1;min-width:0}.lm .wtc b{display:block;font-size:15px;font-weight:650;line-height:1.3}.lm .wtc small{display:block;font-size:13px;line-height:1.35;color:#aeb7c6}.lm .wtc em{flex:none;font-style:normal;font-size:13.5px;font-weight:640;color:#a9cbff}
.dv-c[hidden]{display:none}.wt-l{display:grid;gap:8px;margin-top:10px}.wt-r{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;border:1px solid #2a3040;border-radius:14px;background:#10141c}.lm .wt-r a{color:#fff;text-decoration:none}.wt-r a:first-child{flex:1;min-width:0}.wt-r b{display:block;overflow:hidden;font-size:15px;font-weight:650;line-height:1.3;text-overflow:ellipsis;white-space:nowrap}.wt-r small{display:block;margin-top:2px;font-size:13px;line-height:1.35;color:#aeb7c6}.lm .wt-r .t{display:inline-flex;flex:none;align-items:center;gap:7px;height:38px;padding:0 12px;border:1px solid #3a4763;border-radius:99px;background:#18202f;font-size:13.5px;font-weight:640;white-space:nowrap}.lm .wt-r .t:hover{border-color:#5c9bff;background:#1d2a44}`;
D.head.append(css);
if (LM.map && LM.map.alive) LM.map.setState({});   /* the map may have drawn before this file arrived */
})();
