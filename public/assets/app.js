!function(n){"function"==typeof define&&define.amd?define(n):n()}(function(){var n,t,e,i,r,o,f,u,c,a,s,h,l,p,y,d,v,_="http://www.w3.org/2000/svg",w="http://www.w3.org/1999/xhtml",m=null,g=void 0,b={},k=[],x=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,C=Array.isArray;function M(n,t){for(var e in t)n[e]=t[e];return n}function S(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function $(t,e,i){var r,o,f,u={};for(f in e)"key"==f?r=e[f]:"ref"==f?o=e[f]:u[f]=e[f];if(arguments.length>2&&(u.children=arguments.length>3?n.call(arguments,2):i),"function"==typeof t&&t.defaultProps!=m)for(f in t.defaultProps)u[f]===g&&(u[f]=t.defaultProps[f]);return A(t,u,r,o,m)}function A(n,i,r,o,f){var u={type:n,props:i,key:r,ref:o,__k:m,__:m,__b:0,__e:m,__c:m,constructor:g,__v:f==m?++e:f,__i:-1,__u:0};return f==m&&t.vnode!=m&&t.vnode(u),u}function I(n){return n.children}function P(n,t){this.props=n,this.context=t}function E(n,t){if(t==m)return n.__?E(n.__,n.__i+1):m;for(var e;t<n.__k.length;t++)if((e=n.__k[t])!=m&&e.__e!=m)return e.__e;return"function"==typeof n.type?E(n):m}function F(n){if(n.__P&&n.__d){var e=n.__v,i=e.__e,r=[],o=[],f=M({},e);f.__v=e.__v+1,t.vnode&&t.vnode(f),B(n.__P,f,e,n.__n,n.__P.namespaceURI,32&e.__u?[i]:m,r,i==m?E(e):i,!!(32&e.__u),o),f.__v=e.__v,f.__.__k[f.__i]=f,G(r,f,o),e.__e=e.__=null,f.__e!=i&&H(f)}}function H(n){if((n=n.__)!=m&&n.__c!=m)return n.__e=n.__c.base=m,n.__k.some(function(t){if(t!=m&&t.__e!=m)return n.__e=n.__c.base=t.__e}),H(n)}function L(n){(!n.__d&&(n.__d=!0)&&r.push(n)&&!T.__r++||o!=t.debounceRendering)&&((o=t.debounceRendering)||f)(T)}function T(){try{for(var n,t=1;r.length;)r.length>t&&r.sort(u),n=r.shift(),t=r.length,F(n)}finally{r.length=T.__r=0}}function j(n,t,e,i,r,o,f,u,c,a,s){var h,l,p,y,d,v,_=i&&i.__k||k,w=t.length;for(c=O(e,t,_,c,w),h=0;h<w;h++)(p=e.__k[h])!=m&&(l=-1!=p.__i&&_[p.__i]||b,p.__i=h,v=B(n,p,l,r,o,f,u,c,a,s),y=p.__e,p.ref&&l.ref!=p.ref&&(l.ref&&Q(l.ref,m,p),s.push(p.ref,p.__c||y,p)),d==m&&y!=m&&(d=y),4&p.__u?(c=V(p,c,n),l.__e&&(l.__e=m)):"function"==typeof p.type&&v!==g?c=v:y&&(c=y.nextSibling),p.__u&=-7);return e.__e=d,c}function O(n,t,e,i,r){var o,f,u,c,a,s=e.length,h=s,l=0;for(n.__k=new Array(r),o=0;o<r;o++)(f=t[o])!=m&&"boolean"!=typeof f&&"function"!=typeof f?("string"==typeof f||"number"==typeof f||"bigint"==typeof f||f.constructor==String?f=n.__k[o]=A(m,f,m,m,m):C(f)?f=n.__k[o]=A(I,{children:f},m,m,m):f.constructor===g&&f.__b>0?f=n.__k[o]=A(f.type,f.props,f.key,f.ref?f.ref:m,f.__v):n.__k[o]=f,c=o+l,f.__=n,f.__b=n.__b+1,a=f.__i=z(f,e,c,h),u=m,-1!=a&&(h--,(u=e[a])&&(u.__u|=2)),u==m||u.__v==m?(-1==a&&(r>s?l--:r<s&&l++),"function"!=typeof f.type&&(f.__u|=4)):a!=c&&(a==c-1?l--:a==c+1?l++:(a>c?l--:l++,f.__u|=4))):n.__k[o]=m;if(h)for(o=0;o<s;o++)(u=e[o])!=m&&0==(2&u.__u)&&(u.__e==i&&(i=E(u)),U(u,u));return i}function V(n,t,e){var i,r;if("function"==typeof n.type){for(i=n.__k,r=0;i&&r<i.length;r++)i[r]&&(i[r].__=n,t=V(i[r],t,e));return t}n.__e!=t&&(t&&n.type&&!t.parentNode&&(t=E(n)),t=e.insertBefore(n.__e,t||m));do{t=t&&t.nextSibling}while(t!=m&&8==t.nodeType);return t}function z(n,t,e,i){var r,o,f,u=n.key,c=n.type,a=t[e],s=a!=m&&0==(2&a.__u);if(a===m&&null==u||s&&u==a.key&&c==a.type)return e;if(i>(s?1:0))for(r=e-1,o=e+1;r>=0||o<t.length;)if((a=t[f=r>=0?r--:o++])!=m&&0==(2&a.__u)&&u==a.key&&c==a.type)return f;return-1}function N(n,t,e){"-"==t[0]?n.setProperty(t,e==m?"":e):n[t]=e==m?"":"number"!=typeof e||x.test(t)?e:e+"px"}function R(n,t,e,i,r){var o,f;n:if("style"==t)if("string"==typeof e)n.style.cssText=e;else{if("string"==typeof i&&(n.style.cssText=i=""),i)for(t in i)e&&t in e||N(n.style,t,"");if(e)for(t in e)i&&e[t]==i[t]||N(n.style,t,e[t])}else if("o"==t[0]&&"n"==t[1])o=t!=(t=t.replace(h,"$1")),f=t.toLowerCase(),t=f in n||"onFocusOut"==t||"onFocusIn"==t?f.slice(2):t.slice(2),n.l||(n.l={}),n.l[t+o]=e,e?i?e[s]=i[s]:(e[s]=l,n.addEventListener(t,o?y:p,o)):n.removeEventListener(t,o?y:p,o);else{if(r==_)t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if("width"!=t&&"height"!=t&&"href"!=t&&"list"!=t&&"form"!=t&&"tabIndex"!=t&&"download"!=t&&"rowSpan"!=t&&"colSpan"!=t&&"role"!=t&&"popover"!=t&&t in n)try{n[t]=e==m?"":e;break n}catch(n){}"function"==typeof e||(e==m||!1===e&&"-"!=t[4]?n.removeAttribute(t):n.setAttribute(t,"popover"==t&&1==e?"":e))}}function q(n){return function(e){if(this.l){var i=this.l[e.type+n];if(e[a]==m)e[a]=l++;else if(e[a]<i[s])return;return i(t.event?t.event(e):e)}}}function B(n,e,i,r,o,f,u,c,a,s){var h,l,p,y,d,v,_,w,b,x,$,A,F,H,L,T,O=e.type;if(e.constructor!==g)return m;128&i.__u&&(a=!!(32&i.__u),f=[c=e.__e=i.__e]),(h=t.__b)&&h(e);n:if("function"==typeof O){l=u.length;try{if(b=e.props,x=O.prototype&&O.prototype.render,$=(h=O.contextType)&&r[h.__c],A=h?$?$.props.value:h.__:r,i.__c?w=(p=e.__c=i.__c).__=p.__E:(x?e.__c=p=new O(b,A):(e.__c=p=new P(b,A),p.constructor=O,p.render=W),$&&$.sub(p),p.state||(p.state={}),p.__n=r,y=p.__d=!0,p.__h=[],p._sb=[]),x&&p.__s==m&&(p.__s=p.state),x&&O.getDerivedStateFromProps!=m&&(p.__s==p.state&&(p.__s=M({},p.__s)),M(p.__s,O.getDerivedStateFromProps(b,p.__s))),d=p.props,v=p.state,p.__v=e,y)x&&O.getDerivedStateFromProps==m&&p.componentWillMount!=m&&p.componentWillMount(),x&&p.componentDidMount!=m&&p.__h.push(p.componentDidMount);else{if(x&&O.getDerivedStateFromProps==m&&b!==d&&p.componentWillReceiveProps!=m&&p.componentWillReceiveProps(b,A),e.__v==i.__v||!p.__e&&p.shouldComponentUpdate!=m&&!1===p.shouldComponentUpdate(b,p.__s,A)){e.__v!=i.__v&&(p.props=b,p.state=p.__s,p.__d=!1),e.__e=i.__e,e.__k=i.__k,e.__k.some(function(n){n&&(n.__=e)}),k.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&u.push(p),c=E(i);break n}p.componentWillUpdate!=m&&p.componentWillUpdate(b,p.__s,A),x&&p.componentDidUpdate!=m&&p.__h.push(function(){p.componentDidUpdate(d,v,_)})}if(p.context=A,p.props=b,p.__P=n,p.__e=!1,F=t.__r,H=0,x)p.state=p.__s,p.__d=!1,F&&F(e),h=p.render(p.props,p.state,p.context),k.push.apply(p.__h,p._sb),p._sb=[];else do{p.__d=!1,F&&F(e),h=p.render(p.props,p.state,p.context),p.state=p.__s}while(p.__d&&++H<25);p.state=p.__s,p.getChildContext!=m&&(r=M(M({},r),p.getChildContext())),x&&!y&&p.getSnapshotBeforeUpdate!=m&&(_=p.getSnapshotBeforeUpdate(d,v)),L=h!=m&&h.type===I&&h.key==m?J(h.props.children):h,c=j(n,C(L)?L:[L],e,i,r,o,f,u,c,a,s),p.base=e.__e,e.__u&=-161,p.__h.length&&u.push(p),w&&(p.__E=p.__=m)}catch(n){if(u.length=l,e.__v=m,a||f!=m){if(n.then){for(e.__u|=a?160:128;c&&8==c.nodeType&&c.nextSibling;)c=c.nextSibling;f!=m&&(f[f.indexOf(c)]=m),e.__e=c}else if(f!=m)for(T=f.length;T--;)S(f[T])}else e.__e=i.__e;e.__k==m&&(e.__k=i.__k||[]),n.then||D(e),t.__e(n,e,i)}}else f==m&&e.__v==i.__v?(e.__k=i.__k,e.__e=i.__e):c=e.__e=K(i.__e,e,i,r,o,f,u,a,s);return(h=t.diffed)&&h(e),128&e.__u?void 0:c}function D(n){n&&(n.__c&&(n.__c.__e=!0),n.__k&&n.__k.some(D))}function G(n,e,i){for(var r=0;r<i.length;r++)Q(i[r],i[++r],i[++r]);t.__c&&t.__c(e,n),n.some(function(e){try{n=e.__h,e.__h=[],n.some(function(n){n.call(e)})}catch(n){t.__e(n,e.__v)}})}function J(n){return"object"!=typeof n||n==m||n.__b>0?n:C(n)?n.map(J):n.constructor!==g?null:M({},n)}function K(e,i,r,o,f,u,c,a,s){var h,l,p,y,d,v,k,x=r.props||b,M=i.props,$=i.type;if("svg"==$?f=_:"math"==$?f="http://www.w3.org/1998/Math/MathML":f||(f=w),u!=m)for(h=0;h<u.length;h++)if((d=u[h])&&"setAttribute"in d==!!$&&($?d.localName==$:3==d.nodeType)){e=d,u[h]=m;break}if(e==m){if($==m)return document.createTextNode(M);e=document.createElementNS(f,$,M.is&&M),a&&(t.__m&&t.__m(i,u),a=!1),u=m}if($==m)x===M||a&&e.data==M||(e.data=M);else{if(u="textarea"==$&&M.defaultValue!=m?m:u&&n.call(e.childNodes),!a&&u!=m)for(x={},h=0;h<e.attributes.length;h++)x[(d=e.attributes[h]).name]=d.value;for(h in x)d=x[h],"dangerouslySetInnerHTML"==h?p=d:"children"==h||h in M||"value"==h&&"defaultValue"in M||"checked"==h&&"defaultChecked"in M||R(e,h,m,d,f);for(h in M)d=M[h],"children"==h?y=d:"dangerouslySetInnerHTML"==h?l=d:"value"==h?v=d:"checked"==h?k=d:a&&"function"!=typeof d||x[h]===d||R(e,h,d,x[h],f);if(l)a||p&&(l.__html==p.__html||l.__html==e.innerHTML)||(e.innerHTML=l.__html),i.__k=[];else if(p&&(e.innerHTML=""),j("template"==i.type?e.content:e,C(y)?y:[y],i,r,o,"foreignObject"==$?w:f,u,c,u?u[0]:r.__k&&E(r,0),a,s),u!=m)for(h=u.length;h--;)S(u[h]);a&&"textarea"!=$||(h="value","progress"==$&&v==m?e.removeAttribute("value"):v!=g&&(v!==e[h]||"progress"==$&&!v||"option"==$&&v!=x[h])&&R(e,h,v,x[h],f),h="checked",k!=g&&k!=e[h]&&R(e,h,k,x[h],f))}return e}function Q(n,e,i){try{if("function"==typeof n){var r="function"==typeof n.__u;r&&n.__u(),r&&e==m||(n.__u=n(e))}else n.current=e}catch(n){t.__e(n,i)}}function U(n,e,i){var r,o;if(t.unmount&&t.unmount(n),(r=n.ref)&&(r.current&&r.current!=n.__e||Q(r,m,e)),(r=n.__c)!=m){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(n){t.__e(n,e)}r.base=r.__P=r.__n=m}if(r=n.__k)for(o=0;o<r.length;o++)r[o]&&U(r[o],e,i||"function"!=typeof n.type);i||S(n.__e),n.__c=n.__=n.__e=g}function W(n,t,e){return this.constructor(n,e)}function X(e,i,r){var o,f,u,c;i==document&&(i=document.documentElement),t.__&&t.__(e,i),f=(o="function"==typeof r)?m:r&&r.__k||i.__k,u=[],c=[],B(i,e=(!o&&r||i).__k=$(I,m,[e]),f||b,b,i.namespaceURI,!o&&r?[r]:f?m:i.firstChild?n.call(i.childNodes):m,u,!o&&r?r:f?f.__e:i.firstChild,o,c),G(u,e,c),e.props.children=m}n=k.slice,t={__e:function(n,t,e,i){for(var r,o,f;t=t.__;)if((r=t.__c)&&!r.__)try{if((o=r.constructor)&&o.getDerivedStateFromError!=m&&(r.setState(o.getDerivedStateFromError(n)),f=r.__d),r.componentDidCatch!=m&&(r.componentDidCatch(n,i||{}),f=r.__d),f)return r.__E=r}catch(t){n=t}throw n}},e=0,i=function(n){return n!=m&&n.constructor===g},P.prototype.setState=function(n,t){var e;e=this.__s!=m&&this.__s!=this.state?this.__s:this.__s=M({},this.state),"function"==typeof n&&(n=n(M({},e),this.props)),n&&M(e,n),n!=m&&this.__v&&(t&&this._sb.push(t),L(this))},P.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),L(this))},P.prototype.render=I,r=[],f="function"==typeof Promise?Promise.prototype.then.bind(Promise.resolve()):setTimeout,u=function(n,t){return n.__v.__b-t.__v.__b},T.__r=0,c=Math.random().toString(8),a="__d"+c,s="__a"+c,h=/(PointerCapture)$|Capture$/i,l=0,p=q(!1),y=q(!0),d=0,v={__proto__:null,render:X,hydrate:function n(t,e){X(t,e,n)},createElement:$,h:$,Fragment:I,createRef:function(){return{current:m}},isValidElement:i,Component:P,cloneElement:function(t,e,i){var r,o,f,u,c=M({},t.props);for(f in t.type&&t.type.defaultProps&&(u=t.type.defaultProps),e)"key"==f?r=e[f]:"ref"==f?o=e[f]:c[f]=e[f]===g&&u!=g?u[f]:e[f];return arguments.length>2&&(c.children=arguments.length>3?n.call(arguments,2):i),A(t.type,c,r||t.key,o||t.ref,m)},createContext:function(n){function t(n){var e,i;return this.getChildContext||(e=new Set,(i={})[t.__c]=this,this.getChildContext=function(){return i},this.componentWillUnmount=function(){e=m},this.shouldComponentUpdate=function(n){this.props.value!=n.value&&e.forEach(function(n){n.__e=!0,L(n)})},this.sub=function(n){e.add(n);var t=n.componentWillUnmount;n.componentWillUnmount=function(){e&&e.delete(n),t&&t.call(n)}}),n.children}return t.__c="__cC"+d++,t.__=n,t.Provider=t.__l=(t.Consumer=function(n,t){return n.children(t)}).contextType=t,t},toChildArray:function n(t,e){return e=e||[],t==m||"boolean"==typeof t||(C(t)?t.some(function(t){n(t,e)}):e.push(t)),e},options:t},typeof module<"u"?module.exports=v:self.preact=v});

