/* Admin form for unclaimed buy boxes. The database checks that the person is an admin. */
(async()=>{
const U=LM.uc,client=supabase.createClient(U.URLB,U.KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:U.store}}),sb={rpc:async(f,a)=>{const s=(await client.auth.getSession()).data.session;try{return{data:await U.rpc(f,a,s&&s.access_token)}}catch(e){return{error:e}}}},f=document.getElementById('auf'),m=document.getElementById('aumg'),k=document.getElementById('aulk'),ls=document.getElementById('auls'),E=U.E;
const C=await fetch('/assets/county-centroids.json?v=1').then(r=>r.json()),T=s=>s.replace(/\b\w/g,c=>c.toUpperCase()),K=Object.keys(C).map(x=>x.split('|'));
f.state.innerHTML='<option value="">Select state</option>'+[...new Set(K.map(x=>x[0]))].sort().map(s=>`<option>${E(s)}</option>`).join('');
f.state.onchange=()=>{f.county.innerHTML='<option value="">Select county</option>'+K.filter(x=>x[0]===f.state.value).map(x=>x[1]).sort().map(c=>`<option value="${E(c)}">${E(T(c))}</option>`).join('')};
async function list(){const[r,w]=await Promise.all([sb.rpc('lm_unclaimed_map'),sb.rpc('lm_unclaimed_waiting')]),N=Object.fromEntries((w.data||[]).map(x=>[x.box_id,x.people]));if(r.data)r.data.sort((a,b)=>(N[b.id]||0)-(N[a.id]||0));ls.replaceChildren();if(r.error){ls.textContent='Could not load the list.';return}if(!r.data.length)ls.textContent='None yet.';
  for(const b of r.data){const d=document.createElement('div');d.className='aurow';d.innerHTML=`<span>${E(b.first_name)} · ${E(b.target_area)}${N[b.id]?`<br><b>${N[b.id]===1?'1 person':N[b.id]+' people'} wrote to them</b>`:''}</span><button class="go dk">Remove</button>`;
    const x=d.querySelector('button');x.onclick=async()=>{if(!x.dataset.y){x.dataset.y=1;x.textContent='Tap again to remove';return}const q=await sb.rpc('lm_unclaimed_admin_remove',{p_id:b.id});m.textContent=q.error?q.error.message:'Removed.';list()};ls.appendChild(d)}}
const rq=document.getElementById('aurq');
async function asks(){const r=await sb.rpc('lm_unclaimed_asks_list');rq.replaceChildren();if(r.error){rq.textContent='Could not load the requests.';return}if(!r.data.length)rq.textContent='None right now.';
  for(const b of r.data){const c=b.kind==='claim',d=document.createElement('div');d.className='aurow';d.innerHTML=`<span><b>${c?'Claim':'Remove'}</b>: ${E(b.first_name)}, ${E(b.target_area)}<br>${c?`Full name: ${E(b.proof)}<br>Account: ${E(b.email)}<br>`:''}<a href="${E(b.source_url)}" target="_blank" rel="noopener noreferrer">Open the post</a></span><button class="go">${c?'Approve':'Remove it'}</button><button class="go dk">${c?'Reject':'Keep it'}</button>`;
    d.querySelectorAll('button').forEach((x,i)=>x.onclick=async()=>{x.disabled=true;const q=await sb.rpc('lm_unclaimed_decide',{p_box:b.box_id,p_user:b.user_id,p_ok:!i});m.textContent=q.error?q.error.message:i?'Request closed.':c?'Approved. It moves to their account when they log in and accept.':'Removed.';asks();list()});rq.appendChild(d)}}
/* accepts the GeoJSON of geojson.io or a plain list of [lng, lat] points */
const ring=(t)=>{try{let j=JSON.parse(t);j=j.features?j.features[0]:j;j=j.geometry||j;j=j.coordinates||j;while(Array.isArray(j[0][0]))j=j[0];const a=j[0],z=j[j.length-1];return a[0]===z[0]&&a[1]===z[1]?j:[...j,a]}catch{return null}};
f.onsubmit=async e=>{e.preventDefault();const v=x=>f[x].value.trim(),num=x=>v(x)===''?null:+v(x),c=C[v('state')+'|'+f.county.value];k.hidden=true;
  if(!c){m.textContent='Choose the state and county.';return}
  if(num('min_acres')!=null&&num('max_acres')!=null&&num('min_acres')>num('max_acres')){m.textContent='Min acres is larger than max acres.';return}
  const r=await sb.rpc('lm_unclaimed_add',{p:{source_url:v('source_url'),first_name:v('first_name'),last:v('last'),last_len:v('last').length||6,source_label:v('source_label'),target_area:v('target_area'),state:v('state'),county:T(f.county.value),ring:ring(v('ring')),min_acres:num('min_acres'),max_acres:num('max_acres'),max_price:num('max_price'),notes:v('notes')}});
  if(r.error){m.textContent=r.error.message;return}
  m.textContent='Added to the map.';k.hidden=false;const i=k.querySelector('input');i.value=location.origin+'/claim#'+r.data;k.querySelector('button').onclick=()=>navigator.clipboard.writeText(i.value).then(()=>m.textContent='Link copied.',()=>i.select());f.reset();f.county.innerHTML='';list()};
list();asks();
})();
