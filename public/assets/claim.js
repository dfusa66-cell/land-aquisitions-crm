/* /claim#<token>: claim or delete an unclaimed buy box. No analytics here: the address holds the private link */
(async () => {
const U = LM.uc, k = document.getElementById('k'); let t = location.hash.slice(1); const back = !U.ok(t); if (back) t = U.mem();
const put = (h, s, more) => { k.innerHTML = `<h1>${h}</h1><p class="sub">${s}</p>${more || ''}`; }, map = '<a class="go" href="/map">Go to the map</a>';
const end = (h, s, more) => { U.mem(''); history.replaceState(null, '', location.pathname); put(h, s, more || map); };
const gone = () => end('This link is no longer active', 'The buy box was claimed, deleted or expired. You can still post a free one on LandMatch.');
if (!U.ok(t)) return gone();
let b; try { b = await U.rpc('lm_unclaimed_get', { p_token: t }); } catch { return put('We couldn’t load it', 'Check your connection and try again.', '<button class="go" onclick="location.reload()">Try again</button>'); }
if (!b) return gone();
const err = (m) => { k.querySelector('.er').textContent = m; k.querySelectorAll('button').forEach((x) => { x.disabled = false; }); }, off = () => k.querySelectorAll('button').forEach((x) => { x.disabled = true; });
const some = (b) => { const w = +b.waiting || 0; return w > 0 ? `<p class="uc-m"><b>${w === 1 ? '1 person' : w + ' people'} wrote to you about land.</b> Claim it to read ${w === 1 ? 'the message' : 'the messages'} and reply.</p>` : ''; };
const home = () => { put('Claim your buy box', 'We made this from your public post about looking for land. Claim it to edit it and get matching deals, or delete it.', `${some(b)}<div class="uc">${U.card(b)}</div><p class="er" role="alert"></p><button class="go" id="y">Claim it for free</button><button class="go dk" id="d">Delete it</button><p class="fine">Deleting takes it off the map and erases your name, criteria and post link. You don’t need an account.${+b.waiting > 0 ? ' Messages waiting for you are deleted too.' : ''}</p>`);
  document.getElementById('d').onclick = sure; document.getElementById('y').onclick = claim; };
const sure = () => { put('Delete this buy box?', 'It comes off the map and can’t be brought back.', '<p class="er" role="alert"></p><button class="go" id="y">Yes, delete it</button><button class="go dk" id="n">Keep it</button>'); document.getElementById('n').onclick = home;
  document.getElementById('y').onclick = async () => { off(); try { if (!(await U.rpc('lm_unclaimed_delete', { p_token: t }))) return gone(); end('Deleted', 'Your buy box is off the map and your details were erased.'); } catch (e) { err('We couldn’t delete it. Please try again.'); } }; };
const ask = (msg, was) => { put('What’s your full name?', 'Use the name on your post, first and last, so we know it’s yours.', `<label class="nm">First and last name<input id="nm" maxlength="160" autocomplete="name"></label><p class="er" role="alert"></p><button class="go" id="y">Claim it</button><button class="go dk" id="n">Back</button>`);
  const i = document.getElementById('nm'); i.value = was || ''; i.focus(); if (msg) err(msg); document.getElementById('n').onclick = home; document.getElementById('y').onclick = claim; i.onkeydown = (e) => { if (e.key === 'Enter') claim(); }; };
const claim = async () => { const i = document.getElementById('nm'), name = i ? i.value.trim() : ''; if (i && !/\S\s+\S/.test(name)) return err('Enter your first and last name.'); off(); const sb = window.supabase.createClient(U.URLB, U.KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: U.store } }), s = (await sb.auth.getSession().catch(() => ({ data: {} }))).data.session;
  if (!s) { U.mem(t); location.href = '/?claim=1'; return; }
  if (!i) return ask();
  try { const r = await U.rpc('lm_unclaimed_claim', { p_token: t, p_name: name }, s.access_token);
  if (r === 'retry') return ask('That name doesn’t match the post. Check it and try again. We also saved your request, so we can review it.', name);
  if (r !== 'claimed') return put('We’ll check it for you', 'We couldn’t match that name to the post, so our team will review it. If it’s yours, the buy box will be waiting when you log in.', map);
  end('It’s yours', (+b.waiting > 0 ? 'Your messages are in your inbox. ' : '') + 'Check the area, size and price of your buy box. It keeps the area you drew, or as much of it as your plan covers.', (+b.waiting > 0 ? '<a class="go" href="/#account/inbox">Read my messages</a>' : '') + `<a class="go${+b.waiting > 0 ? ' dk' : ''}" href="/#account/boxes">Open my buy box</a>`); }
  catch (e) { const m = e.message || ''; /already claimed/.test(m) ? gone() : err(/BB_LIMIT/.test(m) ? 'Your account already has the most buy boxes your plan allows. Edit the one you have, or delete this one.' : /first and last/.test(m) ? 'Enter your first and last name.' : /3 requests/.test(m) ? 'You already have 3 requests waiting for review.' : 'We couldn’t claim it. Please try again.'); } };
home();
/* back from signing up: go straight to the name */
if (back && LM.uc.store) { const sb = window.supabase.createClient(U.URLB, U.KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: U.store } }); if ((await sb.auth.getSession().catch(() => ({ data: {} }))).data.session) ask(); }
})();