/* Live LandMatch data: the same public records the current map reads, read-only. */
(() => {
const LM = window.LM = window.LM || {}, P = { n: .6028370046288244, C: 1.351221325417899, r0: 1.2944500917315158, S: 1385.0493515326655, ox: -.3688841452039381, oy: -.2370005762993761 }, D = Math.PI / 180;
LM.fwd = (lng, lat) => { const r = Math.sqrt(P.C - 2 * P.n * Math.sin(lat * D)) / P.n, t = P.n * (lng + 96) * D; return [(r * Math.sin(t) - P.ox) * P.S, (-(P.r0 - r * Math.cos(t)) - P.oy) * P.S]; };
LM.inv = (x, y) => { const q = x / P.S + P.ox, v = P.r0 + y / P.S + P.oy, r = Math.hypot(q, v), t = Math.atan2(q, v); return [t / P.n / D - 96, Math.asin((P.C - (r * P.n) ** 2) / (2 * P.n)) / D]; };
/* "M14060 9789l-40 3l-156 14z" -> rings of lng, lat */
LM.rings = (d, q) => { const out = []; for (const part of d.split('M')) { const v = part.match(/-?\d+/g); if (!v || v.length < 6) continue; let x = +v[0], y = +v[1]; const r = [LM.inv(x / q, y / q)]; for (let i = 2; i + 1 < v.length; i += 2) { x += +v[i]; y += +v[i + 1]; r.push(LM.inv(x / q, y / q)); } r.push(r[0]); out.push(r); } return out; };
LM.circle = (lng, lat, mi, n = 72) => { const o = [], a = mi / 3958.8 / D, k = Math.cos(lat * D); for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2; o.push([lng + a * Math.sin(t) / k, lat + a * Math.cos(t)]); } return o; };
const URL_ = 'https://dtrneunnejtkykmnkbhf.supabase.co/rest/v1/', KEY = 'sb_publishable_Ii8v7k7N8uohqbDw80m8mw_1APFI622';
const get = (q) => fetch(URL_ + q, { headers: { apikey: KEY } }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
const num = (v) => v == null || v === '' || !isFinite(+v) ? null : +v, day = (s) => { const d = new Date(s); return String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }, cty = (s) => String(s || '').replace(/ county$/i, '').trim(), img = (u) => /^https:\/\//.test(u || '') ? u : '';
const who = (p) => { const n = (p && (p.company || p.full_name || p.name) || '').trim(); return n || 'LandMatch member'; };
LM.initials = (n) => n.split(/[\s\-]+/).filter((w) => /[a-z0-9]/i.test(w[0] || '')).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'LM';
const put = (o, lng, lat) => { const p = LM.fwd(lng, lat); return { ...o, lng, lat, x: p[0], y: p[1] }; };
LM.live = async () => {
  const [bx, pr, wh, dl] = await Promise.all([get('buy_boxes?select=id,owner,created_at,hidden_by_admin,min_acres,max_acres,max_price,price_unit,lots_wanted,utilities,writeup,notes,zoning,zones&approved=eq.true&is_public=eq.true&order=created_at.desc'), get('profiles_public?select=id,name,full_name,company,buyer_type,logo_url,avatar_url,cover_url,slug,plan,bb_phone_mask,public_phone_mask'), get('wholesaler_areas?select=owner,zones,updated_at&is_public=eq.true&hidden_by_admin=eq.false'), get('wholesaler_listings_map?select=id,owner,status,created_at,county,state,acres,asking_price,approx_lat,approx_lng,description,parcel_ring&limit=500')]);
  const by = {}; pr.forEach((p) => { by[p.id] = p; }); const boxes = [], areas = [], deals = [], now = Date.now();
  bx.filter((b) => !b.hidden_by_admin).forEach((b) => (b.zones || []).forEach((z) => { if (!isFinite(z.lat) || !isFinite(z.lng)) return; const p = by[b.owner], c = z.crit || {}, g = (k) => c[k] ?? b[k], u = g('utilities') || [], tm = c.terms || {};
    boxes.push(put({ id: b.id, owner: b.owner, who: who(p), img: img(p && (p.logo_url || p.avatar_url)), slug: p && p.slug || '', type: p && p.buyer_type || 'Land buyer', p: p && p.plan && p.plan !== 'free' ? 1 : 0, d: day(b.created_at), isNew: now - new Date(b.created_at) < 7 * 864e5, a: num(g('min_acres')), b: num(g('max_acres')), $: num(g('max_price')), u: g('price_unit') === 'acre' ? 'a' : 'l', l: num(g('lots_wanted')) || 0, w: (/water/i.test(u) ? 'w' : '') + (/sewer|septic/i.test(u) ? 's' : '') + (/power/i.test(u) ? 'p' : ''), c: cty(z.county), s: z.state, r: num(z.radius_mi) || 1, zips: z.zips || [], says: String(c.writeup || b.writeup || c.notes || b.notes || '').trim(), avoid: Array.isArray(c.avoid) ? c.avoid : [], avoidX: String(c.avoid_other || '').trim(), zon: String(c.zoning || b.zoning || '').trim(), emd: num(tm.emd), kinds: Array.isArray(c.types) ? c.types : [], mask: p && (p.bb_phone_mask || p.public_phone_mask) || '', cover: img(p && p.cover_url), fund: tm.funding || '', close: num(tm.close_days) }, +z.lng, +z.lat)); }));
  wh.forEach((w) => (w.zones || []).forEach((z) => { if (!isFinite(z.lat) || !isFinite(z.lng)) return; const p = by[w.owner]; areas.push(put({ owner: w.owner, cover: img(p && p.cover_url), type: p && p.buyer_type || '', who: who(p), img: img(p && (p.logo_url || p.avatar_url)), slug: p && p.slug || '', c: cty(z.county), s: z.state, r: num(z.radius_mi) || 1, zips: z.zips || [] }, +z.lng, +z.lat)); }));
  dl.forEach((d) => { if (!isFinite(d.approx_lat) || d.approx_lat == null) return; deals.push(put({ id: d.id, owner: d.owner, img: img(by[d.owner] && (by[d.owner].logo_url || by[d.owner].avatar_url)), c: cty(d.county), s: d.state, a: num(d.acres), $: num(d.asking_price), st: d.status === 'under_contract' ? 'u' : 'a', d: day(d.created_at), says: String(d.description || '').trim(), ring: Array.isArray(d.parcel_ring) && d.parcel_ring.length > 3 ? d.parcel_ring : null, who: who(by[d.owner]) }, +d.approx_lng, +d.approx_lat)); });
  if (!boxes.length) throw new Error('empty'); return { boxes, areas, deals, people: new Set(wh.filter((w) => (w.zones || []).length).map((w) => w.owner)).size, live: true };
};
/* state and county shapes, built once and shared by every map */
LM.shapes = (g) => { if (LM.fcs) return LM.fcs; const f = (p, d) => ({ type: 'Feature', properties: p, geometry: { type: 'MultiPolygon', coordinates: LM.rings(d, g.q).map((r) => [r]) } }), pt = (p, c) => ({ type: 'Feature', properties: p, geometry: { type: 'Point', coordinates: c } }), c = [], n = [], fc = (features) => ({ type: 'FeatureCollection', features }); g.states.forEach((s) => n.push(pt({ k: 's', n: s.n }, LM.inv(s.c[0], s.c[1])))); for (const a in g.counties) g.counties[a].forEach((q) => { c.push(f({ id: a + q[0], s: a, n: q[0] }, q[3])); n.push(pt({ k: 'c', n: q[0] }, LM.inv(q[1], q[2]))); }); return LM.fcs = { states: fc(g.states.map((s) => f({ a: s.a, n: s.n }, s.d))), counties: fc(c), names: fc(n) }; };
/* the phone's back button closes the map or the questionnaire, not the site */
LM.push = (st) => { history.scrollRestoration = 'manual'; history.pushState(st, ''); }; LM.pop = () => setTimeout(() => { history.scrollRestoration = 'auto'; }, 400);
/* parcel outline as a small drawing */
LM.outline = (ring, s = 100, pad = 8) => { const k = Math.cos(ring[0][1] * D), p = ring.map((q) => [q[0] * k, -q[1]]), x = p.map((q) => q[0]), y = p.map((q) => q[1]), x0 = Math.min(...x), y0 = Math.min(...y), w = Math.max(...x) - x0, h = Math.max(...y) - y0, z = (s - 2 * pad) / Math.max(w, h); return 'M' + p.map((q) => ((q[0] - x0) * z + (s - w * z) / 2).toFixed(1) + ' ' + ((q[1] - y0) * z + (s - h * z) / 2).toFixed(1)).join('L') + 'Z'; };
})();
/* The map's look: navy relief from afar, real streets up close. */
(() => {
const LM = window.LM = window.LM || {}, z = (...a) => ['interpolate', ['linear'], ['zoom'], ...a], e = (...a) => ['interpolate', ['exponential', 1.5], ['zoom'], ...a], B = ['Noto Sans Bold'], R = ['Noto Sans Regular'], vis = (v) => ({ visibility: v ? 'visible' : 'none' });
const cls = (...c) => ['match', ['get', 'class'], c, true, false], empty = { type: 'FeatureCollection', features: [] };
LM.mapStyle = (small) => {
  const V = (id, type, sl, o) => ({ id, type, source: 'streets', 'source-layer': sl, minzoom: 6.4, ...o }), road = (id, f, col, w, min, op = 1) => V(id, 'line', 'transportation', { minzoom: min, filter: f, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': col, 'line-width': w, 'line-opacity': z(min, 0, min + .9, op) } });
  const text = (id, sl, f, size, col, min, o = {}) => V(id, 'symbol', sl, { minzoom: min, filter: f, layout: { 'text-field': ['coalesce', ['get', 'name_en'], ['get', 'name']], 'text-font': R, 'text-size': size, 'text-max-width': 8, ...o }, paint: { 'text-color': col, 'text-halo-color': 'rgba(8,13,26,.92)', 'text-halo-width': 1.4 } });
  return { version: 8, projection: { type: 'globe' }, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf', sky: { 'sky-color': '#0B1120', 'horizon-color': '#2B4C86', 'fog-color': '#0C1529', 'sky-horizon-blend': .6, 'horizon-fog-blend': .8, 'fog-ground-blend': .95, 'atmosphere-blend': z(0, 1, 5, .9, 7, 0) },
    sources: {
      streets: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', attribution: '© OpenStreetMap, OpenFreeMap' },
      dem: { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 12, attribution: 'Terrain Tiles' },
      sat: { type: 'raster', tiles: ['https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 16, attribution: 'Imagery: USGS' },
      relief: { type: 'image', url: new URL(small ? 'assets/relief-s.webp?v=393b5cc7' : 'assets/relief.webp?v=fb7e3ad1', location.href).href, coordinates: [[-142, 61], [-52, 61], [-52, 13], [-142, 13]] },
      land: { type: 'geojson', data: empty, maxzoom: 1, tolerance: .2 }, states: { type: 'geojson', data: empty }, counties: { type: 'geojson', data: empty, tolerance: .2 }, names: { type: 'geojson', data: empty }, areas: { type: 'geojson', data: empty }, sel: { type: 'geojson', data: empty }, mask: { type: 'geojson', data: empty }, rad: { type: 'geojson', data: empty }
    },
    layers: [
      { id: 'sea', type: 'background', paint: { 'background-color': '#0C1529' } },
      { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#142039', 'fill-antialias': true } },
      { id: 'relief', type: 'raster', source: 'relief', paint: { 'raster-fade-duration': 0, 'raster-opacity': z(6.2, 1, 8, 0) }, maxzoom: 8.2 },
      { id: 'ground', type: 'fill', source: 'states', minzoom: 6, paint: { 'fill-color': '#16233F', 'fill-opacity': z(6.2, 0, 7.8, 1) } },
      V('wood', 'fill', 'landcover', { filter: cls('wood'), paint: { 'fill-color': '#15303A', 'fill-opacity': z(6.4, 0, 8, .75), 'fill-antialias': false } }),
      V('grass', 'fill', 'landcover', { filter: cls('grass', 'farmland', 'wetland'), paint: { 'fill-color': '#1A2C44', 'fill-opacity': z(6.4, 0, 8, .6), 'fill-antialias': false } }),
      V('park', 'fill', 'park', { paint: { 'fill-color': '#16353B', 'fill-opacity': z(6.4, 0, 8, .45) } }),
      V('town', 'fill', 'landuse', { filter: cls('residential', 'suburb', 'neighbourhood', 'commercial', 'industrial', 'retail'), paint: { 'fill-color': '#22324F', 'fill-opacity': z(6.4, 0, 8, .75) } }),
      { id: 'hills', type: 'hillshade', source: 'dem', minzoom: 5.8, paint: { 'hillshade-exaggeration': z(6, 0, 7.6, .5, 11, .34, 14, .16), 'hillshade-shadow-color': '#050A18', 'hillshade-highlight-color': '#5C79AE', 'hillshade-accent-color': '#0A1226' } },
      V('water', 'fill', 'water', { paint: { 'fill-color': '#0D2448', 'fill-opacity': z(6.4, 0, 7.6, 1) } }),
      V('stream', 'line', 'waterway', { minzoom: 8, paint: { 'line-color': '#1D4273', 'line-width': e(8, .5, 16, 4) } }),
      { id: 'sat', type: 'raster', source: 'sat', layout: vis(0), paint: { 'raster-saturation': -.08, 'raster-brightness-max': .94 } },
      V('house', 'fill', 'building', { minzoom: 13.5, paint: { 'fill-color': '#2C3D5E', 'fill-outline-color': '#3C5078', 'fill-opacity': z(13.5, 0, 14.6, .9) } }),
      road('r-path', cls('path', 'track'), '#4A5C80', e(13, .6, 18, 3), 13, .7), road('r-serv', cls('service'), '#3A4C70', e(13, .6, 18, 7), 13), road('r-minor', cls('minor', 'busway'), '#475A82', e(11.2, .5, 14, 2.2, 18, 15), 11), road('r-ter', cls('tertiary'), '#546993', e(9.5, .5, 14, 3.4, 18, 18), 9.4), road('r-sec', cls('secondary'), '#617AA8', e(8.4, .6, 14, 4.2, 18, 22), 8.2),
      road('r-pri', cls('primary'), '#7690C0', e(7, .6, 14, 5, 18, 26), 7), road('r-mc', cls('motorway', 'trunk'), '#1A2747', e(6.4, 2, 14, 10, 18, 36), 6.4), road('r-mot', cls('motorway', 'trunk'), '#93ABD6', e(6.4, 1, 14, 6.4, 18, 28), 6.4),
      V('rail', 'line', 'transportation', { minzoom: 10, filter: cls('rail'), paint: { 'line-color': '#4A5876', 'line-width': 1, 'line-dasharray': [4, 3] } }),
      { id: 'cty-hit', type: 'fill', source: 'counties', minzoom: 3, paint: { 'fill-color': '#fff', 'fill-opacity': 0 } }, { id: 'st-hit', type: 'fill', source: 'states', paint: { 'fill-color': '#fff', 'fill-opacity': 0 } },
      { id: 'demand', type: 'fill', source: 'states', maxzoom: 8, layout: vis(0), paint: { 'fill-color': '#F0214B', 'fill-opacity': 0 } },
      { id: 'heat', type: 'fill', source: 'counties', filter: ['in', ['get', 'id'], ['literal', []]], paint: { 'fill-color': '#E11D48', 'fill-opacity': z(3, .42, 6, .3, 8.6, 0) } },
      { id: 'cty', type: 'line', source: 'counties', minzoom: 5, paint: { 'line-color': '#8FA3C2', 'line-width': z(5, .5, 10, 1.1), 'line-opacity': z(5, 0, 6, .3, 12, .34, 14, 0) } },
      { id: 'heat-l', type: 'line', source: 'counties', filter: ['in', ['get', 'id'], ['literal', []]], paint: { 'line-color': '#F43F5E', 'line-width': 1, 'line-opacity': z(3, .65, 8, .5, 10, 0) } },
      { id: 'st-l', type: 'line', source: 'states', layout: { 'line-join': 'round' }, paint: { 'line-color': '#A5B8D8', 'line-width': z(2, .5, 5, .9, 9, 1.6), 'line-opacity': z(1.6, .12, 3.4, .42, 7, .6) } },
      { id: 'hot-f', type: 'fill', source: 'states', filter: ['==', ['get', 'a'], ''], paint: { 'fill-color': '#fff', 'fill-opacity': .08 } }, { id: 'hot-l', type: 'line', source: 'states', filter: ['==', ['get', 'a'], ''], paint: { 'line-color': '#F8FAFC', 'line-width': 1.5 } },
      { id: 'open-l', type: 'line', source: 'states', filter: ['==', ['get', 'a'], ''], paint: { 'line-color': '#F8FAFC', 'line-width': 1.8, 'line-opacity': .8 } }, { id: 'opc-l', type: 'line', source: 'counties', filter: ['==', ['get', 'id'], ''], paint: { 'line-color': '#F8FAFC', 'line-width': 1.6, 'line-opacity': .75 } },
      { id: 'ar-f', type: 'fill', source: 'areas', minzoom: 6, paint: { 'fill-color': ['get', 'col'], 'fill-opacity': z(6.4, 0, 8, ['*', .2, ['get', 'o']]) } }, { id: 'ar-d', type: 'line', source: 'areas', minzoom: 6, filter: ['==', ['get', 'dash'], 1], paint: { 'line-color': ['get', 'col'], 'line-width': 1.8, 'line-dasharray': [3, 2], 'line-opacity': z(6.4, 0, 7.6, ['get', 'o']) } }, { id: 'ar-s', type: 'line', source: 'areas', minzoom: 6, filter: ['==', ['get', 'dash'], 0], paint: { 'line-color': ['get', 'col'], 'line-width': 2.2, 'line-opacity': z(6.4, 0, 7.6, ['get', 'o']) } },
      { id: 'mask', type: 'fill', source: 'mask', minzoom: 7, paint: { 'fill-color': '#040812', 'fill-antialias': false, 'fill-opacity': z(7.6, 0, 9.6, .5) } },
      { id: 'sel-g', type: 'line', source: 'sel', paint: { 'line-color': ['get', 'col'], 'line-width': 30, 'line-blur': 26, 'line-opacity': .55 } }, { id: 'sel-f', type: 'fill', source: 'sel', paint: { 'fill-color': ['get', 'col'], 'fill-opacity': .09, 'fill-opacity-transition': { duration: 1100 } } }, { id: 'sel-l', type: 'line', source: 'sel', paint: { 'line-color': ['get', 'col'], 'line-width': 2.6 } }, { id: 'rad', type: 'line', source: 'rad', minzoom: 8, paint: { 'line-color': '#FFFFFF', 'line-width': 1.5, 'line-dasharray': [2.5, 2], 'line-opacity': .8 } },
      text('n-road', 'transportation_name', cls('minor', 'tertiary', 'secondary', 'primary', 'trunk', 'motorway', 'service'), z(12, 10.5, 17, 14), '#C6D3EA', 12.2, { 'symbol-placement': 'line', 'text-rotation-alignment': 'map' }),
      V('n-ref', 'symbol', 'transportation_name', { minzoom: 8.2, filter: ['all', cls('motorway', 'trunk', 'primary'), ['has', 'ref']], layout: { 'text-field': ['get', 'ref'], 'text-font': B, 'text-size': 10.5, 'symbol-placement': 'line', 'symbol-spacing': 340, 'text-rotation-alignment': 'viewport' }, paint: { 'text-color': '#E2EAF8', 'text-halo-color': '#33466E', 'text-halo-width': 3 } }),
      text('n-num', 'housenumber', ['has', 'housenumber'], 10.5, '#8FA3C2', 16.5, { 'text-field': ['get', 'housenumber'] }),
      text('n-water', 'water_name', ['has', 'name'], 12, '#6F9AD0', 8), text('n-hood', 'place', cls('suburb', 'neighbourhood', 'hamlet', 'village'), z(10, 11, 15, 14), '#A9B9D4', 10.4), text('n-town', 'place', cls('town'), z(8, 11.5, 14, 17), '#D3DDEE', 7.8), text('n-city', 'place', cls('city'), z(5.6, 12, 12, 21), '#F1F5FB', 5.6, { 'text-font': B }),
      { id: 'n-cty', type: 'symbol', source: 'names', minzoom: 6.6, maxzoom: 11.5, filter: ['==', ['get', 'k'], 'c'], layout: { 'text-field': ['get', 'n'], 'text-font': R, 'text-size': 11, 'text-transform': 'uppercase', 'text-letter-spacing': .12, 'text-max-width': 9 }, paint: { 'text-color': '#8397B9', 'text-halo-color': 'rgba(8,13,26,.8)', 'text-halo-width': 1.2 } },
      { id: 'n-st', type: 'symbol', source: 'names', minzoom: 3.9, maxzoom: 6.8, filter: ['==', ['get', 'k'], 's'], layout: { 'text-field': ['get', 'n'], 'text-font': R, 'text-size': z(4, 10, 6, 13), 'text-transform': 'uppercase', 'text-letter-spacing': .14, 'text-max-width': 7 }, paint: { 'text-color': '#9FB0CC', 'text-halo-color': 'rgba(8,13,26,.85)', 'text-halo-width': 1.3 } }
    ] };
};
/* one open area: everything around it goes darker and its radius is measured */
LM.focus = (m, o) => {
  const ft = (type, coordinates, properties = {}) => ({ type: 'Feature', properties, geometry: { type, coordinates } }), set = (k, features) => { const s = m.getSource(k); if (s) s.setData({ type: 'FeatureCollection', features }); }; if (m.rl) { m.rl.remove(); m.rl = null; }
  if (!o) { set('sel', []); set('mask', []); set('rad', []); return; }
  const ring = o.ring || LM.circle(o.lng, o.lat, o.r, 120), W = 8, x = o.lng, y = o.lat; set('sel', [ft('Polygon', [ring], { col: o.col })]); set('mask', [ft('Polygon', [[[x - W, y - W], [x + W, y - W], [x + W, y + W], [x - W, y + W], [x - W, y - W]], ring.slice().reverse()])]);
  if (o.ring) { set('rad', []); return; } const k = Math.cos(y * Math.PI / 180), gap = (i) => { const q = ring[i], a = x + (q[0] - x) * .6, b = y + (q[1] - y) * .6; return Math.min(9, ...(o.near || []).map((n) => Math.hypot((n[0] - a) * k, n[1] - b))); }, best = [30, 90, 40, 80, 50, 70, 60].reduce((m, i) => (gap(i) > gap(m) * 1.25 ? i : m), 30), e = ring[best]; set('rad', [ft('LineString', [[x, y], e])]); const t = document.createElement('div'); t.className = 'lm-rad'; t.textContent = Math.round(o.r * 10) / 10 + ' mi'; m.rl = new maplibregl.Marker({ element: t }).setLngLat([x + (e[0] - x) * .6, y + (e[1] - y) * .6]).addTo(m);
};
/* map credits stay one tap away on small screens */
LM.credits = (m) => m.once('idle', () => { const a = m.getContainer().querySelector('.maplibregl-ctrl-attrib'); if (a && m.getContainer().clientWidth <= 760) { a.classList.remove('maplibregl-compact-show'); a.removeAttribute('open'); } });
LM.flash = (m) => { if (!m.getLayer('sel-f') || matchMedia('(prefers-reduced-motion: reduce)').matches) return; m.setPaintProperty('sel-f', 'fill-opacity-transition', { duration: 0 }); m.setPaintProperty('sel-f', 'fill-opacity', .36); setTimeout(() => { if (!m.getLayer('sel-f')) return; m.setPaintProperty('sel-f', 'fill-opacity-transition', { duration: 1100 }); m.setPaintProperty('sel-f', 'fill-opacity', .09); }, 70); };
LM.satellite = (m, on) => { for (const id of ['wood', 'grass', 'park', 'town', 'hills', 'water', 'house', 'stream', 'relief']) if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', on ? 'none' : 'visible'); m.setLayoutProperty('sat', 'visibility', on ? 'visible' : 'none'); for (const id of ['r-serv', 'r-minor', 'r-ter', 'r-sec', 'r-pri']) m.setPaintProperty(id, 'line-color', on ? 'rgba(255,255,255,.5)' : { 'r-serv': '#3A4C70', 'r-minor': '#475A82', 'r-ter': '#546993', 'r-sec': '#617AA8', 'r-pri': '#7690C0' }[id]); };
})();
/* The two questionnaires of LandMatch, same questions and same rules as the current site:
   post a buy box (area, your words, review) and send a deal (details, buyers, terms). */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), pl = (n, a, b) => n + ' ' + (n === 1 ? a : b || a + 's'), R = Math.PI / 180;
const miles = (a, b, c, d) => { const x = Math.sin((c - a) * R / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin((d - b) * R / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
const bare = (c) => String(c || '').replace(/\s+(county|parish|borough|census area|municipality)$/i, '').trim().toLowerCase(), full = (c) => /(county|parish|borough)$/i.test(c) ? c : c + ' County';
const inRing = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const ico = (d, w = 18, s = 2) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = { x: ico('<path d="M6 6l12 12M18 6L6 18"/>'), go: ico('<path d="M5 12h14M13 6l6 6-6 6"/>', 18, 2.2), back: ico('<path d="M19 12H5M11 6l-6 6 6 6"/>', 18, 2.2), ok: ico('<path d="M5 12.500l4.500 4.500L19 7.500"/>', 16, 2.8), find: ico('<circle cx="11" cy="11" r="6.500"/><path d="M20 20l-4.200-4.200"/>', 19), pin: ico('<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>', 17), draw: ico('<path d="M4 20l4-1L19 8l-3-3L5 16z"/>', 17), ring: ico('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/>', 17), undo: ico('<path d="M8 5L4 9l4 4M4 9h9a6 6 0 0 1 0 12h-2"/>', 17), plus: ico('<path d="M12 5v14M5 12h14"/>', 15, 2.6), pen: ico('<path d="M4 20l4-1L19 8l-3-3L5 16z"/>', 14, 2.2) };
LM.mark = (w = 30) => `<svg class="lm-mark" width="${w}" height="${Math.round(w * 1.36)}" viewBox="79 129 228 312" aria-hidden="true"><path d="M193,435 C170,395 85,330 85,243 A108,108 0 1 1 301,243 C301,330 216,395 193,435 Z" fill="#D5082B"/><polygon points="140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><circle cx="193" cy="260" r="31" fill="none" stroke="#FF8A84" stroke-width="6"/><circle cx="193" cy="260" r="11" fill="#FF8A84"/></svg>`;
LM.logo = (w) => `<span class="lm-logo">${LM.mark(w)}<b>Land<em>Match</em></b><small>USA</small></span>`;

const ST = 'Alabama AL,Alaska AK,Arizona AZ,Arkansas AR,California CA,Colorado CO,Connecticut CT,Delaware DE,Florida FL,Georgia GA,Hawaii HI,Idaho ID,Illinois IL,Indiana IN,Iowa IA,Kansas KS,Kentucky KY,Louisiana LA,Maine ME,Maryland MD,Massachusetts MA,Michigan MI,Minnesota MN,Mississippi MS,Missouri MO,Montana MT,Nebraska NE,Nevada NV,New Hampshire NH,New Jersey NJ,New Mexico NM,New York NY,North Carolina NC,North Dakota ND,Ohio OH,Oklahoma OK,Oregon OR,Pennsylvania PA,Rhode Island RI,South Carolina SC,South Dakota SD,Tennessee TN,Texas TX,Utah UT,Vermont VT,West Virginia WV,Virginia VA,Washington WA,Wisconsin WI,Wyoming WY'.split(','), ABB = new Set(ST.map((q) => q.slice(-2))), NAMES = ST.map((q) => [q.slice(0, -3).toLowerCase(), q.slice(-2)]);
/* reads a buy box written in plain words */
const n0 = (s) => { if (s == null) return null; s = String(s).replace(/[$,\s]/g, ''); const v = parseFloat(s); return isFinite(v) ? v * (/k$/i.test(s) ? 1e3 : 1) : null; };
LM.read = (t) => {
  t = t || ''; const o = { county: '', zips: [], a: null, b: null, price: null, unit: null, utils: [], pay: [], close: null, emd: null, types: [] }; let m, x;
  const N = '(\\$?\\s?(?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?\\s?k?)', em = new RegExp(N + '\\s*(?:dollars?\\s*)?(?:in\\s+|of\\s+|as\\s+)?(?:earnest(?: money)?|emd)\\b|\\b(?:earnest money|emd)\\s*(?:deposit)?\\s*(?:of|is|:|=)?\\s*' + N, 'i').exec(t); if (em) o.emd = n0(em[1] || em[2]); const rest = em ? t.replace(em[0], ' ') : t;
  if (m = /(\d+(?:\.\d+)?)\s*(?:to|–|-)\s*(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b/i.exec(rest)) { o.a = +m[1]; o.b = +m[2]; } else if (m = /\b(?:at least|over|more than|min(?:imum)?(?: of)?)\s+(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b|\b(\d+(?:\.\d+)?)\s*\+\s*(?:acres?|ac)\b/i.exec(rest)) o.a = +(m[1] || m[2]); else if (m = /\b(?:up to|under|less than|max(?:imum)?(?: of)?)\s+(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b/i.exec(rest)) o.b = +m[1]; else if (m = /\b(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b/i.exec(rest)) o.a = o.b = +m[1];
  if (m = /\$\s?\d[\d,]*(?:\.\d+)?\s?k?\b|\b\d+(?:\.\d+)?k\b/i.exec(rest) || /\b(?:under|below|less than|up to|max(?:imum)?(?: price)?(?: of)?|no more than|pay(?: up to)?|budget(?: of| is)?)\s+(\d{1,3}(?:,\d{3})+|\d{4,7})\b(?!\s*(?:acres?|ac\b|days?|miles?|lots?\b))/i.exec(rest)) o.price = n0(m[1] || m[0]);
  if (o.price != null) o.unit = /(?:per|an|\/)\s*acre/i.test(rest) ? 'acre' : /(?:per|a|\/)\s*lot/i.test(rest) ? 'lot' : null;
  for (x of [['Power', 'power|electric(?:ity)?'], ['Water', 'public water|water|wells?'], ['Sewer/septic', 'sewer|septic|perk']]) { const r = new RegExp('\\b(?:' + x[1] + ')\\b', 'ig'); while (m = r.exec(t)) if (!/\b(?:no|not|without|don.?t need|doesn.?t need)\b[^.;,!?]{0,30}$/i.test(t.slice(Math.max(0, m.index - 44), m.index))) { o.utils.push(x[0]); break; } }
  if (/\bcash\b/i.test(t)) o.pay.push('Cash'); if (/\b(?:financ\w*|loan|hard money)\b/i.test(t)) o.pay.push('Financing');
  if (m = /\bclos(?:e|ing)\s+(?:within|in)\s+(\d+)\s+days?/i.exec(t) || /\b(\d+)[-\s]days?\s+clos/i.exec(t)) o.close = +m[1];
  (t.match(/\b\d{5}\b/g) || []).forEach((z) => { const i = t.indexOf(z); if (!/[$,]\s?$/.test(t.slice(0, i)) && !/^\s*(?:k\b|dollars?|per|an? (?:acre|lot)|earnest|acres?)/i.test(t.slice(i + 5)) && !/(?:under|below|up to|max|pay|budget)\s*$/i.test(t.slice(Math.max(0, i - 14), i)) && !o.zips.includes(z)) o.zips.push(z); });
  if (m = /((?:[A-Z][A-Za-z.'’-]*\s+){1,3})(County|Parish|Borough)\b(?:\s*,?\s*(?:in\s+)?([A-Z]{2})\b)?/i.exec(t)) { const w = m[1].trim().split(/\s+/); while (w.length && /^(i|in|of|the|and|buy|buying|land|from|around|near|lots?|acres?|we|to|at|for|any|all)$/i.test(w[0])) w.shift(); const cut = w.map((q) => q.toLowerCase()).lastIndexOf('and'); if (cut >= 0) w.splice(0, cut + 1); if (w.length) o.county = w.map((q) => q[0].toUpperCase() + q.slice(1)).join(' ') + ' ' + m[2][0].toUpperCase() + m[2].slice(1).toLowerCase() + (m[3] && ABB.has(m[3].toUpperCase()) ? ', ' + m[3].toUpperCase() : NAMES.find((q) => t.slice(m.index).toLowerCase().includes(q[0])) ? ', ' + NAMES.find((q) => t.slice(m.index).toLowerCase().includes(q[0]))[1] : ''); }
  for (x of [['Vacant land', /\bvacant\b|\braw land\b/i], ['Infill lot', /\binfill\b/i], ['Rural acreage', /\brural\b/i], ['Mobile home lot', /\bmobile homes?\b|\bmanufactured\b/i], ['Farm / ranch', /\bfarm\b|\branch\b/i]]) if (x[1].test(t)) o.types.push(x[0]); return o;
};
const nf = (v) => (Math.round(v * 100) / 100).toLocaleString('en-US'), size = (a, b, u) => { a = a || null; b = b || null; const w = (v) => (u ? ' ac' : v === 1 ? ' acre' : ' acres'); return a == null && b == null ? '' : a != null && b != null ? (a === b ? nf(a) : nf(a) + '–' + nf(b)) + w(a === b ? a : 2) : a != null ? nf(a) + '+' + w(2) : 'Up to ' + nf(b) + w(b); }, big = (v) => (v >= 1e6 ? '$' + nf(v / 1e6) + 'M' : usd(v));

/* places: counties at once, then addresses, cities and ZIPs */
let geoN = 0; const CC = {}, counties = (st) => CC[st] || (CC[st] = ((LM.geo && LM.geo.counties[st]) || []).map((c) => { const q = LM.inv(c[1], c[2]); return { n: c[0], lng: q[0], lat: q[1] }; }));
LM.places = (q) => { const g = LM.geo, out = [], s = q.trim().toLowerCase().replace(/ county\b/, ''), m = /^(.*?)[, ]+([a-z]{2})$/.exec(s); if (!g || s.length < 2) return out; for (const t of g.states) for (const c of counties(t.a)) { const n = c.n.toLowerCase(); if (n.startsWith(s) || m && n.startsWith(m[1]) && t.a.toLowerCase() === m[2]) out.push({ t: full(c.n) + ', ' + t.a, s: 'County', lng: c.lng, lat: c.lat, w: (n === s ? 0 : 1) }); } return out.sort((a, b) => a.w - b.w).slice(0, 4); };
let IDX = null; LM.index = () => IDX || (IDX = fetch('assets/places.json?v=61ef5756').then((q) => q.json()).then((p) => { const city = p.c.split(';').map((q) => { const [n, s] = q.split('|'); return { n, s, k: n.toLowerCase(), a: 0, o: 0, z: 0 }; }), zips = []; let k = 0; p.z.split(';').forEach((q) => { const v = q.split(',').map(Number), c = city[v[1]]; k += v[0]; c.a += v[2]; c.o += v[3]; c.z++; zips.push([String(k).padStart(5, '0'), c, v[2] / 1000, -v[3] / 1000]); }); city.sort((a, b) => b.z - a.z || (a.k < b.k ? -1 : 1)); return { city, zips }; }).catch(() => { IDX = null; return null; }));
LM.geocode = async (q) => { const my = ++geoN, x = await LM.index(); if (my !== geoN) return null; if (!x) return []; const s = q.trim().toLowerCase(); if (/^\d{3,5}$/.test(s)) return x.zips.filter((z) => z[0].startsWith(s)).slice(0, 6).map((z) => ({ t: z[0], s: 'ZIP · ' + z[1].n + ', ' + z[1].s, lng: z[3], lat: z[2] })); let m = /^(.*?)[, ]+([a-z]{2})$/.exec(s), st = m && ABB.has(m[2].toUpperCase()) ? m[2].toUpperCase() : '', n = st ? m[1] : s; const w = !st && NAMES.find((o) => s.endsWith(' ' + o[0])); if (w) { st = w[1]; n = s.slice(0, -w[0].length).replace(/[, ]+$/, ''); } if (n.length < 2) return []; return x.city.filter((c) => (!st || c.s === st) && c.k.startsWith(n)).sort((a, b) => (b.k === n) - (a.k === n) || b.z - a.z).slice(0, 5).map((c) => ({ t: c.n + ', ' + c.s, s: 'City', lng: -c.o / c.z / 1000, lat: c.a / c.z / 1000 })); };
/* street addresses are looked up only when the person asks for it */
LM.isAddress = (q) => /^\s*\d+\s+\S*[a-z]\S*/i.test(q) && q.trim().length > 6;
LM.address = async (q) => { try { const o = (await (await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=us&q=' + encodeURIComponent(q))).json())[0]; return o ? { t: q.trim(), s: o.display_name, lng: +o.lon, lat: +o.lat } : null; } catch (e) { return null; } };
LM.countyAt = (lng, lat) => { const f = LM.shapes(LM.geo).counties.features.find((f) => f.geometry.coordinates.some((p) => inRing(lng, lat, p[0]))); return f ? { c: f.properties.n, s: f.properties.s } : null; };

/* people: one entry per buyer, with every area they posted */
const key = (b) => b.owner || b.who || b.id || b.c + b.s + b.d;
LM.buyers = () => { const by = {}; LM.geo.boxes.forEach((b, i) => { const k = key(b); (by[k] = by[k] || { k, b, i, all: [] }).all.push(b); }); return Object.values(by); };
const av = (b, cls = '') => `<i class="lm-av ${b.p ? 'pro' : 'free'} ${cls}">${esc(b.who ? LM.initials(b.who) : 'LM')}${b.img ? `<img src="${esc(b.img)}" alt="">` : ''}</i>`, name = (b) => b.who || 'Buyer in ' + full(b.c);
const fits = (b, a, p) => (b.a == null || a >= b.a) && (b.b == null || a <= b.b) && (b.$ == null || (b.u === 'a' ? p / a <= b.$ : p <= b.$)), wants = (b) => [size(b.a, b.b, 1) || 'Any acreage', b.$ ? 'up to ' + big(b.$) + (b.u === 'a' ? ' an acre' : '') : ''].filter(Boolean);
document.addEventListener('error', (e) => { const i = e.target; if (i.tagName === 'IMG' && i.closest('.lm-av')) i.style.visibility = 'hidden'; }, true);
document.addEventListener('load', (e) => { const i = e.target; if (i.tagName === 'IMG' && i.closest('.lm-av') && LM.map) LM.map.fitImg(i); }, true);

const keep = { get: (k) => { try { const d = JSON.parse(localStorage.getItem(k)); return d && Date.now() - d.t < 864e5 ? d.v : null; } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify({ t: Date.now(), v })); } catch (e) {} }, del: (k) => { try { localStorage.removeItem(k); } catch (e) {} } };
const TYPES = ['Land investor', 'Mobile home investor', 'Builder', 'Developer', 'Individual buyer (personal use)', 'Realtor (looking for land for clients)'], IDEAS = [['county', 'Where', 'I buy land in [County], [State]. '], ['zips', 'ZIP codes', 'ZIP codes [ZIP] and [ZIP]. '], ['size', 'Acreage', 'I want 1 to 5 acres. '], ['price', 'Max price', 'Up to $20,000 per lot. '], ['utils', 'Utilities', 'I need power and water. '], ['pay', 'Cash or financing', 'Cash buyer. '], ['close', 'Close time', 'I can close in 30 days. '], ['emd', 'Earnest money', '$1,000 earnest money. ']];
const CAP = Math.PI * 4, FREE = 3;

const F = LM.flow = {
  open(kind) {
    if (!LM.geo || !LM.map) return; if (!this.el) this.build(); this.kind = kind; this.el.className = 'lm fx on ' + kind; this.el.setAttribute('aria-label', kind === 'buy' ? 'Post your buy box' : 'Send a deal'); document.documentElement.classList.add('fx-lock'); this.last = this.last || document.activeElement; document.getElementById('page').inert = true; if (!this.pushed) { LM.push({ fx: 1 }); this.pushed = true; } if (LM.map.film) LM.map.endFilm(true);
  },
  close(pop) { if (!this.el || !this.el.classList.contains('on')) return; this.el.classList.remove('on'); document.documentElement.classList.remove('fx-lock'); document.getElementById('page').inert = false; LM.pop(); this.clear(); if (this.pushed && !pop) { this.pushed = false; history.back(); } this.pushed = false; if (this.last && this.last.focus) this.last.focus({ preventScroll: true }); this.last = null; },
  $(s) { return this.el.querySelector(s); },
  build() {
    const e = this.el = document.createElement('div'); e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true');
    e.innerHTML = `<header class="fx-top"><button class="fx-logo" data-a="close" aria-label="Back to LandMatch">${LM.logo(24)}</button><ol class="fx-steps"></ol><button class="lm-ic" data-a="close" aria-label="Close">${I.x}</button></header><div class="fx-body"><div class="fx-map"><div class="fx-gl"></div><div class="fx-find lm-float"><label>${I.find}<input type="search" placeholder="Address, city, county or ZIP" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-label="Search an address, city, county or ZIP"></label><div class="fx-res" hidden></div></div><div class="fx-tools"></div><div class="fx-note"></div></div><section class="fx-side"><div class="fx-scroll"></div><footer class="fx-foot"></footer></section></div>`;
    document.body.append(e); addEventListener('popstate', () => { if (this.pushed) { this.pushed = false; this.close(true); } }); addEventListener('keydown', (k) => { if (k.key === 'Escape' && e.classList.contains('on')) this.close(); });
    e.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'); if (b && !b.disabled) { const [a, v] = b.dataset.a.split(':'); (this[a] || (() => {})).call(this, v, b, ev); } else if (!ev.target.closest('.fx-find')) this.$('.fx-res').hidden = true; });
    e.addEventListener('input', (ev) => this.typed(ev.target)); e.addEventListener('change', (ev) => this.typed(ev.target, true)); e.addEventListener('submit', (ev) => ev.preventDefault());
    const q = this.$('.fx-find input'); q.addEventListener('keydown', (k) => { if (k.key !== 'Enter') return; if (LM.isAddress(q.value)) this.lookup(); else if (this.found && this.found[0]) this.place(0); }); q.addEventListener('focus', () => { LM.index(); this.search(q.value); });
  },
  steps(names, i) { this.$('.fx-steps').innerHTML = names.map((n, j) => `<li class="${j < i ? 'done' : j === i ? 'on' : ''}"${j === i ? ' aria-current="step"' : ''}><b>${j < i ? I.ok : j + 1}</b><span>${n}</span></li>`).join(''); },
  paint(html, foot, soft) { const s = this.$('.fx-scroll'), y = s.scrollTop; s.innerHTML = html; s.scrollTop = soft ? y : 0; this.$('.fx-foot').innerHTML = foot; const h = s.querySelector('h1'); if (h && !soft) { h.tabIndex = -1; h.focus({ preventScroll: true }); } },

  /* ---- the map inside a questionnaire ---- */
  gl(cb) {
    if (this.m) { this.m.resize(); return this.mok ? cb() : this.m.once('style.load', () => setTimeout(cb, 30)); } if (!window.maplibregl) return;
    let m; try { m = this.m = new maplibregl.Map({ container: this.$('.fx-gl'), style: LM.mapStyle(innerWidth < 700), center: [-90, 36.500], zoom: 3.4, maxZoom: 18.4, dragRotate: false, pitchWithRotate: false, attributionControl: false }); } catch (e) { return; } LM.fx = m;
    m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left'); LM.credits(m); m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right'); m.touchZoomRotate.disableRotation(); this.mk = [];
    m.on('style.load', () => { this.mok = true; const f = LM.shapes(LM.geo); for (const k of ['states', 'counties', 'names']) m.getSource(k).setData(f[k]); if (LM.land) m.getSource('land').setData(LM.land); cb(); });
    m.on('click', (e) => { if (this.kind === 'buy' && this.i === 0 && this.b.mode === 'r') this.drop(e.lngLat.lng, e.lngLat.lat); }); this.pen(m); m.on('moveend', () => this.kind === 'send' && this.spread());
  },
  clear() { (this.mk || []).forEach((p) => p.remove()); this.mk = []; },
  fc(a) { return { type: 'FeatureCollection', features: a }; }, poly(r, p = {}) { return { type: 'Feature', properties: p, geometry: { type: 'Polygon', coordinates: [r] } }; },
  see(pts, max, ms) { if (!this.m) return; const b = new maplibregl.LngLatBounds(); pts.forEach((p) => b.extend(p)); const w = this.$('.fx-map').clientWidth, s = w < 700; this.m.fitBounds(b, { padding: s ? { top: this.kind === 'buy' && !this.i ? 140 : 84, bottom: this.kind === 'buy' ? 44 : 56, left: 44, right: 44 } : { top: 150, bottom: 120, left: 120, right: 120 }, maxZoom: max || 13, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms ?? 1300 }); },
  search(v) {
    const r = this.$('.fx-res'); v = v.trim(); if (!v) { r.hidden = true; return; } const adr = LM.isAddress(v), loc = LM.places(v), show = (l, end) => { this.found = l; r.innerHTML = l.map((o, i) => `<button data-a="place:${i}">${I.pin}<span><b>${esc(o.t)}</b><small>${esc(o.s)}</small></span></button>`).join('') + (adr ? `<button data-a="lookup">${I.find}<span><b>Find “${esc(v)}”</b><small>Search this address</small></span></button>` : !l.length && v.length > 1 ? `<p>${end ? 'No matches. Try a city, county or ZIP.' : 'Searching…'}</p>` : ''); r.hidden = !r.innerHTML; };
    show(loc); if (v.length > 1 && !adr) LM.geocode(v).then((g) => { if (g && this.$('.fx-find input').value.trim() === v) show([...loc.filter((o, i) => i < 3), ...g].slice(0, 7), true); });
  },
  lookup() { const q = this.$('.fx-find input'), r = this.$('.fx-res'), v = q.value; r.innerHTML = '<p>Searching…</p>'; LM.address(v).then((o) => { if (q.value !== v) return; if (o) { this.found = [o]; this.place(0); } else r.innerHTML = '<p>We couldn’t find that address. Try adding the city and state.</p>'; }); },
  place(i) { const o = this.found[i]; if (!o) return; const q = this.$('.fx-find input'); q.value = o.t; q.blur(); this.$('.fx-res').hidden = true; if (this.kind === 'buy') { if (this.b.mode === 'd') { this.m && this.m.flyTo({ center: [o.lng, o.lat], zoom: 12 }); this.armed = true; this.tools(); } else this.drop(o.lng, o.lat); } else this.m.flyTo({ center: [o.lng, o.lat], zoom: 8 }); },

  /* ================= POST A BUY BOX ================= */
  buy(o = {}) {
    this.open('buy'); if (!this.el) return; const d = keep.get('lm2_buy'); this.b = { mode: 'r', c: null, r: 2, poly: null, text: '', name: '', type: '', photo: '', ...(d || {}) }; this.hist = []; this.i = 0; this.armed = false; if (o.lng != null) { this.b.c = [o.lng, o.lat]; this.b.mode = 'r'; this.b.poly = null; } this.where(); this.go0();
  },
  go0() { this.gl(() => { this.area(); if (this.has()) this.fit(0); else this.m.jumpTo({ center: [-88, 35.500], zoom: this.$('.fx-map').clientWidth < 700 ? 3.3 : 4.3 }); }); },
  has() { return this.b.mode === 'r' ? !!this.b.c : !!this.b.poly; },
  ring() { return this.b.mode === 'r' ? LM.circle(this.b.c[0], this.b.c[1], this.b.r) : [...this.b.poly, this.b.poly[0]]; },
  mid() { if (this.b.mode === 'r') return this.b.c; const p = this.b.poly; return [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]; },
  sq() { if (!this.has()) return 0; if (this.b.mode === 'r') return Math.PI * this.b.r ** 2; const p = this.b.poly, k = Math.cos(p[0][1] * R) * 69.172, h = 69.055; let a = 0; p.forEach((q, i) => { const n = p[(i + 1) % p.length]; a += q[0] * k * n[1] * h - n[0] * k * q[1] * h; }); return Math.abs(a / 2); },
  over() { return this.sq() > CAP + .05; },
  spot() { if (!this.has()) return null; const m = this.mid(), k = m.join(); if (this._sk !== k) { this._sk = k; this._sp = LM.countyAt(m[0], m[1]); } return this._sp; },
  spotT() { const s = this.spot(); return s ? full(s.c) + ', ' + s.s : 'Your area'; },
  save() { const { mode, c, r, poly, text, name: n, type } = this.b; keep.set('lm2_buy', { mode, c, r, poly, text, name: n, type }); },
  count() { if (!this.has() || this.over()) return null; const m = this.mid(), rr = Math.sqrt(this.sq() / Math.PI), t = LM.read(this.b.text), inn = (d) => this.b.mode === 'r' ? miles(m[1], m[0], d.lat, d.lng) <= this.b.r : inRing(d.lng, d.lat, this.b.poly), g = LM.geo; return { d: g.deals.filter((d) => inn(d) && (t.a == null || !d.a || d.a >= t.a) && (t.b == null || !d.a || d.a <= t.b) && (t.price == null || !d.$ || (t.unit === 'acre' && d.a ? d.$ / d.a : d.$) <= t.price)).length, w: new Set(g.areas.filter((a) => miles(m[1], m[0], a.lat, a.lng) <= rr + (a.r || 1)).map((a) => a.owner || a.who || a.c)).size, near: g.areas.filter((a) => miles(m[1], m[0], a.lat, a.lng) <= 100).length }; },
  snap() { this.hist.push(JSON.stringify([this.b.mode, this.b.c, this.b.r, this.b.poly])); if (this.hist.length > 30) this.hist.shift(); },
  drop(lng, lat) { this.snap(); this.b.c = [lng, lat]; this.armed = false; this.upd(); this.fit(); },
  fit(ms) { this.see(this.ring(), 13.5, ms); },
  area() { if (!this.mok || this.kind !== 'buy') return; this.clear(); const h = this.has(); this.m.getSource('areas').setData(this.fc([])); this.spotOn(h); if (h) { const e = document.createElement('div'); e.className = 'mk b free me'; const b = document.createElement('span'); b.className = 'bt'; b.append(LM.map.face({ who: this.b.name, img: this.b.photo }, LM.map.logo(), 'free')); e.append(b); const c = this.mid(), k = new maplibregl.Marker({ element: e, draggable: this.i === 0 && this.b.mode === 'r' }).setLngLat(c).addTo(this.m); k.on('dragstart', () => this.snap()); k.on('drag', () => { const q = k.getLngLat(); this.b.c = [q.lng, q.lat]; this.spotOn(true); }); k.on('dragend', () => this.upd()); this.mk.push(k); } },
  spotOn(h) { const b = this.b, c = h && this.mid(); LM.focus(this.m, h ? { lng: c[0], lat: c[1], col: this.over() ? '#FBBF24' : '#38BDF8', ...(b.mode === 'r' ? { r: b.r } : { ring: this.ring() }) } : null); },
  pen(m) { const c = m.getCanvasContainer(); let on = false, p = []; const at = (e) => { const r = c.getBoundingClientRect(), q = m.unproject([e.clientX - r.left, e.clientY - r.top]); return [q.lng, q.lat]; };
    c.addEventListener('pointerdown', (e) => { if (this.kind !== 'buy' || this.i || this.b.mode !== 'd' || !this.armed || m.getZoom() < 8.8) return; on = true; p = [at(e)]; m.dragPan.disable(); c.setPointerCapture(e.pointerId); e.preventDefault(); e.stopPropagation(); }, true);
    c.addEventListener('pointermove', (e) => { if (!on) return; p.push(at(e)); m.getSource('sel').setData(this.fc(p.length > 2 ? [this.poly([...p, p[0]], { col: '#38BDF8' })] : [])); }, true);
    const up = () => { if (!on) return; on = false; m.dragPan.enable(); if (p.length > 6) { this.snap(); const k = Math.max(1, Math.floor(p.length / 60)); this.b.poly = p.filter((q, i) => i % k === 0); } this.armed = false; this.upd(); }; c.addEventListener('pointerup', up, true); c.addEventListener('pointercancel', up, true); m.on('zoomend', () => this.kind === 'buy' && this.tools()); },
  mode(v) { this.snap(); this.b.mode = v; this.armed = v === 'd' && !this.b.poly; this.upd(); if (this.has()) this.fit(); },
  redo() { this.armed = !this.armed; this.tools(); }, undo() { const h = this.hist.pop(); if (!h) return; [this.b.mode, this.b.c, this.b.r, this.b.poly] = JSON.parse(h); this.upd(); if (this.has()) this.fit(); }, wipe() { this.snap(); if (this.b.mode === 'r') this.b.c = null; else this.b.poly = null; this.armed = this.b.mode === 'd'; this.upd(); },
  tools() { const t = this.$('.fx-tools'), b = this.b, n = this.$('.fx-note'), on = this.i === 0 && this.kind === 'buy'; this.el.classList.toggle('pen', on && this.armed); t.innerHTML = !on ? '' : `<button data-a="mode:r" aria-pressed="${b.mode === 'r'}">${I.ring}Radius</button><button data-a="${b.mode === 'd' ? 'redo' : 'mode:d'}" aria-pressed="${b.mode === 'd' && this.armed}">${I.draw}${b.poly && b.mode === 'd' ? 'Redraw' : 'Draw'}</button><i></i><button data-a="undo" aria-label="Undo"${this.hist.length ? '' : ' disabled'}>${I.undo}</button><button data-a="wipe" aria-label="Clear"${this.has() ? '' : ' disabled'}>${I.x}</button>`; n.innerHTML = !on ? '' : b.mode === 'd' && this.armed ? (this.m && this.m.getZoom() < 8.8 ? 'Search a place or zoom in to draw' : 'Hold and drag to draw your area') : !this.has() ? 'Tap the map to drop your pin' : ''; },
  upd() { this.where(true); this.area(); this.save(); },
  where(soft) {
    const at = document.activeElement && document.activeElement.id === 'fxr';
    this.i = 0; const b = this.b, a = this.sq(), h = this.has(), o = this.over(), c = this.count(); this.el.dataset.lay = 'map'; this.steps(['Area', 'Your words', 'Review'], 0); this.tools();
    this.paint(`<h1>Where do you buy?</h1><p class="sub">Search a place or tap the map to drop your pin. Then set how far around it you buy.</p>${b.mode === 'r' ? `<div class="fx-lab"><label for="fxr">Radius</label><b>${b.r.toFixed(1)} mi <small>${(Math.PI * b.r ** 2).toFixed(1)} sq mi</small></b></div><input class="lm-range" id="fxr" type="range" min="0.5" max="2" step="0.1" value="${b.r}" style="--v:${(b.r - .5) / 1.5 * 100}%"><div class="fx-ends"><span>0.5 mi</span><span>2 mi, free limit</span></div>` : `<div class="fx-lab"><span>Your shape</span><b>${a.toFixed(1)} <small>of 12.6 sq mi</small></b></div><div class="fx-bar"><i style="width:${Math.min(100, a / CAP * 100)}%"${o ? ' class="bad"' : ''}></i></div>`}${o ? '<p class="fx-warn">That is over the free limit of 12.6 sq mi. Draw a smaller area to continue.</p>' : ''}${h ? `<div class="fx-card spot">${I.pin}<div><b>${esc(this.spotT())}</b><span>${c ? [c.d ? pl(c.d, 'deal') + ' for sale here' : '', c.w ? pl(c.w, 'wholesaler') + ' working here' : pl(c.near, 'wholesale area') + ' within 100 miles'].filter(Boolean).join(', ') : ''}</span></div></div>` : ''}<p class="fx-fine">Free includes 1 buy box. <a href="https://landmatchusa.com/pricing" target="_blank" rel="noopener">Buyer Pro</a> gives you 5, up to 5 miles each.</p>`,
      `<button class="lm-btn lm-red" data-a="words"${h && !o ? '' : ' disabled'}>Continue ${I.go}</button>`, soft); if (at) this.$('#fxr').focus({ preventScroll: true }); if (!soft) this.$('.fx-find input').value = '';
  },
  words() { this.i = 1; this.el.dataset.lay = 'map words'; this.steps(['Area', 'Your words', 'Review'], 1); this.tools(); this.area(); this.paint(`<h1>Write your buy box in your own words</h1><p class="sub">Write it the way you’d text a wholesaler. We pick out the details for you.</p><textarea id="fxw" rows="5" maxlength="1200" aria-label="Your buy box in your own words" placeholder="I buy land in ${esc(this.spotT())}. I want 1 to 5 acres, up to $20,000 per lot. Cash buyer, I can close in 30 days.">${esc(this.b.text)}</textarea><div class="fx-chips"></div><h2>We picked up</h2><div class="fx-got"></div><div class="fx-cow"></div>`, `<button class="lm-btn lm-ghost" data-a="back1" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="review" id="fxn">Review buy box ${I.go}</button>`); this.heard(); setTimeout(() => this.m && this.m.resize(), 40); },
  back1() { this.where(); this.m && (this.m.resize(), this.area(), this.fit(0)); },
  heard() { const t = LM.read(this.b.text), s = this.spot(), got = { county: t.county, zips: t.zips.slice(0, 2).join(', '), size: size(t.a, t.b), price: t.price != null ? usd(t.price) + (t.unit ? ' per ' + t.unit : '') : '', utils: t.utils.join(', '), pay: t.pay.join(', '), close: t.close ? t.close + ' days' : '', emd: t.emd ? usd(t.emd) : '' }; this.$('.fx-chips').innerHTML = IDEAS.filter((q) => !got[q[0]]).map((q) => `<button data-a="idea:${q[0]}">${I.plus}${q[1]}</button>`).join(''); this.$('.fx-got').innerHTML = IDEAS.map((q) => `<div class="${got[q[0]] ? 'y' : ''}"><i>${got[q[0]] ? I.ok : ''}</i><span><small>${q[1]}</small><b>${esc(got[q[0]] || 'Not yet')}</b></span></div>`).join(''); this.$('.fx-cow').innerHTML = t.county && s && bare(t.county.split(',')[0]) !== bare(s.c) ? `<p class="fx-warn">You wrote ${esc(t.county)}, but your pin is in ${esc(this.spotT())}. Move the pin or change the text.</p>` : ''; const n = this.$('#fxn'); if (n) n.disabled = this.b.text.trim().length < 10; },
  idea(k) { const w = this.$('#fxw'), s = this.spot(); let t = IDEAS.find((q) => q[0] === k)[2]; if (k === 'county' && s) t = 'I buy land in ' + full(s.c) + ', ' + s.s + '. '; const v = w.value; w.value = v + (v && !/\s$/.test(v) ? ' ' : '') + t; this.b.text = w.value; w.focus(); const a = w.value.indexOf('['); if (a >= 0) w.setSelectionRange(a, w.value.indexOf(']', a) + 1); this.save(); this.heard(); },
  who() { return { who: this.b.name.trim() || 'Your name', img: this.b.photo, p: 0 }; },
  review() { this.i = 2; this.el.dataset.lay = 'map words'; this.steps(['Area', 'Your words', 'Review'], 2); this.tools(); this.area(); const b = this.b, t = LM.read(b.text), tags = [t.pay.join(' or '), t.close && 'Close in ' + t.close + ' days', t.emd && usd(t.emd) + ' earnest money', ...t.types, ...t.utils].filter(Boolean), w = this.who();
    this.paint(`<h1>Review your buy box</h1><p class="sub">This is what wholesalers see. A photo or logo helps them trust you.</p><article class="fx-card prev"><div class="fx-me"><button class="fx-ph" data-a="photo" aria-label="${b.photo ? 'Change' : 'Add'} photo or logo">${av(w, 'xl')}<span>${b.photo ? I.pen : I.plus}</span></button><div><b id="fxnm">${esc(w.who)}</b><span id="fxty">${esc(b.type || 'Land buyer')}</span><button class="lm-link" data-a="photo">${b.photo ? 'Change photo' : 'Add photo or logo'}</button></div></div><p class="where">${I.pin}${esc(this.spotT())}, ${b.mode === 'r' ? b.r.toFixed(1) + '-mile radius' : 'custom area'}</p><p class="said">${esc(b.text.trim())}</p><div class="fx-two"><div><small>Acreage</small><b>${esc(size(t.a, t.b) || 'Flexible')}</b></div><div><small>Max price</small><b>${t.price != null ? usd(t.price) + (t.unit ? '<small> / ' + t.unit + '</small>' : '') : 'Flexible'}</b></div></div>${tags.length ? '<div class="fx-tags">' + tags.map((x) => '<span>' + esc(x) + '</span>').join('') + '</div>' : ''}</article><input type="file" accept="image/jpeg,image/png,image/webp" id="fxf" hidden><div class="fx-row"><label class="fx-in"><span>Your name or company</span><input id="fxname" autocomplete="organization" maxlength="80" value="${esc(b.name)}" placeholder="Name or LLC"></label><label class="fx-in"><span>Buyer type</span><select id="fxtype"><option value="">Select</option>${TYPES.map((x) => `<option${b.type === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div><p class="fx-test">Test version. This button shows the last screen, it does not publish anything.</p>`, `<button class="lm-btn lm-ghost" data-a="words" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="publish" id="fxn"${b.name.trim() ? '' : ' disabled'}>Publish buy box</button>`); setTimeout(() => this.m && (this.m.resize(), this.fit(600)), 40); },
  photo() { this.$('#fxf').click(); },
  publish() { this.i = 3; this.steps(['Area', 'Your words', 'Review'], 3); this.paint(`<div class="fx-end"><span class="fx-ok">${I.ok}</span><h1>Your buy box is ready</h1><p class="sub">On the live site this is where you create your free account and your pin goes on the map. In this test version nothing was saved.</p></div>`, `<button class="lm-btn lm-ghost" data-a="review">Edit</button><a class="lm-btn lm-red" href="https://landmatchusa.com/" target="_blank" rel="noopener">Post it on LandMatch</a>`); },

  /* ================= SEND A DEAL ================= */
  send(o = {}) { this.open('send'); if (!this.el) return; const e = { st: '', co: '', apn: '', ac: '', price: '', zy: false, zon: '', close: '', sale: '', fee: '', exp: '', con: 'LandMatch chat', notes: '' }; this.d = { ...e, ...(keep.get('lm2_send') || {}) }; this.sel = new Set(o.to ? [o.to] : []); if (o.ac) { this.d.ac = String(o.ac); this.d.price = Math.round(o.price).toLocaleString('en-US'); } this.to = o.to && LM.buyers().find((x) => x.k === o.to); if (o.to && !this.to) this.sel.clear(); if (this.to && !this.d.st) { this.d.st = this.to.b.s; this.d.co = this.to.b.c; } this.details(); },
  money(v) { return n0(v) || 0; }, ready() { const d = this.d; return [d.st, d.co, d.apn.trim(), +d.ac > 0, this.money(d.price) > 0].filter(Boolean).length; }, placeT() { const d = this.d; return d.co ? full(d.co) + ', ' + d.st : ''; },
  sumT() { const d = this.d; return d.ac && d.co ? d.ac + (+d.ac === 1 ? ' acre' : ' acres') + ' in ' + this.placeT() : ''; },
  sum() { const d = this.d, n = this.ready(), row = (k, v) => `<div><dt>${k}</dt><dd${v ? '' : ' class="no"'}>${esc(v || '—')}</dd></div>`, end = this.i === 2; return `<div class="fx-k"><span>${end ? 'Deal summary' : 'Your deal'}</span>${end ? '' : `<span>${n} of 5</span>`}</div><h3>${esc(this.sumT() || 'Fills in as you type')}</h3><dl class="lm-dl">${end ? '' : row('Location', this.placeT())}${row('APN', d.apn)}${row('Acreage', d.ac && d.ac + ' ac')}${row('Zoning', d.zy && d.zon || 'Not sure')}${row('Asking price', this.money(d.price) ? usd(this.money(d.price)) : '')}${end ? row('Closing', d.close) + row('Sale type', d.sale) + (this.money(d.fee) ? row('Assignment fee', usd(this.money(d.fee))) : '') + (d.exp ? row('Offer expires', d.exp) : '') + row('Contact', d.con) : ''}</dl>${end ? '' : `<div class="fx-bar"><i style="width:${n * 20}%"></i></div>`}`; },
  opts(k, list) { return `<div class="fx-opts" role="radiogroup">${list.map((v) => `<button role="radio" aria-checked="${this.d[k] === v}" data-a="opt:${k}|${v}">${v}</button>`).join('')}</div>`; },
  opt(v, b) { const [k, x] = b.dataset.a.slice(4).split('|'); this.d[k] = x; [...b.parentNode.children].forEach((c) => c.setAttribute('aria-checked', c === b)); this.keepD(); }, keepD() { keep.set('lm2_send', this.d); const s = this.$('.fx-sum'); if (s) s.innerHTML = this.sum(); },
  cos() { return counties(this.d.st).map((c) => c.n).sort().map((n) => `<option value="${esc(n)}"${n === this.d.co ? ' selected' : ''}>${esc(n)}</option>`).join(''); },
  details() { this.i = 0; const d = this.d, st = LM.geo.states.slice().sort((a, b) => a.n < b.n ? -1 : 1), IN = (id, l, v, ph, x = '') => `<label class="fx-in"><span>${l}</span><input id="${id}" value="${esc(v)}" placeholder="${ph}" autocomplete="off" ${x}></label>`; this.el.dataset.lay = 'form'; this.steps(['Deal details', 'Buyers', 'Terms'], 0);
    this.paint(`<div class="fx-cols"><form><h1>Send a deal to a cash buyer</h1><p class="sub">${this.to ? `Going to ${esc(name(this.to.b))}. Add the lot, then check who else wants it.` : 'Add the lot. Next you’ll see the buyers who want it and choose who gets it.'}</p><div class="fx-row"><label class="fx-in"><span>State</span><select id="sst"><option value="">Select state</option>${st.map((s) => `<option value="${s.a}"${s.a === d.st ? ' selected' : ''}>${s.n}</option>`).join('')}</select></label><label class="fx-in"><span>County</span><select id="sco"${d.st ? '' : ' disabled'}><option value="">Select county</option>${this.cos()}</select></label></div><div class="fx-row">${IN('sap', 'APN (parcel number)', d.apn, 'e.g. 07-123-456', 'maxlength="80"')}${IN('sac', 'Acreage', d.ac, 'e.g. 3', 'inputmode="decimal"')}</div><div class="fx-in"><span>Do you know the zoning? <em>Optional</em></span><div class="fx-opts two"><button data-a="zone:0" aria-checked="${!d.zy}" role="radio">Not sure</button><button data-a="zone:1" aria-checked="${d.zy}" role="radio">Yes, I know it</button></div><input id="szo" value="${esc(d.zon)}" placeholder="e.g. R-20 or Agricultural" aria-label="Zoning"${d.zy ? '' : ' hidden'}></div><label class="fx-in big"><span>Your asking price, total</span><div>$<input id="spr" value="${esc(d.price)}" placeholder="60,000" inputmode="numeric" autocomplete="off"></div></label><p class="fx-err" role="alert"></p></form><aside class="fx-card fx-sum">${this.sum()}</aside></div>`, `<span class="fx-hint">No sign-up needed to continue.</span><button class="lm-btn lm-red" data-a="toBuyers">See buyers on the map ${I.go}</button>`); },
  zone(v, b) { this.d.zy = v === '1'; [...b.parentNode.children].forEach((c) => c.setAttribute('aria-checked', c === b)); const z = this.$('#szo'); z.hidden = !this.d.zy; if (this.d.zy) z.focus(); this.keepD(); },
  toBuyers() { const d = this.d, miss = [!d.st && 'the state', !d.co && 'the county', !d.apn.trim() && 'the APN', !(+d.ac > 0) && 'the acreage', !this.money(d.price) && 'your asking price'].filter(Boolean); if (miss.length) { this.$('.fx-err').textContent = 'Please add ' + miss.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'; return; } this.rank(); this.people(); },
  rank() { const d = this.d, c = counties(d.st).find((q) => bare(q.n) === bare(d.co)); this.lot = c ? [c.lng, c.lat] : [-90, 36]; const P = this.money(d.price), all = LM.buyers().map((x) => { let near = null, m = false, here = false; x.all.forEach((b) => { const mi = miles(this.lot[1], this.lot[0], b.lat, b.lng), h = b.s === d.st && bare(b.c) === bare(d.co), f = h && fits(b, +d.ac, P); if (f && !m || !m && (!near || h && !here || h === here && mi < near.mi)) near = { b, mi }; m = m || f; here = here || h; }); return { ...x, b: near.b, mi: near.mi, here, m }; }), by = (a, b) => a.mi - b.mi || (b.b.p ? 1 : 0) - (a.b.p ? 1 : 0), M = all.filter((x) => x.m).sort(by), rest = all.filter((x) => !x.m).sort((a, b) => (b.here - a.here) || by(a, b)), k = Math.min(rest.length, Math.max(3, 5 - M.length)); const mine = this.to && all.find((x) => x.k === this.to.k), no = (x) => x !== mine; if (mine) mine.mine = 1; this.L = { M, C: rest.slice(0, k), O: rest.slice(k).filter(no) }; this.L.rec = [...(mine ? [mine] : []), ...M.filter(no), ...this.L.C.filter(no)]; this.L.n = M.length + k; this.L.all = [...this.L.rec, ...this.L.O]; },
  people() { this.i = 1; this.el.dataset.lay = 'map list'; this.steps(['Deal details', 'Buyers', 'Terms'], 1); this.tools(); const L = this.L; this.paint(`<h1>${pl(L.n, 'recommended buyer')}</h1><p class="sub">${L.M.length ? pl(L.M.length, 'buy box matches', 'buy boxes match') + ' ' : 'No buy box matches '}${esc(this.placeT())}${L.M.length ? '' : ' yet'}. ${L.C.length ? 'The closest buyers come next.' : ''} Pick up to ${FREE} on the free plan.</p><div class="fx-ppl"></div><h2>Other buy boxes <small>${L.O.length}</small></h2><div class="fx-ppl oth"></div>`, ''); this.list(); this.gl(() => { this.pins(); this.see([this.lot, ...[...L.M, ...L.C].slice(0, 5).map((x) => [x.b.lng, x.b.lat])], 9.5, 0); }); setTimeout(() => this.m && this.m.resize(), 40); },
  row(x, i) { const s = this.sel.has(x.k), b = x.b, d = Math.round(x.mi); return `<button class="fx-p${s ? ' on' : ''}" data-a="pick:${this.L.all.indexOf(x)}" aria-pressed="${s}">${av(b, 'md')}<span class="t"><b>${esc(name(b))}</b><small>${x.mine ? '<em class="m">Your pick</em>' : ''}${x.m ? '<em class="m">Match</em>' : x.here ? '<em>Same county</em>' : i != null ? '<em>' + (d < 1 ? 'Under 1' : d) + ' mi</em>' : ''}${esc(b.c + ', ' + b.s)}</small><small>${esc(wants(b).join(', '))}</small></span><i class="ck">${s ? I.ok : ''}</i></button>`; },
  list() { const L = this.L, [a, b] = this.el.querySelectorAll('.fx-ppl'), n = this.sel.size; a.innerHTML = L.rec.map((x, i) => this.row(x, i)).join(''); b.innerHTML = L.O.map((x) => this.row(x)).join(''); this.$('.fx-foot').innerHTML = `<button class="lm-btn lm-ghost" data-a="details" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="terms"${n ? '' : ' disabled'}>${n ? 'Continue with ' + pl(n, 'buyer') : 'Pick a buyer'} ${I.go}</button>`; },
  pick(i) { const x = this.L.all[i], s = this.sel; if (s.has(x.k)) s.delete(x.k); else if (s.size >= FREE) { this.full();  return; } else s.add(x.k); const y = this.$('.fx-scroll').scrollTop; this.list(); this.$('.fx-scroll').scrollTop = y; (this.mk || []).forEach((k) => k.x && k.getElement().classList.toggle('sel', s.has(k.x.k))); this.rings(); this.spread(); },
  full() { const f = this.$('.fx-foot'); let n = f.querySelector('.fx-max'); if (!n) { n = document.createElement('p'); n.className = 'fx-max'; n.setAttribute('role', 'status'); f.prepend(n); } n.innerHTML = `Free sends each deal to ${FREE} buyers. Remove one, or get <a href="https://landmatchusa.com/pricing" target="_blank" rel="noopener">Wholesaler Pro</a>.`; },
  rings() { if (!this.mok) return; this.m.getSource('areas').setData(this.fc(this.L.all.map((x) => this.poly(LM.circle(x.b.lng, x.b.lat, x.b.r || 1), { col: x.b.p ? '#FF2D46' : '#38BDF8', o: 1, dash: 0 })))); this.m.getSource('sel').setData(this.fc(this.L.all.filter((x) => this.sel.has(x.k)).map((x) => this.poly(LM.circle(x.b.lng, x.b.lat, x.b.r || 1), { col: '#10B981' })))); },
  pins() { this.clear(); LM.focus(this.m, null); this.L.all.slice().reverse().forEach((x) => { const e = document.createElement('div'); e.className = 'mk b ' + (x.b.p ? 'pro' : 'free') + (this.sel.has(x.k) ? ' sel' : ''); const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', name(x.b)); const t = document.createElement('span'); t.className = 'dot'; b.append(t, LM.map.face(x.b, LM.map.logo())); e.append(b); const k = new maplibregl.Marker({ element: e }).setLngLat([x.b.lng, x.b.lat]).addTo(this.m); k.x = x; b.addEventListener('click', (ev) => { ev.stopPropagation(); this.pick(this.L.all.indexOf(x)); const r = this.$('.fx-p.on[data-a="pick:' + this.L.all.indexOf(x) + '"]'); if (r) r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); this.mk.push(k); }); const e = document.createElement('div'); e.className = 'fx-lot'; e.innerHTML = '<span>Your deal</span>'; this.mk.push(new maplibregl.Marker({ element: e }).setLngLat(this.lot).addTo(this.m)); this.rings(); this.spread(); },
  spread() { if (this.i !== 1 || !this.mok) return; const far = this.m.getZoom() < 5.2, ps = this.mk.filter((k) => k.x), o = (k) => (this.sel.has(k.x.k) ? 0 : 1000) + this.L.all.indexOf(k.x); LM.spread(ps.sort((a, b) => o(a) - o(b)).map((k) => ({ el: k.getElement(), p: this.m.project(k.getLngLat()), off: far && !this.sel.has(k.x.k) })), 46); },
  terms() { this.i = 2; const d = this.d, to = this.L.all.filter((x) => this.sel.has(x.k)); this.el.dataset.lay = 'form'; this.steps(['Deal details', 'Buyers', 'Terms'], 2); this.paint(`<div class="fx-cols"><form><h1>Set the terms</h1><p class="sub">Tell buyers how you want to close this deal.</p><div class="fx-to">${to.map((x) => `<span>${av(x.b, 'sm')}${esc(name(x.b))}</span>`).join('')}<button class="lm-link" data-a="people">Change</button></div><div class="fx-in"><span>Closing timeline</span>${this.opts('close', ['Within 7 days', 'Within 14 days', 'Within 30 days', 'Flexible'])}</div><div class="fx-in"><span>How are you selling it?</span>${this.opts('sale', ['Assignment of contract', 'Double close', 'I own it (direct sale)'])}</div><div class="fx-row"><label class="fx-in"><span>Assignment fee <em>Optional</em></span><input id="sfe" value="${esc(d.fee)}" placeholder="$10,000" inputmode="numeric" autocomplete="off"></label><label class="fx-in"><span>Offer expires <em>Optional</em></span><select id="sex">${['', 'In 3 days', 'In 7 days', 'In 14 days', 'In 30 days'].map((v) => `<option value="${v}"${v === d.exp ? ' selected' : ''}>${v || 'No expiration'}</option>`).join('')}</select></label></div><div class="fx-in"><span>How should buyers reach you?</span>${this.opts('con', ['LandMatch chat', 'Phone call', 'Text message'])}</div><label class="fx-in"><span>Notes for the buyer <em>Optional</em></span><textarea id="sno" rows="3" maxlength="800" placeholder="Access, utilities, anything buyers should know">${esc(d.notes)}</textarea></label><p class="fx-err" role="alert"></p><p class="fx-test">Test version. This button shows the last screen, it does not contact anyone.</p></form><aside class="fx-card fx-sum">${this.sum()}</aside></div>`, `<button class="lm-btn lm-ghost" data-a="people" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="done">Send deal to ${pl(to.length, 'buyer')}</button>`); },
  done() { const d = this.d, m = [!d.close && 'a closing timeline', !d.sale && 'how you are selling it'].filter(Boolean); if (m.length) { const e = this.$('.fx-err'); e.textContent = 'Please choose ' + m.join(' and ') + '.'; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } const to = this.L.all.filter((x) => this.sel.has(x.k)); this.i = 3; this.steps(['Deal details', 'Buyers', 'Terms'], 3); this.paint(`<div class="fx-end"><span class="fx-ok">${I.ok}</span><h1>Your deal is ready to send</h1><p class="sub">On the live site each buyer gets this card and a chat opens with them. In this test version no one was contacted.</p><div class="fx-to mid">${to.map((x) => `<span>${av(x.b, 'sm')}${esc(name(x.b))}</span>`).join('')}</div><article class="fx-card fx-msg"><small>Off-market deal</small><b>${usd(this.money(d.price))}</b><h3>${esc(this.sumT())}</h3><p>${esc([d.close === 'Flexible' ? 'Flexible closing' : 'Closing ' + d.close.toLowerCase(), d.sale, d.zy && d.zon && 'Zoning ' + d.zon].filter(Boolean).join(' · '))}</p>${d.notes ? `<p>${esc(d.notes)}</p>` : ''}</article></div>`, `<button class="lm-btn lm-ghost" data-a="terms">Edit</button><a class="lm-btn lm-red" href="https://landmatchusa.com/send-deal" target="_blank" rel="noopener">Send it on LandMatch</a>`); },

  /* every field in one place */
  typed(t, ch) {
    const id = t.id, v = t.value; if (t.closest('.fx-find')) { if (!ch) this.search(v); return; }
    if (this.kind === 'buy') { const b = this.b; if (id === 'fxr') { b.r = +v; t.style.setProperty('--v', (b.r - .5) / 1.5 * 100 + '%'); this.$('.fx-lab b').innerHTML = b.r.toFixed(1) + ' mi <small>' + (Math.PI * b.r ** 2).toFixed(1) + ' sq mi</small>'; if (b.c && this.mok) { this.spotOn(true); if (ch) this.upd(); } else this.save(); } if (id === 'fxw') { b.text = v; this.heard(); this.save(); } if (id === 'fxname') { b.name = v; this.$('#fxnm').textContent = v.trim() || 'Your name'; this.$('.fx-ph .lm-av').firstChild.textContent = LM.initials(v.trim() || 'Your name'); this.$('#fxn').disabled = !v.trim(); this.save(); } if (id === 'fxtype') { b.type = v; this.$('#fxty').textContent = v || 'Land buyer'; this.save(); } if (id === 'fxf' && ch && t.files[0]) { const r = new FileReader(); r.onload = () => { b.photo = r.result; this.review(); }; r.readAsDataURL(t.files[0]); } return; }
    const d = this.d, k = { sap: 'apn', sac: 'ac', szo: 'zon', spr: 'price', sco: 'co', sfe: 'fee', sex: 'exp', sno: 'notes' }[id]; if (id === 'sst') { d.st = v; d.co = ''; const c = this.$('#sco'); c.disabled = !v; c.innerHTML = '<option value="">Select county</option>' + this.cos(); } if (id === 'spr' || id === 'sfe') { const n = v.replace(/[^\d]/g, ''); t.value = n ? (+n).toLocaleString('en-US') : ''; } if (id === 'sac') t.value = v.replace(/[^\d.]/g, ''); if (k) d[k] = t.value; this.keepD(); const e = this.$('.fx-err'); if (e) e.textContent = '';
  }
};
/* write to someone: opens a chat, asks for the account only when they press Send, as on LandMatch */
const M = LM.msg = {
  buyer(d) { const p = full(d.c) + ', ' + d.s, n = this.hi(d.who); this.open(d, { kind: d.type || 'Land buyer', where: p, sum: [size(d.a, d.b) || 'Any acreage', d.$ ? 'up to ' + big(d.$) + (d.u === 'a' ? ' an acre' : ' a lot') : 'open on price', { cash: 'cash', financing: 'financing', either: 'cash or financing' }[d.fund], d.close && 'closes in ' + d.close + ' days'].filter(Boolean).join(', '), sumT: 'Their buy box', url: d.slug && 'https://landmatchusa.com/b/' + encodeURIComponent(d.slug), say: [['I have a lot that may fit', `Hi${n}, I have a lot in ${p} that may fit your buy box. Want me to send you the details?`], ['Are you still buying here?', `Hi${n}, are you still buying land in ${p}?`], ['What are you paying?', `Hi${n}, what are you paying for land in ${p} right now?`]] }); },
  seller(d) { const p = full(d.c) + ', ' + d.s, n = this.hi(d.who); this.open(d, { kind: 'Wholesaler', where: p, tone: 'wh', sumT: 'Their area', sum: (d.r || 1) + '-mile area in ' + p, url: d.slug && 'https://landmatchusa.com/b/' + encodeURIComponent(d.slug), say: [['Send me deals', `Hi${n}, I am a land buyer on LandMatch. Could you send me deals that fit what I’m looking for?`], ['What do you have now?', `Hi${n}, what land do you have available in ${p} right now?`]] }); },
  deal(d) { const p = full(d.c) + ', ' + d.s, t = (d.a ? d.a + (d.a === 1 ? ' acre' : ' acres') : 'the lot') + ' in ' + p; this.open({ ...d, who: d.who && d.who !== 'LandMatch member' ? d.who : 'Seller' }, { kind: 'Seller', where: p, tone: 'wh', sumT: 'This deal', sum: t + (d.$ ? ', ' + usd(d.$) : ''), url: 'https://landmatchusa.com/' + (d.id ? 'd/' + d.id : ''), say: [['Is it still available?', `Hi, is your deal still available? ${t[0].toUpperCase() + t.slice(1)}.`], ['Can you send more details?', `Hi, I have a question about your deal: ${t}. Can you send me more details?`], ['What’s your best price?', `Hi, what is your best price on ${t}?`]] }); },
  hi(n) { n = (n || '').trim(); return !n || n === 'LandMatch member' ? '' : ' ' + (/^[A-Z][a-z]+ [A-Z][a-z]+$/.test(n) && !/land|home|buy|group|propert|ventur|enterpr|capital|invest|realty|holding|lots|acre|acqui/i.test(n) ? n.split(' ')[0] : n.slice(0, 48)); },
  open(d, o) {
    if (!this.el) { const e = this.el = document.createElement('div'); e.className = 'lm mg'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); document.body.append(e); addEventListener('popstate', () => { if (this.pushed) { this.pushed = false; this.close(true); } }); addEventListener('keydown', (k) => { if (k.key === 'Escape' && e.classList.contains('on')) this.close(); }); e.addEventListener('click', (ev) => { const b = ev.target.closest('[data-m]'); if (ev.target === e || b && b.dataset.m === 'x') this.close(); else if (b && b.dataset.m === 'send') this.go(); else if (b && b.dataset.m === 'edit') this.draw(this.said); else if (b) { const t = this.el.querySelector('textarea'); t.value = this.o.say[+b.dataset.m][1]; this.type(); t.focus(); } }); e.addEventListener('input', () => this.type()); e.addEventListener('keydown', (k) => { if (k.target.tagName === 'TEXTAREA' && k.key === 'Enter' && !k.shiftKey && !matchMedia('(pointer: coarse)').matches) { k.preventDefault(); this.go(); } }); }
    this.last = document.activeElement; this.d = d; this.o = o; this.el.setAttribute('aria-label', 'Message ' + d.who); document.getElementById('page').inert = true; document.documentElement.classList.add('fx-lock'); if (!this.pushed) { LM.push({ fx: 1 }); this.pushed = true; } this.draw(''); this.el.classList.add('on'); setTimeout(() => { const t = this.el.querySelector('textarea'); if (t && !matchMedia('(pointer: coarse)').matches) t.focus(); }, 60);
  },
  close(pop) { if (!this.el || !this.el.classList.contains('on')) return; this.el.classList.remove('on'); document.getElementById('page').inert = false; document.documentElement.classList.remove('fx-lock'); LM.pop(); if (this.pushed && !pop) { this.pushed = false; history.back(); } this.pushed = false; if (this.last && this.last.focus) this.last.focus({ preventScroll: true }); },
  head() { const d = this.d, o = this.o; return `<header>${av({ who: d.who, img: d.img, p: d.p }, 'md ' + (o.tone || ''))}<div><b>${esc(d.who || 'LandMatch member')}</b><small>${esc(o.kind.replace(/ \(.*/, ''))} in ${esc(o.where)}</small></div><button class="lm-ic" data-m="x" aria-label="Close">${I.x}</button></header>`; },
  draw(v) { const o = this.o; this.el.innerHTML = `<section>${this.head()}<div class="mg-list"><div class="mg-sum"><small>${o.sumT}</small><b>${esc(o.sum[0].toUpperCase() + o.sum.slice(1))}</b></div><div class="mg-say"><p>Start with one of these, or write your own.</p>${o.say.map((q, i) => `<button data-m="${i}">${esc(q[0])}</button>`).join('')}</div></div><div class="mg-form"><textarea rows="3" maxlength="4000" aria-label="Your message" placeholder="Write a message…">${esc(v)}</textarea><button class="lm-btn lm-red" data-m="send">Send${I.go}</button></div><p class="mg-fine">You create your free account only when you press Send.</p></section>`; this.type(); },
  type() { const t = this.el.querySelector('textarea'), b = this.el.querySelector('[data-m=send]'); if (t) b.disabled = t.value.trim().length < 2; },
  go() { const t = this.el.querySelector('textarea'), v = t ? t.value.trim() : ''; if (v.length < 2) return; this.said = v; const o = this.o; this.el.innerHTML = `<section>${this.head()}<div class="mg-list end"><div class="mg-bub">${esc(v)}</div><small class="mg-st">Not sent. This is the test version.</small></div><div class="mg-done"><b>Your message is ready</b><p>On the live site this is where you create your free account. Then it goes straight to ${esc(this.d.who || 'them')} and a chat opens.</p><div><button class="lm-btn lm-ghost" data-m="edit">Edit</button><a class="lm-btn lm-red" href="${esc(o.url || 'https://landmatchusa.com/')}" target="_blank" rel="noopener">Message on LandMatch</a></div></div></section>`; this.el.querySelector('a').focus(); }
};
/* show as many faces as fit without covering each other; the rest stay as dots */
LM.spread = (list, gap) => { const kept = []; list.forEach((o) => { const ok = !o.off && !kept.some((q) => Math.abs(q.x - o.p.x) < gap && Math.abs(q.y - o.p.y) < gap * 1.12); if (ok) kept.push(o.p); o.el.classList.toggle('face', ok); }); return kept.length; };
})();
(() => {
const LM = window.LM = window.LM || {}; LM.C = {}; LM.u = { end: 'assets/plate.webp?v=c3509cf4', dark: 'assets/dark.webp?v=316de3e6' };
const { h, Fragment: F } = preact, $ = (x) => (x == null || x === false ? '' : x);
class DCLogic extends preact.Component { render() { return this.view(this.renderVals()); } }
/* ---------- LandMap ---------- */
LM.C.LandMap = (() => {
class Component extends DCLogic {
  state = {
    view: (this.props && this.props.view) || 'explore',
    L: { b: true, w: true, d: true }, tab: 'b', st: null, cty: null, sel: null,
    q: '', qo: false, tip: { t: '', s: '' }, call: { g: 'd', k: '', d: '', t: '', a: '', b: '' },
    sat: false, n: 0, test: false, ta: 4, tp: 2, pc: null, ps: 1, pp: 3, uw: false, us: false, up: false, posted: false, ready: false, sheet: 1, geoS: [], bt: '', dem: false, adr: '', near: null, more: false, shared: false
  };

  /* ---------- small helpers ---------- */
  ref(name) { this._r = this._r || {}; return this._r[name] || (this._r[name] = (el) => { this[name] = el; }); }
  full() { return (this.props.chrome ?? 'full') !== 'none'; }
  calm() { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  smooth(v, a, b) { const t = this.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  num(v) { const n = Math.round(v * 100) / 100; return n >= 1000 ? n.toLocaleString('en-US') : String(n); }
  usd(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  near1(v) { return this.num(Math.abs(v - Math.round(v)) < .03 ? Math.round(v) : v); }
  usdk(v) { return v >= 1e6 ? '$' + this.num(v / 1e6) + 'M' : v >= 1000 ? '$' + this.num(v >= 1e5 ? Math.round(v / 1000) : Math.round(v / 100) / 10) + 'k' : '$' + v; }
  day(d) { return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d.slice(0, 2) - 1] + ' ' + +d.slice(3); }
  county(c) { return c === 'Richmond' ? 'Richmond' : c + ' County'; }
  acres(b) { if (b.a && b.b) return this.near1(b.a) + '–' + this.near1(b.b) + ' acres'; if (b.a) return this.near1(b.a) + '+ acres'; if (b.b) return 'Up to ' + this.num(b.b) + (b.b === 1 ? ' acre' : ' acres'); return 'Any size'; }
  usdT(v) { return v >= 1e6 ? '$' + this.num(v / 1e6) + 'M' : this.usd(v); }
  priceT(b) { return b.$ == null ? 'Open on price' : 'Up to ' + this.usdT(b.$) + (b.u === 'a' ? ' an acre' : ' a lot'); }
  typeOf(b) { return b.type || this.who(b) || 'Land buyer'; }
  who(b) { return { i: 'Individual buyer', l: 'Land investor', m: 'Mobile home investor', b: 'Builder', d: 'Developer' }[b.t]; }
  util(b) { const m = { w: 'water', s: 'sewer or septic', p: 'power' }; const t = b.w.split('').map((k) => m[k]).join(', '); return t ? t[0].toUpperCase() + t.slice(1) : 'None required'; }
  fits(b, a, p) { return (b.a == null || a >= b.a) && (b.b == null || a <= b.b) && (b.$ == null || (b.u === 'a' ? p / a <= b.$ : p <= b.$)); }
  sizes() { return [[null, 1, 'Under 1'], [1, 5, '1–5'], [5, 20, '5–20'], [20, 100, '20–100'], [null, null, 'Any size']]; }
  prices() { return [5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200, 300, 500].map((v) => v * 1000); }
  testA() { return [.23, .5, 1, 1.55, 2.1, 3.2, 5, 10, 20, 35, 60, 100][this.state.ta]; }
  testP() { return [5000, 10000, 14000, 20000, 30000, 40000, 50000, 75000, 100000, 150000, 200000, 290000, 500000][this.state.tp]; }
  you = [-83.4, 33.35];
  box() { const s = this.state, z = this.sizes()[s.ps], p = this.prices()[s.pp]; return { a: z[0], b: z[1], $: p == null ? null : p, u: 'l' }; }
  narrow() { return (this.w || 1440) <= 760; }

  /* ---------- lifecycle ---------- */
  held() { return !!this.film; }
  componentDidMount() {
    this.alive = true; this.pins = []; this.lineT = 0; this.hot = null; this.lit = {}; const LM = window.LM; LM.map = this; this.geo = null; this.size();
    this.sm = Math.min(innerWidth, innerHeight) < 700; this.ctx = this.canvas.getContext('2d');
    if (!window.maplibregl) return this.root.classList.add('nomap');
    const h = this.camOf(this.usa(), this.homePads()); let m; this.filmOn = !this.calm() && this.state.view === 'home' && !/[?&]film=0/.test(location.search);
    try { m = this.map = new maplibregl.Map({ container: this.gl, style: LM.mapStyle(this.sm), center: h.center, zoom: h.zoom, minZoom: .6, maxZoom: 18.4, maxPitch: 60, attributionControl: false, fadeDuration: 180, dragRotate: false, pitchWithRotate: false, canvasContextAttributes: { antialias: true, preserveDrawingBuffer: /[?&]shot/.test(location.search) } }); } catch (e) { return this.root.classList.add('nomap'); }
    m.setPadding(this.homePads()); m.touchZoomRotate.disableRotation(); m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right'); LM.credits(m); this.modes(); if (this.filmOn) this.filmCam(0);
    m.on('error', (e) => { this.errs = (this.errs || 0) + 1; if (/[?&]debug/.test(location.search)) console.warn(String(e.error && e.error.message || e.error).slice(0, 160)); });
    m.on('style.load', () => { this.ready = true; LM.geo && this.load(LM.geo); }); m.on('render', () => this.paint()); m.on('zoom', () => this.zoomed()); m.on('moveend', () => this.faces()); m.on('resize', () => { this.size(); if (this.film) return; if (performance.now() - (this.viewAt || 0) < 700) this.aim(); else this.go(0); });
    m.on('mousemove', (e) => this.mover(e)); m.on('mouseout', () => this.hover(null)); m.on('click', (e) => this.tap(e)); m.on('movestart', () => this.hover(null));
    this.on(this.root, 'pointerdown', () => this.film && this.endFilm(true)); this.zoomed(); this.timer = setInterval(() => this.nextCall(), 5600);
    const av = (e) => e.target.tagName === 'IMG' && e.target.closest('.lm-av'); this.root.addEventListener('error', (e) => { if (av(e)) e.target.style.visibility = 'hidden'; }, true); this.root.addEventListener('load', (e) => { if (av(e)) this.fitImg(e.target); }, true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!this.alive) return; this.size(); this.goalHome = null; if (!this.film && this.state.view === 'home') this.go(0); });
    this.io = new IntersectionObserver((es) => { this.seen = es[0].isIntersecting; }, { threshold: .15 }); this.io.observe(this.root);
  }
  componentWillUnmount() { this.alive = false; clearInterval(this.timer); cancelAnimationFrame(this.raf); if (this.io) this.io.disconnect(); if (this.map) this.map.remove(); }
  componentDidUpdate(prev) {
    prev = prev || {}; const s = this.state;
    if (prev.view !== this.props.view && this.props.view && this.props.view !== s.view) this.setView(this.props.view, true);
    if (prev.audience !== this.props.audience) { this.ci = -1; this.nextCall(true); }
    if (this.props.go && prev.go !== this.props.go) this.obey(this.props.go);
    if (this.wasView !== s.view) { this.wasView = s.view; this.modes(); }
    const k = [s.view, s.st, s.cty && s.cty.s + s.cty.n, s.sel && s.sel.k + s.sel.i, s.test, s.ta, s.tp, s.L.b, s.L.w, s.L.d, s.pc && s.pc.lng + '' + s.pc.lat, s.ps, s.pp, s.sat, s.bt, s.dem].join('|'); if (k !== this.sk) { this.sk = k; this.sync(); }
  }
  on(el, ev, fn) { el.addEventListener(ev, (e) => fn.call(this, e)); }
  modes() { const m = this.map; if (!m) return; const on = this.state.view !== 'home', a = ['scrollZoom', 'dragPan', 'touchZoomRotate', 'doubleClickZoom', 'keyboard', 'boxZoom']; a.forEach((k) => m[k][on ? 'enable' : 'disable']()); if (on) m.touchZoomRotate.disableRotation(); this.canvas.style.touchAction = 'none'; const c = m.getCanvasContainer(); c.style.touchAction = on ? 'none' : 'pan-y'; this.root.classList.toggle('home', !on); }
  obey(g) { if (!this.geo || !this.ready) { this.wait = g; return; } if (this.film) this.endFilm(true); if (g.state) { this.setView('explore', false, true); this.openState(g.state); } if (g.deal) { const i = this.geo.deals.findIndex((d) => d.c === g.deal && d.a); this.setView('explore', false, i >= 0); if (i >= 0) this.select('d', i); } if (g.test) this.setState({ test: true, ta: g.test[0], tp: g.test[1] }); }

  /* data comes twice: a saved copy at once, then the live records */
  load(g) {
    if (!this.alive || !this.ready) return; const first = !this.geo, m = this.map, LM = window.LM; this.geo = g; this._top = null;
    if (first) {
      this.states = g.states; this.byS = {}; const st = [], ct = [], nm = [];
      g.states.forEach((s) => { this.byS[s.a] = s; const poly = LM.rings(s.d, g.q).map((r) => [r]); const q = poly.flat(2), x = q.map((p) => p[0]), y = q.map((p) => p[1]); s.bb = [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; st.push({ type: 'Feature', properties: { a: s.a, n: s.n }, geometry: { type: 'MultiPolygon', coordinates: poly } }); nm.push({ type: 'Feature', properties: { k: 's', n: s.n }, geometry: { type: 'Point', coordinates: LM.inv(s.c[0], s.c[1]) } }); });
      this.cp = {}; for (const a in g.counties) this.cp[a] = g.counties[a].map((c) => { const q = LM.inv(c[1], c[2]), o = { n: c[0], x: c[1], y: c[2], lng: q[0], lat: q[1], s: a }; ct.push({ type: 'Feature', properties: { id: a + c[0], s: a, n: c[0] }, geometry: { type: 'MultiPolygon', coordinates: LM.rings(c[3], g.q).map((r) => [r]) } }); nm.push({ type: 'Feature', properties: { k: 'c', n: c[0] }, geometry: { type: 'Point', coordinates: q } }); return o; });
      const fc = (f) => ({ type: 'FeatureCollection', features: f }); LM.fcs = { states: fc(st), counties: fc(ct), names: fc(nm) }; m.getSource('states').setData(fc(st)); m.getSource('counties').setData(fc(ct)); m.getSource('names').setData(fc(nm)); if (LM.land) m.getSource('land').setData(LM.land);
    }
    for (const k of ['boxes', 'areas', 'deals']) g[k].forEach((d) => { if (d.lng == null) { const q = LM.inv(d.x, d.y); d.lng = q[0]; d.lat = q[1]; } });
    this.pins.forEach((p) => p.mk.remove()); this.pins = []; const at = {}, mk = (k, a) => a.forEach((d, i) => { const id = d.lng.toFixed(2) + ',' + d.lat.toFixed(2), n = at[id] = (at[id] || 0) + 1; this.pins.push(this.pin({ k, i, x: d.x, y: d.y, s: d.s, c: d.c, d, stack: n - 1 })); }); mk('w', g.areas); mk('d', g.deals); mk('b', g.boxes);
    const heat = [...new Set(g.boxes.map((b) => b.s + b.c))]; for (const id of ['heat', 'heat-l']) m.setFilter(id, ['in', ['get', 'id'], ['literal', heat]]);
    this.setState({ ready: true, n: this.state.n + 1 }); this.sk = null; this.sync(); if (this.filmOn && first) this.holdFilm(); else if (!this.film) { this.root.classList.add('live'); if (first) { this.ci = -1; this.nextCall(true); } }
    if (this.narrow()) { this.size(); if (!this.film && this.state.view === 'home') requestAnimationFrame(() => { this.size(); this.go(0); }); }
    if (this.wait) { const w = this.wait; this.wait = null; this.obey(w); }
  }
  counties(s) { return (this.cp && this.cp[s]) || []; }

  /* ---------- pins: a dot from afar, a face up close, as on LandMatch today ---------- */
  fitImg(i) { const q = i.naturalWidth / (i.naturalHeight || 1); i.style.visibility = 'visible'; i.style.objectFit = q > 1.45 || q < .6 ? 'contain' : 'cover'; i.style.padding = q > 1.45 ? '0 3px' : ''; }
  /* the pin has the shape of the LandMatch logo; the photo or initials sit in its head */
  face(d, cls, tone) {
    if (!document.getElementById('lmp')) { const g = (id, a, b, c) => '<linearGradient id="lmp-' + id + '" x1=".2" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset=".48" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient>', w = document.createElement('div'); w.innerHTML = '<svg id="lmp" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + g('free', '#8ADBFF', '#1AA7EE', '#0A5C93') + g('pro', '#FF93A3', '#F2294D', '#8E0F35') + g('w', '#D9BCFF', '#9445EE', '#4C1A8C') + '</defs></svg>'; document.body.append(w.firstChild); }
    const p = document.createElement('span'), k = tone || (d.p ? 'pro' : 'free'); p.className = 'pin'; p.innerHTML = '<svg class="pb" viewBox="75 125 236 320" aria-hidden="true"><path fill="url(#lmp-' + k + ')" d="M193,435 C170,395 85,330 85,243 A108,108 0 1 1 301,243 C301,330 216,395 193,435 Z"></path></svg>';
    const a = document.createElement('span'); a.className = 'av'; if (d.who) a.textContent = window.LM.initials(d.who); else a.innerHTML = cls; if (d.img) { const i = new Image(); i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.onerror = () => i.remove(); i.onload = () => this.fitImg(i); i.src = d.img; a.append(i); } p.append(a); return p;
  }
  pin(p) {
    const e = document.createElement('div'), d = p.d, b = document.createElement('button'); e.className = 'mk ' + (p.k === 'b' ? (d.p ? 'b pro' : 'b free') : p.k) + (d.isNew ? ' new' : ''); b.type = 'button'; b.tabIndex = -1; e.append(b); const n = p.stack, r = n ? 6 * Math.sqrt(n) : 0; b.style.setProperty('--sx', (Math.cos(n * 2.4) * r).toFixed(1) + 'px'); b.style.setProperty('--sy', (Math.sin(n * 2.4) * r).toFixed(1) + 'px'); b.style.setProperty('--hx', (n % 2 ? -1 : 1) * Math.ceil(n / 2) * 46 + 'px'); b.style.setProperty('--dl', Math.round(Math.max(0, d.lng + 125) * 9) + 'ms');
    const dot = document.createElement('span'); dot.className = 'dot'; b.append(dot);
    if (p.k === 'd') { const t = document.createElement('span'); t.className = 'tag'; if (d.ring) t.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="' + window.LM.outline(d.ring) + '"></path></svg>'; const q = document.createElement('b'); q.textContent = (d.$ ? this.usdk(d.$) : 'Ask') + (d.a ? ' · ' + this.num(d.a) + ' ac' : ''); t.append(q); b.append(t); } else b.append(this.face(d, '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>', p.k === 'w' ? 'w' : ''));
    if (d.isNew) { const w = document.createElement('span'); w.className = 'nw'; w.textContent = 'NEW'; b.append(w); }
    b.setAttribute('aria-label', (p.k === 'b' ? 'Buy box' : p.k === 'd' ? 'Deal' : 'Wholesaler') + ' in ' + p.c + ', ' + p.s);
    b.addEventListener('click', (ev) => { ev.stopPropagation(); if (this.state.view !== 'post') this.click({ k: p.k, p }); }); b.addEventListener('mouseenter', () => { p.over = true; this.hover({ k: p.k, p }, this.xy(p.d.lng, p.d.lat)); }); b.addEventListener('mouseleave', () => { p.over = false; this.hover(null); });
    p.el = e; p.mk = new maplibregl.Marker({ element: e, anchor: 'center', opacityWhenCovered: '0' }).setLngLat([d.lng, d.lat]).addTo(this.map); return p;
  }
  sync() {
    const g = this.geo, m = this.map, s = this.state; if (!g || !m || !this.ready) return; const post = s.view === 'post', ta = this.testA(), tp = this.testP(), bx = post && s.pc ? this.box() : null, same = (p) => s.sel && s.sel.k === p.k && s.sel.i === p.i, COL = { b: (d) => (d.p ? '#FF2D46' : '#38BDF8'), w: () => '#A855F7', d: () => '#10B981' }, fs = [];
    for (const p of this.pins) { let f = 1; if (s.test) f = p.k === 'b' && this.fits(p.d, ta, tp) ? 1 : 0; if (bx) f = p.k === 'd' ? (p.d.a && p.d.$ && this.fits(bx, p.d.a, p.d.$) ? 1 : 0) : p.k === 'b' && p.s === s.pc.s && p.c === s.pc.n ? 1 : 0; const c = p.el.classList; const cut = !s.L[p.k] || !!(s.bt && p.k === 'b' && this.typeOf(p.d) !== s.bt); c.toggle('off', cut); c.toggle('dim', !f || !!(s.view === 'explore' && s.st && p.s !== s.st)); c.toggle('sel', !!same(p));
      if (!cut && p.k !== 'd' && !same(p)) fs.push({ type: 'Feature', properties: { col: COL[p.k](p.d), o: f ? 1 : .3, dash: p.k === 'w' || !p.d.p ? 1 : 0 }, geometry: { type: 'Polygon', coordinates: [window.LM.circle(p.d.lng, p.d.lat, p.d.r || 1)] } }); }
    m.getSource('areas').setData({ type: 'FeatureCollection', features: fs }); const sp = s.sel && this.pinOf(s.sel), one = post && s.pc ? { d: { ...s.pc, r: 2 }, k: 'b', me: 1 } : sp && sp.k !== 'd' ? sp : null; { const fk = one ? one.k + one.d.lng + one.d.lat : ''; if (fk !== this.fk) { this.fk = fk; window.LM.focus(m, one ? { lng: one.d.lng, lat: one.d.lat, r: one.d.r || 1, col: one.me ? '#FF2D46' : COL[one.k](one.d), near: this.pins.filter((q) => q !== one && q.k !== 'd' && Math.hypot(q.d.lng - one.d.lng, q.d.lat - one.d.lat) < .2).map((q) => [q.d.lng, q.d.lat]) } : null); if (one) m.once('moveend', () => this.fk === fk && window.LM.flash(m)); const box = this.root.querySelector('.lm-one'); if (box) box.scrollTop = 0; } }
    m.setFilter('open-l', ['==', ['get', 'a'], s.view === 'explore' && s.st || '']); m.setFilter('opc-l', ['==', ['get', 'id'], post && s.pc ? s.pc.s + s.pc.n : s.cty ? s.cty.s + s.cty.n : '']);
    if (post && s.pc) { if (!this.me) { const e = document.createElement('div'); e.className = 'mk b pro me'; const b = document.createElement('button'); b.type = 'button'; b.append(this.face({}, this.logo(), 'pro')); e.append(b); this.me = new maplibregl.Marker({ element: e, anchor: 'center' }); } this.me.setLngLat([s.pc.lng, s.pc.lat]).addTo(m); } else if (this.me) { this.me.remove(); this.me = null; }
    if (this.satOn !== !!s.sat) { this.satOn = !!s.sat; window.LM.satellite(m, this.satOn); }
    { const n = {}; g.boxes.forEach((b) => { if (!s.bt || this.typeOf(b) === s.bt) n[b.s] = (n[b.s] || 0) + 1; }); const k = Object.keys(n), top = Math.max(1, ...Object.values(n)); m.setLayoutProperty('demand', 'visibility', s.dem && s.view === 'explore' ? 'visible' : 'none'); if (k.length) m.setPaintProperty('demand', 'fill-opacity', ['match', ['get', 'a'], ...k.flatMap((a) => [a, .16 + .56 * Math.sqrt(n[a] / top)]), 0]); }
    this.faces();
  }
  faces() { const m = this.map; if (!m || this.film || !this.pins || !window.LM.spread) return; const z = m.getZoom(), s = this.state, w = this.w, h = this.h, rank = (p) => (s.sel && s.sel.k === p.k && s.sel.i === p.i ? 0 : p.k === 'b' ? (p.d.img ? 1 : p.d.p ? 2 : 3) : p.d.img ? 4 : 5), far = s.view === 'home' || !(s.st || s.cty || s.sel || s.near || z > 5.4); window.LM.spread(this.pins.filter((p) => p.k !== 'd').map((p) => ({ p, r: rank(p) })).sort((a, b) => a.r - b.r).map((o) => { const q = m.project([o.p.d.lng, o.p.d.lat]), c = o.p.el.classList; return { el: o.p.el, p: q, off: far || c.contains('off') || c.contains('dim') || q.x < 20 || q.y < 40 || q.x > w - 20 || q.y > h }; }), 44); }
  logo() { return '<svg viewBox="112 165 168 182" width="25" height="27" aria-hidden="true"><polygon points="140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240" fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linejoin="round"></polygon><circle cx="193" cy="257" r="19" fill="#FFFFFF"></circle></svg>'; }
  zoomed() { const z = this.map.getZoom(), k = z > 7.1 ? 'hi' : 'lo'; if (this.root.dataset.z !== k) this.root.dataset.z = k; }

  /* ---------- camera ---------- */
  size() { const w = Math.max(2, this.root.clientWidth), h = Math.max(2, this.root.clientHeight); this.w = w; this.h = h; this.dpr = Math.min(2, window.devicePixelRatio || 1); if (this.narrow()) this.root.style.setProperty('--cb', this.copyEnd() + 'px'); this.canvas.width = Math.round(w * this.dpr); this.canvas.height = Math.round(h * this.dpr); }
  usa() { return [-124.7, 24.6, -67, 49.3]; }
  copyEnd() { const c = this.narrow() && document.querySelector('.lm-herocopy'); return c ? c.offsetTop + c.offsetHeight : 0; }
  homePads() { const n = this.narrow(), w = this.w, h = this.h; return n ? { left: 10, right: 10, top: Math.min(h - 260, this.copyEnd() + 26), bottom: 92 } : w <= 980 ? { left: 20, right: 20, top: 20, bottom: 104 } : { left: Math.round(w <= 1240 ? w * .40 : Math.max(440, Math.min(w * .335, w / 2 - 110))), right: 24, top: h < 800 ? 92 : 104, bottom: h < 800 ? 104 : 124 }; }
  pads() { if (this.state.view === 'home') return this.homePads(); const t = this.full() ? 68 : 76; return this.narrow() ? { left: 18, right: 18, top: 76, bottom: Math.round(this.h * .5 + 18) } : { left: (this.w <= 1080 ? 350 : 400) + 48, right: 76, top: t + 28, bottom: 108 }; }
  camOf(b, p, max) { const Y = (l) => .5 - Math.log(Math.tan(Math.PI / 4 + l * Math.PI / 360)) / (2 * Math.PI), y0 = Y(b[3]), y1 = Y(b[1]), aw = Math.max(80, this.w - p.left - p.right), ah = Math.max(80, this.h - p.top - p.bottom), zoom = Math.min(Math.log2(aw / (512 * (b[2] - b[0]) / 360)), Math.log2(ah / (512 * (y1 - y0))), max || 15), y = (y0 + y1) / 2; return { center: [(b[0] + b[2]) / 2, (2 * Math.atan(Math.exp((.5 - y) * 2 * Math.PI)) - Math.PI / 2) * 180 / Math.PI], zoom }; }
  round(lng, lat, mi) { const a = mi / 69, k = Math.cos(lat * Math.PI / 180); return [lng - a / k, lat - a, lng + a / k, lat + a]; }
  goal() {
    const s = this.state, p = this.pads(); let b = this.usa(), max = 15; if (s.view === 'home') { const c = this.camOf(b, p); c.zoom += .06; return { ...c, padding: p }; }
    if (s.view === 'post' && s.pc) b = this.round(s.pc.lng, s.pc.lat, 3.4); else if (s.sel) { const q = this.pinOf(s.sel); if (q) b = this.round(q.d.lng, q.d.lat, q.k === 'd' ? 2.6 : Math.max(.6, (q.d.r || 1) * 1.55)); } else if (s.cty) { const c = this.counties(s.cty.s).find((o) => o.n === s.cty.n); if (c) b = this.round(c.lng, c.lat, 19); } else if (s.st && this.byS) b = this.byS[s.st].bb; else b = [-124.7, 24.6, -67, 49.3];
    return { ...this.camOf(b, p, max), padding: p };
  }
  go(ms) { const m = this.map; if (!m) return; const g = this.goal(); if (ms === 0 || this.calm()) { m.jumpTo({ ...g, bearing: 0, pitch: 0 }); return; } const c = m.getCenter(), dz = Math.abs(m.getZoom() - g.zoom), dx = Math.hypot(c.lng - g.center[0], c.lat - g.center[1]) * Math.pow(2, Math.max(m.getZoom(), g.zoom)) / 500; m.flyTo({ ...g, bearing: 0, pitch: 0, curve: 1.3, duration: ms || this.clamp(700 + dz * 190 + Math.log2(1 + dx) * 90, 800, 2600), essential: true }); }
  aim() { requestAnimationFrame(() => { if (this.alive) this.go(); }); }
  xy(lng, lat) { const p = this.map.project([lng, lat]); return [p.x, p.y]; }

  /* ---------- pointer ---------- */
  at(pt) { const m = this.map; if (!this.geo) return null; const s = this.state, need = s.view === 'post' || (s.st && s.view === 'explore'); if (need) { const f = m.queryRenderedFeatures(pt, { layers: ['cty-hit'] })[0]; if (f && (s.view === 'post' || f.properties.s === s.st)) { const c = this.counties(f.properties.s).find((q) => q.n === f.properties.n); if (c) return { k: 'c', c, s: this.byS[f.properties.s] }; } } const f = m.queryRenderedFeatures(pt, { layers: ['st-hit'] })[0]; return f ? { k: 's', s: this.byS[f.properties.a] } : null; }
  mover(e) { if (this.film || this.map.isMoving() || this.pins.some((p) => p.over)) return; const z = this.map.getZoom(); this.hover(z > 9.5 && this.state.view !== 'post' ? null : this.at(e.point), [e.point.x, e.point.y]); }
  tap(e) { if (this.film) { this.endFilm(true); return; } const h = this.at(e.point); if (this.state.view === 'explore' && this.map.getZoom() > 9.5) return; if (h) h.ll = e.lngLat; this.click(h); }
  hover(h, p) {
    const m = this.map, key = h ? h.k + (h.p ? h.p.i : h.c ? h.s.a + h.c.n : h.s.a) : '', tip = this.tipEl; if (key !== this.hk) { this.hk = key; this.hot = h; if (m) { m.getCanvas().style.cursor = !h ? '' : this.state.view === 'post' ? 'crosshair' : 'pointer'; if (this.ready) for (const id of ['hot-f', 'hot-l']) m.setFilter(id, ['==', ['get', 'a'], h && h.k === 's' ? h.s.a : '']); } if (h) this.setState({ tip: this.tipFor(h) }); }
    if (tip) { tip.style.opacity = h ? 1 : 0; if (h && p) { const w = tip.offsetWidth, x = this.clamp(p[0] + 16, 8, this.w - w - 8), y = p[1] + 60 > this.h ? p[1] - 62 : p[1] + 18; tip.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'; } }
  }
  tipFor(h) {
    const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
    if (h.k === 'b') return { t: h.p.c + ', ' + h.p.s, s: this.acres(h.p.d) + ', ' + this.priceT(h.p.d).toLowerCase() };
    if (h.k === 'd') return { t: h.p.d.a ? this.num(h.p.d.a) + (h.p.d.a === 1 ? ' acre' : ' acres') + ', ' + h.p.c + ', ' + h.p.s : h.p.c + ', ' + h.p.s, s: h.p.d.$ ? 'Deal at ' + this.usd(h.p.d.$) : 'Deal, ask for price' };
    if (h.k === 'w') return { t: h.p.c + ', ' + h.p.s, s: 'Wholesaler sourcing here' };
    const n = (k, f) => this.pins.filter((p) => p.k === k && f(p)).length;
    if (h.k === 'c') { const b = n('b', (p) => p.s === h.s.a && p.c === h.c.n); return { t: h.c.n + ', ' + h.s.a, s: this.state.view === 'post' ? (b ? pl(b, 'buyer', 'buyers') + ' here. Click to join' : 'Click to buy here') : (b ? pl(b, 'buy box', 'buy boxes') : 'No buy boxes yet') }; }
    const b = n('b', (p) => p.s === h.s.a), d = n('d', (p) => p.s === h.s.a); return { t: h.s.n, s: b || d ? pl(b, 'buy box', 'buy boxes') + (d ? ', ' + pl(d, 'deal', 'deals') : '') : 'No buy boxes yet' };
  }
  click(h) {
    const v = this.state.view; this.hover(null); if (v === 'post') { if (h && h.k === 'c') this.pick(h.s.a, h.c, h.ll); return; }
    if (!h) { if (v === 'explore' && this.state.st) this.back(); return; } if (v === 'home') this.setView('explore', false, true);
    if (h.p) this.select(h.k, h.p.i); else if (h.k === 'c') { this.setState({ cty: { s: h.s.a, n: h.c.n, x: h.c.x, y: h.c.y }, sel: null }); this.aim(); } else this.openState(h.s.a);
  }

  /* ---------- actions ---------- */
  setView(v, quiet, still) {
    if (this.film) this.endFilm(true); const base = { view: v, qo: false, q: '' }; if (v === 'home') { Object.assign(base, { st: null, cty: null, sel: null, test: false, pc: null, posted: false, sat: false, dem: false, bt: '' }); this.unmark(); } if (v === 'post') Object.assign(base, { sel: null, cty: null, st: null, test: false, posted: false }); if (v === 'explore') Object.assign(base, { pc: null, posted: false });
    this.viewAt = performance.now(); this.setState(base); this.hover(null); if (!quiet && this.props.viewChange) this.props.viewChange(v); if (!still) this.aim();
  }
  openState(a) { this.unmark(); this.setState({ st: a, cty: null, sel: null }); this.aim(); }
  select(k, i) { const p = this.pinOf({ k, i }); if (!p) return; this.setState({ sheet: 1, more: false, sel: { k, i }, st: this.byS[p.s] && !this.state.near ? p.s : null, cty: null, tab: k }); this.aim(); }
  unmark() { if (this.here) { this.here.remove(); this.here = null; } if (this.state.near) this.setState({ near: null }); }
  pinOf(s) { return this.pins && this.pins.find((p) => p.k === s.k && p.i === s.i); }
  back() { const s = this.state; if (s.sel) { this.setState({ sel: null }); if (s.near) { this.goXY(s.near.q, s.near.mi, true, s.near.t); return; } } else if (s.near) this.unmark(); else if (s.cty) this.setState({ cty: null }); else this.setState({ st: null }); this.aim(); }
  pick(s, c, ll) { const lng = ll ? ll.lng : c.lng, lat = ll ? ll.lat : c.lat, q = window.LM.fwd(lng, lat); this.setState({ pc: { s, n: c.n, x: q[0], y: q[1], lng, lat }, posted: false }); this.hover(null); this.aim(); }
  find(q) {
    if (!this.geo) return []; q = q.trim().toLowerCase().replace(/ county/, ''); const cnt = (f) => this.geo.boxes.filter(f).length, lab = (n) => n ? n + (n === 1 ? ' buy box' : ' buy boxes') : '';
    if (!q) return this.top().slice(0, 6).map((s) => ({ t: s.n, r: lab(s.c), on: () => this.goS(s.a) }));
    if (/^\d{3,5}$/.test(q)) return this.pins.filter((p) => p.k !== 'd' && (p.d.zips || []).some((o) => String(o).startsWith(q))).slice(0, 7).map((p) => ({ t: (p.d.zips.find((o) => String(o).startsWith(q))) + ', ' + p.c + ', ' + p.s, r: p.k === 'b' ? 'Buy box' : 'Wholesaler', on: () => { if (this.state.view === 'home') this.setView('explore', false, true); this.setState({ q: '', qo: false }); this.select(p.k, p.i); } }));
    const m = /^(.*?)[, ]+([a-z]{2})$/.exec(q), out = [];
    if (this.state.view !== 'post') this.states.forEach((s) => { if (s.n.toLowerCase().startsWith(q) || s.a.toLowerCase() === q) out.push({ w: 0, t: s.n, r: lab(cnt((b) => b.s === s.a)) || 'State', on: () => this.goS(s.a) }); });
    for (const s of this.states) for (const c of this.geo.counties[s.a] || []) { const n = c[0].toLowerCase(); if (n.startsWith(q) || (m && n.startsWith(m[1]) && s.a.toLowerCase() === m[2])) { const k = cnt((b) => b.s === s.a && b.c === c[0]); out.push({ w: 2 - Math.min(k, 1) + (n === q ? -.5 : 0), t: c[0] + ' County, ' + s.a, r: lab(k), on: () => this.goC(s.a, c) }); } }
    return out.sort((a, b) => a.w - b.w).slice(0, 7);
  }
  sugs(q) { const a = this.find(q); if (window.LM.isAddress(q)) return [{ t: { busy: 'Searching…', none: 'We couldn’t find that address' }[this.state.adr] || 'Find “' + q.trim() + '”', r: this.state.adr ? '' : 'Address', on: () => { this.setState({ adr: 'busy', qo: true }); window.LM.address(q).then((o) => { if (!this.alive) return; if (o) { this.setState({ adr: '' }); this.goXY([o.lng, o.lat], 1.6, true, o.t); } else this.setState({ adr: 'none', qo: true }); }); } }]; return [...a.slice(0, this.state.geoS.length > 1 ? 4 : 6), ...this.state.geoS.map((o) => ({ t: o.t, r: o.s.split(' · ')[1] || o.s, on: () => this.goXY([o.lng, o.lat], 5, true, o.t) }))].slice(0, 8); }
  post0() { const s = this.state, c = s.cty && this.counties(s.cty.s).find((o) => o.n === s.cty.n); window.LM.flow.buy(c ? { lng: c.lng, lat: c.lat } : {}); }
  goS(a) { if (this.state.view === 'home') this.setView('explore', false, true); this.setState({ q: '', qo: false }); this.openState(a); }
  goC(a, c) { this.unmark(); const o = this.counties(a).find((q) => q.n === c[0]); if (this.state.view === 'post') { this.setState({ q: '' }); if (o) this.pick(a, o); return; } if (this.state.view === 'home') this.setView('explore', false, true); this.setState({ q: '', qo: false, st: a, sel: null, cty: { s: a, n: c[0], x: c[1], y: c[2] } }); this.aim(); }
  goXY(c, mi, mark, t) { if (this.here) { this.here.remove(); this.here = null; } if (this.state.view === 'home') this.setView('explore', false, true); const q = c.length > 2 ? window.LM.inv(c[1], c[2]) : c; if (mark) { const e = document.createElement('div'); e.className = 'lm-here'; this.here = new maplibregl.Marker({ element: e }).setLngLat(q).addTo(this.map); } const o = window.LM.fwd(q[0], q[1]), near = mark ? { x: o[0], y: o[1], t, mi: mi || 9, q } : null; this.setState({ q: '', qo: false, st: null, sel: null, cty: null, near, sheet: 1 }); requestAnimationFrame(() => { const p = this.pads(); this.map.flyTo({ ...this.camOf(this.round(q[0], q[1], mi || 9), p), padding: p, duration: 2000 }); }); }
  top() { if (this._top) return this._top; const m = {}; this.geo.boxes.forEach((b) => { m[b.s] = (m[b.s] || 0) + 1; }); return this._top = Object.keys(m).map((a) => ({ a, n: this.byS[a].n, c: m[a] })).sort((x, y) => y.c - x.c || (x.n < y.n ? -1 : 1)); }
  miles(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) * this.geo.mi; }

  /* ---------- the note that points at a real pin ---------- */
  nextCall(now) {
    if (!this.geo || !this.map || this.film || this.state.view !== 'home' || (!now && (this.seen === false || document.hidden || this.calm()))) return;
    const ds = this.pins.filter((p) => p.k === 'd' && p.d.a && p.d.$), bs = this.pins.filter((p) => p.k === 'b' && p.d.$).slice(0, 5), set = this.props.audience === 'wholesaler' ? bs : ds.flatMap((p, i) => [p, bs[i % Math.max(1, bs.length)]]).filter(Boolean); if (!set.length) return;
    this.ci = ((this.ci == null ? -1 : this.ci) + 1) % set.length; const p = set[this.ci], d = p.d, call = p.k === 'd' ? { g: 'd', k: 'Off-market deal', d: this.day(d.d), t: this.county(p.c) + ', ' + p.s, a: this.num(d.a) + (d.a === 1 ? ' acre' : ' acres'), b: this.usd(d.$) } : { g: d.p ? 'b' : 'b f', k: 'Buy box', d: this.day(d.d), t: this.county(p.c) + ', ' + p.s, a: this.acres(d), b: this.priceT(d) };
    clearTimeout(this.ct); this.callEl.style.opacity = 0; this.lineTo = 0; this.kick(); this.ct = setTimeout(() => { if (!this.alive || this.film || this.state.view !== 'home') return; this.cp1 = p; this.lineT = 0; this.lineTo = 1; this.setState({ call }); this.callEl.style.opacity = 1; this.kick(); }, now ? 700 : 380);
  }

  /* ---------- the opening scene: a buyer drops a pin and deals come in ---------- */
  filmCam(t) {
    const n = this.narrow(), p = this.homePads(), aw = this.w - p.left - p.right, ah = this.h - p.top - p.bottom, r = Math.min(aw, ah) * (n ? .50 : .53), Z = (lat) => Math.log2(2 * Math.PI * r * Math.cos(lat * Math.PI / 180) / 512), E = (a, b) => { const u = this.clamp((t - a) / (b - a), 0, 1); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }, O = (a, b) => 1 - Math.pow(1 - this.clamp((t - a) / (b - a), 0, 1), 3), L = (a, b, u) => a + (b - a) * u, y = this.you, h = this.goalHome || (this.goalHome = this.goal()), a = O(0, 2.3), b = E(1.5, 3.5), c = E(8.3, 10.5), drift = this.clamp((t - 1.5) / 7, 0, 1);
    const lng = L(L(28, y[0] - 6 + drift * 7, a), h.center[0], c), lat = L(L(14, y[1] + (n ? 1.7 : -1.2), a), h.center[1], c), z1 = L(Z(lat), n ? 4.35 : 4.95, b), zoom = L(z1, h.zoom, c) - Math.sin(Math.PI * c) * .25; this.map.jumpTo({ center: [lng, lat], zoom, pitch: 38 * b * (1 - c), bearing: L(-14, 12, drift) * b * (1 - c), padding: p });
  }
  holdFilm() {
    const m = this.map, t0 = performance.now(), go = () => { if (!this.alive) return; const late = performance.now() - t0 > 1600; if (!late && !(m.isSourceLoaded('land') && m.isSourceLoaded('states') && m.isSourceLoaded('relief'))) return setTimeout(go, 40); this.root.classList.remove('hold'); if (this.state.view === 'home') return this.startFilm(); this.filmOn = false; this.root.classList.add('live'); };
    this.root.classList.add('hold'); setTimeout(go, 60);
  }
  startFilm() {
    this.film = { t: 0, last: 0, step: 0, got: [] }; this.root.classList.add('filming'); this.root.classList.remove('live'); const e = document.createElement('div'); e.className = 'mk b pro you'; const b = document.createElement('span'); b.className = 'bt'; const s = document.createElement('span'); s.className = 'say'; b.append(this.face({}, this.logo(), 'pro'), s); e.append(b); this.youEl = e; this.sayEl = s; this.youMk = new maplibregl.Marker({ element: e, anchor: 'center', opacityWhenCovered: '0' }).setLngLat(this.you).addTo(this.map);
    const want = [['Gilmer'], ['Charleston'], ['Hamilton'], ['King William']]; let l = want.map((w) => this.pins.find((p) => p.k === 'd' && p.c === w[0] && p.d.$ && p.d.a)).filter(Boolean); if (l.length < 3) l = this.pins.filter((p) => p.k === 'd' && p.d.$ && p.d.a).slice(0, 4); this.film.deals = l.slice(0, this.narrow() ? 3 : 4); this.inbox.textContent = ''; this.film.raf = requestAnimationFrame((t) => this.reel(t));
  }
  reel(now) {
    const f = this.film; if (!f || !this.alive) return; const gap = f.last ? Math.min(60, now - f.last) : 16; f.last = now; if (!document.hidden) f.t += gap / 1000; const t = f.t, say = 'I’m looking for land here'; this.filmCam(t);
    if (t > 2.9 && f.step < 1) { f.step = 1; this.youEl.classList.add('in'); } if (t > 3.25) { const n = Math.min(say.length, Math.floor((t - 3.25) / .038)); if (f.n !== n && t < 8) { f.n = n; this.sayEl.textContent = say.slice(0, n); this.sayEl.classList.add('on'); } }
    f.deals.forEach((p, i) => { const a = 4.5 + i * .72; if (t > a + .95 && !f.got[i]) { f.got[i] = 1; this.mail(p, i); this.youEl.classList.remove('hit'); void this.youEl.offsetWidth; this.youEl.classList.add('hit'); } });
    if (t > 7.75 && f.step < 2) { f.step = 2; this.sayEl.textContent = f.deals.length + ' deals sent to you'; this.sayEl.classList.add('ok'); } if (t > 8.5 && f.step < 3) { f.step = 3; this.youEl.classList.add('out'); this.inbox.classList.add('out'); this.root.classList.add('live'); }
    if (t > 10.55) return this.endFilm(false); f.raf = requestAnimationFrame((q) => this.reel(q));
  }
  mail(p, i) { const e = document.createElement('div'), d = p.d; e.className = 'ml lm-float'; const o = document.createElement('span'); o.className = 'mo'; if (d.ring) o.innerHTML = '<svg viewBox="0 0 100 100"><path d="' + window.LM.outline(d.ring) + '"></path></svg>'; else o.innerHTML = '<svg viewBox="0 0 100 100"><path d="M20 30L62 16L84 48L70 84L26 74Z"></path></svg>'; const x = document.createElement('span'), a = document.createElement('b'), b = document.createElement('span'); a.textContent = this.usd(d.$) + ' · ' + this.num(d.a) + ' ac'; b.textContent = this.county(p.c) + ', ' + p.s; x.append(a, b); const n = document.createElement('em'); n.textContent = 'New deal'; e.append(o, x, n); this.inbox.prepend(e); if (this.narrow()) while (this.inbox.children.length > 1) this.inbox.lastChild.remove(); }
  endFilm(cut) { const f = this.film; if (!f) return; cancelAnimationFrame(f.raf); this.film = null; this.filmOn = false; this.goalHome = null; this.root.classList.remove('filming'); this.root.classList.add('live'); this.inbox.classList.add('out'); if (this.youEl) this.youEl.classList.add('out'); setTimeout(() => { if (this.youMk && !this.film) { this.youMk.remove(); this.youMk = null; } if (this.inbox && !this.film) { this.inbox.textContent = ''; this.inbox.classList.remove('out'); } }, 500); if (cut) this.aim(); this.faces(); setTimeout(() => { this.ci = -1; this.nextCall(true); }, cut ? 1100 : 0); }
  replay() { if (this.film || !this.map || !this.geo || this.calm()) return false; if (this.state.view !== 'home') this.setView('home', false, true); clearTimeout(this.ct); this.callEl.style.opacity = 0; this.lineTo = 0; this.cp1 = null; if (this.youMk) { this.youMk.remove(); this.youMk = null; } this.inbox.classList.remove('out'); this.filmOn = true; setTimeout(() => { this.goalHome = null; this.startFilm(); }, 40); return true; }

  /* ---------- thin overlay: the leader line and the deals in flight ---------- */
  kick() { if (!this.raf && this.alive) this.raf = requestAnimationFrame((t) => { this.raf = 0; const d = (this.lineTo || 0) - this.lineT; if (Math.abs(d) > .004) { this.lineT += d * .11; this.kick(); } else this.lineT = this.lineTo || 0; this.paint(); }); }
  paint() {
    const x = this.ctx, s = this.state; if (!x || !this.map) return; const { w, h, dpr } = this; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); const home = s.view === 'home' && w > 1180 && !this.film, p = this.cp1; this.callEl.style.visibility = home ? 'visible' : 'hidden';
    if (home && p) { const c = this.xy(-111.5, 44), cx = Math.round(c[0]), cy = Math.round(c[1]), H = this.callEl.offsetHeight || 126, T = this.lineT, a = [cx + 236, cy + H / 2], b = this.xy(p.d.lng, p.d.lat); this.callEl.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; if (T > .01) { const e = [a[0] + 26, a[1]], L2 = Math.hypot(b[0] - e[0], b[1] - e[1]), L = (26 + L2 - 10) * T, q = new Path2D(); q.moveTo(a[0], a[1]); if (L <= 26) q.lineTo(a[0] + L, a[1]); else { const u = (L - 26) / L2; q.lineTo(e[0], e[1]); q.lineTo(e[0] + (b[0] - e[0]) * u, e[1] + (b[1] - e[1]) * u); } x.lineJoin = 'round'; x.strokeStyle = 'rgba(11,17,32,.75)'; x.lineWidth = 4.5; x.stroke(q); x.strokeStyle = '#F8FAFC'; x.lineWidth = 1.4; x.stroke(q); } if (this.pulse) { this.pulse.style.opacity = T > .85 ? 1 : 0; this.pulse.style.transform = 'translate(' + b[0].toFixed(1) + 'px,' + b[1].toFixed(1) + 'px)'; this.pulse.style.setProperty('--pc', p.k === 'd' ? '#10B981' : p.d.p ? '#FF2D46' : '#38BDF8'); } } else if (this.pulse) this.pulse.style.opacity = 0;
    if (this.film) this.flights(x);
    if (this.scaleEl && this.scaleT && s.view !== 'home') { const c = this.map.getCenter(), mi = Math.cos(c.lat * Math.PI / 180) * 24901 / (512 * Math.pow(2, this.map.getZoom())), v = [.05, .1, .2, .5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 300, 500, 1000].filter((o) => o / mi <= 120).pop() || .05; this.scaleEl.style.width = Math.round(v / mi) + 'px'; const tx = v < .2 ? Math.round(v * 5280 / 50) * 50 + ' ft' : v + ' mi'; if (this.scaleT.textContent !== tx) this.scaleT.textContent = tx; }
  }
  flights(x) {
    const f = this.film, t = f.t, y = this.xy(...this.you), end = 1 - this.clamp((t - 8.4) / .5, 0, 1); if (end <= 0) return;
    f.deals.forEach((p, i) => {
      const a = 4.5 + i * .72, u = this.clamp((t - a) / .95, 0, 1); if (t < a - .3) return; const s = this.xy(p.d.lng, p.d.lat), d = Math.hypot(y[0] - s[0], y[1] - s[1]), m = [(s[0] + y[0]) / 2, (s[1] + y[1]) / 2 - Math.max(50, d * .42)], at = (q) => { const v = 1 - q; return [v * v * s[0] + 2 * v * q * m[0] + q * q * y[0], v * v * s[1] + 2 * v * q * m[1] + q * q * y[1]]; }, e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, k = this.clamp((t - a + .3) / .3, 0, 1);
      x.globalAlpha = end * k; x.fillStyle = 'rgba(16,185,129,.25)'; x.beginPath(); x.arc(s[0], s[1], 11 * k, 0, 7); x.fill(); x.fillStyle = '#10B981'; x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.beginPath(); x.arc(s[0], s[1], 5, 0, 7); x.fill(); x.stroke();
      const n = 44, line = (q0, q1, w, c) => { x.beginPath(); for (let j = 0; j <= n; j++) { const g = at(q0 + (q1 - q0) * j / n); j ? x.lineTo(g[0], g[1]) : x.moveTo(g[0], g[1]); } x.lineWidth = w; x.strokeStyle = c; x.lineCap = 'round'; x.stroke(); }; if (e > 0) { line(0, e, 1.6, 'rgba(52,211,153,.5)'); if (u < 1) { line(Math.max(0, e - .28), e, 7, 'rgba(52,211,153,.22)'); line(Math.max(0, e - .2), e, 2.8, '#6EE7B7'); const g = at(e), q = x.createRadialGradient(g[0], g[1], 0, g[0], g[1], 20); q.addColorStop(0, 'rgba(209,250,229,.95)'); q.addColorStop(.25, 'rgba(52,211,153,.6)'); q.addColorStop(1, 'rgba(52,211,153,0)'); x.fillStyle = q; x.beginPath(); x.arc(g[0], g[1], 20, 0, 7); x.fill(); } }
    }); x.globalAlpha = 1;
  }

  /* ---------- what the panel shows ---------- */
  rowB(b, i, deep) { const p = this.pinOf({ k: 'b', i }), f = !this.state.test || this.fits(b, this.testA(), this.testP()); return { key: 'b' + i, off: f ? '' : 'off', av: b.who ? window.LM.initials(b.who) : '', im: b.img || '', avc: !b.who ? '' : b.p ? 'pro' : 'free', t: b.who || this.county(b.c), r: b.$ == null ? 'Open' : this.usdk(b.$), s: b.who ? this.county(b.c) + (deep ? '' : ', ' + b.s) + ', ' + this.acres(b) : this.acres(b), u: b.$ == null ? 'on price' : b.u === 'a' ? 'an acre' : 'a lot', on: () => this.select('b', i), enter: () => p && p.el.classList.add('hot'), leave: () => p && p.el.classList.remove('hot'), f, bar: null }; }
  rowD(d, i, deep) { const p = this.pinOf({ k: 'd', i }); return { key: 'd' + i, off: '', t: this.county(d.c) + (deep ? '' : ', ' + d.s), r: d.$ ? this.usd(d.$) : 'Ask', s: d.a ? this.num(d.a) + (d.a === 1 ? ' acre' : ' acres') + (d.st === 'u' ? ', under contract' : '') : 'Size not listed', u: d.$ && d.a ? this.usdk(d.$ / d.a) + ' an acre' : '', on: () => this.select('d', i), enter: () => p && p.el.classList.add('hot'), leave: () => p && p.el.classList.remove('hot'), bar: null }; }
  rowW(a, i, deep) { const p = this.pinOf({ k: 'w', i }); return { key: 'w' + i, off: '', av: a.who ? window.LM.initials(a.who) : '', im: a.img || '', avc: a.who ? 'wh' : '', t: a.who || this.county(a.c), r: '', s: a.who ? this.county(a.c) + (deep ? '' : ', ' + a.s) + ', ' + this.num(a.r) + '-mile area' : 'Wholesaler sourcing here', u: '', on: () => this.select('w', i), enter: () => p && p.el.classList.add('hot'), leave: () => p && p.el.classList.remove('hot'), bar: null }; }
  sizeT(b) { return b.a && b.b ? this.near1(b.a) + '–' + this.near1(b.b) : b.a ? this.near1(b.a) + '+' : b.b ? 'Up to ' + this.num(b.b) : 'Any size'; }
  keyOf(d) { return d.owner || d.who || d.id || d.c + d.s + d.d; }
  item(sel) {
    const s = this.state, g = this.geo, LM = window.LM, p = this.pinOf(sel), d = p.d, place = this.county(d.c) + ', ' + d.s, near = (list, row) => list.map((q, i) => ({ q, i, m: this.miles(d, q) })).sort((a, b) => a.m - b.m).slice(0, 4).map((o) => ({ ...row.call(this, o.q, o.i), u: Math.max(1, Math.round(o.m)) + ' mi away' })), url = d.slug ? 'https://landmatchusa.com/b/' + encodeURIComponent(d.slug) : '', open = !!s.more, says = String(d.says || '').replace(/\n{3,}/g, '\n\n'), T = (k, v, x) => v ? [{ k, v, s: x || '' }] : [], chips = (t, c, l) => l.length ? [{ key: t, t, c, l: l.map((q) => typeof q === 'string' ? { key: q, t: q, p: true } : { key: q.t, ...q, p: false }) }] : [];
    const base = { av: '', im: '', avc: '', cover: d.cover ? 'url("' + d.cover.replace(/["\\\n]/g, '') + '")' : '', badges: [], price: '', per: '', fit: '', fitBg: '', fitInk: '', ring: '', tiles: [], sets: [], says, open: open ? 'all' : '', long: says.length > 210, more: () => this.setState({ more: !open }), moreT: open ? 'Show less' : 'Read more', mask: '', since: '', links: !!url, prof: url, shareT: s.shared ? 'Link copied' : 'Share', share: () => { const done = () => { this.setState({ shared: true }); setTimeout(() => this.alive && this.setState({ shared: false }), 1800); }; if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ title: d.who || place, url }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => {}); }, loc: place, locS: '', a1p: false, a1m: false, a2: null, a2h: '', near: false, nearT: '', nearL: [] };
    if (sel.k === 'b') {
      const a = this.testA(), pr = this.testP(), ok = this.fits(d, a, pr), k = this.keyOf(d), av = { hoa: 'HOA', wetlands: 'Wetlands', flood: 'Flood zone', powerlines: 'Power lines', main_road: 'Main road' }, need = { w: 'Water', s: 'Sewer or septic', p: 'Power' };
      const dl = g.deals.map((q, i) => ({ q, i })).filter((o) => o.q.a && o.q.$ && this.fits(d, o.q.a, o.q.$)).map((o) => ({ ...o, m: this.miles(d, o.q) })).filter((o) => o.m <= 150).sort((u, v) => u.m - v.m).slice(0, 3), more = d.owner ? g.boxes.map((q, i) => ({ q, i })).filter((o) => o.q.owner === d.owner && o.i !== sel.i) : [];
      return { ...base, tone: d.p ? 'pro' : 'free', av: d.who ? LM.initials(d.who) : '', im: d.img || '', avc: d.p ? 'pro' : 'free', badges: [...(d.isNew ? [{ key: 'n', t: 'New', c: 'nw' }] : []), { key: 'p', t: d.p ? 'Buyer Pro' : 'Active buyer', c: d.p ? 'pp' : '' }], t: d.who || place, kind: this.typeOf(d).replace(/ \((.*)\)$/, ', $1'), loc: place, locS: this.num(d.r) + '-mile radius' + ((d.zips || []).length ? ', ZIP ' + d.zips.slice(0, 3).join(', ') : ''), since: 'Posted ' + this.day(d.d),
        tiles: [...T('Acres', this.sizeT(d)), ...T('Max price', d.$ == null ? 'Open' : this.usdT(d.$), d.$ == null ? '' : d.u === 'a' ? 'per acre' : 'per lot'), ...T('Pays with', { cash: 'Cash', financing: 'Financing', either: 'Cash or loan' }[d.fund]), ...T('Closes in', d.close ? d.close + ' days' : ''), ...T('Earnest money', d.emd ? this.usd(d.emd) : ''), ...T('Wants', d.l ? d.l + (d.l === 1 ? ' lot' : ' lots') : '')],
        saysT: 'What they’re looking for', sets: [...chips('Must have', 'ok', d.w.split('').map((q) => need[q]).filter(Boolean)), ...chips('Avoids', 'no', [...(d.avoid || []).map((q) => av[q] || q), ...(d.avoidX ? [d.avoidX] : [])]), ...chips('Zoning', '', d.zon ? d.zon.split(/\s*,\s*/).slice(0, 5) : []), ...chips('Also buys in', '', more.map((o) => ({ t: o.q.c + ', ' + o.q.s, on: () => this.select('b', o.i) })))],
        fit: s.test ? 'Your ' + this.num(a) + '-acre parcel at ' + this.usd(pr) + (ok ? ' matches' : ' doesn’t match') + ' this size and price.' : '', fitBg: ok ? '#0E2B2B' : '#18233B', fitInk: ok ? '#6EE7B7' : '#CBD5E1', mask: d.mask || '', a1p: true, a1T: 'Send a deal', a1: () => LM.flow.send({ to: k }), a2T: 'Message', a2: () => LM.msg.buyer(d), near: dl.length > 0, nearT: 'Closest deals of this size and price', nearL: dl.map((o) => ({ ...this.rowD(o.q, o.i), u: Math.max(1, Math.round(o.m)) + ' mi away' })) };
    }
    if (sel.k === 'd') {
      const list = d.a && d.$ ? g.boxes.map((q, i) => ({ q, i })).filter((o) => this.fits(o.q, d.a, d.$)).map((o) => ({ ...o, m: this.miles(d, o.q) })).sort((u, v) => u.m - v.m) : [], f = d.f || {};
      return { ...base, tone: 'deal', links: false, badges: [{ key: 's', t: d.st === 'u' ? 'Under contract' : 'Available', c: d.st === 'u' ? 'nw' : 'gd' }], t: d.a ? this.num(d.a) + (d.a === 1 ? ' acre' : ' acres') : 'Land', kind: 'Off-market deal', loc: place, locS: 'Listed ' + this.day(d.d) + (d.who && d.who !== 'LandMatch member' ? ' by ' + d.who : ''), price: d.$ ? this.usd(d.$) : 'Ask for price', per: d.$ && d.a ? this.usd(d.$ / d.a) + ' an acre' : '', ring: d.ring ? LM.outline(d.ring, 100, 6) : '', saysT: 'About this deal', tiles: [['Zoning', f.zoning], ['Road', f.road], ['Water', f.water], ['Sewer', f.sewer], ['Power', f.power], ['Flood', f.flood]].flatMap((q) => T(q[0], q[1])), a1m: true, a1T: 'Message seller', a1: () => LM.msg.deal(d), a2T: 'View parcel', a2h: 'https://landmatchusa.com/' + (d.id ? 'd/' + d.id : ''), near: list.length > 0, nearT: list.length + (list.length === 1 ? ' buyer wants' : ' buyers want') + ' this size and price', nearL: list.slice(0, 4).map((o) => ({ ...this.rowB(o.q, o.i), u: Math.max(1, Math.round(o.m)) + ' mi away' })) };
    }
    const cnt = (n) => String(g.boxes.filter((b) => this.miles(b, d) <= n).length); return { ...base, tone: 'wh', av: d.who ? LM.initials(d.who) : '', im: d.img || '', avc: 'wh', badges: [{ key: 'w', t: 'Sourcing now', c: '' }], t: d.who || place, kind: 'Wholesaler', locS: d.r ? this.num(d.r) + '-mile marketing area' : 'Marketing here now', tiles: [...T('Buyers within 50 mi', cnt(50)), ...T('Within 100 mi', cnt(100))], a1m: true, a1T: 'Message', a1: () => LM.msg.seller(d), a2T: url ? 'View profile' : 'Open LandMatch', a2h: url || 'https://landmatchusa.com/', links: false, near: true, nearT: 'Closest buy boxes', nearL: near(g.boxes, this.rowB) };
  }
  renderVals() {
    const s = this.state, g = s.ready ? this.geo : null, v = s.view, set = (o) => () => this.setState(o), tog = (k) => () => this.setState({ L: { ...this.state.L, [k]: !this.state.L[k] } });
    const inS = (q) => (!s.st || q.s === s.st) && (!s.cty || q.c === s.cty.n), B = g ? g.boxes.map((d, i) => ({ d, i })).filter((o) => inS(o.d) && (!s.bt || this.typeOf(o.d) === s.bt)) : [], D = g ? g.deals.map((d, i) => ({ d, i })).filter((o) => inS(o.d)) : [], A = g ? g.areas.map((d, i) => ({ d, i })).filter((o) => inS(o.d)) : [];
    const a = this.testA(), p = this.testP(), fitB = B.filter((o) => this.fits(o.d, a, p)); let rows = [], chips = [], title = '', sub = '', crumb = '', empty = '';
    if (g && !s.sel && v === 'explore') {
      const src = s.tab === 'b' ? B : s.tab === 'd' ? D : A, by = (x) => { const m = {}; x.forEach((o) => { m[o.d.s] = (m[o.d.s] || 0) + 1; }); return m; };
      if (!s.st) {
        const all = by(B), mk = s.tab === 'b' ? this.rowB : s.tab === 'd' ? this.rowD : this.rowW; rows = src.map((o) => ({ ...mk.call(this, o.d, o.i), im0: o.d.img ? 1 : 0 })); rows.sort((x, y) => (s.test && s.tab === 'b' ? (y.f ? 1 : 0) - (x.f ? 1 : 0) : 0) || y.im0 - x.im0);
        chips = Object.keys(all).sort((x, y) => all[y] - all[x] || (this.byS[x].n < this.byS[y].n ? -1 : 1)).map((k) => ({ t: this.byS[k].n, n: all[k], on: () => this.openState(k), enter: () => this.hover({ k: 's', s: this.byS[k] }), leave: () => this.hover(null) }));
        if (s.near) { const m = new Map(src.map((o) => [(s.tab === 'b' ? 'b' : s.tab === 'd' ? 'd' : 'w') + o.i, this.miles(o.d, s.near)])); rows.sort((x, y) => m.get(x.key) - m.get(y.key)).forEach((x) => { const d = Math.round(m.get(x.key)); x.u = (d < 1 ? 'Under 1' : d.toLocaleString('en-US')) + ' mi'; }); chips = []; }
        title = 'Who’s buying land'; sub = B.length + (B.length === 1 ? ' buy box in ' : ' buy boxes in ') + new Set(B.map((o) => o.d.s + o.d.c)).size + ' counties'; if (s.near) { title = 'Closest to ' + s.near.t; sub = 'Nearest first'; crumb = 'All states'; }
      } else {
        const mk = s.tab === 'b' ? this.rowB : s.tab === 'd' ? this.rowD : this.rowW; rows = src.map((o) => mk.call(this, o.d, o.i, true)); if (s.test && s.tab === 'b') rows.sort((x, y) => (y.f ? 1 : 0) - (x.f ? 1 : 0));
        const nc = new Set(B.map((o) => o.d.c)).size; title = s.cty ? this.county(s.cty.n) : this.byS[s.st].n; crumb = s.cty ? this.byS[s.st].n : 'All states';
        sub = s.cty ? this.byS[s.st].n : B.length ? B.length + (B.length === 1 ? ' buy box in ' : ' buy boxes in ') + nc + (nc === 1 ? ' county' : ' counties') : 'No buy boxes here yet';
        if (!rows.length) empty = s.tab === 'b' ? 'No one has posted a buy box here yet. Post yours and you’ll be the first buyer wholesalers see.' : s.tab === 'd' ? 'No live deals here today. Post a buy box and you’ll hear when one lands.' : 'No wholesaler has listed this area yet.';
      }
    }
    if (s.sel && g) { const q = this.pinOf(s.sel); crumb = s.near ? 'Closest to ' + s.near.t : q ? this.byS[q.s].n : ''; }
    const pc = s.pc, bx = this.box(), fd = g ? g.deals.filter((d) => d.a && d.$ && this.fits(bx, d.a, d.$)) : [], pr = this.prices(), prT = s.pp >= pr.length ? 'Any price' : this.usd(pr[s.pp]) + ' a lot';
    const po = {
      t: s.posted ? 'You’re on the map.' : pc ? this.county(pc.n) + ', ' + pc.s : 'Where do you buy?', s: s.posted ? 'This is how wholesalers will see your buy box in ' + (pc ? this.county(pc.n) + ', ' + pc.s : '') + '. Create a free account to keep it live.' : pc ? 'This is your 2-mile area. Say what a good deal looks like, or click the map to move it.' : 'Click any county on the map to drop your pin.',
      typed: !!s.q.trim(), untyped: !s.q.trim(), found: !pc && s.q.trim() && g && v === 'post' ? this.find(s.q) : [], form: !!pc && !s.posted, pick: !pc, done: s.posted, sizes: this.sizes().map((z, i) => ({ t: z[2], p: s.ps === i, on: set({ ps: i }) })), price: s.pp >= pr.length ? 'Any price' : this.usd(pr[s.pp]), pi: s.pp, pv: s.pp / 13 * 100 + '%', onP: (e) => this.setState({ pp: +e.target.value }),
      uw: s.uw, us: s.us, up: s.up, tw: () => this.setState({ uw: !s.uw }), ts: () => this.setState({ us: !s.us }), tp: () => this.setState({ up: !s.up }),
      nd: fd.length + ' of ' + (g ? g.deals.length : 12), nw: g && pc ? g.areas.filter((q) => this.miles(q, pc) <= 100).length : 0, nb: g && pc ? g.boxes.filter((b) => b.s === pc.s && b.c === pc.n).length : 0, submit: () => { this.setState({ posted: true }); if (this.postEl) this.postEl.scrollTop = 0; }, again: set({ posted: false }),
      sizeT: this.sizes()[s.ps][2] + (s.ps === 4 ? '' : s.ps === 0 ? ' acre' : ' acres'), priceT: s.pp >= pr.length ? 'Any price' : 'Up to ' + prT, utilT: [s.uw && 'Water', s.us && 'Sewer or septic', s.up && 'Power'].filter(Boolean).join(', ') || 'Nothing required',
      starts: [['NC', 'Union'], ['NC', 'Rowan'], ['FL', 'Marion'], ['FL', 'Duval'], ['TN', 'Roane'], ['GA', 'Jackson'], ['TX', 'Collin'], ['MO', 'Jefferson']].map((z) => ({ t: z[1] + ', ' + z[0], on: () => { const c = this.counties(z[0]).find((q) => q.n === z[1]); if (c) this.pick(z[0], c); } }))
    };
    const blank = { tone: '', cover: '', badges: [], t: '', kind: '', loc: '', locS: '', price: '', fit: '', ring: '', tiles: [], sets: [], says: '', long: false, mask: '', links: false, near: false, nearT: '', nearL: [] }, uid = this.uid = this.uid || 'm' + Math.random().toString(36).slice(2, 7);
    return {
      rootRef: this.ref('root'), canvasRef: this.ref('canvas'), boxRef: this.ref('gl'), inboxRef: this.ref('inbox'), callRef: this.ref('callEl'), tipRef: this.ref('tipEl'), pulseRef: this.ref('pulse'), scaleRef: this.ref('scaleEl'), scaleTxt: this.ref('scaleT'), postRef: this.ref('postEl'), 
      full: this.full(), embedded: !this.full(), isHome: v === 'home', showPanel: v !== 'home', notPost: v === 'explore', isPost: v === 'post', isList: v === 'explore' && !s.sel, isItem: v === 'explore' && !!s.sel && !!g, oneC: v === 'explore' && s.sel && g ? 'one' : '', ptop: this.full() ? '88px' : '92px', scaleO: v === 'home' ? 0 : 1,
      n: { b: g ? g.boxes.length : 52, d: g ? g.deals.length : 12, w: g && g.people || 24 }, satOn: s.sat, mapOn: !s.sat, setSat: set({ sat: true }), setMap: set({ sat: false }), L: s.L, togB: tog('b'), togW: tog('w'), togD: tog('d'), call: s.call, tip: s.tip,
      q: s.q, onQ: (e) => { const q = e.target.value; this.setState({ q, qo: true, geoS: [], adr: '' }); if (q.trim().length > 1) window.LM.geocode(q).then((l) => { if (l && this.alive && this.state.q === q) this.setState({ geoS: l }); }); }, onQFocus: () => { window.LM.index(); this.setState({ qo: true }); }, onQBlur: () => setTimeout(() => this.alive && this.setState({ qo: false }), 140), onQKey: (e) => { if (e.key === 'Enter') { const f = this.sugs(s.q)[0]; if (f) { f.on(); e.target.blur(); } } if (e.key === 'Escape') { this.setState({ qo: false }); e.target.blur(); } }, showSug: s.qo && !!g, sug: s.qo && g ? this.sugs(s.q) : [],
      openMap: () => this.setView('explore'), closeMap: () => this.setView('home'), startPost: () => this.post0(), closePost: () => this.setView(this.full() ? 'explore' : 'home'),
      title, sub, crumb, back: () => this.back(), tabs: { b: s.tab === 'b', d: s.tab === 'd', w: s.tab === 'w' }, tabB: set({ tab: 'b' }), tabD: set({ tab: 'd' }), tabW: set({ tab: 'w' }), cnt: { b: B.length, d: D.length, w: A.length }, rows, chips, hasRow: chips.length > 0 || (s.tab === 'b' && !s.sel && v === 'explore'), hdc: s.st || s.near ? '' : 'us', bt: s.bt, btc: s.bt ? 'on' : '', types: g ? [...new Set(g.boxes.map((b) => this.typeOf(b)))].sort().map((t) => ({ key: t, v: t })) : [], onType: (e) => this.setState({ bt: e.target.value }), dem: s.dem, togDem: () => { this.setState({ dem: !s.dem }); if (!s.dem && this.map.getZoom() > 7.5) { this.setState({ st: null, cty: null, sel: null }); this.aim(); } }, footGo: () => (s.tab === 'b' ? this.post0() : window.open('https://landmatchusa.com/' + (s.tab === 'd' ? '?deal=1' : '?areas=1'), '_blank', 'noopener')), sheet: ['peek', 'half', 'tall'][s.sheet], grip: () => { if (Date.now() - (this.gripped || 0) > 300) this.setState({ sheet: s.sheet === 1 ? 2 : 1 }); }, gripDown: (e) => { const y = e.clientY, up = (q) => { removeEventListener('pointerup', up); const dy = q.clientY - y; if (Math.abs(dy) > 24) { this.gripped = Date.now(); this.setState({ sheet: this.clamp(this.state.sheet + (dy < 0 ? 1 : -1), 0, 2) }); } }; addEventListener('pointerup', up); }, empty, postLabel: s.tab === 'd' ? 'List your land deal' : s.tab === 'w' ? 'List your wholesale area' : s.cty ? 'Post a buy box in ' + this.county(s.cty.n) : 'Post your buy box',
      it: s.sel && g ? this.item(s.sel) : blank, po,
      showTest: v === 'explore' && s.test, showKey: v === 'explore' && !s.test, toggleTest: () => this.setState({ test: !this.state.test, tab: 'b' }), ta: s.ta, tp: s.tp, taT: this.num(a) + (a === 1 ? ' acre' : ' acres'), tpT: this.usd(p), taV: s.ta / 11 * 100 + '%', tpV: s.tp / 12 * 100 + '%', onTA: (e) => this.setState({ ta: +e.target.value }), onTP: (e) => this.setState({ tp: +e.target.value }), fitN: B.length ? fitB.length : '', fitT: B.length ? 'of ' + B.length + ' fit' : 'No buy boxes here', idA: uid + 'a', idP: uid + 'p',
      zoomIn: () => this.map && this.map.zoomIn({ duration: 320 }), zoomOut: () => this.map && this.map.zoomOut({ duration: 320 }), resetMap: () => { this.unmark(); this.setState({ st: null, cty: null, sel: null, pc: null }); this.aim(); }
    };
  }
}
Component.prototype.view = (v) => h('div', { class: "lm lm-map", ref: v.rootRef, style: "position: absolute; inset: 0; overflow: hidden; background: #0B1120; color: #F8FAFC" }, 
      h('div', { ref: v.boxRef, class: "lm-gl", role: "region", "aria-label": "Interactive map of buy boxes, wholesalers and off-market deals" }),
      h('canvas', { ref: v.canvasRef, "aria-hidden": "true", style: "position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; z-index: 2" }),
      h('div', { ref: v.inboxRef, class: "lm-inbox", "aria-hidden": "true" }),
      v.isHome ? h('div', { class: "lm-veil", style: "position: absolute; inset: 0; pointer-events: none; background: linear-gradient(0deg, #0B1120 0%, rgba(11,17,32,0) 15%), linear-gradient(90deg, #0B1120 0%, rgba(11,17,32,.88) 20%, rgba(11,17,32,.5) 33%, rgba(11,17,32,0) 46%)" }) : null,
      h('div', { ref: v.pulseRef, class: "lm-pulse", style: "opacity: 0" }, h('i', null), h('i', null)),
      h('div', { ref: v.callRef, class: "lm-call lm-float", "aria-hidden": "true", style: "opacity: 0" }, 
        h('div', { style: "display: flex; justify-content: space-between; align-items: center; font-size: 13px; line-height: 1.2; color: #94A3B8" }, 
          h('span', { style: "display: inline-flex; align-items: center; gap: 8px; font-weight: 550; color: #F8FAFC" }, h('i', { class: "lm-g " + $(v.call?.g) }), $(v.call?.k)),
          h('span', null, $(v.call?.d))),
        h('div', { style: "margin-top: 11px; font-size: 18px; line-height: 1.2; font-weight: 600; font-stretch: 104%; letter-spacing: -.012em" }, $(v.call?.t)),
        h('div', { class: "lm-num", style: "margin-top: 5px; font-size: 15px; line-height: 1.45; color: #CBD5E1" }, $(v.call?.a), h('br', null), $(v.call?.b))),
      h('div', { ref: v.tipRef, class: "lm-tip", style: "opacity: 0", "aria-hidden": "true" }, h('b', null, $(v.tip?.t)), h('span', null, $(v.tip?.s))),
      v.full ? h('header', { class: "lm-top", style: "position: absolute; left: 0; right: 0; top: 0; height: 68px; background: #0F172A; border-bottom: 1px solid #232E44; display: flex; align-items: center; gap: 36px; padding: 0 20px 0 24px; z-index: 7" }, 
          h('a', { href: "Main.dc.html", "aria-label": "LandMatch home", style: "display: inline-flex; align-items: center; gap: 9px; text-decoration: none; color: #F8FAFC" }, 
            h('svg', { width: "26", height: "32", viewBox: "83 133 220 304", "aria-hidden": "true" }, 
              h('path', { d: "M193,435 C170,395 85,330 85,243 A108,108 0 1 1 301,243 C301,330 216,395 193,435 Z", fill: "#E11D48" }),
              h('polygon', { points: "140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240", fill: "none", stroke: "#FFFFFF", "stroke-width": "9", "stroke-linejoin": "round" }),
              h('circle', { cx: "193", cy: "257", r: "17", fill: "#FFFFFF" })),
            h('span', { style: "font-size: 21px; font-weight: 700; font-stretch: 108%; letter-spacing: -.03em" }, "Land", h('span', { style: "color: #E11D48" }, "Match"))),
          h('nav', { "aria-label": "Main", style: "display: flex; gap: 28px; margin-right: auto" }, 
            h('a', { class: "lm-nav", href: "Main.dc.html", style: "color: #F8FAFC" }, "Map"),
            h('a', { class: "lm-nav", href: "Main.dc.html" }, "Deals"),
            h('a', { class: "lm-nav", href: "Main.dc.html" }, "How it works"),
            h('a', { class: "lm-nav", href: "Main.dc.html" }, "Pricing")),
          h('button', { class: "lm-btn sm lm-ghost", onClick: v.toggleTest }, "Test a parcel"),
          h('button', { class: "lm-btn sm lm-red", onClick: v.startPost }, "Post your buy box")) : null,
      v.isHome ? h('div', { class: "lm-dock lm-float" }, 
          h('div', { class: "lm-search" }, 
            h('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "aria-hidden": "true" }, h('circle', { cx: "11", cy: "11", r: "6.5" }), h('path', { d: "M20 20l-4.2-4.2" })),
            h('input', { type: "text", "aria-label": "Search a county, state or city", placeholder: "County, city, ZIP or address", autocomplete: "off", value: v.q, onInput: v.onQ, onFocus: v.onQFocus, onBlur: v.onQBlur, onKeyDown: v.onQKey }),
            v.showSug ? h('div', { class: "lm-sug lm-float up" }, 
                (v.sug || []).map((s, i) => h(F, { key: s.key ?? i }, h('button', { onMouseDown: s.on }, $(s.t), h('span', null, $(s.r)))))) : null),
          h('span', { class: "lm-sep" }),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.b, onClick: v.togB }, h('i', { class: "lm-g b" }), "Buy boxes ", h('b', { class: "lm-hide-m" }, $(v.n?.b))),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.w, onClick: v.togW }, h('i', { class: "lm-g w" }), "Wholesalers ", h('b', { class: "lm-hide-m" }, $(v.n?.w))),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.d, onClick: v.togD }, h('i', { class: "lm-g d" }), "Deals ", h('b', { class: "lm-hide-m" }, $(v.n?.d))),
          h('span', { class: "lm-sep" }),
          h('button', { class: "lm-btn sm lm-dark lm-open", onClick: v.openMap }, 
            "Open full map ",
            h('svg', { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" })))) : null,
      v.showPanel ? h('aside', { class: "lm-panel lm-float " + $(v.sheet) + " " + $(v.oneC), "aria-label": "Map results", style: "--ptop: " + $(v.ptop) }, 
          h('button', { class: "lm-grip", "aria-label": "Resize the list", onClick: v.grip, onPointerDown: v.gripDown }, h('i', null)),
          v.notPost ? h('div', { class: "lm-find", style: "position: relative; display: flex; align-items: center; height: 58px; border-bottom: 1px solid #232E44; padding-right: 7px; flex: none" }, 
              h('div', { class: "lm-search", style: "padding: 0 10px 0 22px" }, 
                h('svg', { width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "aria-hidden": "true" }, h('circle', { cx: "11", cy: "11", r: "6.5" }), h('path', { d: "M20 20l-4.2-4.2" })),
                h('input', { type: "text", "aria-label": "Search a county, state or city", placeholder: "County, city, ZIP or address", autocomplete: "off", value: v.q, onInput: v.onQ, onFocus: v.onQFocus, onBlur: v.onQBlur, onKeyDown: v.onQKey })),
              v.embedded ? h('button', { class: "lm-ic", "aria-label": "Close the map", onClick: v.closeMap }, 
                  h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M6 6l12 12M18 6L6 18" }))) : null,
              v.showSug ? h('div', { class: "lm-sug lm-float down", style: "left: 8px; right: 8px; max-width: none" }, 
                  (v.sug || []).map((s, i) => h(F, { key: s.key ?? i }, h('button', { onMouseDown: s.on }, $(s.t), h('span', null, $(s.r)))))) : null) : null,
          v.isList ? h(F, null, h('div', { class: "lm-hd " + $(v.hdc), style: "padding: 14px 22px 16px; flex: none" }, 
              v.crumb ? h('button', { class: "lm-crumb", onClick: v.back }, 
                  h('svg', { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M19 12H5M11 6l-6 6 6 6" })),
                  $(v.crumb)) : null,
              h('h2', { style: "font-size: 27px; line-height: 1.12; font-weight: 600; font-stretch: 107%; letter-spacing: -.024em; margin-top: 4px" }, $(v.title)),
              h('p', { style: "margin-top: 6px; color: #94A3B8; font-size: 15px; line-height: 1.4" }, $(v.sub))), h('div', { class: "lm-tabs", style: "flex: none" }, 
              h('button', { "aria-pressed": v.tabs?.b, onClick: v.tabB }, "Buy boxes", h('b', null, $(v.cnt?.b))),
              h('button', { "aria-pressed": v.tabs?.d, onClick: v.tabD }, "Deals", h('b', null, $(v.cnt?.d))),
              h('button', { "aria-pressed": v.tabs?.w, onClick: v.tabW }, "Areas", h('b', null, $(v.cnt?.w)))), h('div', { class: "lm-scroll" }, 
              v.hasRow ? h('div', { class: "lm-states" }, 
                  v.tabs?.b ? h('select', { "aria-label": "Buyer type", class: v.btc, value: v.bt, onChange: v.onType }, 
                      h('option', { value: "" }, "All buyer types"),
                      (v.types || []).map((t, i) => h(F, { key: t.key ?? i }, h('option', { value: t.v }, $(t.v))))) : null,
                  (v.chips || []).map((c, i) => h(F, { key: c.key ?? i }, h('button', { onClick: c.on, onMouseEnter: c.enter, onMouseLeave: c.leave }, $(c.t), h('b', null, $(c.n)))))) : null,
              (v.rows || []).map((r, i) => h(F, { key: r.key ?? i }, h('button', { class: "lm-row " + $(r.off) + " " + $(r.avc), onClick: r.on, onMouseEnter: r.enter, onMouseLeave: r.leave }, 
                  r.av ? h('i', { class: "lm-av " + $(r.avc) }, 
                      $(r.av),
                      r.im ? h('img', { src: r.im, alt: "", loading: "lazy" }) : null) : null,
                  h('strong', null, $(r.t)),
                  h('em', null, $(r.r)),
                  r.s ? h(F, null, h('span', null, $(r.s)), h('span', null, $(r.u))) : null,
                  r.bar ? h('div', { class: "lm-bar" }, h('i', { style: "width: " + $(r.bar) })) : null))),
              v.empty ? h('div', { style: "padding: 26px 22px; color: #CBD5E1; font-size: 16px; line-height: 1.5" }, $(v.empty)) : null), h('div', { class: "lm-ft", style: "flex: none; padding: 14px; border-top: 1px solid #232E44" }, 
              h('button', { class: "lm-btn sm lm-red", style: "width: 100%; height: 48px", onClick: v.footGo }, $(v.postLabel)))) : null,
          v.isItem ? h('div', { class: "lm-scroll lm-fade lm-one " + $(v.it?.tone) }, 
              h('div', { class: "cv" }, 
                v.it?.cover ? h('span', { class: "ph", style: "background-image: " + $(v.it?.cover) }) : null,
                h('button', { class: "lm-crumb", onClick: v.back }, 
                  h('svg', { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M19 12H5M11 6l-6 6 6 6" })),
                  $(v.crumb)),
                h('div', { class: "bd" }, 
                  (v.it?.badges || []).map((b, i) => h(F, { key: b.key ?? i }, h('span', { class: b.c }, $(b.t)))))),
              h('div', { class: "hd" }, 
                v.it?.av ? h('i', { class: "lm-av big " + $(v.it?.avc) }, $(v.it?.av), v.it?.im ? h('img', { src: v.it?.im, alt: "" }) : null) : null,
                h('div', { class: "tx" }, h('h2', null, $(v.it?.t)), h('p', null, $(v.it?.kind)))),
              v.it?.links ? h('div', { class: "lk" }, 
                  h('a', { href: v.it?.prof, target: "_blank", rel: "noopener" }, 
                    "View profile",
                    h('svg', { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M8 16L16.500 7.500M9.500 7h7.500v7.500" }))),
                  h('button', { onClick: v.it?.share }, 
                    h('svg', { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                      h('path', { d: "M12 15V4M8 7.500L12 3.500l4 4M5 12.500V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6.500" })),
                    $(v.it?.shareT)),
                  h('small', null, $(v.it?.since))) : null,
              v.it?.price ? h('p', { class: "pr lm-num" }, $(v.it?.price), h('span', null, $(v.it?.per))) : null,
              h('div', { class: "lo" }, 
                h('span', { class: "ic" }, 
                  h('svg', { width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                    h('path', { d: "M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" }),
                    h('circle', { cx: "12", cy: "9.500", r: "2.300" }))),
                h('div', null, h('b', null, $(v.it?.loc)), h('small', null, $(v.it?.locS)))),
              v.it?.fit ? h('p', { style: "margin-top: 14px; padding: 11px 14px; border-radius: 10px; font-size: 15px; line-height: 1.4; font-weight: 550; background: " + $(v.it?.fitBg) + "; color: " + $(v.it?.fitInk) }, $(v.it?.fit)) : null,
              v.it?.ring ? h('svg', { class: "lm-lot", viewBox: "0 0 100 100", role: "img", "aria-label": "Outline of the lot" }, h('path', { d: v.it?.ring })) : null,
              h('div', { class: "tl" }, 
                (v.it?.tiles || []).map((d, i) => h(F, { key: d.key ?? i }, h('div', null, h('small', null, $(d.k)), h('b', { class: "lm-num" }, $(d.v)), d.s ? h('span', null, $(d.s)) : null)))),
              v.it?.says ? h(F, null, h('h3', null, $(v.it?.saysT)), h('p', { class: "sy " + $(v.it?.open) }, $(v.it?.says)), v.it?.long ? h('button', { class: "mr", onClick: v.it?.more }, $(v.it?.moreT)) : null) : null,
              (v.it?.sets || []).map((g, i) => h(F, { key: g.key ?? i }, h('h3', null, $(g.t)), h('div', { class: "ch " + $(g.c) }, 
                  (g.l || []).map((c, i) => h(F, { key: c.key ?? i }, c.on ? h('button', { onClick: c.on }, $(c.t)) : null, c.p ? h('span', null, $(c.t)) : null))))),
              v.it?.mask ? h('a', { class: "tel", href: "https://landmatchusa.com/pricing", target: "_blank", rel: "noopener" }, 
                  h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                    h('rect', { x: "5", y: "10.500", width: "14", height: "9.500", rx: "2" }),
                    h('path', { d: "M8 10.500V8a4 4 0 0 1 8 0v2.500" })),
                  h('b', null, $(v.it?.mask)),
                  h('span', null, "Unlock with Pro")) : null,
              h('div', { class: "lm-acts" }, 
                h('button', { class: "lm-btn lm-red", onClick: v.it?.a1 }, 
                  v.it?.a1p ? h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                      h('path', { d: "M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z" })) : null,
                  v.it?.a1m ? h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                      h('path', { d: "M20.500 11.500a8 8 0 0 1-11.700 7.100L4 20l1.400-4.500A8 8 0 1 1 20.500 11.500z" })) : null,
                  $(v.it?.a1T)),
                v.it?.a2 ? h('button', { class: "lm-btn lm-ghost", onClick: v.it?.a2 }, 
                    h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                      h('path', { d: "M20.500 11.500a8 8 0 0 1-11.700 7.100L4 20l1.400-4.500A8 8 0 1 1 20.500 11.500z" })),
                    $(v.it?.a2T)) : null,
                v.it?.a2h ? h('a', { class: "lm-btn lm-ghost", href: v.it?.a2h, target: "_blank", rel: "noopener" }, $(v.it?.a2T)) : null),
              v.it?.near ? h(F, null, h('h3', { style: "margin-top: 26px; font-size: 17px; line-height: 1.3; font-weight: 600; font-stretch: 103%; letter-spacing: -.01em" }, $(v.it?.nearT)), h('div', { style: "margin: 8px -22px 0; border-top: 1px solid #232E44" }, 
                  (v.it?.nearL || []).map((r, i) => h(F, { key: r.key ?? i }, h('button', { class: "lm-row " + $(r.avc), onClick: r.on, onMouseEnter: r.enter, onMouseLeave: r.leave }, 
                      r.av ? h('i', { class: "lm-av " + $(r.avc) }, 
                          $(r.av),
                          r.im ? h('img', { src: r.im, alt: "", loading: "lazy" }) : null) : null,
                      h('strong', null, $(r.t)),
                      h('em', null, $(r.r)),
                      h('span', null, $(r.s)),
                      h('span', null, $(r.u))))))) : null) : null,
          v.isPost ? h(F, null, h('div', { style: "display: flex; align-items: center; justify-content: space-between; padding: 10px 9px 0 22px; flex: none" }, 
              h('span', { style: "font-size: 14.5px; font-weight: 550; color: #94A3B8" }, "New buy box"),
              h('button', { class: "lm-ic", "aria-label": "Cancel", onClick: v.closePost }, 
                h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M6 6l12 12M18 6L6 18" })))), h('div', { ref: v.postRef, class: "lm-scroll", style: "padding: 0 22px" }, 
              h('h2', { style: "font-size: 28px; line-height: 1.08; font-weight: 600; font-stretch: 107%; letter-spacing: -.026em" }, $(v.po?.t)),
              h('p', { style: "margin-top: 8px; color: #CBD5E1; font-size: 15.5px; line-height: 1.45" }, $(v.po?.s)),
              v.po?.form ? h('div', { class: "lm-fade" }, 
                  h('p', { style: "margin-top: 22px; font-size: 14.5px; font-weight: 600" }, "Lot size, in acres"),
                  h('div', { style: "display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px" }, 
                    (v.po?.sizes || []).map((z, i) => h(F, { key: z.key ?? i }, h('button', { class: "lm-chip", style: "padding: 0 12px", "aria-pressed": z.p, onClick: z.on }, $(z.t))))),
                  h('div', { style: "display: flex; justify-content: space-between; margin-top: 20px; font-size: 14.5px; font-weight: 600" }, h('label', { for: "lm-maxp" }, "Most you’d pay"), h('span', { class: "lm-num" }, $(v.po?.price))),
                  h('input', { id: "lm-maxp", class: "lm-range", type: "range", min: "0", max: "13", step: "1", value: v.po?.pi, onInput: v.po?.onP, style: "--v: " + $(v.po?.pv) + "; margin-top: 4px" }),
                  h('p', { style: "margin-top: 14px; font-size: 14.5px; font-weight: 600" }, "Must have"),
                  h('div', { style: "display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px" }, 
                    h('button', { class: "lm-chip", "aria-pressed": v.po?.uw, onClick: v.po?.tw }, "Water"),
                    h('button', { class: "lm-chip", "aria-pressed": v.po?.us, onClick: v.po?.ts }, "Sewer or septic"),
                    h('button', { class: "lm-chip", "aria-pressed": v.po?.up, onClick: v.po?.tp }, "Power")),
                  h('dl', { class: "lm-dl lm-lastopen", style: "margin-top: 22px" }, 
                    h('div', { style: "grid-template-columns: minmax(0, 1fr) auto" }, h('dt', null, "Live deals at your size and price"), h('dd', { class: "lm-num" }, $(v.po?.nd))),
                    h('div', { style: "grid-template-columns: minmax(0, 1fr) auto" }, h('dt', null, "Wholesalers within 100 miles"), h('dd', { class: "lm-num" }, $(v.po?.nw))),
                    h('div', { style: "grid-template-columns: minmax(0, 1fr) auto" }, h('dt', null, "Buyers already in this county"), h('dd', { class: "lm-num" }, $(v.po?.nb)))),
                  h('div', { class: "lm-pinned" }, 
                    h('button', { class: "lm-btn lm-red", style: "width: 100%", onClick: v.po?.submit }, "Post it free"),
                    h('p', { style: "margin-top: 10px; text-align: center; font-size: 14px; line-height: 1.3; color: #94A3B8" }, "No card needed."))) : null,
              v.po?.pick ? h('div', { style: "margin-top: 20px; padding-bottom: 22px" }, 
                  h('div', { class: "lm-search", style: "height: 52px; padding: 0 16px; border: 1px solid #3A475F; border-radius: 9px" }, 
                    h('svg', { width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "aria-hidden": "true" }, h('circle', { cx: "11", cy: "11", r: "6.5" }), h('path', { d: "M20 20l-4.2-4.2" })),
                    h('input', { type: "text", "aria-label": "Type a county", placeholder: "Or type a county", autocomplete: "off", value: v.q, onInput: v.onQ, onKeyDown: v.onQKey })),
                  v.po?.typed ? h('div', { class: "lm-sug", style: "position: static; width: auto; padding: 8px 0; max-height: none" }, 
                      (v.po?.found || []).map((s, i) => h(F, { key: s.key ?? i }, h('button', { onClick: s.on }, $(s.t), h('span', null, $(s.r)))))) : null,
                  v.po?.untyped ? h(F, null, h('p', { style: "padding: 26px 0 9px; font-size: 14.5px; font-weight: 600" }, "Start where buyers already are"), h('div', { style: "display: flex; flex-wrap: wrap; gap: 6px" }, 
                      (v.po?.starts || []).map((z, i) => h(F, { key: z.key ?? i }, h('button', { class: "lm-chip", onClick: z.on }, $(z.t)))))) : null) : null,
              v.po?.done ? h('div', { class: "lm-fade", style: "margin-top: 20px; padding-bottom: 22px; display: grid; gap: 9px" }, 
                  h('dl', { class: "lm-dl", style: "margin-bottom: 12px" }, 
                    h('div', null, h('dt', null, "Size"), h('dd', null, $(v.po?.sizeT))),
                    h('div', null, h('dt', null, "Price"), h('dd', null, $(v.po?.priceT))),
                    h('div', null, h('dt', null, "Must have"), h('dd', null, $(v.po?.utilT)))),
                  h('a', { class: "lm-btn lm-red", href: "https://landmatchusa.com/", target: "_blank", rel: "noopener" }, "Create a free account"),
                  h('button', { class: "lm-btn lm-ghost", onClick: v.po?.again }, "Change this box")) : null)) : null) : null,
      v.showTest ? h('div', { class: "lm-test lm-float", role: "group", "aria-label": "Test a parcel against every buy box" }, 
          h('div', { class: "lm-hide-m", style: "padding: 0 12px 0 14px; font-size: 15px; line-height: 1.2; font-weight: 600; font-stretch: 103%; white-space: nowrap" }, "Your parcel"),
          h('div', { class: "lm-tfield" }, 
            h('label', { for: v.idA }, "Size", h('b', null, $(v.taT))),
            h('input', { id: v.idA, class: "lm-range", type: "range", min: "0", max: "11", step: "1", value: v.ta, onInput: v.onTA, style: "--v: " + $(v.taV) })),
          h('div', { class: "lm-tfield" }, 
            h('label', { for: v.idP }, "Asking", h('b', null, $(v.tpT))),
            h('input', { id: v.idP, class: "lm-range", type: "range", min: "0", max: "12", step: "1", value: v.tp, onInput: v.onTP, style: "--v: " + $(v.tpV) })),
          h('span', { class: "lm-sep" }),
          h('div', { "aria-live": "polite", style: "padding: 0 6px; font-size: 15px; line-height: 1.25; white-space: nowrap" }, 
            h('b', { class: "lm-num", style: "font-size: 25px; font-weight: 600; font-stretch: 106%; letter-spacing: -.02em; color: #E11D48; margin-right: 7px" }, $(v.fitN)),
            $(v.fitT)),
          h('button', { class: "lm-ic", style: "margin-left: auto; flex: none", "aria-label": "Stop testing this parcel", onClick: v.toggleTest }, 
            h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M6 6l12 12M18 6L6 18" })))) : null,
      v.showKey ? h('div', { class: "lm-test lm-float", style: "right: auto; padding: 0 9px 0 8px" }, 
          h('button', { class: "lm-tog", "aria-pressed": v.L?.b, onClick: v.togB }, h('i', { class: "lm-g b" }), "Buy boxes"),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.w, onClick: v.togW }, h('i', { class: "lm-g w" }), "Wholesalers"),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.d, onClick: v.togD }, h('i', { class: "lm-g d" }), "Deals"),
          h('button', { class: "lm-tog", "aria-pressed": v.dem, onClick: v.togDem }, h('i', { class: "lm-g h" }), "Demand map"),
          h('span', { class: "lm-sep lm-hide-m" }),
          h('button', { class: "lm-btn sm lm-dark lm-hide-m", onClick: v.toggleTest }, "Test a parcel")) : null,
      v.showPanel ? h('div', { class: "lm-zoom lm-float" }, 
          h('button', { class: "lm-hide-s", "aria-label": "Zoom in", onClick: v.zoomIn }, 
            h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" }))),
          h('button', { class: "lm-hide-s", "aria-label": "Zoom out", onClick: v.zoomOut }, 
            h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M5 12h14" }))),
          h('button', { "aria-label": "Show the whole country", onClick: v.resetMap }, 
            h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
              h('path', { d: "M4 9V5a1 1 0 0 1 1-1h4M20 15v4a1 1 0 0 1-1 1h-4M15 4h4a1 1 0 0 1 1 1v4M9 20H5a1 1 0 0 1-1-1v-4" })))) : null,
      v.showPanel ? h('div', { class: "lm-seg lm-base", role: "group", "aria-label": "Map style", style: "top: " + $(v.ptop) }, 
          h('button', { "aria-pressed": v.mapOn, onClick: v.setMap }, "Map"),
          h('button', { "aria-pressed": v.satOn, onClick: v.setSat }, "Satellite")) : null,
      h('div', { ref: v.scaleRef, class: "lm-scale", style: "right: 84px; bottom: 26px; width: 100px; opacity: " + $(v.scaleO) }, h('span', { ref: v.scaleTxt }, "200 mi"), h('i', null)));
return Component;
})();
/* ---------- Main ---------- */
LM.C.Main = (() => {
class Component extends DCLogic {
  state = { role: (this.props && this.props.role) || 'buyer', view: 'home', go: null, menu: false, bar: false, ai: 4, pi: 2, year: true, geo: (typeof window !== 'undefined' && window.LM && window.LM.geo) || null };
  componentDidMount() { this.alive = true; this.scr = () => { const b = scrollY > innerHeight * .72; if (b !== this.state.bar) this.setState({ bar: b }); }; addEventListener('scroll', this.scr, { passive: true }); this.hv = 'home'; addEventListener('popstate', () => { window.LM.pop(); const h = history.state; if (this.state.view === 'explore' && !(h && (h.map || h.fx))) this.setState({ view: 'home' }); }); return; fetch('').then((r) => r.json()).then((geo) => this.alive && this.setState({ geo })).catch(() => {}); }
  componentWillUnmount() { this.alive = false; }
  data(g) { this.setState({ geo: g }); }
  componentDidUpdate(prev) { const v = this.state.view, h = history.state; if (this.hv !== v) { this.hv = v; if (v === 'explore' && !(h && h.map)) window.LM.push({ map: 1 }); else if (v === 'home' && h && h.map) history.back(); } if (prev && prev.role !== this.props.role && this.props.role) this.setState({ role: this.props.role }); }
  fits(b, a, p) { return (b.a == null || a >= b.a) && (b.b == null || a <= b.b) && (b.$ == null || (b.u === 'a' ? p / a <= b.$ : p <= b.$)); }
  up() { if (innerWidth <= 760) { scrollTo({ top: 0, behavior: 'instant' }); return; } if (this.hero && this.hero.scrollIntoView) this.hero.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  plate(a, A, P) {
    const g = this.state.geo, s = g.states.find((q) => q.a === a), Q = g.q, cs = g.counties[a], by = {}; let ok = 0, all = 0;
    this.pl = this.pl || {}; const base = this.pl[a] || (this.pl[a] = { mesh: cs.map((c) => c[3]).join(''), vb: [(s.b[0] - .6) * Q, (s.b[1] - .6) * Q, (s.b[2] - s.b[0] + 1.2) * Q, (s.b[3] - s.b[1] + 1.2) * Q].map((v) => Math.round(v)).join(' ') });
    g.boxes.forEach((b) => { if (b.s !== a) return; all++; const f = this.fits(b, A, P); if (f) ok++; by[b.c] = by[b.c] || f; });
    const path = (want) => cs.filter((c) => c[0] in by && by[c[0]] === want).map((c) => c[3]).join('');
    return { key: a, n: s.n, c: all, f: ok, vb: base.vb, mesh: base.mesh, out: s.d, yes: path(true), no: path(false), aria: s.n + ': ' + ok + ' of ' + all + ' buy boxes fit', on: () => { this.setState({ go: { state: a, test: [this.state.ai, this.state.pi] } }); this.up(); } };
  }
  people() {
    const g = this.state.geo; if (!g) return { faces: [], hasFaces: false, buyers: [] }; const LM = window.LM, seen = new Set(), all = []; g.boxes.forEach((b, i) => { const k = b.owner || b.who || b.c + b.s + i; if (seen.has(k)) return; seen.add(k); all.push({ b, i, k: b.owner || b.who || b.id || b.c + b.s + b.d }); });
    const bad = (this.bad = this.bad || new Set()), ph = all.filter((o) => o.b.img), rest = all.filter((o) => !o.b.img && (o.b.says || !o.b.who)), num = (v) => (Math.round(v * 100) / 100).toLocaleString('en-US'), size = (b) => b.a && b.b ? num(b.a) + '–' + num(b.b) : b.a ? num(b.a) + '+' : b.b ? 'Up to ' + num(b.b) : 'Any size', usd = (v) => v >= 1e6 ? '$' + num(v / 1e6) + 'M' : '$' + v.toLocaleString('en-US'), kind = { i: 'Individual buyer', l: 'Land investor', m: 'Mobile home investor', b: 'Builder', d: 'Developer' };
    const see = (o) => () => { this.setState({ view: 'explore' }); this.up(); const m = LM.map; m.setView('explore', false, true); m.select('b', o.i); };
    return { hasFaces: ph.length > 2, faces: ph.slice(0, 5).map((o) => ({ key: o.k, n: LM.initials(o.b.who), im: o.b.img, c: o.b.p ? 'pro' : 'free' })), buyers: [...ph, ...rest].slice(0, 8).map((o) => { const b = o.b; return { key: o.k, n: b.who ? LM.initials(b.who) : 'LM', im: b.img || '', c: b.p ? 'pro' : 'free', t: b.who || b.c + ' County, ' + b.s, k: (b.type || kind[b.t] || 'Land buyer').replace(/ \(.*/, ''), at: b.c + ' County, ' + b.s, a: size(b), p: b.$ ? usd(b.$) + (b.u === 'a' ? '/ac' : '') : 'Open', says: b.says || '', send: () => LM.flow.send({ to: o.k }), msg: () => LM.msg.buyer(b), see: see(o) }; }) };
  }
  renderVals() {
    const s = this.state, g = s.geo, A = [.23, .5, 1, 1.55, 2.1, 3.2, 5, 10, 20, 35, 60, 100][s.ai], P = [5000, 10000, 14000, 20000, 30000, 40000, 50000, 75000, 100000, 150000, 200000, 290000, 500000][s.pi];
    const role = (r) => () => this.setState({ role: r }), view = (v) => () => { this.setState({ view: v }); this.up(); }, home = s.view === 'home', deal = (c) => (e) => { e.preventDefault(); this.setState({ go: { deal: c } }); this.up(); };
    const m = {}; if (g) g.boxes.forEach((b) => { m[b.s] = (m[b.s] || 0) + 1; }); const nm = (a) => g.states.find((q) => q.a === a).n, order = Object.keys(m).sort((x, y) => m[y] - m[x] || (nm(x) < nm(y) ? -1 : 1));
    const n = (a, p) => g ? g.boxes.filter((b) => this.fits(b, a, p)).length : '…', rest = order.slice(6).map(nm);
    return {
      again: (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'instant' }); if (window.LM && window.LM.map && window.LM.map.replay) window.LM.map.replay(); },
      live: { b: g ? g.boxes.length : 52, w: g && g.people || 24, d: g ? g.deals.length : 12 }, yes: true, heroRef: (el) => { this.hero = el; }, view: s.view, role: s.role, go: s.go, viewChange: (v) => this.setState({ view: v }),
      is: { buyer: s.role === 'buyer', wholesaler: s.role === 'wholesaler', realtor: s.role === 'realtor' }, buySide: s.role !== 'wholesaler', asBuyer: role('buyer'), asWholesaler: role('wholesaler'), asRealtor: role('realtor'),
      copyO: home ? 1 : 0, copyV: home ? 'visible' : 'hidden', copyT: home ? 'none' : 'translateX(-40px)', copyD: home ? '0s' : '.4s',
      post: () => { this.setState({ menu: false }); window.LM.flow.buy(); }, sendDeal: () => { this.setState({ menu: false }); window.LM.flow.send(); }, sendThis: () => window.LM.flow.send({ ac: A, price: P }), menu: s.menu, toggleMenu: () => this.setState({ menu: !s.menu }), closeMenu: () => this.setState({ menu: false }), barOn: s.bar && home ? 'on' : '', explore: view('explore'), ...this.people(), sell: () => { this.setState({ role: 'wholesaler' }); this.up(); }, testIt: () => { this.setState({ view: 'explore', go: { test: [s.ai, s.pi] } }); this.up(); }, seeFits: () => { this.setState({ view: 'explore', go: { test: [s.ai, s.pi] } }); this.up(); }, allDeals: view('explore'),
      ai: s.ai, pi: s.pi, av: s.ai / 11 * 100 + '%', pv: s.pi / 12 * 100 + '%', onA: (e) => this.setState({ ai: +e.target.value }), onP: (e) => this.setState({ pi: +e.target.value }), sizeT: A + (A === 1 ? ' acre' : ' acres'), priceT: '$' + P.toLocaleString('en-US'),
      fitN: n(A, P), allN: g ? g.boxes.length : 52, plates: g ? order.slice(0, 6).map((a) => this.plate(a, A, P)) : [], more: rest.length ? rest.slice(0, -1).join(', ') + ' and ' + rest[rest.length - 1] : 'seven more states',
      d: { ham: deal('Hamilton'), gil: deal('Gilmer'), kw: deal('King William'), cha: deal('Charleston') },
      f: { ham: n(2.1, 14000), gil: n(1.55, 40000), kw: n(21.89, 200000), cha: n(.9, 50000) },
      yearly: s.year, monthly: !s.year, setYear: () => this.setState({ year: true }), setMonth: () => this.setState({ year: false }), price: s.year ? '$582' : '$97', per: s.year ? 'a year' : 'a month', priceNote: s.year ? 'Instead of $1,164, for the first 100 users. Billed once a year.' : 'Month to month, no contract.'
    };
  }
}
Component.prototype.view = (v) => h('div', { class: "lm lm-page", style: "background: #0B1120; color: #F8FAFC; overflow: clip" }, 
      h('header', { class: "lm-navbar", style: "position: sticky; top: 0; z-index: 20; height: 76px; background: rgba(11,17,32,.82); backdrop-filter: blur(16px) saturate(1.3); -webkit-backdrop-filter: blur(16px) saturate(1.3); border-bottom: 1px solid rgba(148,163,184,.13)" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; height: 100%; margin: 0 auto; padding: 0 56px; display: flex; align-items: center; gap: 44px" }, 
          h('a', { href: "#top", "aria-label": "LandMatch USA home", onClick: v.again, style: "text-decoration: none; color: #F8FAFC" }, 
            h('span', { class: "lm-logo" }, 
              h('svg', { class: "lm-mark", width: "29", height: "39", viewBox: "79 129 228 312", "aria-hidden": "true" }, 
                h('path', { d: "M193,435 C170,395 85,330 85,243 A108,108 0 1 1 301,243 C301,330 216,395 193,435 Z", fill: "#D5082B" }),
                h('polygon', { points: "140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240", fill: "none", stroke: "#FFFFFF", "stroke-width": "7", "stroke-linejoin": "round" }),
                h('circle', { cx: "193", cy: "260", r: "31", fill: "none", stroke: "#FF8A84", "stroke-width": "6" }),
                h('circle', { cx: "193", cy: "260", r: "11", fill: "#FF8A84" })),
              h('b', null, "Land", h('em', null, "Match")),
              h('small', null, "USA"))),
          h('nav', { class: "lm-navlinks", "aria-label": "Main" }, 
            h('a', { class: "lm-nav", href: "#how" }, "How it works"),
            h('button', { class: "lm-nav", onClick: v.sendDeal }, "Send a deal"),
            h('a', { class: "lm-nav", href: "https://landmatchusa.com/feed", target: "_blank", rel: "noopener" }, "Community"),
            h('a', { class: "lm-nav", href: "#pricing" }, "Pricing ", h('span', { class: "lm-off" }, "50% off")),
            h('a', { class: "lm-nav", href: "#questions" }, "Help")),
          h('div', { class: "lm-navend" }, 
            h('a', { class: "lm-nav lm-login", href: "https://landmatchusa.com/", target: "_blank", rel: "noopener" }, "Sign up"),
            h('button', { class: "lm-btn sm lm-ghost lm-findb", onClick: v.explore }, "Find buyers"),
            h('button', { class: "lm-btn sm lm-red lm-postb", onClick: v.post }, "Post your buy box"),
            h('button', { class: "lm-burger", "aria-label": "Menu", "aria-expanded": v.menu, onClick: v.toggleMenu }, h('i', null), h('i', null)))),
        v.menu ? h('div', { class: "lm-menu", onClick: v.closeMenu }, 
            h('button', { onClick: v.sendDeal }, "Send a deal", h('span', null, "For wholesalers")),
            h('button', { onClick: v.explore }, "Find buyers", h('span', null, "Open the map")),
            h('a', { href: "https://landmatchusa.com/?deal=1", target: "_blank", rel: "noopener" }, "List your land deals"),
            h('a', { href: "https://landmatchusa.com/?areas=1", target: "_blank", rel: "noopener" }, "List your wholesale area"),
            h('a', { href: "#how" }, "How it works"),
            h('a', { href: "#pricing" }, "Pricing", h('span', null, "50% off yearly")),
            h('a', { href: "https://landmatchusa.com/feed", target: "_blank", rel: "noopener" }, "Community"),
            h('a', { href: "#questions" }, "Help"),
            h('a', { class: "lm-btn lm-ghost", href: "https://landmatchusa.com/", target: "_blank", rel: "noopener" }, "Sign up or log in")) : null),
      h('section', { id: "top", ref: v.heroRef, class: "lm-hero", "data-view": v.view, "aria-label": "LandMatch map", style: "position: relative; height: clamp(640px, 100vh, 836px); margin-top: -77px" }, 
        h('div', { class: "lm-heromap", style: "position: absolute; inset: 0" }, 
          h(LM.C.LandMap, { chrome: "none", view: v.view, audience: v.role, go: v.go, viewChange: v.viewChange })),
        h('div', { class: "lm-herocopy", style: "position: absolute; left: max(56px, calc(50% - 664px)); bottom: 146px; width: 480px; opacity: " + $(v.copyO) + "; visibility: " + $(v.copyV) + "; transform: " + $(v.copyT) + "; transition: opacity .4s ease, transform .6s cubic-bezier(.22,.8,.2,1), visibility 0s linear " + $(v.copyD) }, 
          h('h1', { class: "lm-h1" }, 
            h('span', { class: "ln" }, 
              h('span', { style: "--i: 0" }, 
                h('span', null, "Post the land you want."),
                " ",
                h('span', null, h('em', null, "Off-market deals"), " come to you."))),
            " "),
          h('p', { class: "lm-lead" }, 
            "Wholesalers across the US see exactly what you buy and send you the lots that match. Free to post."),
          h('div', { class: "lm-cta" }, 
            h('button', { class: "lm-btn lm-red", onClick: v.post }, "Post your buy box"),
            h('button', { class: "lm-btn lm-ghost", onClick: v.sendDeal }, "Send a deal")),
          h('button', { class: "lm-proof lm-num", onClick: v.explore }, 
            v.hasFaces ? h('span', { class: "lm-stack" }, 
                (v.faces || []).map((f, i) => h(F, { key: f.key ?? i }, h('i', { class: "lm-av " + $(f.c) }, $(f.n), h('img', { src: f.im, alt: "" }))))) : null,
            h('span', null, 
              h('b', null, $($(v.live?.b) + " live buy boxes")),
              h('small', null, $($(v.live?.w) + " wholesalers, " + $(v.live?.d) + " deals")))))),
      h('section', { id: "buyers", class: "lm-sec lm-buyers" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "lm-headrow", style: "display: flex; justify-content: space-between; align-items: flex-end; gap: 40px" }, 
            h('div', null, 
              h('h2', { class: "lm-h2" }, "Meet the buyers."),
              h('p', { class: "lm-sub2" }, 
                "Real people with a live buy box. Pick one and send them your deal.")),
            h('button', { class: "lm-btn lm-ghost", style: "flex: none", onClick: v.explore }, $("See all " + $(v.live?.b) + " on the map"))),
          h('div', { class: "lm-cards" }, 
            (v.buyers || []).map((b, i) => h(F, { key: b.key ?? i }, h('article', { class: "lm-buyer" }, 
                h('button', { class: "top", onClick: b.see }, 
                  h('i', { class: "lm-av " + $(b.c) }, 
                    $(b.n),
                    b.im ? h('img', { src: b.im, alt: "", loading: "lazy" }) : null),
                  h('span', null, h('b', null, $(b.t)), h('small', null, $(b.k)))),
                h('p', { class: "at" }, $(b.at)),
                h('div', { class: "two" }, 
                  h('span', null, h('small', null, "Acres"), h('b', null, $(b.a))),
                  h('span', null, h('small', null, "Max price"), h('b', null, $(b.p)))),
                h('p', { class: "says" }, $(b.says)),
                h('div', { class: "act" }, 
                  h('button', { class: "lm-btn sm lm-red", onClick: b.send }, "Send a deal"),
                  h('button', { class: "lm-btn sm lm-ghost", onClick: b.msg }, "Message"),
                  h('button', { class: "lm-btn sm lm-ghost", onClick: b.see }, "See area")))))))),
      h('section', { id: "demand", class: "lm-sec", style: "padding-top: 128px; scroll-margin-top: 20px" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "lm-split", style: "display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 80px; align-items: start" }, 
            h('div', { class: "lm-stick", style: "position: sticky; top: 116px" }, 
              h('h2', { class: "lm-h2" }, "Got a parcel? See who’d buy it."),
              h('p', { style: "margin-top: 20px; max-width: 400px; font-size: 18px; line-height: 1.55; color: #CBD5E1" }, 
                "Set the size and your price. Every live buy box that takes it turns red."),
              h('div', { style: "margin-top: 36px; display: grid; gap: 22px; max-width: 420px" }, 
                h('div', null, 
                  h('div', { style: "display: flex; justify-content: space-between; align-items: baseline" }, 
                    h('label', { for: "pa", style: "font-size: 16px; color: #CBD5E1" }, "Parcel size"),
                    h('span', { class: "lm-num", style: "font-size: 21px; font-weight: 600; font-stretch: 104%; letter-spacing: -.015em" }, $(v.sizeT))),
                  h('input', { id: "pa", class: "lm-range", type: "range", min: "0", max: "11", step: "1", value: v.ai, onInput: v.onA, style: "--v: " + $(v.av) + "; margin-top: 6px" })),
                h('div', null, 
                  h('div', { style: "display: flex; justify-content: space-between; align-items: baseline" }, 
                    h('label', { for: "pp", style: "font-size: 16px; color: #CBD5E1" }, "Asking price"),
                    h('span', { class: "lm-num", style: "font-size: 21px; font-weight: 600; font-stretch: 104%; letter-spacing: -.015em" }, $(v.priceT))),
                  h('input', { id: "pp", class: "lm-range", type: "range", min: "0", max: "12", step: "1", value: v.pi, onInput: v.onP, style: "--v: " + $(v.pv) + "; margin-top: 6px" }))),
              h('div', { "aria-live": "polite", style: "display: flex; align-items: flex-end; gap: 16px; margin-top: 34px" }, 
                h('span', { class: "lm-num", style: "font-size: 104px; line-height: .78; font-weight: 600; font-stretch: 108%; letter-spacing: -.055em; color: #E11D48" }, $(v.fitN)),
                h('span', { style: "font-size: 17px; line-height: 1.35; color: #CBD5E1" }, $("of " + $(v.allN) + " live buy boxes"), h('br', null), "would take it")),
              h('div', { class: "lm-cta", style: "display: flex; gap: 10px; margin-top: 34px" }, 
                h('button', { class: "lm-btn lm-red", onClick: v.sendThis }, "Send this deal"),
                h('button', { class: "lm-btn lm-ghost", onClick: v.seeFits }, "See them on the map"))),
            h('div', null, 
              h('div', { class: "lm-plates", style: "display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px 20px" }, 
                (v.plates || []).map((p, i) => h(F, { key: p.key ?? i }, h('button', { class: "lm-plate", onClick: p.on }, 
                    h('span', { class: "fr", style: "display: block; padding: 20px 18px" }, 
                      h('svg', { viewBox: p.vb, height: "158", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": p.aria }, 
                        h('path', { d: p.out, fill: "#16223B" }),
                        h('path', { d: p.mesh, fill: "none", stroke: "#2A3752", "stroke-width": "1", "vector-effect": "non-scaling-stroke" }),
                        h('path', { d: p.no, fill: "#34425C", stroke: "#64748B", "stroke-width": "1", "vector-effect": "non-scaling-stroke" }),
                        h('path', { d: p.yes, fill: "#E11D48", stroke: "#FFFFFF", "stroke-width": "1", "vector-effect": "non-scaling-stroke" }),
                        h('path', { d: p.out, fill: "none", stroke: "#F8FAFC", "stroke-width": "1.3", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }))),
                    h('span', { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 13px 2px 0" }, 
                      h('span', { class: "nm", style: "font-size: 18px; font-weight: 600; font-stretch: 104%; letter-spacing: -.012em" }, $(p.n)),
                      h('span', { class: "lm-num", style: "font-size: 15px; color: #CBD5E1; white-space: nowrap" }, 
                        h('b', { style: "font-weight: 600; color: #F8FAFC" }, $(p.f)),
                        $(" of " + $(p.c)))))))),
              h('p', { style: "margin-top: 30px; padding-top: 20px; border-top: 1px solid #232E44; font-size: 16px; line-height: 1.55; color: #CBD5E1" }, $("Buyers are also active in " + $(v.more) + ".")))))),
      h('section', { id: "how", class: "lm-sec", style: "padding-top: 144px; scroll-margin-top: 20px" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "lm-headrow", style: "display: flex; justify-content: space-between; align-items: flex-end; gap: 40px" }, 
            h('h2', { class: "lm-h2" }, "From one pin to a signed deal."),
            h('div', { class: "lm-seg", role: "group", "aria-label": "Show the steps for", style: "flex: none; background: #0F172A" }, 
              h('button', { "aria-pressed": v.buySide, onClick: v.asBuyer }, "For buyers"),
              h('button', { "aria-pressed": v.is?.wholesaler, onClick: v.asWholesaler }, "For wholesalers"))),
          h('div', { class: "lm-steps", style: "display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 48px; background: #0F172A; border: 1px solid #232E44; border-radius: 16px; overflow: hidden" }, 
            h('article', { style: "padding: 30px 30px 34px; display: flex; flex-direction: column" }, 
              h('div', { style: "position: relative; height: 316px; border-radius: 11px; overflow: hidden; background: #1C2A47" }, 
                h('img', { loading: "lazy", decoding: "async", src: LM.u.end, alt: "", style: "position: absolute; left: 0; top: 0; width: 3840px; height: 2784px; max-width: none; transform-origin: 0 0; transform: translate(-8803.7px,-6203.8px) scale(3.5000)" }),
                h('svg', { viewBox: "14961.2 9571.0 909.5 752.4", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", style: "position: absolute; inset: 0; width: 100%; height: 100%" }, 
                  h('path', { d: "M15489 10271l19-2l6-47l6-9l-3-22l166-23l2 14l-10 21l8 25l-8 39l10 17l7-3l-13 26l2 34l-15 27l3 9l-16 15l3 11l-22 19l-10-2l-8 18l-8-26l-14-22l-19-16l-22 0l-10-17l-39-15l-6-46zM15791 10150l27-22l2-24l17-15l48 2l11 16l26 0l29 14l34-8l25 3l12 24l14 1l13 26l5 24l13 95l2 15l-33 7l-23 10l-8-4l-4-25l-80 11l-63 11l-4-27l-41 7l-2-14l-18-123zM15470 9984l49-7l5 37l13 33l19 6l10-9l39 9l2 8l25 13l4 9l19 6l16 16l4 17l21 14l-1 29l-12 3l-166 23l-13 2l-4-31l-8 1zM15519 9977l13-27l-4-15l15-22l4-16l28-14l4 5l31-6l16 4l37 20l38 9l25 168l14 8l-14 18l-25 14l-5 13l-21-14l-4-17l-16-16l-19-6l-4-9l-25-13l-2-8l-39-9l-10 9l-19-6l-13-33zM15616 10438l8-18l10 2l22-19l-3-11l16-15l-3-9l15-27l-2-34l13-26l69-7l8 10l42-7l2 14l41-7l4 27l63-11l20 129l-56 8l12 81l-25 11l-6 11l-33-7l-10 3l-17 20l-5-29l-25-7l6-15l-5-20l-11-3l-72 0l-11 23l-10 3l-19-39l2-20l-23-10zM15726 10109l14-18l-14-8l-25-168l22 7l22-12l14-32l-12-27l-16-8l-17-39l13-20l44-4l52-3l30 214l4 15l-25 18l-6 28l-12 16l23 21l-17 15l-2 24l-27 22l-33-10l-16-16l-4-14zM14958 10276l41-25l1 12l-22 19l-16 4zM14800 10208l5-21l193-21l13 9l18-9l15 11l41 3l3 29l-15 5l-23-4l-9-9l-35 13l-42 36l-91 66l-9 0l8-19l-15-4l-9 18l-20 19l-54 6l22 18l4 15l25 7l43-27l41-22l37-39l5 4l-32 38l-40 23l-49 34l-18 7l-16-12l-25-6l-38-17l7-17l36-36l29-5l6-14l-20-48l13-21zM14825 9845l201-14l40-3l-17 46l-14 9l-4 26l0 22l-8 11l-41 11l-48 36l-15 2l-1-14l-14 2l-2-21l-28 4l-4-29l-15-5l-27 3l-4-35l-21 3l10-8zM15177 10015l-10-77l11-20l-3-24l27-3l-17-40l-4-30l108-8l55-3l8 33l-12 15l-15 2l-23 25l10 35l-12 25l-14 2l-3 16l9 10l-12 15l-6 12l-30 21l-3 28l-8 2l-11 51l-14-7l-22 6zM15683 10168l12-3l1-29l5-13l25-14l12 1l4 14l16 16l33 10l2 4l18 123l-42 7l-8-10l-69 7l-7 3l-10-17l8-39l-8-25l10-21zM15853 9991l130-22l1 16l-27 41l-14 5l-15 38l-43 22l-48-2l-23-21l12-16l6-28l25-18zM14911 10035l190-24l6 13l70-9l9 86l-31 15l-48-6l0 15l-35 33l13 22l-41-3l-15-11l-18 9l-13-9l-21-7l-17-14l-21-29l-3-26l-16-29l-17-8zM14934 9989l48-36l41-11l8-11l0-22l4-26l14-9l17-46l82-5l33-2l4 30l17 40l-27 3l3 24l-11 20l10 77l-70 9l-6-13l-190 24l-3-16zM15885 10091l43-22l15-38l14-5l27-41l-1-16l39-6l30 190l0 14l-3 0l-13-26l-14-1l-12-24l-25-3l-34 8l-29-14l-26 0zM15280 9988l146-20l2 21l42-5l22 179l8-1l4 31l13-2l3 22l-6 9l-6 47l-19 2l-19-2l-17-14l-20-4l-23-23l-2-17l-16-13l-10-20l-23-15l-45-20l-63-22l-29-19l11-51l8-2l3-28l30-21zM15484 9800l57-3l186-13l-13 20l17 39l16 8l12 27l-14 32l-22 12l-22-7l-38-9l-37-20l-16-4l-31 6l-4-5l-28 14l-4 16l-6-11l-18-4l1-16l-13-7l0-21zM15823 9777l16-1l85-6l-6 6l6 23l12 10l0 30l20 28l28-8l23-1l6 43l6 41l3 21l-39 6l-130 22zM14750 10103l12-15l18-90l-8-5l20-13l-9-6l1-33l19-42l21-3l4 35l27-3l15 5l4 29l28-4l2 21l14-2l1 14l15-2l-26 30l3 16l-8 18l17 8l16 29l3 26l21 29l17 14l21 7l-193 21l-5 21l-2-7l-38-13l-10-9l-3-20l-7-2zM14820 9837l8-22l23-17l8-47l-7-70l7-15l36-4l-1-5l41-5l15-1l54-7l22 187l-201 14zM15271 9371l-2-14l61-7l2 12l33 4l12 8l10 23l17 1l-13 7l4 31l-23 28l-9 13l-22 2l-57 6zM15004 9644l106-13l7 52l20 29l11 111l-82 5l-40 3zM15488 9414l74-9l1 7l48-6l12 17l77-11l5 43l-28 2l4 27l14 17l-123 17l-31 5l-5-23l5-22l-14-25l-24-15zM14885 9570l43-3l7 85l-41 5l1 5l-36 4l-78 7l-9-88zM15483 9389l12-4l17-45l-3-22l15-14l5-20l-7-51l7-7l45-1l11-18l10 69l84-12l8 55l13-2l5 43l-12 2l7 50l-77 11l-12-17l-48 6l-1-7l-74 9zM15321 9227l111-13l13-4l18 14l22-1l24 13l13-3l7 51l-73 8l2 13l-37 3l-1-12l-24 3l-5-37l-52 7zM15927 9552l20-3l5-32l53 6l12 2l2 31l10 6l-6 25l9-1l2 44l-19 0l-10 26l-18-1l7 9l-10 8l4 20l-2 26l23 35l3 50l-6 20l5 24l-4 11l-23 1l-28 8l-20-28l0-30l-12-10l-6-23l6-6l11-108l-12-1l-99 12l-13-105zM15700 9412l-7-50l12-2l42-6l10 24l26-4l14 24l3 26l17 21l20 15l13-1l3 15l32 6l6 41l36 31l-116 16l13 105l99-12l12 1l-11 108l-85 6l-6-15l-18-99l-23 4l-9-69l-11 1l-15-16l-19-6l-43-75l-14-17l-4-27l28-2zM15575 9682l18-13l54 10l9 25l17 16l41-1l41 4l10 7l6 50l-44 4l-186 13l-9-80l11-9l4-22zM15110 9631l47-6l3 18l109-13l20 183l-108 8l-33 2l-11-111l-20-29zM15572 9518l123-17l43 75l19 6l15 16l11-1l9 69l23-4l18 99l6 15l-16 1l-52 3l-6-50l-10-7l-41-4l-41 1l-17-16l-9-25l-54-10zM14877 9486l60-5l16-15l8 8l90-10l27-6l-3 13l-16 13l1 18l-45 22l-16 42l-52 63l3 22l-15 1l-7-85l-43 3zM14942 9386l62-8l104-14l9-14l10 11l9 88l-58 9l-27 6l-90 10l6-11l-26-60zM15078 9458l58-9l7 52l14 124l-47 6l-106 13l-54 7l-3-22l52-63l16-42l45-22l-1-18l16-13zM14738 9677l43-4l78-7l-7 15l7 70l-8 47l-23 17l-8 22l-18-10l-12-30l-7-34l-19-19l-13-32zM15372 9464l23-28l-4-31l13-7l79-9l5 25l15 24l24 15l14 25l-5 22l5 23l7 17l-53 7l6 40l-14 3l3 17l-40 5l4-19l-22-24l5-24l-14-10l-3-26l-22-4l-25-24zM15541 9523l31-5l21 151l-18 13l-5-26l-12-20l-56 6l-5-36l-7 1l-3-17l14-3l-6-40l53-7zM15376 9619l74-7l40-5l7-1l5 36l56-6l12 20l5 26l-28 4l-4 22l-11 9l9 80l-57 3l-34 2l-4-10l-33-10l-23-28l11-8l-1-25l11 0l27-17l-10-19l-29-7l2-21zM15330 9350l-2-49l14-9l-3-23l52-7l5 37l24-3l1 12l37-3l-2-13l73-8l-5 20l-15 14l3 22l-17 45l-12 4l-79 9l-17-1l-10-23l-12-8l-33-4zM15195 9265l77-10l-3-24l52-4l18 42l3 23l-14 9l2 49l-61 7l2 14l-32-23l-32 4zM15143 9501l141-16l57-6l10 58l-10 15l-9 50l3 22l-66 6l-109 13l-3-18zM15341 9479l22-2l9-13l1 17l25 24l22 4l3 26l14 10l-5 24l22 24l-4 19l-74 7l-32-6l-12-11l9-50l10-15zM15269 9630l66-6l-3-22l12 11l32 6l25 38l-2 21l29 7l10 19l-27 17l-11 0l1 25l-11 8l23 28l33 10l4 10l-106 8l-55 3zM15137 9251l38 3l20 11l12 87l32-4l32 23l13 114l-141 16l-7-52l-9-88l-10-11l-10-31l14-26l-11-16l13-2z", fill: "none", stroke: "#8FA3C2", "stroke-opacity": ".34", "stroke-width": "1", "vector-effect": "non-scaling-stroke" }),
                  h('path', { d: "M15344 9810l106-8l34-2l23 54l0 21l13 7l-1 16l18 4l6 11l-15 22l4 15l-13 27l-49 7l-42 5l-2-21l-146 20l12-15l-9-10l3-16l14-2l12-25l-10-35l23-25l15-2l12-15z", fill: "#E11D48", "fill-opacity": ".24", stroke: "#E11D48", "stroke-width": "1.8", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" })),
                h('span', { style: "position: absolute; left: 50%; top: 44%; width: 0; height: 0" }, 
                  h('span', { class: "lm-pulse", style: "left: 0; top: 0" }, h('i', null), h('i', null)),
                  h('svg', { width: "34", height: "46", viewBox: "77 127 232 316", "aria-hidden": "true", style: "position: absolute; left: -17px; top: -45px; filter: drop-shadow(0 6px 8px rgba(0,0,0,.32))" }, 
                    h('path', { d: "M193,435 C170,395 85,330 85,243 A108,108 0 1 1 301,243 C301,330 216,395 193,435 Z", fill: "#E11D48", stroke: "#FFFFFF", "stroke-width": "13" }),
                    h('circle', { cx: "193", cy: "243", r: "38", fill: "#FFFFFF" }))),
                h('div', { class: "lm-float", style: "position: absolute; left: 14px; right: 14px; bottom: 14px; padding: 14px 16px 15px; border-radius: 10px" }, 
                  h('div', { style: "font-size: 17px; font-weight: 600; font-stretch: 104%; letter-spacing: -.012em; line-height: 1.25" }, "Madison County, FL"),
                  h('div', { style: "margin-top: 3px; font-size: 15px; line-height: 1.4; color: #CBD5E1" }, "1–5 acres, up to $20,000, cash"))),
              v.buySide ? h('div', { class: "lm-fade" }, 
                  h('h3', { style: "margin-top: 28px; font-size: 25px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.022em" }, "1. Post your box"),
                  h('p', { style: "margin-top: 10px; font-size: 16.5px; line-height: 1.55; color: #CBD5E1" }, 
                    "Drop a pin, write what you buy in your own words, and publish. Three short steps.")) : null,
              v.is?.wholesaler ? h('div', { class: "lm-fade" }, 
                  h('h3', { style: "margin-top: 28px; font-size: 25px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.022em" }, "1. Check who’s buying"),
                  h('p', { style: "margin-top: 10px; font-size: 16.5px; line-height: 1.55; color: #CBD5E1" }, 
                    "Open any county and read the boxes: size, price and must-haves. Before you lock up the contract.")) : null),
            h('article', { style: "padding: 30px 30px 34px; border-left: 1px solid #232E44; display: flex; flex-direction: column" }, 
              h('div', { style: "height: 316px; border-radius: 11px; background: #0B1120; padding: 22px; display: flex; flex-direction: column; justify-content: center" }, 
                h('div', { class: "lm-float", style: "padding: 18px 20px 8px; border-radius: 11px" }, 
                  h('div', { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 12px" }, 
                    h('span', { style: "font-size: 26px; line-height: 1.1; font-weight: 600; font-stretch: 105%; letter-spacing: -.028em" }, "$14,500"),
                    h('span', { class: "lm-tag", style: "background: #0E2B2B; color: #6EE7B7" }, "Fits your box")),
                  h('div', { style: "margin-top: 5px; font-size: 15.5px; color: #CBD5E1" }, "3.2 acres in Madison County, FL"),
                  h('div', { style: "margin-top: 14px; border-top: 1px solid #232E44" }, 
                    h('div', { style: "display: flex; align-items: center; justify-content: space-between; min-height: 42px; border-bottom: 1px solid #232E44; font-size: 15px" }, 
                      h('span', { style: "color: #94A3B8" }, "In your county"),
                      h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#10B981", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", role: "img", "aria-label": "Yes" }, h('path', { d: "M5 12.500l4.500 4.500L19 7.500" }))),
                    h('div', { style: "display: flex; align-items: center; justify-content: space-between; min-height: 42px; border-bottom: 1px solid #232E44; font-size: 15px" }, 
                      h('span', { style: "color: #94A3B8" }, "Between 1 and 5 acres"),
                      h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#10B981", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", role: "img", "aria-label": "Yes" }, h('path', { d: "M5 12.500l4.500 4.500L19 7.500" }))),
                    h('div', { style: "display: flex; align-items: center; justify-content: space-between; min-height: 42px; font-size: 15px" }, 
                      h('span', { style: "color: #94A3B8" }, "Under $20,000"),
                      h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#10B981", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", role: "img", "aria-label": "Yes" }, h('path', { d: "M5 12.500l4.500 4.500L19 7.500" })))))),
              v.buySide ? h('div', { class: "lm-fade" }, 
                  h('h3', { style: "margin-top: 28px; font-size: 25px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.022em" }, "2. Get only what fits"),
                  h('p', { style: "margin-top: 10px; font-size: 16.5px; line-height: 1.55; color: #CBD5E1" }, 
                    "Each new deal is checked against your county, acreage and price. If it fits, you hear about it.")) : null,
              v.is?.wholesaler ? h('div', { class: "lm-fade" }, 
                  h('h3', { style: "margin-top: 28px; font-size: 25px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.022em" }, "2. Send it where it fits"),
                  h('p', { style: "margin-top: 10px; font-size: 16.5px; line-height: 1.55; color: #CBD5E1" }, 
                    "Add the lot once. See which buyers want it, choose who gets it, and set your terms.")) : null),
            h('article', { style: "padding: 30px 30px 34px; border-left: 1px solid #232E44; display: flex; flex-direction: column" }, 
              h('div', { style: "height: 316px; border-radius: 11px; background: #0B1120; padding: 22px; display: flex; flex-direction: column; justify-content: center; gap: 10px; font-size: 15.5px; line-height: 1.4" }, 
                h('p', { style: "align-self: flex-start; max-width: 92%; padding: 12px 16px; background: #0F172A; border: 1px solid #232E44; border-radius: 13px 13px 13px 4px" }, "Got 3.2 acres in 32340 under contract at $14.5k."),
                h('p', { style: "align-self: flex-end; max-width: 94%; padding: 12px 16px; background: #24324D; color: #FFFFFF; border-radius: 13px 13px 4px 13px" }, "Send the APN. I can close in 14 days."),
                h('p', { style: "align-self: flex-start; max-width: 92%; padding: 12px 16px; background: #0F172A; border: 1px solid #232E44; border-radius: 13px 13px 13px 4px" }, "Sent. The assignment is signed."),
                h('div', { style: "display: grid; grid-template-columns: auto auto minmax(0, 1fr); gap: 8px; margin-top: 6px" }, 
                  h('span', { class: "lm-btn sm lm-ghost", style: "padding: 0 15px" }, "Call"),
                  h('span', { class: "lm-btn sm lm-ghost", style: "padding: 0 15px" }, "Text"),
                  h('span', { class: "lm-btn sm lm-red" }, "Accept and sign"))),
              v.buySide ? h('div', { class: "lm-fade" }, 
                  h('h3', { style: "margin-top: 28px; font-size: 25px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.022em" }, "3. Close it direct"),
                  h('p', { style: "margin-top: 10px; font-size: 16.5px; line-height: 1.55; color: #CBD5E1" }, 
                    "Talk to the wholesaler yourself. The assignment arrives signed, so you accept, counter or pass.")) : null,
              v.is?.wholesaler ? h('div', { class: "lm-fade" }, 
                  h('h3', { style: "margin-top: 28px; font-size: 25px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.022em" }, "3. Close it direct"),
                  h('p', { style: "margin-top: 10px; font-size: 16.5px; line-height: 1.55; color: #CBD5E1" }, 
                    "Chat, call or text the buyer yourself. No middlemen and no extra fees from us.")) : null)))),
      h('section', { id: "deals", class: "lm-sec", style: "padding-top: 144px; scroll-margin-top: 20px" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "lm-headrow", style: "display: flex; justify-content: space-between; align-items: flex-end; gap: 40px" }, 
            h('h2', { class: "lm-h2" }, "Off-market, live today."),
            h('button', { class: "lm-link", style: "font-size: 17px; height: 44px; flex: none", onClick: v.allDeals }, $("See all " + $(v.live?.d) + " deals on the map"))),
          h('div', { class: "lm-deals", style: "display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; margin-top: 48px" }, 
            h('a', { class: "lm-deal", href: "#top", "aria-label": "See this Hamilton County deal on the map", onClick: v.d?.ham }, 
              h('svg', { viewBox: "0 0 320 226", role: "img", "aria-label": "Outline of the parcel in Hamilton County, FL", style: "display: block; width: 100%; background: #0D1528; border-bottom: 1px solid #232E44" }, 
                h('path', { d: "M20 0V226M40 0V226M60 0V226M80 0V226M100 0V226M120 0V226M140 0V226M160 0V226M180 0V226M200 0V226M220 0V226M240 0V226M260 0V226M280 0V226M300 0V226M0 20H320M0 40H320M0 60H320M0 80H320M0 100H320M0 120H320M0 140H320M0 160H320M0 180H320M0 200H320M0 220H320", stroke: "#172238", "stroke-width": "1", fill: "none" }),
                h('path', { class: "pl", pathLength: "1", d: "M164.3 39.6L174.2 46L178.4 191L177.6 191L170.9 190.5L164.5 190.4L162.8 188.3L160.5 186.5L158 185.3L155.2 184.8L152.5 184.9L150.8 185.2L149.5 185.7L147.8 186.6L146 187.8L144 190.2L141.6 190.1L141.7 25Z", fill: "rgba(225,29,72,.07)", stroke: "#E11D48", "stroke-width": "1.7", "stroke-linejoin": "round" }),
                h('g', { fill: "#FFFFFF", stroke: "#E11D48", "stroke-width": "1.4" }, h('circle', { cx: "164.3", cy: "39.6", r: "2.6" }), h('circle', { cx: "174.2", cy: "46", r: "2.6" }), h('circle', { cx: "178.4", cy: "191", r: "2.6" }), h('circle', { cx: "141.6", cy: "190.1", r: "2.6" }), h('circle', { cx: "141.7", cy: "25", r: "2.6" })),
                h('g', { "text-anchor": "middle", fill: "#CBD5E1", style: "font-size: 11.5px; font-weight: 550; font-stretch: 88%" }, 
                  h('text', { x: "188.3", y: "122.1", transform: "rotate(88.3 188.3 118.1)" }, "590 ft"),
                  h('text', { x: "129.6", y: "111.6", transform: "rotate(-89.9 129.6 107.6)" }, "672 ft"),
                  h('text', { x: "159.5", y: "26.2", transform: "rotate(32.9 159.5 22.2)" }, "109 ft")),
                h('g', { transform: "translate(296 22)", stroke: "#CBD5E1", "stroke-width": "1.4", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M0 13V-8M-4.500 -3L0 -8.500L4.500 -3" })),
                h('g', { transform: "translate(16 211)", "aria-hidden": "true" }, 
                  h('path', { d: "M0 -4V0H73.8V-4", fill: "none", stroke: "#CBD5E1", "stroke-width": "1.3" }),
                  h('text', { x: "80.8", y: "1", fill: "#CBD5E1", style: "font-size: 11px; font-weight: 550; font-stretch: 88%" }, "300 ft"))),
              h('span', { style: "display: block; padding: 20px 20px 22px" }, 
                h('span', { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 10px" }, 
                  h('b', { class: "lm-num", style: "font-size: 27px; line-height: 1.1; font-weight: 600; font-stretch: 105%; letter-spacing: -.028em" }, "$14,000"),
                  h('span', { class: "lm-num", style: "font-size: 14.5px; color: #94A3B8" }, "$6,667 an acre")),
                h('span', { style: "display: block; margin-top: 10px; font-size: 16px; line-height: 1.45" }, "2.1 acres, Hamilton County, FL"),
                h('span', { style: "display: flex; align-items: center; gap: 9px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #232E44; font-size: 15px; color: #CBD5E1" }, h('i', { class: "lm-g b" }), h('span', null, $("Fits " + $(v.f?.ham) + " buy boxes"))))),
            h('a', { class: "lm-deal", href: "#top", "aria-label": "See this Gilmer County deal on the map", onClick: v.d?.gil }, 
              h('svg', { viewBox: "0 0 320 226", role: "img", "aria-label": "Outline of the parcel in Gilmer County, GA", style: "display: block; width: 100%; background: #0D1528; border-bottom: 1px solid #232E44" }, 
                h('path', { d: "M20 0V226M40 0V226M60 0V226M80 0V226M100 0V226M120 0V226M140 0V226M160 0V226M180 0V226M200 0V226M220 0V226M240 0V226M260 0V226M280 0V226M300 0V226M0 20H320M0 40H320M0 60H320M0 80H320M0 100H320M0 120H320M0 140H320M0 160H320M0 180H320M0 200H320M0 220H320", stroke: "#172238", "stroke-width": "1", fill: "none" }),
                h('path', { class: "pl", pathLength: "1", d: "M109.7 158.5L99.4 153.8L92.2 152.6L88.6 152.9L51 57.7L180.1 62.2L267.5 89.8L268.9 105.8L266.3 111.9L261.1 115.9Z", fill: "rgba(225,29,72,.07)", stroke: "#E11D48", "stroke-width": "1.7", "stroke-linejoin": "round" }),
                h('g', { fill: "#FFFFFF", stroke: "#E11D48", "stroke-width": "1.4" }, h('circle', { cx: "109.7", cy: "158.5", r: "2.6" }), h('circle', { cx: "99.4", cy: "153.8", r: "2.6" }), h('circle', { cx: "88.6", cy: "152.9", r: "2.6" }), h('circle', { cx: "51", cy: "57.7", r: "2.6" }), h('circle', { cx: "180.1", cy: "62.2", r: "2.6" }), h('circle', { cx: "267.5", cy: "89.8", r: "2.6" }), h('circle', { cx: "268.9", cy: "105.8", r: "2.6" }), h('circle', { cx: "261.1", cy: "115.9", r: "2.6" })),
                h('g', { "text-anchor": "middle", fill: "#CBD5E1", style: "font-size: 11.5px; font-weight: 550; font-stretch: 88%" }, 
                  h('text', { x: "58.6", y: "113.7", transform: "rotate(68.5 58.6 109.7)" }, "222 ft"),
                  h('text', { x: "116", y: "51.9", transform: "rotate(2 116 47.9)" }, "280 ft"),
                  h('text', { x: "227.4", y: "68.6", transform: "rotate(17.5 227.4 64.6)" }, "199 ft"),
                  h('text', { x: "188.7", y: "152.8", transform: "rotate(-15.7 188.7 148.8)" }, "341 ft")),
                h('g', { transform: "translate(296 22)", stroke: "#CBD5E1", "stroke-width": "1.4", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M0 13V-8M-4.500 -3L0 -8.500L4.500 -3" })),
                h('g', { transform: "translate(16 211)", "aria-hidden": "true" }, 
                  h('path', { d: "M0 -4V0H46.2V-4", fill: "none", stroke: "#CBD5E1", "stroke-width": "1.3" }),
                  h('text', { x: "53.2", y: "1", fill: "#CBD5E1", style: "font-size: 11px; font-weight: 550; font-stretch: 88%" }, "100 ft"))),
              h('span', { style: "display: block; padding: 20px 20px 22px" }, 
                h('span', { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 10px" }, 
                  h('b', { class: "lm-num", style: "font-size: 27px; line-height: 1.1; font-weight: 600; font-stretch: 105%; letter-spacing: -.028em" }, "$40,000"),
                  h('span', { class: "lm-num", style: "font-size: 14.5px; color: #94A3B8" }, "$25,806 an acre")),
                h('span', { style: "display: block; margin-top: 10px; font-size: 16px; line-height: 1.45" }, "1.55 acres, Gilmer County, GA"),
                h('span', { style: "display: flex; align-items: center; gap: 9px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #232E44; font-size: 15px; color: #CBD5E1" }, h('i', { class: "lm-g b" }), h('span', null, $("Fits " + $(v.f?.gil) + " buy boxes"))))),
            h('a', { class: "lm-deal", href: "#top", "aria-label": "See this King William County deal on the map", onClick: v.d?.kw }, 
              h('svg', { viewBox: "0 0 320 226", role: "img", "aria-label": "Outline of the parcel in King William County, VA", style: "display: block; width: 100%; background: #0D1528; border-bottom: 1px solid #232E44" }, 
                h('path', { d: "M20 0V226M40 0V226M60 0V226M80 0V226M100 0V226M120 0V226M140 0V226M160 0V226M180 0V226M200 0V226M220 0V226M240 0V226M260 0V226M280 0V226M300 0V226M0 20H320M0 40H320M0 60H320M0 80H320M0 100H320M0 120H320M0 140H320M0 160H320M0 180H320M0 200H320M0 220H320", stroke: "#172238", "stroke-width": "1", fill: "none" }),
                h('path', { class: "pl", pathLength: "1", d: "M112.6 64.2L75.3 45.6L61.5 69.9L51 87.7L91.7 104.9L86.7 117.5L210.6 170.5L268.9 109.1L214.1 86.9L195.7 79.2L161.2 64.6L131.1 51.8Z", fill: "rgba(225,29,72,.07)", stroke: "#E11D48", "stroke-width": "1.7", "stroke-linejoin": "round" }),
                h('g', { fill: "#FFFFFF", stroke: "#E11D48", "stroke-width": "1.4" }, h('circle', { cx: "112.6", cy: "64.2", r: "2.6" }), h('circle', { cx: "75.3", cy: "45.6", r: "2.6" }), h('circle', { cx: "61.5", cy: "69.9", r: "2.6" }), h('circle', { cx: "51", cy: "87.7", r: "2.6" }), h('circle', { cx: "91.7", cy: "104.9", r: "2.6" }), h('circle', { cx: "86.7", cy: "117.5", r: "2.6" }), h('circle', { cx: "210.6", cy: "170.5", r: "2.6" }), h('circle', { cx: "268.9", cy: "109.1", r: "2.6" }), h('circle', { cx: "214.1", cy: "86.9", r: "2.6" }), h('circle', { cx: "195.7", cy: "79.2", r: "2.6" }), h('circle', { cx: "161.2", cy: "64.6", r: "2.6" }), h('circle', { cx: "131.1", cy: "51.8", r: "2.6" })),
                h('g', { "text-anchor": "middle", fill: "#CBD5E1", style: "font-size: 11.5px; font-weight: 550; font-stretch: 88%" }, 
                  h('text', { x: "99.3", y: "48.1", transform: "rotate(26.6 99.3 44.1)" }, "340 ft"),
                  h('text', { x: "66.6", y: "111.4", transform: "rotate(23 66.6 107.4)" }, "360 ft"),
                  h('text', { x: "143.9", y: "159", transform: "rotate(23.1 143.9 155)" }, "1100 ft"),
                  h('text', { x: "248.5", y: "152", transform: "rotate(-46.5 248.5 148)" }, "691 ft"),
                  h('text', { x: "246", y: "90.9", transform: "rotate(22 246 86.9)" }, "483 ft"),
                  h('text', { x: "183.1", y: "64.9", transform: "rotate(22.9 183.1 60.9)" }, "305 ft")),
                h('g', { transform: "translate(296 22)", stroke: "#CBD5E1", "stroke-width": "1.4", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M0 13V-8M-4.500 -3L0 -8.500L4.500 -3" })),
                h('g', { transform: "translate(16 211)", "aria-hidden": "true" }, 
                  h('path', { d: "M0 -4V0H61.3V-4", fill: "none", stroke: "#CBD5E1", "stroke-width": "1.3" }),
                  h('text', { x: "68.3", y: "1", fill: "#CBD5E1", style: "font-size: 11px; font-weight: 550; font-stretch: 88%" }, "500 ft"))),
              h('span', { style: "display: block; padding: 20px 20px 22px" }, 
                h('span', { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 10px" }, 
                  h('b', { class: "lm-num", style: "font-size: 27px; line-height: 1.1; font-weight: 600; font-stretch: 105%; letter-spacing: -.028em" }, "$200,000"),
                  h('span', { class: "lm-num", style: "font-size: 14.5px; color: #94A3B8" }, "$9,137 an acre")),
                h('span', { style: "display: block; margin-top: 10px; font-size: 16px; line-height: 1.45" }, "21.89 acres, King William County, VA"),
                h('span', { style: "display: flex; align-items: center; gap: 9px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #232E44; font-size: 15px; color: #CBD5E1" }, h('i', { class: "lm-g b" }), h('span', null, $("Fits " + $(v.f?.kw) + " buy boxes"))))),
            h('a', { class: "lm-deal", href: "#top", "aria-label": "See this Charleston County deal on the map", onClick: v.d?.cha }, 
              h('svg', { viewBox: "0 0 320 226", role: "img", "aria-label": "Outline of the parcel in Charleston County, SC", style: "display: block; width: 100%; background: #0D1528; border-bottom: 1px solid #232E44" }, 
                h('path', { d: "M20 0V226M40 0V226M60 0V226M80 0V226M100 0V226M120 0V226M140 0V226M160 0V226M180 0V226M200 0V226M220 0V226M240 0V226M260 0V226M280 0V226M300 0V226M0 20H320M0 40H320M0 60H320M0 80H320M0 100H320M0 120H320M0 140H320M0 160H320M0 180H320M0 200H320M0 220H320", stroke: "#172238", "stroke-width": "1", fill: "none" }),
                h('path', { class: "pl", pathLength: "1", d: "M192.7 183L140.8 179.1L127.4 33L179.7 39.8Z", fill: "rgba(225,29,72,.07)", stroke: "#E11D48", "stroke-width": "1.7", "stroke-linejoin": "round" }),
                h('g', { fill: "#FFFFFF", stroke: "#E11D48", "stroke-width": "1.4" }, h('circle', { cx: "192.7", cy: "183", r: "2.6" }), h('circle', { cx: "140.8", cy: "179.1", r: "2.6" }), h('circle', { cx: "127.4", cy: "33", r: "2.6" }), h('circle', { cx: "179.7", cy: "39.8", r: "2.6" })),
                h('g', { "text-anchor": "middle", fill: "#CBD5E1", style: "font-size: 11.5px; font-weight: 550; font-stretch: 88%" }, 
                  h('text', { x: "165.8", y: "197", transform: "rotate(4.3 165.8 193)" }, "120 ft"),
                  h('text', { x: "122.1", y: "111.2", transform: "rotate(84.8 122.1 107.2)" }, "339 ft"),
                  h('text', { x: "155.1", y: "28.5", transform: "rotate(7.4 155.1 24.5)" }, "122 ft"),
                  h('text', { x: "198.1", y: "114.3", transform: "rotate(84.8 198.1 110.3)" }, "333 ft")),
                h('g', { transform: "translate(296 22)", stroke: "#CBD5E1", "stroke-width": "1.4", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M0 13V-8M-4.500 -3L0 -8.500L4.500 -3" })),
                h('g', { transform: "translate(16 211)", "aria-hidden": "true" }, 
                  h('path', { d: "M0 -4V0H43.2V-4", fill: "none", stroke: "#CBD5E1", "stroke-width": "1.3" }),
                  h('text', { x: "50.2", y: "1", fill: "#CBD5E1", style: "font-size: 11px; font-weight: 550; font-stretch: 88%" }, "100 ft"))),
              h('span', { style: "display: block; padding: 20px 20px 22px" }, 
                h('span', { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 10px" }, 
                  h('b', { class: "lm-num", style: "font-size: 27px; line-height: 1.1; font-weight: 600; font-stretch: 105%; letter-spacing: -.028em" }, "$50,000"),
                  h('span', { class: "lm-num", style: "font-size: 14.5px; color: #94A3B8" }, "$55,556 an acre")),
                h('span', { style: "display: block; margin-top: 10px; font-size: 16px; line-height: 1.45" }, "0.9 acres, Charleston County, SC"),
                h('span', { style: "display: flex; align-items: center; gap: 9px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #232E44; font-size: 15px; color: #CBD5E1" }, h('i', { class: "lm-g b" }), h('span', null, $("Fits " + $(v.f?.cha) + " buy boxes")))))))),
      h('section', { id: "pricing", class: "lm-sec", style: "padding-top: 144px; scroll-margin-top: 20px" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "lm-headrow", style: "display: flex; justify-content: space-between; align-items: flex-end; gap: 40px" }, 
            h('h2', { class: "lm-h2", style: "max-width: 760px" }, "Start free. Go Pro when you want more reach."),
            h('div', { class: "lm-seg", role: "group", "aria-label": "Billing", style: "flex: none; background: #0F172A" }, 
              h('button', { "aria-pressed": v.yearly, onClick: v.setYear }, "Yearly, save 50%"),
              h('button', { "aria-pressed": v.monthly, onClick: v.setMonth }, "Monthly"))),
          h('div', { style: "margin-top: 48px; background: #0F172A; border: 1px solid #232E44; border-radius: 16px; overflow: hidden" }, 
            h('div', { class: "lm-plans", style: "display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))" }, 
              h('article', { style: "padding: 44px 48px 46px" }, 
                h('h3', { style: "font-size: 27px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.024em" }, "Buyer Pro"),
                h('p', { style: "margin-top: 6px; font-size: 16.5px; color: #CBD5E1" }, "For builders and investors who buy land."),
                h('p', { class: "lm-num", style: "margin-top: 28px; display: flex; align-items: baseline; gap: 12px" }, 
                  h('span', { style: "font-size: 68px; line-height: .9; font-weight: 600; font-stretch: 108%; letter-spacing: -.05em" }, $(v.price)),
                  h('span', { style: "font-size: 17px; color: #CBD5E1" }, $(v.per))),
                h('p', { style: "margin-top: 14px; font-size: 15.5px; color: #94A3B8" }, $(v.priceNote)),
                h('a', { class: "lm-btn lm-red", style: "width: 100%; margin-top: 28px", href: "https://landmatchusa.com/pricing", target: "_blank", rel: "noopener" }, "Get Buyer Pro"),
                h('ul', { style: "margin-top: 30px; border-top: 1px solid #232E44; font-size: 16.5px; line-height: 1.45" }, 
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "An alert the moment a matching deal is posted"),
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "New deals 24 hours before free members"),
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "5 buy boxes, up to a 5-mile radius each"),
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "Featured pin and priority in buyer search"),
                  h('li', { style: "padding: 14px 0 0" }, "Weekly news for the areas you buy in"))),
              h('article', { style: "padding: 44px 48px 46px; border-left: 1px solid #232E44" }, 
                h('h3', { style: "font-size: 27px; line-height: 1.15; font-weight: 600; font-stretch: 107%; letter-spacing: -.024em" }, "Wholesaler Pro"),
                h('p', { style: "margin-top: 6px; font-size: 16.5px; color: #CBD5E1" }, "For wholesalers and landowners who sell deals."),
                h('p', { class: "lm-num", style: "margin-top: 28px; display: flex; align-items: baseline; gap: 12px" }, 
                  h('span', { style: "font-size: 68px; line-height: .9; font-weight: 600; font-stretch: 108%; letter-spacing: -.05em" }, $(v.price)),
                  h('span', { style: "font-size: 17px; color: #CBD5E1" }, $(v.per))),
                h('p', { style: "margin-top: 14px; font-size: 15.5px; color: #94A3B8" }, $(v.priceNote)),
                h('a', { class: "lm-btn lm-dark", style: "width: 100%; margin-top: 28px", href: "https://landmatchusa.com/pricing", target: "_blank", rel: "noopener" }, "Get Wholesaler Pro"),
                h('ul', { style: "margin-top: 30px; border-top: 1px solid #232E44; font-size: 16.5px; line-height: 1.45" }, 
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "Direct buyer phone numbers, with call and text"),
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "Unlimited buyer chats and deal submissions"),
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "Matching buyers alerted when you post a deal"),
                  h('li', { style: "padding: 14px 0; border-bottom: 1px solid #232E44" }, "See which buyers opened your deal"),
                  h('li', { style: "padding: 14px 0 0" }, "5 marketing areas, up to a 3-mile radius each")))),
            h('div', { class: "lm-headrow lm-free", style: "display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: 30px 48px; border-top: 1px solid #232E44; background: #0D1528" }, 
              h('p', { style: "font-size: 17px; line-height: 1.55; color: #CBD5E1; max-width: 820px" }, 
                h('b', { style: "font-weight: 600; color: #F8FAFC" }, "Free, no card needed."),
                " Buyers get 1 buy box with a 2-mile radius. Wholesalers get 1 marketing area and 3 deals a month. Everyone can browse every buy box."),
              h('button', { class: "lm-btn lm-ghost", style: "flex: none", onClick: v.post }, "Start free"))),
          h('p', { style: "margin-top: 20px; font-size: 15.5px; color: #94A3B8" }, 
            "Pay by card, Apple Pay, Google Pay or PayPal. Cancel anytime. Your plan switches on in about a minute."))),
      h('section', { id: "questions", class: "lm-sec", style: "padding-top: 144px; scroll-margin-top: 20px" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "lm-split", style: "display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 80px; align-items: start" }, 
            h('div', null, 
              h('h2', { class: "lm-h2" }, "Questions, answered."),
              h('p', { style: "margin-top: 20px; font-size: 18px; line-height: 1.55; color: #CBD5E1" }, 
                "Anything else? Write to ",
                h('a', { class: "lm-link", href: "mailto:hello@landmatchusa.com" }, "hello@landmatchusa.com"))),
            h('div', { style: "border-top: 1px solid #232E44" }, 
              h('details', { class: "lm-faq", open: v.yes }, 
                h('summary', null, 
                  "Is LandMatch free to use?",
                  h('svg', { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" }))),
                h('p', null, 
                  "Yes. You can start free as a buyer or a wholesaler, with no card. Paid plans add more buy boxes or marketing areas, faster alerts and more visibility.")),
              h('details', { class: "lm-faq" }, 
                h('summary', null, 
                  "What counts as a buy box?",
                  h('svg', { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" }))),
                h('p', null, 
                  "One area on the map where you want to buy, plus what you buy there. Place a circle, or draw around the exact streets you want.")),
              h('details', { class: "lm-faq" }, 
                h('summary', null, 
                  "How do wholesalers send me deals?",
                  h('svg', { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" }))),
                h('p', null, 
                  "They open your buy box and send the parcel with the assignment already signed. You accept and sign, counter, or pass with a reason.")),
              h('details', { class: "lm-faq" }, 
                h('summary', null, 
                  "Can I cancel anytime?",
                  h('svg', { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" }))),
                h('p', null, 
                  "Yes. Monthly plans are month to month. If you cancel a yearly plan, you keep it until the end of the year you paid for.")),
              h('details', { class: "lm-faq" }, 
                h('summary', null, 
                  "How do I pay?",
                  h('svg', { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" }))),
                h('p', null, 
                  "By card, Apple Pay, Google Pay or PayPal. You need a free account first, so we know which profile to upgrade.")))))),
      h('section', { class: "lm-sec", style: "padding-top: 144px" }, 
        h('div', { class: "lm-close", style: "position: relative; background: #070C1A; color: #FFFFFF; padding: 128px 0 132px; overflow: hidden" }, 
          h('div', { class: "lm-closeart", style: "position: absolute; top: 50%; left: calc(50% - 680px); width: max(1680px, 92%); aspect-ratio: 2030 / 805; transform: translateY(-50%)" }, 
            h('img', { loading: "lazy", decoding: "async", src: LM.u.dark, alt: "", style: "display: block; width: 100%; height: 100%; object-fit: cover" }),
            h('svg', { viewBox: "0 0 100 39.655", preserveAspectRatio: "none", "aria-hidden": "true", style: "position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible" }, 
              h('circle', { cx: "66.13", cy: "32.20", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "66.72", cy: "8.89", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "68.3", cy: "27.47", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "55.65", cy: "18.04", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "53.52", cy: "30.13", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "52.3", cy: "18.05", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "61.93", cy: "18.30", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "66.01", cy: "19.80", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "71.34", cy: "17.31", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "67.79", cy: "14.93", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "64.91", cy: "18.93", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "55.46", cy: "23.01", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "63.74", cy: "18.92", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "63.74", cy: "18.92", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "62.93", cy: "30.75", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "73.26", cy: "17.04", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "67.36", cy: "15.98", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "67.29", cy: "16.17", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "65.68", cy: "17.13", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "50.66", cy: "4.57", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "50.97", cy: "4.14", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "56.41", cy: "24.92", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "58.98", cy: "9.31", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "52.31", cy: "18.02", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "59.93", cy: "21.37", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "66.09", cy: "19.83", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "76", cy: "15.40", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "65.68", cy: "17.13", r: "0.5", fill: "#FF2D46", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "65.72", cy: "21.19", r: "0.5", fill: "#FF2D46", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "54.22", cy: "17.45", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "47.26", cy: "20.25", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }),
              h('circle', { cx: "72.39", cy: "5.77", r: "0.34", fill: "#38BDF8", stroke: "#FFFFFF", "stroke-width": ".11" }))),
          h('div', { class: "lm-wrap", style: "position: relative; max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
            h('h2', { class: "lm-h2", style: "max-width: 760px" }, "Your next deal", h('br', null), "starts with one pin."),
            h('p', { style: "margin-top: 22px; max-width: 400px; font-size: 19px; line-height: 1.5; color: #CBD5E1" }, 
              "Post your buy box free and let wholesalers bring the deals to you."),
            h('div', { class: "lm-cta", style: "display: flex; gap: 10px; margin-top: 34px" }, 
              h('button', { class: "lm-btn lm-red", onClick: v.post }, "Post your buy box"),
              h('button', { class: "lm-btn lm-onpine", onClick: v.sendDeal }, "Send a deal"))))),
      h('footer', { style: "background: #0F172A" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 72px 56px 40px" }, 
          h('div', { class: "lm-foot", style: "display: grid; grid-template-columns: 2.2fr repeat(4, minmax(0, 1fr)); gap: 40px 32px" }, 
            h('div', null, 
              h('span', { class: "lm-logo" }, 
                h('svg', { class: "lm-mark", width: "29", height: "39", viewBox: "79 129 228 312", "aria-hidden": "true" }, 
                  h('path', { d: "M193,435 C170,395 85,330 85,243 A108,108 0 1 1 301,243 C301,330 216,395 193,435 Z", fill: "#D5082B" }),
                  h('polygon', { points: "140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240", fill: "none", stroke: "#FFFFFF", "stroke-width": "7", "stroke-linejoin": "round" }),
                  h('circle', { cx: "193", cy: "260", r: "31", fill: "none", stroke: "#FF8A84", "stroke-width": "6" }),
                  h('circle', { cx: "193", cy: "260", r: "11", fill: "#FF8A84" })),
                h('b', null, "Land", h('em', null, "Match")),
                h('small', null, "USA")),
              h('p', { style: "margin-top: 12px; max-width: 290px; font-size: 16px; line-height: 1.55; color: #CBD5E1" }, 
                "The map where land buyers post what they want and wholesalers send deals that fit.")),
            h('nav', { "aria-label": "Product", style: "display: grid; gap: 6px; align-content: start" }, 
              h('p', { style: "font-size: 15px; font-weight: 600; margin-bottom: 4px" }, "Product"),
              h('a', { class: "lm-nav", href: "#how", style: "line-height: 30px" }, "How it works"),
              h('a', { class: "lm-nav", href: "#pricing", style: "line-height: 30px" }, "Pricing"),
              h('button', { class: "lm-nav", onClick: v.sendDeal, style: "line-height: 30px; text-align: left" }, "Send a deal"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/feed", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Community"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/affiliates", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Affiliates")),
            h('nav', { "aria-label": "Explore", style: "display: grid; gap: 6px; align-content: start" }, 
              h('p', { style: "font-size: 15px; font-weight: 600; margin-bottom: 4px" }, "Explore"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/land-buyers/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Land buyers by county"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/sell-land/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Sell land"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/land-value/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Land value"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/compare/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Compare"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/blog/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Blog")),
            h('nav', { "aria-label": "Land for", style: "display: grid; gap: 6px; align-content: start" }, 
              h('p', { style: "font-size: 15px; font-weight: 600; margin-bottom: 4px" }, "Land for"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/land-for-builders/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Builders"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/land-for-mobile-homes/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Mobile homes"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/land-for-development/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Development"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/for-wholesalers/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Wholesalers")),
            h('nav', { "aria-label": "Company", style: "display: grid; gap: 6px; align-content: start" }, 
              h('p', { style: "font-size: 15px; font-weight: 600; margin-bottom: 4px" }, "Company"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/about/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "About"),
              h('a', { class: "lm-nav", href: "#questions", style: "line-height: 30px" }, "Contact"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/terms", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Terms"),
              h('a', { class: "lm-nav", href: "https://landmatchusa.com/privacy", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Privacy"),
              h('a', { class: "lm-nav", href: "https://www.instagram.com/landmatch_usa/", target: "_blank", rel: "noopener", style: "line-height: 30px" }, "Instagram"))),
          h('p', { style: "margin-top: 56px; padding-top: 22px; border-top: 1px solid #232E44; font-size: 14.5px; color: #94A3B8" }, "© 2026 LandMatch USA"))),
      h('div', { class: "lm-bottom " + $(v.barOn) }, 
        h('button', { class: "lm-btn lm-ghost", onClick: v.sendDeal }, "Send a deal"),
        h('button', { class: "lm-btn lm-red", onClick: v.post }, "Post your buy box")));
return Component;
})();
})();
/* start: saved copy first, live records as soon as they arrive */
(async () => { const LM = window.LM, box = document.getElementById('page'), j = (u) => fetch(u).then((r) => r.json()); const live = LM.live().catch((e) => { console.warn('live data not available', e.message); return null; });
  const [geo, land] = await Promise.all([j('assets/land.json?v=2fdbbd74'), j('assets/world.json?v=0c5a707d').catch(() => null)]); LM.land = land; const quick = await Promise.race([live, new Promise((r) => setTimeout(() => r(0), 1800))]); LM.geo = quick ? { ...geo, ...quick } : geo; box.textContent = ''; preact.render(preact.h(LM.C.Main, { ref: (m) => { LM.main = m; } }), box); LM.up = true; if (window.LMq) { const q = window.LMq; if (/post your/i.test(q)) LM.flow.buy(); else if (/send a deal/i.test(q)) LM.flow.send(); }
  if (!quick) { const l = await live; if (l) { LM.geo = { ...geo, ...l }; LM.main.data(LM.geo); if (LM.map && LM.map.ready) LM.map.load(LM.geo); } } })();
