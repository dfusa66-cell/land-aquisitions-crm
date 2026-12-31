/* The deal panel on the map: who sells it, what they say and what is known about the land.
   app.js draws the top (photo, price), the closest buyers and the buttons; it leaves one empty box, .dv, that this file fills.
   Without this file the panel falls back to the old one. */
(() => {
const LM = window.LM = window.LM || {}, D = document, DB = 'https://dtrneunnejtkykmnkbhf.supabase.co/rest/v1/', KEY = 'sb_publishable_Ii8v7k7N8uohqbDw80m8mw_1APFI622';
const E = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v, d = 2) => (+v).toLocaleString('en-US', { maximumFractionDigits: d }), usd = (v) => '$' + num(v, 0), pos = (v) => v != null && isFinite(+v) && +v > 0 ? +v : 0;
const ac = (a) => num(a) + (+a === 1 ? ' acre' : ' acres'), https = (u) => /^https:\/\/[^\s"<>]+$/.test(u || '') ? u : '';
const cty = (c, s) => (/( county| parish| city)$/i.test(c || '') ? c : (c || '') + (s === 'LA' ? ' Parish' : ' County')) + ', ' + s;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], my = (d) => { const x = new Date(d); return isNaN(x) ? '' : MON[x.getMonth()] + ' ' + x.getFullYear(); };
const svg = (p, s = 17) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const GO = svg('<path d="M9 6l6 6-6 6"/>', 15), OUT = svg('<path d="M8 16L16.500 7.500M9.500 7h7.500v7.500"/>', 16);

const get = (q) => fetch(DB + q, { headers: { apikey: KEY, ...(LM.tok ? { Authorization: 'Bearer ' + LM.tok } : {}) } }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

const cache = new Map(), once = (k, f) => { if (!cache.has(k)) cache.set(k, f().catch(() => { cache.delete(k); return null; })); return cache.get(k); };
const seller = (id) => once('s' + id, async () => { const [p, w, d] = await Promise.all([
  get('profiles_public?select=id,name,full_name,company,bio,logo_url,avatar_url,slug,website,created_at,self_deals_closed,avg_days_to_close,buyer_type&id=eq.' + id),
  get('wholesaler_areas?select=zones,about_text,years_bucket,close_methods&is_public=eq.true&hidden_by_admin=eq.false&owner=eq.' + id).catch(() => []),
  get('wholesaler_deals_public?select=id,verified,county,state&owner=eq.' + id).catch(() => [])]); return p[0] ? { ...p[0], area: w[0] || null, closed: d } : null; });

/* ---- who sells it ---- */
const sellerBox = (a, x, s) => {
  const w = (x && x.wholesaler) || {}, member = a.who && a.who !== 'LandMatch member' ? a.who : 'LandMatch member';
  const nm = LM.nm || ((...g) => g.find(Boolean) || ''), person = s ? nm(s.full_name, s.name) : '', company = s ? nm(s.company) : '';
  const top = person || member, sub = [company && company !== top ? company : '', 'Wholesaler'].filter(Boolean).join(', ');
  const img = https(s && (s.avatar_url || s.logo_url)) || a.img, all = ((LM.geo || {}).deals || []).filter((d) => d.owner === a.owner && d.id !== a.id);
  const about = String((s && ((s.area && s.area.about_text) || s.bio)) || '').trim(), zones = [...new Set(((s && s.area && s.area.zones) || []).filter((z) => z && z.county && z.state).map((z) => cty(z.county, z.state)))];
  const ver = s ? s.closed.filter((d) => d.verified).length : 0, self = s ? pos(s.self_deals_closed) : 0, ways = (s && s.area && s.area.close_methods) || [];
  const f = [
    s && s.created_at && ['On LandMatch since', my(s.created_at)],
    ver ? ['Closed deals', ver + ' checked by LandMatch'] : self && ['Closed deals', num(self) + ', by their own count'],
    s && s.area && s.area.years_bucket && ['Experience', s.area.years_bucket],
    s && pos(s.avg_days_to_close) && ['Usually closes in', num(s.avg_days_to_close) + ' days'],
    zones.length && ['Works in', zones.slice(0, 3).join('; ') + (zones.length > 3 ? ' and ' + (zones.length - 3) + ' more' : '')],
    ways.length && ['How they close', ways.join(', ')],
    w.phone ? ['Phone', `<a href="tel:${E(w.phone.replace(/[^+\d]/g, ''))}">${E(w.phone)}</a>`, 1] : w.phone_mask && ['Phone', `${E(w.phone_mask)} <a class="dv-pro" href="/pricing.html">See it with Buyer Pro</a>`, 1],
    https(s && s.website) && ['Website', `<a href="${E(s.website)}" target="_blank" rel="noopener nofollow">${E(s.website.replace(/^https:\/\/(www\.)?|\/+$/g, ''))}</a>`, 1],
  ].filter(Boolean);
  const thin = s && !about && !ver && !self && !(s.area && s.area.years_bucket);
  return `<section class="dv-s"><h3>Who is selling</h3><div class="dv-w"><i class="dv-av">${E((LM.initials || ((n) => n[0]))(top))}${https(img) ? `<img src="${E(LM.small ? LM.small(img, 160) : img)}" alt="">` : ''}</i><span><b>${E(top)}</b><small>${E(sub)}</small></span></div>
${about ? `<p class="dv-ab">${E(about)}</p>` : ''}${f.length ? `<dl>${f.map((r) => `<div><dt>${r[0]}</dt><dd>${r[2] ? r[1] : E(r[1])}</dd></div>`).join('')}</dl>` : s === undefined ? '<div class="dv-wait" role="status">Loading the seller…</div>' : ''}
${thin ? '<p class="dv-n">They haven’t added closed deals or experience yet. Ask to see the signed contract before you send money.</p>' : ''}
<div class="dv-b"><button type="button" data-v="who">View profile</button>${all.length ? `<button type="button" data-v="more">${all.length} more ${all.length === 1 ? 'deal' : 'deals'}</button>` : ''}</div>
${all.length ? `<div class="dv-m" hidden>${all.slice(0, 6).map((d) => `<button type="button" data-d="${E(d.id)}"><span><b>${d.$ ? usd(d.$) : 'Ask for price'}</b><small>${E([d.a ? ac(d.a) : '', cty(d.c, d.s)].filter(Boolean).join(', '))}</small></span>${GO}</button>`).join('')}</div>` : ''}</section>`;
};

/* ---- the comps the seller added. Nothing shows when there are none ---- */
const row = (r) => { const t = `<span><b>${usd(r.p)}</b><small>${E(r.t)}</small></span>`; return r.u ? `<a href="${E(r.u)}" target="_blank" rel="noopener nofollow">${t}${OUT}</a>` : `<div>${t}</div>`; };
const compsBox = (x) => { const l = (x && Array.isArray(x.comps) ? x.comps : []).filter((c) => pos(c.price)); return l.length ? `<section><h3>Comps from the seller</h3><div class="dv-r">${l.slice(0, 6).map((c) => row({ p: c.price, u: https(c.url), t: [/list|active|pending/i.test(c.status || '') ? 'Listed, not sold' : 'Sold' + (c.date ? ' ' + my(c.date) : ''), pos(c.acres) ? ac(c.acres) : '', pos(c.distance_mi) ? num(c.distance_mi, 1) + ' mi' : ''].filter(Boolean).join(', ') })).join('')}</div><p class="dv-src">Chosen by the seller. LandMatch did not check them.</p></section>` : ''; };

/* ---- the land ---- */
const landBox = (a, x, env) => {
  const z = env && !env.err && Array.isArray(env.zones) ? env.zones.filter((r) => r && r.z).map((r) => r.z + (r.pct != null && r.pct < 100 ? ' (' + Math.round(r.pct) + '%)' : '')).join(', ') : '', v = x || {};
  const l = [['Size', a.a ? ac(a.a) : ''], ['APN', v.apn], ['Road', v.road_access], ['Power', v.power], ['Water', v.water], ['Sewer', v.sewer], ['Zoning', v.zoning], ['Flood zone', v.flood_zone || (z && z + ', from FEMA')]].map((r) => [r[0], /^(not sure|unknown|n\/?a|none given|-+|\?+)$/i.test(String(r[1] || '').trim()) ? '' : String(r[1] || '').trim().replace(/\.$/, '')]), no = x ? l.filter((r) => !r[1]).map((r) => r[0] === 'APN' ? 'APN' : r[0].toLowerCase()) : [];
  const list = no.length > 1 ? no.slice(0, -1).join(', ') + ' and ' + no[no.length - 1] : no[0], has = l.filter((r) => r[1]);
  return `<section><h3>The land</h3>${has.length ? `<div class="dv-g">${has.map((r) => `<div><small>${r[0]}</small><b>${E(r[1])}</b></div>`).join('')}</div>` : ''}${no.length ? `<p class="dv-n">The seller didn’t list ${list}.</p><div class="dv-b"><button type="button" data-v="ask">Ask the seller</button></div>` : ''}</section>`;
};
const saysBox = (a, x) => { const t = String((x && x.description) || a.says || '').replace(/\n{3,}/g, '\n\n').replace(/(^|\n+)Terms: [^\n]+\s*$/, '').trim(); return t ? `<section class="dv-t"><h3>What the seller says</h3><p class="dv-ab">${E(t)}</p></section>` : ''; };
const placeBox = (a, s) => { const days = Math.floor((Date.now() - new Date(a.at)) / 864e5), old = days < 1 ? 'today' : days === 1 ? 'yesterday' : days < 60 ? days + ' days ago' : Math.round(days / 30) + ' months ago', by = (s && LM.nm && LM.nm(s.full_name, s.name)) || (a.who !== 'LandMatch member' ? a.who : '');
  return `<div class="dv-p"><div class="dv-map">${LM.slab ? LM.slab({ at: [a.lng, a.lat], mi: 1, s: a.s, ring: a.ring, tone: 'green', bare: true, plain: true, w: 112, h: 92, label: 'Where it is' }) : ''}</div><span><b>${E(cty(a.c, a.s))}</b><small>Listed ${old}${by ? ' by ' + E(by) : ''}</small></span></div>`; };

const mount = (el, a) => {
  const st = { x: LM.dx && LM.dx[a.id], s: undefined, env: null }, live = () => el.isConnected && el.__dv === a.id, open = new Set();
  el.__dv = a.id;
  const parts = ['place', 'who', 'says', 'land', 'comps'];
  el.innerHTML = parts.map((p) => `<div data-p="${p}"></div>`).join('');
  const put = (...w) => { if (el.__dv !== a.id) return; const h = { place: () => placeBox(a, st.s), who: () => sellerBox(a, st.x, st.s), comps: () => compsBox(st.x), says: () => saysBox(a, st.x), land: () => landBox(a, st.x, st.env) };
    w.forEach((p) => { const b = el.querySelector(`[data-p="${p}"]`), t = h[p](); if (b.__t !== t) { b.__t = t; b.innerHTML = t; } });
    el.querySelectorAll('.dv-ab').forEach((p) => { const k = p.closest('[data-p]').dataset.p; if (open.has(k)) p.classList.add('all'); else if (p.scrollHeight > p.clientHeight + 4 && !p.nextElementSibling?.matches('.dv-mr')) p.insertAdjacentHTML('afterend', '<button type="button" class="dv-mr" data-v="read">Read more</button>'); }); };
  put(...parts);
  if (LM.call) { const c = D.createElement('section'); c.className = 'dv-c'; el.append(c); LM.call.deal(c, a); }
  seller(a.owner).then((s) => { st.s = s; put('place', 'who'); });
  (LM.dealPage ? LM.dealPage(a.id) : Promise.resolve(null)).then((x) => { st.x = x; put('who', 'says', 'land', 'comps'); });
  once('m' + a.id, () => fetch(DB + 'rpc/lm_deal_media?p_id=' + a.id, { headers: { apikey: KEY } }).then((r) => r.json())).then((m) => { st.env = m && m.env; if (st.env) put('land'); });
  el.onclick = (e) => { const b = e.target.closest('button'); if (!b || !live()) return; const g = LM.geo || {};
    if (b.dataset.d) { const i = (g.deals || []).findIndex((d) => d.id === b.dataset.d); if (i >= 0 && LM.dealView.go) LM.dealView.go(i); return; }
    const what = (a.a ? ac(a.a) : 'the land') + ' in ' + cty(a.c, a.s);
    ({ who: () => LM.person && LM.person.open((st.s && st.s.slug) || a.owner), more: () => { const m = el.querySelector('.dv-m'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', String(!m.hidden)); },
      read: () => { const p = b.previousElementSibling, k = b.closest('[data-p]').dataset.p, on = p.classList.toggle('all'); on ? open.add(k) : open.delete(k); b.textContent = on ? 'Show less' : 'Read more'; },
      ask: () => LM.msg && LM.msg.deal(a, `Hi, can you tell me more about ${what}? I’m looking for the road access, power, water and flood zone.`) }[b.dataset.v] || (() => {}))(); };
};
const refs = {};
LM.dealView = { go: null, ref: (a, go) => { LM.dealView.go = go; const k = a.id + (a.ring ? 'r' : ''); return refs[k] || (refs[k] = (el) => { if (el && el.__dv !== a.id) mount(el, a); }); } };

const css = D.createElement('style'); css.textContent = `.lm-one.deal:has(>.dv)>.lo,.lm-one.deal:has(>.dv)>.nu,.lm-one.deal:has(>.dv)>.wt,.lm-one.deal:has(>.dv)>.cps,.lm-one.deal:has(>.dv)>.h:has(+.cps){display:none}
.dv section{margin-top:26px}.lm .dv h3{margin:0 0 12px;font-size:18px;line-height:1.3;font-weight:690;letter-spacing:-.014em;color:#fff}.lm .dv h4{margin:18px 0 8px;font-size:15px;line-height:1.35;font-weight:660;color:#e4e9f2}
.dv b,.dv em{font-variant-numeric:tabular-nums}.dv small{display:block;font-size:14px;line-height:1.4;color:#c1cad8}.dv a{color:#9dbcff}
.dv-p,.dv-w{display:flex;align-items:center;gap:14px}.dv-p{margin-top:18px}.dv-map{flex:none;width:84px;height:69px;border-radius:14px;background:var(--srf0);overflow:hidden}.dv-map svg{width:100%;height:100%;display:block}.dv-p b,.dv-w b{display:block;font-size:18px;line-height:1.28;font-weight:680;letter-spacing:-.012em;color:#fff;overflow-wrap:anywhere}.dv-p span,.dv-w span{min-width:0}
.dv .dv-s{padding:17px 18px 18px;border-radius:20px;background:color-mix(in srgb,#b65cff 11%,var(--srf2));box-shadow:inset 0 0 0 1px color-mix(in srgb,#b65cff 42%,transparent)}
.dv-av{position:relative;flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:#6d2fb0;color:#fff;font-style:normal;font-size:19px;font-weight:700;overflow:hidden}.dv-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.dv dl{margin:14px 0 0}.dv dl div{display:flex;justify-content:space-between;gap:16px;padding:8px 0;border-top:1px solid #ffffff1a;font-size:15px;line-height:1.4}.dv dt{flex:none;color:#c6cfdd}.dv dd{margin:0;min-width:0;text-align:right;font-weight:620;color:#fff;overflow-wrap:anywhere}.dv-pro{display:block;font-weight:560;font-size:14px}
.lm .dv .dv-ab{margin:12px 0 0;font-size:16px;line-height:1.5;color:#e9edf5;white-space:pre-line;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}.lm .dv .dv-ab.all{display:block}.lm .dv .dv-t .dv-ab{margin-top:0}
.lm .dv .dv-mr{margin-top:6px;padding:6px 0;border:0;background:none;color:#fff;font:inherit;font-size:15px;font-weight:640;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.lm .dv .dv-n{margin:10px 0 0;font-size:15px;line-height:1.5;color:#d3dae6}.lm .dv .dv-src{margin:8px 0 0;font-size:13.5px;line-height:1.45;color:#aeb8c9}
.dv-b{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.lm .dv-b button{flex:1;min-height:44px;padding:0 16px;border:0;border-radius:13px;background:#2a3447;color:#fff;font:inherit;font-size:15px;font-weight:660;cursor:pointer}.lm .dv-b button:hover{background:#354159}
.dv-r,.dv-m:not([hidden]){display:grid;gap:7px}.dv-m{margin-top:10px}.lm .dv-r>*,.lm .dv-m>*{box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;padding:11px 14px;border:0;border-radius:14px;background:var(--srf2);color:#fff;font:inherit;text-align:left;text-decoration:none}.lm .dv-m>*{background:#0000003d}.lm .dv-r>a,.lm .dv-r>button,.lm .dv-m>button{cursor:pointer}.lm .dv-r>a:hover,.lm .dv-r>button:hover{background:#212b3d}
.dv-r span,.dv-m span{flex:1;min-width:0}.dv-r b,.dv-m b{font-size:16.5px;font-weight:680;line-height:1.3}.dv-r svg,.dv-m svg{flex:none;color:#aeb8c9}
.dv-g{display:grid;grid-template-columns:1fr 1fr;gap:14px 18px}.dv-g b{display:block;margin-top:1px;font-size:16.5px;line-height:1.35;font-weight:660;color:#fff;overflow-wrap:anywhere}
.dv-wait{margin-top:12px;font-size:15px;color:#c1cad8}.dv button:focus-visible,.dv a:focus-visible{outline:2px solid #fff;outline-offset:2px}`;
D.head.append(css);
})();
