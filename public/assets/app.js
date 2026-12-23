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
const get = (q) => fetch(URL_ + q, { headers: { apikey: KEY, ...(LM.tok ? { Authorization: 'Bearer ' + LM.tok } : {}) } }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
const num = (v) => v == null || v === '' || !isFinite(+v) ? null : +v, day = (s) => { const d = new Date(s); return String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }, cty = (s) => String(s || '').replace(/ county$/i, '').trim(), img = (u) => /^https:\/\//.test(u || '') ? u : '';
const who = (p) => { const n = (p && (p.company || p.full_name || p.name) || '').trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, ''); return n || 'LandMatch member'; };
LM.initials = (n) => n.split(/[\s\-]+/).filter((w) => /[a-z0-9]/i.test(w[0] || '')).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'LM';
const put = (o, lng, lat) => { const p = LM.fwd(lng, lat); return { ...o, lng, lat, x: p[0], y: p[1] }; };
/* one deal in full: photos, road, utilities. Asked for only when someone opens it */
const pages = {}; LM.dx = {}; LM.dealPage = (id) => !/^[0-9a-f-]{36}$/i.test(id || '') ? Promise.resolve(null) : pages[id] || (pages[id] = get('rpc/lm_deal_page?p_id=' + id).then((x) => { if (x && x.id) LM.dx[id] = x; else delete pages[id]; return x; }).catch(() => { delete pages[id]; return null; })); LM.dealGone = (id) => { delete pages[id]; delete LM.dx[id]; };
LM.live = async () => {
  const [bx, pr, wh, dl] = await Promise.all([get('buy_boxes?select=id,owner,created_at,hidden_by_admin,min_acres,max_acres,max_price,price_unit,lots_wanted,utilities,writeup,notes,zoning,zones&approved=eq.true&is_public=eq.true&order=created_at.desc'), get('profiles_public?select=id,name,full_name,company,buyer_type,logo_url,avatar_url,cover_url,slug,plan,bb_phone_mask,public_phone_mask'), get('wholesaler_areas?select=owner,zones,updated_at,about_text,years_bucket,close_methods&is_public=eq.true&hidden_by_admin=eq.false'), get('wholesaler_listings_map?select=id,owner,status,created_at,county,state,acres,asking_price,approx_lat,approx_lng,description,photo_url,parcel_ring&limit=500')]);
  const by = {}; pr.forEach((p) => { by[p.id] = p; }); const boxes = [], areas = [], deals = [], now = Date.now();
  bx.filter((b) => !b.hidden_by_admin).forEach((b) => (b.zones || []).forEach((z) => { if (!isFinite(z.lat) || !isFinite(z.lng)) return; const p = by[b.owner], c = z.crit || {}, g = (k) => c[k] ?? b[k], u = g('utilities') || [], tm = c.terms || {};
    boxes.push(put({ id: b.id, owner: b.owner, who: who(p), img: img(p && (p.logo_url || p.avatar_url)), slug: p && p.slug || '', type: p && p.buyer_type || 'Land buyer', p: p && p.plan && p.plan !== 'free' ? 1 : 0, d: day(b.created_at), isNew: now - new Date(b.created_at) < 7 * 864e5, a: num(g('min_acres')), b: num(g('max_acres')), $: num(g('max_price')), u: g('price_unit') === 'acre' ? 'a' : 'l', l: num(g('lots_wanted')) || 0, w: (/water/i.test(u) ? 'w' : '') + (/sewer|septic/i.test(u) ? 's' : '') + (/power/i.test(u) ? 'p' : ''), c: cty(z.county), s: z.state, r: num(z.radius_mi) || 1, zips: z.zips || [], says: String(c.writeup || b.writeup || c.notes || b.notes || '').trim(), avoid: Array.isArray(c.avoid) ? c.avoid : [], avoidX: String(c.avoid_other || '').trim(), zon: String(c.zoning || b.zoning || '').trim(), emd: num(tm.emd), kinds: Array.isArray(c.types) ? c.types : [], mask: p && (p.bb_phone_mask || p.public_phone_mask) || '', cover: img(p && p.cover_url), fund: tm.funding || '', close: num(tm.close_days) }, +z.lng, +z.lat)); }));
  wh.forEach((w) => (w.zones || []).forEach((z) => { if (!isFinite(z.lat) || !isFinite(z.lng)) return; const p = by[w.owner]; areas.push(put({ owner: w.owner, cover: img(p && p.cover_url), type: p && p.buyer_type || '', who: who(p), img: img(p && (p.logo_url || p.avatar_url)), slug: p && p.slug || '', c: cty(z.county), s: z.state, r: num(z.radius_mi) || 1, zips: z.zips || [], says: String(z.note || w.about_text || '').trim(), ch: Array.isArray(z.channels) ? z.channels : [], ty: Array.isArray(z.types) ? z.types : [], years: z.years || w.years_bucket || '', ends: Array.isArray(z.close) && z.close.length ? z.close : Array.isArray(w.close_methods) ? w.close_methods : [], mask: p && (p.bb_phone_mask || p.public_phone_mask) || '' }, +z.lng, +z.lat)); }));
  dl.forEach((d) => { if (!isFinite(d.approx_lat) || d.approx_lat == null) return; deals.push(put({ id: d.id, owner: d.owner, img: img(by[d.owner] && (by[d.owner].logo_url || by[d.owner].avatar_url)), c: cty(d.county), s: d.state, a: num(d.acres), $: num(d.asking_price), st: d.status === 'under_contract' ? 'u' : 'a', d: day(d.created_at), says: String(d.description || '').trim(), pic: img(d.photo_url), ring: Array.isArray(d.parcel_ring) && d.parcel_ring.length > 3 ? d.parcel_ring : null, who: who(by[d.owner]) }, +d.approx_lng, +d.approx_lat)); });
  if (!boxes.length) throw new Error('empty'); return { boxes, areas, deals, people: new Set(wh.filter((w) => (w.zones || []).length).map((w) => w.owner)).size, live: true };
};
/* state and county shapes, built once and shared by every map */
LM.shapes = (g) => { if (LM.fcs) return LM.fcs; const f = (p, d) => ({ type: 'Feature', properties: p, geometry: { type: 'MultiPolygon', coordinates: LM.rings(d, g.q).map((r) => [r]) } }), pt = (p, c) => ({ type: 'Feature', properties: p, geometry: { type: 'Point', coordinates: c } }), c = [], n = [], fc = (features) => ({ type: 'FeatureCollection', features }); g.states.forEach((s) => n.push(pt({ k: 's', n: s.n }, LM.inv(s.c[0], s.c[1])))); for (const a in g.counties) g.counties[a].forEach((q) => { c.push(f({ id: a + q[0], s: a, n: q[0] }, q[3])); n.push(pt({ k: 'c', n: q[0] }, LM.inv(q[1], q[2]))); }); return LM.fcs = { states: fc(g.states.map((s) => f({ a: s.a, n: s.n }, s.d))), counties: fc(c), names: fc(n) }; };
/* the phone's back button closes the map or the questionnaire, not the site */
/* a step back of our own takes a moment. Until it lands, a window that opens waits to add its own step,
   and nobody takes ours for the person's back button. Without this, closing and opening fast could close the new window */
let out = 0, late = 0; /* a tab with a very long history can lose our first step: then the one before belongs to another page, and we stay */
const ours = () => { const n = window.navigation, c = n && n.currentEntry; if (!c || !n.entries) return true; const p = n.entries()[c.index - 1 - out]; return !!(p && p.sameDocument); };
const next = [], land = () => { out = 0; clearTimeout(late); while (next.length) history.pushState(next.shift(), ''); };
LM.push = (st) => { history.scrollRestoration = 'manual'; if (out) next.push(st); else history.pushState(st, ''); }; LM.back = () => { if (!ours()) { if (!out) history.replaceState(LM.main && LM.main.state.view === 'explore' ? { map: 1 } : null, ''); return false; } out++; clearTimeout(late); late = setTimeout(land, 1200); history.back(); return true; }; LM.popped = (o, e) => !(e && e.mine) && !!o.pushed;
if (typeof addEventListener !== 'undefined') addEventListener('popstate', (e) => { if (!out) return; e.mine = true; if (--out < 1) land(); });
LM.pop = () => setTimeout(() => { history.scrollRestoration = 'auto'; }, 400);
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
      { id: 'sel-g', type: 'line', source: 'sel', layout: { 'line-join': 'round' }, paint: { 'line-color': ['get', 'col'], 'line-width': ['interpolate', ['linear'], ['zoom'], 8.5, 0, 10.2, 16], 'line-blur': ['interpolate', ['linear'], ['zoom'], 8.5, 0, 10.2, 13], 'line-opacity': .42 } }, { id: 'sel-f', type: 'fill', source: 'sel', paint: { 'fill-color': ['get', 'col'], 'fill-opacity': .09, 'fill-opacity-transition': { duration: 1100 } } }, { id: 'sel-l', type: 'line', source: 'sel', paint: { 'line-color': ['get', 'col'], 'line-width': 2.6 } }, { id: 'rad', type: 'line', source: 'rad', minzoom: 8, paint: { 'line-color': '#FFFFFF', 'line-width': 1.5, 'line-dasharray': [2.5, 2], 'line-opacity': .8 } },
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
  const ring = o.ring || LM.circle(o.lng, o.lat, o.r, 120), W = 8, x = o.lng, y = o.lat; set('sel', [ft('Polygon', [ring], { col: o.col })]); if (!o.bare) set('mask', [ft('Polygon', [[[x - W, y - W], [x + W, y - W], [x + W, y + W], [x - W, y + W], [x - W, y - W]], ring.slice().reverse()])]);
  if (o.bare) set('mask', []); if (o.ring || o.bare) { set('rad', []); return; } const k = Math.cos(y * Math.PI / 180), gap = (i) => { const q = ring[i], a = x + (q[0] - x) * .6, b = y + (q[1] - y) * .6; return Math.min(9, ...(o.near || []).map((n) => Math.hypot((n[0] - a) * k, n[1] - b))); }, best = [30, 90, 40, 80, 50, 70, 60].reduce((m, i) => (gap(i) > gap(m) * 1.25 ? i : m), 30), e = ring[best]; set('rad', [ft('LineString', [[x, y], e])]); const t = document.createElement('div'); t.className = 'lm-rad'; t.textContent = Math.round(o.r * 10) / 10 + ' mi'; m.rl = new maplibregl.Marker({ element: t }).setLngLat([x + (e[0] - x) * .6, y + (e[1] - y) * .6]).addTo(m);
};
/* map credits stay one tap away on small screens */
LM.credits = (m) => m.once('idle', () => { const a = m.getContainer().querySelector('.maplibregl-ctrl-attrib'); if (a && m.getContainer().clientWidth <= 760) { a.classList.remove('maplibregl-compact-show'); a.removeAttribute('open'); } });
LM.flash = (m) => { if (!m.getLayer('sel-f') || matchMedia('(prefers-reduced-motion: reduce)').matches) return; m.setPaintProperty('sel-f', 'fill-opacity-transition', { duration: 0 }); m.setPaintProperty('sel-f', 'fill-opacity', .36); setTimeout(() => { if (!m.getLayer('sel-f')) return; m.setPaintProperty('sel-f', 'fill-opacity-transition', { duration: 1100 }); m.setPaintProperty('sel-f', 'fill-opacity', .09); }, 70); };
LM.satellite = (m, on) => { for (const id of ['wood', 'grass', 'park', 'town', 'hills', 'water', 'house', 'stream', 'relief']) if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', on ? 'none' : 'visible'); m.setLayoutProperty('sat', 'visibility', on ? 'visible' : 'none'); for (const id of ['r-serv', 'r-minor', 'r-ter', 'r-sec', 'r-pri']) m.setPaintProperty(id, 'line-color', on ? 'rgba(255,255,255,.5)' : { 'r-serv': '#3A4C70', 'r-minor': '#475A82', 'r-ter': '#546993', 'r-sec': '#617AA8', 'r-pri': '#7690C0' }[id]); };
})();
/* A deal as its buyer sees it: the same card in the previews and in the inbox, and the private
   link that carries the photos and the exact spot to a buyer who reads it on landmatchusa.com. */
(() => {
const LM = window.LM = window.LM || {}, PUB = 'https://dtrneunnejtkykmnkbhf.supabase.co/storage/v1/object/public/deal-photos/', loc = typeof location === 'undefined' ? {} : location;
const esc = LM.esc = LM.esc || ((s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))), usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), num = (v) => (Math.round(+v * 100) / 100).toLocaleString('en-US'), full = (c) => (/(county|parish|borough)$/i.test(c) ? c : c + ' County');

/* ---- the private link: everything travels after the #, so it never reaches a server ---- */
const b64 = (s) => { let o = ''; for (const c of new TextEncoder().encode(s)) o += String.fromCharCode(c); return btoa(o).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, un64 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));
const HOST = loc.protocol === 'https:' ? loc.origin : 'https://landmatch-v2.netlify.app', OURS = /^https:\/\/(?:(?:www\.)?landmatchusa\.com|(?:[\w-]+--)?landmatch-v2\.netlify\.app)$/, txt = (v, n) => String(v == null ? '' : v).slice(0, n).trim(), pos = (v, m) => (isFinite(+v) && +v > 0 && +v < m ? +v : 0);
LM.pack = (o) => HOST + '/deal#' + b64(JSON.stringify(o));
/* takes only what a deal can hold; photos only from LandMatch */
LM.unpack = (u) => {
  const m = /^(https?:\/\/[^/]+)\/deal(?:\.html)?(?:\?[^#]*)?#([\w-]{16,6000})$/.exec(String(u || '')); if (!m || !OURS.test(m[1]) && m[1] !== loc.origin) return null; let o; try { o = JSON.parse(un64(m[2])); } catch (e) { return null; } if (!o || typeof o !== 'object') return null;
  const at = Array.isArray(o.g) && Math.abs(+o.g[0]) <= 180 && Math.abs(+o.g[1]) <= 85 && +o.g[0] && +o.g[1] ? [+o.g[0], +o.g[1]] : null, uid = /^[0-9a-f-]{36}$/i.test(o.u || '') ? o.u : '', t = o.t && typeof o.t === 'object' ? o.t : {};
  return { price: pos(o.p, 1e10), acres: pos(o.a, 1e7), county: txt(o.c, 60), state: /^[A-Z]{2}$/.test(o.s) ? o.s : '', apn: txt(o.n, 80), zoning: txt(o.z, 80), at, photos: uid && Array.isArray(o.f) ? o.f.filter((f) => /^(?:sent|listings|deals)\/[\w-]{8,60}\.(?:jpg|png|webp)$/.test(f)).slice(0, 10).map((f) => PUB + uid + '/' + f) : [], close: txt(t.c, 40), sale: txt(t.s, 40), fee: pos(t.f, 1e9), days: pos(t.x, 400), contact: txt(t.r, 40), notes: txt(o.w, 1200), from: txt(o.b, 80), day: pos(o.d, 1e6) };
};
LM.photoKey = (u) => { const m = new RegExp('^' + PUB.replace(/[.\/]/g, '\\$&') + '([0-9a-f-]{36})/(.+)$', 'i').exec(u || ''); return m ? [m[1], m[2]] : null; };
LM.placeOf = (o) => [o.county && full(o.county), o.state].filter(Boolean).join(', ');
LM.until = (o) => { if (!o.days || !o.day) return ''; return new Date((o.day + o.days) * 864e5).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }); };
/* what goes in the small boxes of a deal */
LM.tilesOf = (o) => [['APN', o.apn], ['Zoning', o.zoning], ['Closing', o.close], ['Sale type', o.sale], ['Assignment fee', o.fee ? usd(o.fee) : ''], ['Offer expires', LM.until(o)], ['Best way to reach them', o.contact === 'LandMatch chat' ? '' : o.contact]].filter((q) => q[1]);

/* the lot from above, a few lots wide, with the pin in the middle (USGS imagery) */
LM.aerial = (at, acres, w = 760, h = 430) => { const [x, y] = at, m = Math.min(5200, Math.max(560, 5 * Math.sqrt((+acres || 2) * 4047))), dx = m / (222640 * Math.cos(y * Math.PI / 180)), dy = m * h / w / 221800; return 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?bbox=' + [x - dx, y - dy, x + dx, y + dy].map((v) => v.toFixed(5)).join(',') + `&bboxSR=4326&imageSR=3857&size=${w},${h}&format=jpg&f=image`; };
LM.pin = '<svg class="dl-pin" viewBox="0 0 30 30" width="30" height="30" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="#0A1020"/><circle cx="15" cy="15" r="13" fill="#fff"/><circle cx="15" cy="15" r="10" fill="#12B981"/><circle cx="15" cy="15" r="3" fill="#fff"/></svg>';

/* o: price, acres, place, photos, at, tiles, tags, text, label. x.foot goes at the end */
LM.dealCard = (o, x = {}) => {
  const ph = o.photos || [], n = ph.length, bg = (u) => ` style="background-image:url(&quot;${esc(u)}&quot;)"`, air = !n && o.at ? LM.aerial(o.at, o.acres) : '', p = +o.price || 0, a = +o.acres || 0, t = o.tiles || [], rest = ph.slice(1, 5);
  return `<article class="dl-card${x.cls ? ' ' + x.cls : ''}"><div class="top${n ? '' : air ? ' air' : ' no'}"${n || air ? bg(ph[0] || air) : ''}><span>${esc(o.label || 'Off-market deal')}</span>${n > 1 ? `<em>${n} photos</em>` : air ? '<em>Seen from above</em>' : ''}${air ? LM.pin : ''}</div><div class="in"><p class="pr${p ? '' : ' em'}${x.hit ? ' hit' : ''}"><b class="lm-num">${p ? usd(p) : 'Your price'}</b>${p && a ? `<small>${usd(p / a)} an acre</small>` : ''}</p><h3>${a ? num(a) + (a === 1 ? ' acre' : ' acres') + (o.place ? ' in ' : '') : o.place ? 'Land in ' : ''}${esc(o.place || (a ? '' : 'Your land'))}</h3>${rest.length ? `<div class="ths">${rest.map((u, i) => `<i${bg(u)}>${i === 3 && n > 5 ? '+' + (n - 5) : ''}</i>`).join('')}</div>` : ''}${t.length ? `<div class="fx-two">${t.map((q) => `<div${q[1] ? '' : ' class="no"'}><small>${esc(q[0])}</small><b>${esc(q[1] || '—')}</b></div>`).join('')}</div>` : ''}${o.tags && o.tags.length ? `<div class="fx-tags">${o.tags.map((q) => `<span>${esc(q)}</span>`).join('')}</div>` : ''}${x.said || o.text ? `<p class="said">${x.said || esc(o.text)}</p>` : ''}${x.foot || ''}</div></article>`;
};
})();
/* Areas: the ZIP codes inside them, and clean shapes out of a line drawn by hand. */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const CENSUS = 'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/PUMA_TAD_TAZ_UGA_ZCTA/MapServer/1/query', D = Math.PI / 180, seen = new Map();
const inside = (x, y, rings) => { let c = false; for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };

/* the real ZIP areas (US Census), the one that covers most of the shape first: [{ z, part, at, g }] */
const ask = async (ring) => {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 8000), k = Math.max(1, Math.ceil(ring.length / 60)), r = ring.filter((p, i) => i % k === 0 || i === ring.length - 1).map((p) => [+p[0].toFixed(4), +p[1].toFixed(4)]);
  try {
    const q = new URLSearchParams({ geometry: JSON.stringify({ rings: [r] }), geometryType: 'esriGeometryPolygon', inSR: '4326', outSR: '4326', spatialRel: 'esriSpatialRelIntersects', outFields: 'ZCTA5', returnGeometry: 'true', maxAllowableOffset: '0.0012', geometryPrecision: '4', f: 'json' });
    const j = await (await fetch(CENSUS + '?' + q, { signal: stop.signal })).json(); if (!j.features) throw new Error('no answer'); return j.features.map((f) => ({ z: String(f.attributes.ZCTA5 || ''), g: (f.geometry && f.geometry.rings) || [] })).filter((f) => /^\d{5}$/.test(f.z));
  } finally { clearTimeout(t); }
};
const rank = (ring, fs) => {
  const x = ring.map((p) => p[0]), y = ring.map((p) => p[1]), x0 = Math.min(...x), y0 = Math.min(...y), w = Math.max(...x) - x0, h = Math.max(...y) - y0, N = 26, by = {}; let n = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = x0 + w * (i + .5) / N, b = y0 + h * (j + .5) / N; if (!inside(a, b, [ring])) continue; n++; const f = fs.find((q) => inside(a, b, q.g)); if (!f) continue; const o = by[f.z] = by[f.z] || { z: f.z, g: f.g, n: 0, x: 0, y: 0 }; o.n++; o.x += a; o.y += b; }
  const l = Object.values(by).sort((a, b) => b.n - a.n).map((o) => ({ z: o.z, g: o.g, part: o.n / n, at: [o.x / o.n, o.y / o.n] })); return l.length ? l.filter((o, i) => !i || o.part >= .03) : fs.slice(0, 1).map((f) => ({ ...f, part: 1, at: [x0 + w / 2, y0 + h / 2] }));
};
/* if the Census does not answer, or the land has no ZIP of its own: the closest one */
const near = async (ring) => { const x = await LM.index(); if (!x) return []; const a = ring.reduce((s, p) => s + p[0], 0) / ring.length, b = ring.reduce((s, p) => s + p[1], 0) / ring.length, k = Math.cos(b * D); let best = null, d = 14; for (const q of x.zips) { const m = Math.hypot((q[2] - b) * 69, (q[3] - a) * 69 * k); if (m < d) { d = m; best = q; } } return best ? [{ z: best[0], g: [], part: 0, at: null }] : []; };
LM.zips = (ring) => {
  const k = ring.map((p) => p[0].toFixed(3) + p[1].toFixed(3)).join(); if (seen.has(k)) return seen.get(k); let ok = true;
  const p = ask(ring).then((f) => (f.length ? rank(ring, f) : near(ring))).catch(() => { ok = false; return near(ring); }).then((l) => { if (!ok) seen.delete(k); return l; }).catch(() => { seen.delete(k); return []; }); seen.set(k, p); if (seen.size > 60) seen.delete(seen.keys().next().value); return p;
};
/* "30428", "30428 and 30411", "30428, 30411 and 3 more" */
LM.zipT = (z, max = 6) => { const l = (z || []).slice(0, max), more = (z || []).length - l.length; if (more > 0) return l.join(', ') + ' and ' + more + ' more'; return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]; };

/* ---- one clean loop out of a hand-drawn line: no crossings, soft corners, few points ---- */
const area = (a) => a.reduce((s, q, i) => { const n = a[(i + 1) % a.length]; return s + q[0] * n[1] - n[0] * q[1]; }, 0) / 2;
const meet = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b); if (!(o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) || !(o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) return null; const t = o3 / (o3 - o4); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
const knot = (a) => { const n = a.length; for (let i = 0; i < n - 2; i++) for (let j = i + 2; j < n; j++) { if (!i && j === n - 1) continue; const x = meet(a[i], a[i + 1], a[j], a[(j + 1) % n]); if (x) return [i, j, x]; } return null; };
/* where the line crosses itself there are two loops: the big one stays */
const untie = (a) => { for (let t = 0; t < 300 && a.length > 3; t++) { const k = knot(a); if (!k) return a; const [i, j, x] = k, p = [x, ...a.slice(i + 1, j + 1)], q = [x, ...a.slice(j + 1), ...a.slice(0, i + 1)]; a = Math.abs(area(p)) >= Math.abs(area(q)) ? p : q; } return hull(a); };
const hull = (p) => { const s = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = (l) => { const o = []; for (const q of l) { while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (q[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (q[0] - o[o.length - 2][0]) <= 0) o.pop(); o.push(q); } o.pop(); return o; }; return [...half(s), ...half(s.slice().reverse())]; };
const spare = (a, e) => { const far = (l, i, j, out) => { let m = 0, k = -1; const [p, q] = [l[i], l[j]], w = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-12; for (let n = i + 1; n < j; n++) { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-9 ? Math.hypot(l[n][0] - p[0], l[n][1] - p[1]) : Math.abs((q[0] - p[0]) * (p[1] - l[n][1]) - (p[0] - l[n][0]) * (q[1] - p[1])) / w; if (d > m) { m = d; k = n; } } if (m > e) { far(l, i, k, out); out.push(l[k]); far(l, k, j, out); } }, c = [...a, a[0]]; let h = 1, m = 0; a.forEach((q, i) => { const d = Math.hypot(q[0] - a[0][0], q[1] - a[0][1]); if (d > m) { m = d; h = i; } }); const o = [a[0]]; far(c, 0, h, o); o.push(a[h]); far(c, h, a.length, o); return o; };
/* long sides get extra points first, so only the corners are rounded */
const step = (a, e) => a.flatMap((q, i) => { const n = a[(i + 1) % a.length], k = Math.ceil(Math.hypot(n[0] - q[0], n[1] - q[1]) / e); return Array.from({ length: k || 1 }, (_, j) => [q[0] + (n[0] - q[0]) * j / (k || 1), q[1] + (n[1] - q[1]) * j / (k || 1)]); });
const soft = (a) => a.flatMap((q, i) => { const n = a[(i + 1) % a.length]; return [[q[0] * .75 + n[0] * .25, q[1] * .75 + n[1] * .25], [q[0] * .25 + n[0] * .75, q[1] * .25 + n[1] * .75]]; });
LM.loop = (pts) => {
  if (!pts || pts.length < 4) return null; const o = pts[0], kx = Math.cos(o[1] * D) * 69.172, ky = 69.055; let p = [], len = 0; pts.forEach((q, i) => { if (i) len += Math.hypot((q[0] - pts[i - 1][0]) * kx, (q[1] - pts[i - 1][1]) * ky); });
  for (const q of pts) { const x = [(q[0] - o[0]) * kx, (q[1] - o[1]) * ky], l = p[p.length - 1]; if (!l || Math.hypot(x[0] - l[0], x[1] - l[1]) > len / 420) p.push(x); } while (p.length > 3 && Math.hypot(p[0][0] - p[p.length - 1][0], p[0][1] - p[p.length - 1][1]) < len / 160) p.pop(); if (p.length < 4) return null;
  p = untie(p); const s = Math.sqrt(Math.abs(area(p))); if (p.length < 3 || !(s > len * .06) || s * s < .004) return null; p = untie(soft(soft(step(spare(p, s * .018), s * .16)))); p = untie(spare(p, s * .0035)); if (p.length > 120) p = untie(spare(p, s * .01));
  const back = (l) => l.map((q) => [+(o[0] + q[0] / kx).toFixed(6), +(o[1] + q[1] / ky).toFixed(6)]); let r = back(p); if (knot(r)) r = back(hull(p)); return r.length < 3 ? null : r;
};
LM.loop.knot = knot;
})();
/* Accounts, messages and saving. Same accounts and same records as landmatchusa.com.
   Nothing is written before the person signs in and presses the button. */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const BASE = 'https://dtrneunnejtkykmnkbhf.supabase.co', KEY = 'sb_publishable_Ii8v7k7N8uohqbDw80m8mw_1APFI622', SITE = 'https://landmatchusa.com', FN = '/lm/', STORE = 'lm2-auth';
const esc = LM.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), tidy = (s) => String(s || '').trim().replace(/\s+/g, ' '), https = (u) => /^https:\/\//.test(u || '') ? u : '', nil = (v) => (v == null || v === '' || !isFinite(+v) ? null : +v), coarse = () => matchMedia('(pointer: coarse)').matches;
const svg = (d, w = 18, s = 2) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, X = svg('<path d="M6 6l12 12M18 6L6 18"/>');
const e164 = LM.e164 = (v) => { let t = String(v || '').replace(/\D/g, ''); if (t.length === 11 && t[0] === '1') t = t.slice(1); return /^[2-9]\d{2}[2-9]\d{6}$/.test(t) ? '+1' + t : null; }, nice = (p) => { const t = e164(p); return t ? '(' + t.slice(2, 5) + ') ' + t.slice(5, 8) + '-' + t.slice(8) : String(p || ''); };
const TYPES = LM.TYPES = ['Land investor', 'Mobile home investor', 'Builder', 'Developer', 'Individual buyer (personal use)', 'Realtor (looking for land for clients)'];
const full = (c) => /(county|parish|borough)$/i.test(c) ? c : c + ' County', bare = (c) => String(c || '').replace(/\s+county$/i, '').trim();
const saved = () => { try { return !!localStorage.getItem(STORE); } catch (e) { return false; } };

const subs = []; let lib = null, told = 0;
const A = LM.acct = {
  me: null, prof: null, unread: 0,
  on(f) { subs.push(f); }, emit() { subs.forEach((f) => { try { f(); } catch (e) { console.warn(e); } }); },
  /* the library is only fetched when an account is needed */
  load() {
    return lib || (lib = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'assets/supabase.js?v=4ec3b7e8'; s.onerror = () => { lib = null; s.remove(); no(new Error('Could not connect. Check your internet and try again.')); };
      s.onload = () => { const c = A.sb = window.supabase.createClient(BASE, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: STORE } }); c.auth.onAuthStateChange((ev) => { if (ev === 'SIGNED_OUT' && A.me) { A.me = A.prof = null; A.unread = 0; A.emit(); } }); ok(c); }; document.head.append(s);
    }));
  },
  async session() { const c = await A.load(), s = (await c.auth.getSession()).data.session || null; LM.tok = s ? s.access_token : ''; return s; },
  async sync() {
    const s = await A.session(), u = s && s.user; if (!u) { A.me = A.prof = null; A.unread = 0; A.emit(); return null; }
    const m = u.user_metadata || {}, r = await A.sb.from('profiles').select('id,name,full_name,company,buyer_type,phone,public_phone,role,plan,wholesaler_plan,gift_premium_until,logo_url,avatar_url,slug,bb_show_phone,markets').eq('id', u.id).maybeSingle();
    if (!A.me || A.me.id !== u.id) A.soon(); A.me = { id: u.id, email: u.email || '', meta: m }; A.prof = r.data || {}; const p = A.prof, fix = {};
    if (r.data && !p.buyer_type && TYPES.includes(m.buyer_type)) fix.buyer_type = m.buyer_type; if (r.data && !p.role && ['buyer', 'wholesaler', 'both'].includes(m.role)) fix.role = m.role; if (Object.keys(fix).length) { const q = await A.sb.from('profiles').update(fix).eq('id', u.id); if (!q.error) Object.assign(p, fix); }
    A.emit(); A.count(); return A.me;
  },
  boot() { if (saved() || /access_token=|[?&]code=/.test(location.hash + location.search)) A.sync().catch(() => {}); },
  async count() { try { const r = await A.sb.from('notifications').select('id,link').eq('kind', 'message').is('read_at', null).limit(200); A.notes = r.data || []; } catch (e) { A.notes = []; } A.unread = A.notes.length; A.emit(); },
  async out() { try { await (await A.load()).auth.signOut({ scope: 'local' }); } catch (e) {} A.me = A.prof = null; LM.tok = ''; A.unread = 0; A.emit(); A.soon(); },
  name() { const p = A.prof || {}; return tidy(p.company) || tidy(p.name || p.full_name) || (A.me && A.me.email.split('@')[0]) || ''; },
  first() { const p = A.prof || {}; return tidy(p.name || p.full_name).split(' ')[0] || A.name(); },
  img() { const p = A.prof || {}; return https(p.logo_url) || https(p.avatar_url); },
  /* plan limits, the same the database enforces */
  lim() { const p = A.prof || {}, pro = ['premium', 'elite'].includes(p.plan) || p.gift_premium_until && new Date(p.gift_premium_until) > new Date(), w = p.wholesaler_plan; return { pro, wpro: w === 'pro' || w === 'elite', boxes: pro ? 5 : 1, boxR: pro ? 5 : 2, areas: { pro: 5, elite: 8 }[w] || 1, areaR: w === 'pro' || w === 'elite' ? 3 : 1.5, send: w === 'pro' || w === 'elite' ? Infinity : 3 }; },
  async call(fn, body, anon) { const s = anon ? null : await A.session(), r = await fetch(FN + fn, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(s ? { Authorization: 'Bearer ' + s.access_token } : {}) }, body: JSON.stringify(body || {}) }); let data = {}; try { data = await r.json(); } catch (e) {} return { status: r.status, ok: r.ok, data }; },
  notify() { if (Date.now() - told < 15e3) return; told = Date.now(); setTimeout(() => A.call('notify-now', {}).catch(() => {}), 1200); },
  why(e) { const m = String(e && (e.message || e.error_description) || e || ''); if (/LM_WH_CHAT_LIMIT_REACHED/.test(m)) return 'You’ve used your 3 free buyer chats this month. Replies in chats you already have stay unlimited.'; if (/confirm your email/i.test(m)) return 'Confirm your email first. Your work is kept.'; if (/BB_LIMIT|AREA_LIMIT|AREA_SHAPE|LM_LIMIT/.test(m)) return m.replace(/^.*?(?:BB_LIMIT|AREA_LIMIT|AREA_SHAPE|LM_LIMIT):\s*/, '').replace(/ Upgrade[^.]*at landmatchusa\S*/i, ''); if (/AREA_INVALID/.test(m)) return 'That shape didn’t work. Go back to the map and draw it again in one loop.'; if (/failed to fetch|networkerror|load failed|timeout/i.test(m)) return 'The connection dropped. Check your internet and try again.'; if (/JWT|not authenticated|42501|row-level security/i.test(m + (e && e.code || ''))) return 'Your session ended. Log in again, your work is kept.'; return m || 'Something went wrong. Please try again.'; },

  /* ---- one small window for accounts and confirmations ---- */
  box(html, label) {
    let e = A.el; if (!e) { e = A.el = document.createElement('div'); e.className = 'lm mg ac'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); document.body.append(e); addEventListener('keydown', (k) => { if (k.key === 'Escape' && e.classList.contains('on')) { k.stopImmediatePropagation(); A.shut(false); } }, true); e.addEventListener('mousedown', (ev) => { if (ev.target === e) A.shut(false); }); e.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (b) { const [k, v] = b.dataset.c.split(':'); if (k === 'x') A.shut(false); else if (A.act[k]) A.act[k](v, b); } }); e.addEventListener('submit', (ev) => { ev.preventDefault(); if (A.sub) A.sub(); else A.submit(); }); }
    e.innerHTML = `<section>${html}</section>`; e.setAttribute('aria-label', label); if (!e.classList.contains('on')) { A.last = document.activeElement; e.classList.add('on'); LM.still(true); LM.push({ fx: 1 }); A.pushed = true; } return e;
  },
  /* the phone's back button closes only this window; what is under it stays open */
  shut(v, popped) {
    const e = A.el; if (!e || !e.classList.contains('on')) return Promise.resolve(); e.classList.remove('on'); clearInterval(A.poll); LM.still(false); const f = A.done; A.done = null; if (A.last && A.last.isConnected && A.last.focus) A.last.focus({ preventScroll: true });
    return new Promise((ok) => { const end = () => { ok(); if (f) f(v); }; if (A.pushed && !popped) { A.pushed = false; A.eat = end; if (!LM.back()) { A.eat = null; return end(); } setTimeout(() => { if (A.eat === end) { A.eat = null; end(); } }, 900); } else { A.pushed = false; end(); } });
  },
  act: {},

  /* resolves true once the person is signed in, false if they close the window */
  async need(o = {}) {
    if (!A.me && saved()) { try { await A.sync(); } catch (e) {} } if (A.me) { let s = null; try { s = await A.session(); } catch (e) { s = 1; } if (s) return true; A.me = null; A.emit(); o = { ...o, mode: 'login', why: 'Your session ended. Log in again to continue, nothing is lost.' }; } A.load().catch(() => {});
    return new Promise((ok) => { A.done = ok; A.o = { mode: 'signup', role: '', pre: {}, ...o }; A.f = { ...A.o.pre }; A.form(); });
  },
  form() {
    A.sub = null;
    const o = A.o, up = o.mode === 'signup', f = A.f, role = f.role || o.role, IN = (n, l, t, ph, ac, x = '') => `<label class="fx-in"><span>${l}</span><input name="${n}" type="${t}" placeholder="${ph}" autocomplete="${ac}" value="${esc(f[n] || '')}" ${x}></label>`;
    const el = A.box(`<header class="ac-h">${LM.logo(24)}<button class="lm-ic" data-c="x" aria-label="Close" type="button">${X}</button></header><div class="ac-b"><div class="ac-t" role="tablist"><button type="button" role="tab" aria-selected="${up}" data-c="mode:signup">Create account</button><button type="button" role="tab" aria-selected="${!up}" data-c="mode:login">Log in</button></div><h1>${up ? 'Create your free account' : 'Welcome back'}</h1><p class="sub">${esc(o.why || (up ? 'One account for buying and selling land. No card needed.' : 'Use the same email and password as on LandMatch.'))}</p><form novalidate>${up ? `<div class="fx-in"><span>I’m a</span><div class="ac-r"><button type="button" role="checkbox" data-c="role:buyer" aria-checked="${role === 'buyer' || role === 'both'}">Land buyer</button><button type="button" role="checkbox" data-c="role:wholesaler" aria-checked="${role === 'wholesaler' || role === 'both'}">Wholesaler</button></div></div><label class="fx-in ac-bt"${role === 'buyer' || role === 'both' ? '' : ' hidden'}><span>What kind of buyer?</span><select name="type"><option value="">Select</option>${TYPES.map((t) => `<option${f.type === t ? ' selected' : ''}>${t}</option>`).join('')}</select></label><div class="fx-row">${IN('first', 'First name', 'text', '', 'given-name')}${IN('last', 'Last name', 'text', '', 'family-name')}</div><div class="fx-row">${IN('phone', 'Phone', 'tel', '(704) 555-0123', 'tel-national')}${IN('company', 'Company <em>Optional</em>', 'text', 'Your LLC', 'organization', 'maxlength="120"')}</div>` : ''}${IN('email', 'Email', 'email', 'you@company.com', 'email', 'inputmode="email" autocapitalize="off" spellcheck="false"')}<label class="fx-in ac-pw"><span>Password</span><div><input name="pw" type="password" placeholder="${up ? 'At least 8 characters' : ''}" autocomplete="${up ? 'new-password' : 'current-password'}"><button type="button" data-c="eye" aria-label="Show password">Show</button></div></label>${up ? `<label class="ac-ck"><input type="checkbox" name="sms"${f.sms ? ' checked' : ''}><span><b>Optional.</b> I agree to receive text messages (SMS) and emails from LandMatch USA about my account, buyer inquiries and updates. Consent is not a condition of purchase. Message frequency varies. Message &amp; data rates may apply. Reply STOP to opt out, HELP for help. See our <a href="${SITE}/terms" target="_blank" rel="noopener">Terms</a> and <a href="${SITE}/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>` : `<button type="button" class="lm-link ac-fg" data-c="forgot">Forgot password?</button>`}<p class="ac-m" role="alert"></p><button class="lm-btn lm-red" type="submit">${up ? 'Create account' : 'Log in'}</button></form>${up ? `<p class="ac-l">By signing up, you agree that your phone number may be shown to Pro members so they can contact you about possible off-market land deals and opportunities. See our <a href="${SITE}/terms" target="_blank" rel="noopener">Terms</a> and <a href="${SITE}/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</p>` : ''}</div>`, up ? 'Create your account' : 'Log in');
    const p = el.querySelector('[name=phone]'); if (p) p.addEventListener('blur', () => { p.value = nice(p.value); }); A.role = role; if (!coarse()) { const i = [...el.querySelectorAll('form input:not([type=checkbox])')].find((q) => !q.value); if (i) i.focus(); }
  },
  keep() { const f = A.f; A.el.querySelectorAll('form [name]').forEach((i) => { if (i.name !== 'pw') f[i.name] = i.type === 'checkbox' ? i.checked : i.value; }); f.role = A.role; },
  say(t, ok) { const m = A.el.querySelector('.ac-m'); if (m) { m.innerHTML = t; m.className = 'ac-m' + (ok ? ' ok' : ''); if (t) m.scrollIntoView({ block: 'nearest' }); } },
  async submit() {
    const q = (n) => A.el.querySelector('form [name=' + n + ']'); if (!q('email') || A.busy) return; A.keep(); const f = A.f, up = A.o.mode === 'signup', em = tidy(f.email), pw = q('pw').value, bad = (n, t) => { A.say(esc(t)); if (n && q(n)) { q(n).setAttribute('aria-invalid', 'true'); q(n).focus(); } }; A.el.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
    if (up) { if (!A.role) return bad('', 'Choose land buyer, wholesaler or both.'); if (A.role !== 'wholesaler' && !f.type) return bad('type', 'Choose what kind of buyer you are.'); if (!tidy(f.first)) return bad('first', 'Add your first name.'); if (!tidy(f.last)) return bad('last', 'Add your last name.'); if (!e164(f.phone)) return bad('phone', 'Add a valid US phone number, like (704) 555-0123.'); }
    if (!/^\S+@\S+\.\S+$/.test(em)) return bad('email', 'Add a valid email.'); if (pw.length < 8) return bad('pw', 'The password needs at least 8 characters.');
    const b = A.el.querySelector('form [type=submit]'), t = b.textContent; A.busy = true; b.disabled = true; b.textContent = up ? 'Creating your account…' : 'Logging in…'; A.say('');
    try {
      const c = await A.load(); let r; if (!up) r = await c.auth.signInWithPassword({ email: em, password: pw });
      else { const n = tidy(f.first) + ' ' + tidy(f.last), u = new URLSearchParams(location.search), src = {}; ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].forEach((k) => { if (u.get(k)) src[k] = u.get(k).slice(0, 120); }); const at = { utm_source: 'landmatch-v2', ...src, landing_page: '/v2', t: Date.now() }; r = await c.auth.signUp({ email: em, password: pw, options: { data: { role: A.role, full_name: n, name: n, first_name: tidy(f.first), last_name: tidy(f.last), phone: e164(f.phone), ...(A.role !== 'wholesaler' ? { buyer_type: f.type } : {}), sms_consent: !!f.sms, ...(f.sms ? { sms_consent_at: new Date().toISOString() } : {}), ...(tidy(f.company) ? { company: tidy(f.company).slice(0, 120) } : {}), attribution: { v: 1, first: at, last: at } }, emailRedirectTo: SITE + '/welcome' } }); }
      if (r.error) throw r.error; if (up && r.data.user && Array.isArray(r.data.user.identities) && !r.data.user.identities.length) { A.say('This email already has an account. <button type="button" class="lm-link" data-c="mode:login">Log in instead</button>'); return; }
      if (up && !r.data.session) { A.o.mode = 'login'; A.form(); A.say('Check your email. We sent a link to <b>' + esc(em) + '</b>. Open it, then log in here.', true); return; }
      await A.sync(); if (up) setTimeout(() => A.proofMail().catch(() => {}), 1500); A.shut(true);
    } catch (e) { const m = String(e.message || ''); A.say(esc(/invalid login/i.test(m) ? 'That email and password don’t match. Try again or reset your password.' : /already registered/i.test(m) ? 'This email already has an account. Log in instead.' : /rate limit|only request/i.test(m) ? 'Too many tries. Wait a minute and try again.' : A.why(e))); } finally { A.busy = false; if (b.isConnected) { b.disabled = false; b.textContent = t; } }
  },

  /* ---- email confirmation: the database asks for it before messages, deals and areas ---- */
  async proven() { try { const r = await A.sb.rpc('lm_email_verified'); return r.error ? true : r.data === true; } catch (e) { return true; } },
  async proofMail() { const r = await A.call('email-verify', { a: 'send', back: '/' }); if (r.ok && r.data.ok) return true; throw new Error(r.status === 429 ? 'We just sent it. Wait a minute before asking again.' : 'Could not send the email. Try again in a minute.'); },
  async gate(what) { if (await A.proven()) return true; A.proofMail().catch(() => {}); return A.confirm(what); },
  confirm(what) {
    return new Promise((ok) => {
      A.done = ok; A.box(`<header class="ac-h">${LM.logo(24)}<button class="lm-ic" data-c="x" aria-label="Close" type="button">${X}</button></header><div class="ac-b ac-e"><span class="fx-ok">${svg('<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7.500L12 13.500l8.500-6"/>', 30, 1.9)}</span><h1>Confirm your email</h1><p class="sub">We sent a link to <b>${esc(A.me.email)}</b>. Open it to ${esc(what || 'continue')}. This page notices by itself and carries on.</p><p class="ac-m" role="alert"></p><button class="lm-btn lm-red" type="button" data-c="sure">I confirmed it</button><button class="lm-btn lm-ghost" type="button" data-c="again">Send it again</button></div>`, 'Confirm your email');
      const look = async () => { if (await A.proven()) { clearInterval(A.poll); A.shut(true); return true; } return false; }; clearInterval(A.poll); A.poll = setInterval(look, 4000); A.act.sure = async () => { if (!(await look())) A.say('Not confirmed yet. Check your spam folder too.'); }; A.act.again = async (v, b) => { b.disabled = true; try { await A.proofMail(); A.say('Sent. It can take a minute to arrive.', true); } catch (e) { A.say(esc(e.message)); } setTimeout(() => { b.disabled = false; }, 2e4); };
    });
  },

  /* ---- messages ---- */
  async thread(peer) { const c = A.sb, me = A.me.id; let r = await c.from('conversations').select('id').eq('buyer_id', peer).eq('seller_id', me).maybeSingle(); if (!r.data) r = await c.from('conversations').select('id').eq('buyer_id', me).eq('seller_id', peer).maybeSingle(); if (r.data) return r.data.id; r = await c.from('conversations').insert({ buyer_id: peer, seller_id: me }).select('id').single(); if (r.error) throw r.error; return r.data.id; },
  async send(peer, body) { if (!peer) throw new Error('This person can’t get messages yet. Reload the page and try again.'); if (peer === A.me.id) throw new Error('This is your own listing.'); const id = await A.thread(peer); await A.reply(id, body); return id; },
  async reply(id, body) { const r = await A.sb.from('messages').insert({ conversation_id: id, body: String(body).slice(0, 4000) }).select('id,conversation_id,sender_id,body,created_at').single(); if (r.error) throw r.error; A.notify(); return r.data; },

  /* ---- photos ---- */
  async shrink(file, max = 2200) { if (file.size > 2e8) throw new Error('Each photo must be under 200 MB.'); try { const b = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, max / Math.max(b.width, b.height)); if (k === 1 && file.size <= 15e5 && /^image\/(jpeg|png|webp)$/.test(file.type)) return file; const c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); const o = await new Promise((r) => c.toBlob(r, 'image/jpeg', .86)); return o ? new File([o], 'photo.jpg', { type: 'image/jpeg' }) : file; } catch (e) { return file; } },
  async upload(file, dir, max) { const f = await A.shrink(file, max); if (!/^image\/(jpeg|png|webp)$/.test(f.type)) throw new Error('Use JPG, PNG or WebP photos.'); if (f.size > 5e7) throw new Error('Each photo must be under 50 MB.'); const p = A.me.id + '/' + dir + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2)) + '.' + { 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg' }[f.type], b = A.sb.storage.from('deal-photos'), r = await b.upload(p, f, { contentType: f.type, upsert: false }); if (r.error) throw r.error; return b.getPublicUrl(p).data.publicUrl; },
  async photo(src) { if (!src) return; const f = src instanceof Blob ? src : await (await fetch(src)).blob(), k = A.prof.logo_url && !A.prof.avatar_url ? 'logo_url' : 'avatar_url', u = await A.upload(new File([f], 'me', { type: f.type }), 'profile/avatar-', 900); await A.profile({ [k]: u }); },
  async profile(o) { const r = await A.sb.from('profiles').update(o).eq('id', A.me.id); if (r.error) throw r.error; Object.assign(A.prof, o); A.emit(); },

  /* ---- a place on the map: county with its state, and the ZIPs around it ---- */
  async place(lng, lat, mi, n, ring) { const c = LM.countyAt(lng, lat), l = ring ? await LM.zips(ring) : []; if (l.length) return { county: c ? full(c.c) : null, state: c ? c.s : null, zips: l.slice(0, n).map((q) => q.z) }; const x = await LM.index(), z = []; if (x) for (const q of x.zips) { const dy = (q[2] - lat) * 69, dx = (q[3] - lng) * 69 * Math.cos(lat * Math.PI / 180), d = Math.hypot(dx, dy); if (d < 9) z.push([d, q[0]]); } z.sort((a, b) => a[0] - b[0]); return { county: c ? full(c.c) : null, state: c ? c.s : null, zips: z.filter((q, i) => !i || q[0] <= mi + 1.2).slice(0, n).map((q) => q[1]) }; },

  /* ---- a buy box: the same record the current site writes ---- */
  async mine() { const r = await A.sb.from('buy_boxes').select('*').eq('owner', A.me.id).order('created_at'); if (r.error) throw r.error; return r.data || []; },
  async saveBox(b, old) {
    const prev = b.fresh ? null : old, t = LM.read(b.text), t0 = prev && LM.read(prev.was || ''), none = (v) => v == null || v === '' || Array.isArray(v) && !v.length, m = b.mid, z0 = prev && (prev.zones || [])[0], c0 = z0 && z0.crit || {}, off = c0.terms && c0.terms.off_market_only, same = b.keep && z0, pl = same ? { county: z0.county || null, state: z0.state || null, zips: z0.zips || [] } : await A.place(m[0], m[1], b.mode === 'r' ? b.r : 1, 6, b.ring), held = (v, v0, c) => (none(v) && prev && none(v0) && !none(c) ? c : v), k0 = c0.terms || {}, fund = t.pay.length === 2 ? 'either' : t.pay[0] === 'Cash' ? 'cash' : t.pay[0] === 'Financing' ? 'financing' : null, text = b.text.trim();
    if (prev) { t.a = held(t.a, t0.a, c0.min_acres); t.b = held(t.b, t0.b, c0.max_acres); if (none(t.price) && none(t0.price) && !none(c0.max_price)) { t.price = c0.max_price; t.unit = c0.price_unit; } t.utils = held(t.utils, t0.utils, c0.utilities); t.types = held(t.types, t0.types, c0.types); t.close = held(t.close, t0.close, k0.close_days); t.emd = held(t.emd, t0.emd, k0.emd); }
    const fund2 = fund || (prev && !t0.pay.length ? k0.funding : null), crit = { ...c0, min_acres: t.a, max_acres: t.b, max_price: t.price, price_unit: t.unit === 'acre' ? 'acre' : 'lot', max_price_unpaved: c0.max_price_unpaved ?? null, avoid: Array.isArray(c0.avoid) ? c0.avoid : [], avoid_other: c0.avoid_other || null, terms: t.emd || t.close || fund2 || off ? { emd: t.emd || null, close_days: t.close || null, funding: fund2 || 'either', off_market_only: !!off } : null, lots_wanted: c0.lots_wanted > 0 ? c0.lots_wanted : null, utilities: t.utils.slice(0, 3), zoning: c0.zoning || null, notes: c0.notes || null, writeup: text || null, types: t.types.slice(0, 5) };
    pl.zips = [...new Set([...t.zips, ...pl.zips])].slice(0, same ? 14 : 8);
    const zone = same ? { ...z0, ...pl, crit } : { lat: +m[1].toFixed(5), lng: +m[0].toFixed(5), radius_mi: b.mode === 'r' ? +b.r.toFixed(2) : +Math.min(5, Math.max(.05, Math.sqrt(b.sq / Math.PI))).toFixed(3), ...(b.mode === 'd' ? { polygon: { type: 'Polygon', coordinates: [[...b.poly, b.poly[0]].map((q) => [+q[0].toFixed(6), +q[1].toFixed(6)])] }, shape: 'polygon' } : {}), ...pl, crit }, area = pl.county ? pl.county + (pl.state ? ', ' + pl.state : '') : null;
    const row = { target_area: area, min_acres: t.a, max_acres: t.b, max_price: t.price, price_unit: crit.price_unit, lots_wanted: crit.lots_wanted, utilities: crit.utilities, zoning: prev ? prev.zoning : null, notes: prev ? prev.notes : null, writeup: text || null, zones: [zone], approved: true, ...(old ? { zone_ideal_deals: null } : { is_public: true, ideal_deals: null }) };
    const p = A.prof, fix = {}; if (b.type && b.type !== p.buyer_type) fix.buyer_type = b.type; if (b.name && !tidy(p.company) && b.name !== tidy(p.name)) fix.company = tidy(b.name).slice(0, 120); if (area && !(p.markets || []).length) fix.markets = [area]; if (p.role === 'wholesaler') fix.role = 'both'; else if (!p.role) fix.role = 'buyer'; if (Object.keys(fix).length) await A.profile(fix); if (b.photo && /^(data|blob):/.test(b.photo)) await A.photo(b.photo);
    const r = old ? await A.sb.from('buy_boxes').update(row).eq('id', old.id).eq('owner', A.me.id).select().maybeSingle() : await A.sb.from('buy_boxes').insert(row).select().maybeSingle(); if (r.error) throw r.error; if (!old && r.data) A.call('buybox-live', { id: r.data.id }).catch(() => {}); return r.data || { ...row, id: old && old.id };
  },

  /* ---- a deal on the map ---- */
  async saveDeal(d, onStep) {
    const files = d.photos.slice(0, 10), urls = []; let n = 0; const todo = files.filter((q) => q.file).length; for (const q of files) { if (q.file) { onStep && onStep('Uploading photo ' + ++n + ' of ' + todo + '…'); q.url = await A.upload(q.file, 'listings/'); q.file = null; } if (https(q.url)) urls.push(q.url); } onStep && onStep('Publishing…');
    const row = { county: bare(d.co), state: d.st, acres: nil(d.ac), price: nil(d.price), asking_price: nil(d.price), description: LM.short(d.desc, 600) || null, apn: tidy(d.apn).slice(0, 80) || null, approx_lat: d.at[1], approx_lng: d.at[0], zoning: tidy(d.zon).slice(0, 80) || null, road_access: d.road || null, water: d.water || null, sewer: d.sewer || null, power: d.power || null, flood_zone: d.flood || null, terms: d.pay.length ? d.pay.slice() : null, close_days: nil(d.close), emd: nil(d.emd), dd_days: nil(d.dd), deal_structure: d.how || null, own_words: d.words.trim() || null, photo_url: urls[0] || null, photos: urls };
    if (/^https:\/\//.test(tidy(d.url))) row.property_url = tidy(d.url).slice(0, 500); if (!d.id) row.status = 'available'; if (!urls.length && !d.id) { delete row.photo_url; delete row.photos; } const c = A.sb.from('wholesaler_listings'), r = d.id ? await c.update(row).eq('id', d.id).select('id') : await c.insert(row).select('id'); if (r.error) throw r.error; const id = d.id || (Array.isArray(r.data) ? r.data[0] && r.data[0].id : r.data && r.data.id);
    if (!d.id) A.notify(); if (id && row.apn && (!d.id || d.apn0 !== row.apn)) A.call('deal-parcel', { id, changed: !!d.id }).catch(() => {}); if (d.id) LM.dealGone(d.id); return id;
  },
  async deal(id) { const r = await A.sb.from('wholesaler_listings').select('*').eq('id', id).eq('owner', A.me.id).maybeSingle(); if (r.error) throw r.error; return r.data; },

  /* ---- a wholesaler's map ---- */
  async area() { const r = await A.sb.from('wholesaler_areas').select('*').eq('owner', A.me.id).maybeSingle(); if (r.error) throw r.error; return r.data; },
  async saveArea(t) {
    const zones = []; for (const z of t.zs) { const m = z.mid, r = z.mode === 'r' ? z.r : Math.max(.5, Math.sqrt(z.sq / Math.PI)), p = z.keep && z.keep.county ? { county: z.keep.county, state: z.keep.state || null, zips: (z.keep.zips || []).slice(0, 8) } : await A.place(m[0], m[1], r, 8, z.ring), txt = t.text.trim(); zones.push({ lat: +m[1].toFixed(5), lng: +m[0].toFixed(5), radius_mi: z.mode === 'r' ? +z.r.toFixed(2) : +Math.min(5, Math.max(.05, Math.sqrt(z.sq / Math.PI))).toFixed(3), ...(z.mode === 'd' ? { polygon: { type: 'Polygon', coordinates: [[...z.poly, z.poly[0]].map((q) => [+q[0].toFixed(6), +q[1].toFixed(6)])] }, shape: 'polygon' } : {}), ...p, ...(txt ? { note: txt.slice(0, 600) } : {}), ...(z.ch.length ? { channels: z.ch.slice(0, 5) } : {}), ...(z.ty.length ? { types: z.ty.slice(0, 5) } : {}), ...(t.years ? { years: t.years } : {}), ...(t.close.length ? { close: t.close.slice(0, 2) } : {}) }); }
    const r = await A.sb.from('wholesaler_areas').upsert({ owner: A.me.id, zones, note: null, is_public: t.row ? t.row.is_public !== false : true, years_bucket: t.years || null, close_methods: t.close.slice(0, 2), about_text: t.text.trim().slice(0, 2000) || null }, { onConflict: 'owner' }).select().single(); if (r.error) throw r.error;
    const p = A.prof, fix = {}; if (tidy(t.company) && tidy(t.company) !== tidy(p.company)) fix.company = tidy(t.company).slice(0, 120); if (!!t.phone !== !!p.bb_show_phone) fix.bb_show_phone = !!t.phone; if (p.role === 'buyer') fix.role = 'both'; else if (!p.role) fix.role = 'wholesaler'; if (Object.keys(fix).length) { try { await A.profile(fix); } catch (e) {} } if (t.photo && /^(data|blob):/.test(t.photo)) { try { await A.photo(t.photo); } catch (e) {} } return r.data;
  },

  /* ---- a parcel by its number: for members, as on the current site ---- */
  async apn(apn, co, st) { const r = await A.call('geocode-apn', { mode: 'map', apn: tidy(apn), county: bare(co), state: st }); if (r.status === 200 && isFinite(+r.data.lat) && +r.data.lat) return { lng: +r.data.lng, lat: +r.data.lat, acres: +r.data.acres > 0 ? +(+r.data.acres).toFixed(2) : 0 }; if (r.status === 404 || r.status === 200) throw new Error('No parcel with that APN in ' + full(bare(co)) + ', ' + st + '. Check the number and the county.'); if (r.status === 429) throw new Error('You’ve reached the APN search limit. Try again in an hour.'); if (r.status === 401) throw new Error('Log in to search by APN.'); throw new Error('The APN search is not answering right now. Try again in a minute.'); },
  /* show what was just published */
  soon() { clearTimeout(A.ft); A.ft = setTimeout(async () => { while (LM.map && LM.map.film) await new Promise((r) => setTimeout(r, 500)); A.fresh(); }, 2200); },
  async fresh() { clearTimeout(A.ft); try { if (A.me) await A.session(); const l = await LM.live(); LM.geo = { ...LM.geo, ...l }; LM.main && LM.main.data(LM.geo); if (LM.map && LM.map.ready) LM.map.load(LM.geo); } catch (e) {} }
};
addEventListener('popstate', (e) => { if (A.eat) { const f = A.eat; A.eat = null; e.stopImmediatePropagation(); LM.pop(); setTimeout(f, 0); } else if (A.pushed) { e.stopImmediatePropagation(); LM.pop(); A.shut(false, true); } });
A.act.mode = (v) => { A.keep(); A.o.mode = v; A.form(); }; A.act.role = (v, b) => { const on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); const c = [...A.el.querySelectorAll('.ac-r button')].map((q) => q.getAttribute('aria-checked') === 'true'); A.role = c[0] && c[1] ? 'both' : c[0] ? 'buyer' : c[1] ? 'wholesaler' : ''; A.el.querySelector('.ac-bt').hidden = !c[0]; };
A.act.eye = (v, b) => { const i = b.previousElementSibling, s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.textContent = s ? 'Hide' : 'Show'; b.setAttribute('aria-label', s ? 'Hide password' : 'Show password'); };
A.act.forgot = async (v, b) => { A.keep(); const em = tidy(A.f.email); if (!/^\S+@\S+\.\S+$/.test(em)) { A.say('Write your email above first, then press it again.'); A.el.querySelector('[name=email]').focus(); return; } b.disabled = true; try { const r = await (await A.load()).auth.resetPasswordForEmail(em, { redirectTo: SITE + '/reset-password.html' }); if (r.error) throw r.error; A.say('If <b>' + esc(em) + '</b> has an account, a link to set a new password is on its way.', true); } catch (e) { A.say(esc(/rate|seconds/i.test(e.message || '') ? 'Wait a minute before asking for another email.' : A.why(e))); } b.disabled = false; };
LM.toast = (t) => { let e = document.querySelector('.lm-toast'); if (!e) { e = document.createElement('div'); e.className = 'lm lm-toast'; e.setAttribute('role', 'status'); document.body.append(e); } e.textContent = t; e.classList.add('on'); clearTimeout(LM.tt); LM.tt = setTimeout(() => e.classList.remove('on'), 3600); };
LM.short = (s, n) => { s = String(s || '').trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'; };

/* the page underneath stays still while any window is open */
let open = 0; LM.still = (on) => { open = Math.max(0, open + (on ? 1 : -1)); document.documentElement.classList.toggle('fx-lock', open > 0); const p = document.getElementById('page'); if (p) p.inert = open > 0; };
})();
/* The questionnaires of LandMatch, same questions and same rules as the current site:
   post a buy box (area, your words, review) and send a deal (details, buyers, terms).
   Posting a deal and the wholesaler's map are in sell.js. */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), pl = (n, a, b) => n + ' ' + (n === 1 ? a : b || a + 's'), R = Math.PI / 180;
const miles = (a, b, c, d) => { const x = Math.sin((c - a) * R / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin((d - b) * R / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(x)); };
const bare0 = (c) => String(c || '').replace(/\s+county$/i, '').trim(), bare = (c) => String(c || '').replace(/\s+(county|parish|borough|census area|municipality)$/i, '').trim().toLowerCase(), full = (c) => /(county|parish|borough)$/i.test(c) ? c : c + ' County';
const inRing = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const ico = (d, w = 18, s = 2) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = { x: ico('<path d="M6 6l12 12M18 6L6 18"/>'), go: ico('<path d="M5 12h14M13 6l6 6-6 6"/>', 18, 2.2), back: ico('<path d="M19 12H5M11 6l-6 6 6 6"/>', 18, 2.2), ok: ico('<path d="M5 12.500l4.500 4.500L19 7.500"/>', 16, 2.8), find: ico('<circle cx="11" cy="11" r="6.500"/><path d="M20 20l-4.200-4.200"/>', 19), pin: ico('<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>', 17), draw: ico('<path d="M4 20l4-1L19 8l-3-3L5 16z"/>', 17), ring: ico('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/>', 17), undo: ico('<path d="M8 5L4 9l4 4M4 9h9a6 6 0 0 1 0 12h-2"/>', 17), plus: ico('<path d="M12 5v14M5 12h14"/>', 15, 2.6), pen: ico('<path d="M4 20l4-1L19 8l-3-3L5 16z"/>', 14, 2.2) };
LM.mark = (w = 30) => `<svg class="lm-mark" width="${w}" height="${Math.round(w * 1.36)}" viewBox="79 129 228 312" aria-hidden="true"><path d="M193,435 C170,395 85,330 85,243 A108,108 0 1 1 301,243 C301,330 216,395 193,435 Z" fill="#D5082B"/><polygon points="140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><circle cx="193" cy="260" r="31" fill="none" stroke="#FF8A84" stroke-width="6"/><circle cx="193" cy="260" r="11" fill="#FF8A84"/></svg>`;
LM.logo = (w) => `<span class="lm-logo">${LM.mark(w)}<b>Land<em>Match</em></b><small>USA</small></span>`;

const ST = 'Alabama AL,Alaska AK,Arizona AZ,Arkansas AR,California CA,Colorado CO,Connecticut CT,Delaware DE,Florida FL,Georgia GA,Hawaii HI,Idaho ID,Illinois IL,Indiana IN,Iowa IA,Kansas KS,Kentucky KY,Louisiana LA,Maine ME,Maryland MD,Massachusetts MA,Michigan MI,Minnesota MN,Mississippi MS,Missouri MO,Montana MT,Nebraska NE,Nevada NV,New Hampshire NH,New Jersey NJ,New Mexico NM,New York NY,North Carolina NC,North Dakota ND,Ohio OH,Oklahoma OK,Oregon OR,Pennsylvania PA,Rhode Island RI,South Carolina SC,South Dakota SD,Tennessee TN,Texas TX,Utah UT,Vermont VT,West Virginia WV,Virginia VA,Washington WA,Wisconsin WI,Wyoming WY'.split(','), ABB = new Set(ST.map((q) => q.slice(-2))), NAMES = ST.map((q) => [q.slice(0, -3).toLowerCase(), q.slice(-2)]);
/* reads a buy box written in plain words */
const n0 = (s) => { if (s == null) return null; s = String(s).replace(/[$,\s]/g, ''); const v = parseFloat(s); return isFinite(v) ? v * (/k$/i.test(s) ? 1e3 : 1) : null; };
/* "1/2 acre", "half an acre", ".25 acres" and "2 weeks" become plain numbers */
LM.plain = (t) => String(t || '').replace(/(^|[^\d.])\.(\d+)/g, '$10.$2').replace(/\b(\d+)\s+(\d)\/(\d)\s*(?=-?\s*(?:acres?|ac)\b)/gi, (m, a, b, c) => (+c ? +a + b / c : m) + ' ').replace(/\b(\d)\/(\d)\s*(?:of\s+)?(?:an?\s+)?-?(?=(?:acres?|ac)\b)/gi, (m, b, c) => (+c ? Math.round(b / c * 100) / 100 : m) + ' ').replace(/\bhalf(?:\s+an?)?[\s-]+(?=acres?\b)/gi, '0.5 ').replace(/\b(?:a\s+)?quarter(?:\s+(?:of\s+)?an?)?[\s-]+(?=acres?\b)/gi, '0.25 ').replace(/\b(\d|two|three|four|one)\s+weeks?\b/gi, (m, n) => ({ one: 1, two: 2, three: 3, four: 4 }[n.toLowerCase()] || +n) * 7 + ' days');
LM.read = (t) => {
  t = LM.plain(t); const o = { county: '', zips: [], a: null, b: null, price: null, unit: null, utils: [], pay: [], close: null, emd: null, types: [] }; let m, x;
  const N = '(\\$?\\s?(?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?\\s?k?)', em = new RegExp(N + '\\s*(?:dollars?\\s*)?(?:in\\s+|of\\s+|as\\s+)?(?:earnest(?: money)?|emd)\\b|\\b(?:earnest money|emd)\\s*(?:deposit)?\\s*(?:of|is|:|=)?\\s*' + N, 'i').exec(t); if (em) o.emd = n0(em[1] || em[2]); const rest = em ? t.replace(em[0], ' ') : t;
  if (m = /(\d+(?:\.\d+)?)\s*(?:acres?\s*|ac\s*)?(?:to|–|-)\s*(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b/i.exec(rest)) { o.a = +m[1]; o.b = +m[2]; } else if (m = /\b(?:at least|over|more than|min(?:imum)?(?: of)?)\s+(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b|\b(\d+(?:\.\d+)?)\s*\+\s*(?:acres?|ac)\b/i.exec(rest)) o.a = +(m[1] || m[2]); else if (m = /\b(?:up to|under|less than|max(?:imum)?(?: of)?)\s+(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b/i.exec(rest)) o.b = +m[1]; else if (m = /\b(\d+(?:\.\d+)?)\s*(?:acres?|ac)\b/i.exec(rest)) o.a = o.b = +m[1];
  if (m = /\$\s?\d[\d,]*(?:\.\d+)?\s?k?\b|\b\d+(?:\.\d+)?k\b/i.exec(rest) || /\b(?:under|below|less than|up to|max(?:imum)?(?: price)?(?: of)?|no more than|pay(?: up to)?|budget(?: of| is)?)\s+(\d{1,3}(?:,\d{3})+|\d{4,7})\b(?!\s*(?:acres?|ac\b|days?|miles?|lots?\b))/i.exec(rest)) o.price = n0(m[1] || m[0]);
  if (o.price != null) o.unit = /(?:per|an|\/)\s*acre/i.test(rest) ? 'acre' : /(?:per|a|\/)\s*lot/i.test(rest) ? 'lot' : null;
  for (x of [['Power', 'power|electric(?:ity)?'], ['Water', 'public water|water|wells?'], ['Sewer/septic', 'sewer|septic|perk']]) { const r = new RegExp('\\b(?:' + x[1] + ')\\b', 'ig'); while (m = r.exec(t)) if (!/\b(?:no|not|without|don.?t need|doesn.?t need)\b[^.;,!?]{0,30}$/i.test(t.slice(Math.max(0, m.index - 44), m.index))) { o.utils.push(x[0]); break; } }
  if (/\bcash\b/i.test(t)) o.pay.push('Cash'); if (/\b(?:financ\w*|loan|hard money)\b/i.test(t)) o.pay.push('Financing');
  if (m = /\bclos(?:e|ing)\s+(?:within|in)\s+(\d+)\s+days?/i.exec(t) || /\b(\d+)[-\s]days?\s+clos/i.exec(t)) o.close = +m[1];
  (t.match(/\b\d{5}\b/g) || []).forEach((z) => { const i = t.indexOf(z); if (!/\$\s?$/.test(t.slice(0, i)) && !/^\s*(?:k\b|dollars?|per|an? (?:acre|lot)|earnest|acres?)/i.test(t.slice(i + 5)) && !/(?:under|below|up to|max|pay|budget)\s*$/i.test(t.slice(Math.max(0, i - 14), i)) && !o.zips.includes(z)) o.zips.push(z); });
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
const TYPES = ['Land investor', 'Mobile home investor', 'Builder', 'Developer', 'Individual buyer (personal use)', 'Realtor (looking for land for clients)'], IDEAS = [['county', 'Where', 'I buy land in '], ['zips', 'ZIP codes', 'ZIP code '], ['size', 'Acreage', 'I want 1 to 5 acres. '], ['price', 'Max price', 'Up to $20,000 per lot. '], ['utils', 'Utilities', 'I need power and water. '], ['pay', 'Cash or financing', 'Cash buyer. '], ['close', 'Close time', 'I can close in 30 days. '], ['emd', 'Earnest money', '$1,000 earnest money. ']];
/* drafts from before could keep our empty brackets */
const unfill = (t) => String(t || '').replace(/ZIP codes? \[ZIP\](?:,? and \[ZIP\])?\.?\s?/g, '').replace(/I buy land in \[County\], \[State\]\.\s?/g, '');
const WARN = ico('<path d="M12 3.800l9 16H3z"/><path d="M12 10v4.200M12 17v.200"/>', 24, 2.1);
const TITLES = { buy: 'Post your buy box', send: 'Send a deal', deal: 'Post a deal', turf: 'Post where you wholesale' }, SITE = 'https://landmatchusa.com', A = LM.acct;
LM.fxkit = { esc, usd, pl, miles, bare, full, inRing, ico, I, nf, size, big, av, name, fits, wants, keep, counties, n0 };
/* closes a window and goes on once the browser has stepped back */
LM.leave = (o, fn) => { const p = o.pushed; o.close(); if (!p) return fn(); let d = 0; const go = () => { if (!d) { d = 1; setTimeout(fn, 0); } }; addEventListener('popstate', go, { once: true }); setTimeout(go, 350); };

const F = LM.flow = {
  open(kind) {
    if (!LM.geo || !LM.map) return; if (!this.el) this.build(); const was = this.el.classList.contains('on'); this.kind = kind; this.busy = false; this.old = null; this.el.className = 'lm fx on ' + kind; this.el.setAttribute('aria-label', TITLES[kind]); if (!was) { this.last = document.activeElement; LM.still(true); } if (!this.pushed) { LM.push({ fx: 1 }); this.pushed = true; } if (LM.map.film) LM.map.endFilm(true);
  },
  land_() { return this.kind === 'buy' || this.kind === 'turf'; }, maxR() { const l = A.lim(); return this.kind === 'turf' ? l.areaR : l.boxR; }, cap() { return Math.PI * this.maxR() ** 2; }, tint() { return this.kind === 'turf' ? '#A855F7' : '#38BDF8'; },
  close(pop) { if (!this.el || !this.el.classList.contains('on')) return; this.el.classList.remove('on'); LM.still(false); LM.pop(); this.clear(); if (this.pushed && !pop) { this.pushed = false; LM.back(); } this.pushed = false; if (this.last && this.last.focus) this.last.focus({ preventScroll: true }); this.last = null; },
  $(s) { return this.el.querySelector(s); },
  build() {
    const e = this.el = document.createElement('div'); e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true');
    e.innerHTML = `<header class="fx-top"><button class="fx-logo" data-a="close" aria-label="Back to LandMatch">${LM.logo(24)}</button><ol class="fx-steps"></ol><button class="lm-ic" data-a="close" aria-label="Close">${I.x}</button></header><div class="fx-body"><div class="fx-map"><div class="fx-gl"></div><div class="fx-find lm-float"><label>${I.find}<input type="search" placeholder="Address, city, county or ZIP" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-label="Search an address, city, county or ZIP"></label><div class="fx-res" hidden></div></div><button class="fx-sat" type="button" data-a="sat" aria-pressed="false">${ico('<rect x="9.300" y="9.300" width="5.400" height="5.400" rx="1" transform="rotate(45 12 12)"/><path d="M6.500 3L3 6.500l4.500 4.500L11 7.500zM17.500 21l3.500-3.500-4.500-4.500L13 16.500zM15 4.500a4.500 4.500 0 0 1 4.500 4.500M4.500 15A4.500 4.500 0 0 0 9 19.500"/>', 18, 1.9)}<span>Satellite</span></button><div class="fx-tools"></div><div class="fx-note" role="status"></div></div><section class="fx-side"><div class="fx-scroll"></div><footer class="fx-foot"></footer></section></div>`;
    document.body.append(e); addEventListener('popstate', (pe) => { if (LM.popped(this, pe)) { this.pushed = false; this.close(true); } }); addEventListener('keydown', (k) => { if (k.key === 'Escape' && e.classList.contains('on')) this.close(); });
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
    m.on('click', (e) => { if (this.kind === 'send') { if (this.i === 1) this.putS(e.lngLat.lng, e.lngLat.lat, 'map'); return; } if (this.i) return; if (this.kind === 'deal') this.put(e.lngLat.lng, e.lngLat.lat, 'map'); else if (this.land_() && this.b.mode === 'r') this.drop(e.lngLat.lng, e.lngLat.lat); }); this.pen(m); m.on('moveend', () => this.kind === 'send' && this.spread());
  },
  /* the lot from above helps to put the pin or draw the area in the right place */
  sat() { if (!this.mok) return; this.sky = !this.sky; LM.satellite(this.m, this.sky); this.$('.fx-sat').setAttribute('aria-pressed', this.sky); },
  clear() { (this.mk || []).forEach((p) => p.remove()); this.mk = []; },
  fc(a) { return { type: 'FeatureCollection', features: a }; }, poly(r, p = {}) { return { type: 'Feature', properties: p, geometry: { type: 'Polygon', coordinates: [r] } }; },
  see(pts, max, ms) { if (!this.m) return; this.m.resize(); const b = new maplibregl.LngLatBounds(); pts.forEach((p) => b.extend(p)); const w = this.$('.fx-map').clientWidth, s = w < 700; this.m.fitBounds(b, { padding: s ? { top: this.land_() && !this.i ? 140 : 84, bottom: this.kind === 'send' ? 56 : 44, left: 44, right: 44 } : { top: 150, bottom: 120, left: 120, right: 120 }, maxZoom: max || 13, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms ?? 1300 }); },
  search(v) {
    const r = this.$('.fx-res'); v = v.trim(); if (!v) { r.hidden = true; return; } const adr = LM.isAddress(v), loc = LM.places(v), show = (l, end) => { this.found = l; r.innerHTML = l.map((o, i) => `<button data-a="place:${i}">${I.pin}<span><b>${esc(o.t)}</b><small>${esc(o.s)}</small></span></button>`).join('') + (adr ? `<button data-a="lookup">${I.find}<span><b>Find “${esc(v)}”</b><small>Search this address</small></span></button>` : !l.length && v.length > 1 ? `<p>${end ? 'No matches. Try a city, county or ZIP.' : 'Searching…'}</p>` : ''); r.hidden = !r.innerHTML; };
    show(loc); if (v.length > 1 && !adr) LM.geocode(v).then((g) => { if (g && this.$('.fx-find input').value.trim() === v) show([...loc.filter((o, i) => i < 3), ...g].slice(0, 7), true); });
  },
  lookup() { const q = this.$('.fx-find input'), r = this.$('.fx-res'), v = q.value; r.innerHTML = '<p>Searching…</p>'; LM.address(v).then((o) => { if (q.value !== v) return; if (o) { this.found = [o]; this.place(0); } else r.innerHTML = '<p>We couldn’t find that address. Try adding the city and state.</p>'; }); },
  place(i) { const o = this.found[i]; if (!o) return; const q = this.$('.fx-find input'); q.value = o.t; q.blur(); this.$('.fx-res').hidden = true; if (this.kind === 'deal') this.put(o.lng, o.lat, 'addr'); else if (this.land_()) { if (this.b.mode === 'd') { this.m && this.m.flyTo({ center: [o.lng, o.lat], zoom: 12 }); this.armed = true; this.tools(); } else this.drop(o.lng, o.lat); } else if (this.i === 1) this.putS(o.lng, o.lat, 'addr'); else this.m.flyTo({ center: [o.lng, o.lat], zoom: 8 }); },

  /* ================= POST A BUY BOX ================= */
  buy(o = {}) {
    this.open('buy'); if (!this.el) return; const d = o.old ? null : keep.get('lm2_buy'); this.b = { mode: 'r', c: null, r: Math.min(2, this.maxR()), poly: null, text: '', name: '', type: '', photo: '', ins: {}, ...(d || {}) }; this.b.text = unfill(this.b.text); this.hist = []; this.i = 0; this.armed = false; if (o.lng != null) { this.b.c = [o.lng, o.lat]; this.b.mode = 'r'; this.b.poly = null; } if (o.old) this.edit(o.old); this.where(); this.go0(); if (!o.old) this.have();
  },
  /* someone who already has a buy box edits it: the free plan includes one */
  async have() { if (!A.me) return; let r; try { r = await A.mine(); } catch (e) { return; } if (this.kind !== 'buy' || this.i > 1) return; const n = r.reduce((s, q) => s + (q.zones || []).length, 0); if (n >= A.lim().boxes && r.length === 1 && n === 1 && !this.b.c && !this.b.poly && !this.b.text) { this.edit(r[0]); this.where(); this.go0(); } },
  edit(row) { const z = row.zones[0], c = z.crit || {}, g = z.polygon && z.polygon.coordinates && z.polygon.coordinates[0], b = this.b; this.old = row; b.mode = g ? 'd' : 'r'; b.poly = g ? g.slice(0, -1).map((q) => [+q[0], +q[1]]) : null; b.c = [+z.lng, +z.lat]; b.r = +z.radius_mi || 1; b.text = String(c.writeup || row.writeup || '').trim() || this.sayIt(c, row, z); this.old.was = b.text; b.o = this.sig(b); b.zips = (z.zips || []).map(String); b.zk = b.zips.length ? b.o : ''; b.ins = {}; },
  sayIt(c, row, z) { const g = (k) => c[k] ?? row[k], a = g('min_acres'), m = g('max_acres'), p = g('max_price'), t = c.terms || {}, u = (g('utilities') || []).map((q) => q.toLowerCase().replace('sewer/septic', 'septic')); return ['I buy land in ' + [z.county, z.state].filter(Boolean).join(', ') + '.', a != null && m != null ? 'I want ' + (+a === +m ? a : a + ' to ' + m) + ' acres.' : a != null ? 'At least ' + a + ' acres.' : m != null ? 'Up to ' + m + ' acres.' : '', p ? 'Up to ' + usd(p) + ' per ' + (g('price_unit') === 'acre' ? 'acre' : 'lot') + '.' : '', u.length ? 'I need ' + u.join(' and ') + '.' : '', { cash: 'Cash buyer.', financing: 'I buy with financing.', either: 'Cash or financing.' }[t.funding] || '', t.close_days ? 'I can close in ' + t.close_days + ' days.' : '', t.emd ? usd(t.emd) + ' earnest money.' : ''].filter(Boolean).join(' '); },
  go0() { this.zip(); this.gl(() => { this.area(); if (this.has()) this.fit(0); else this.m.jumpTo({ center: [-88, 35.500], zoom: this.$('.fx-map').clientWidth < 700 ? 3.3 : 4.3 }); }); },
  has() { return this.b.mode === 'r' ? !!this.b.c : !!this.b.poly; },
  ring() { return this.b.mode === 'r' ? LM.circle(this.b.c[0], this.b.c[1], this.b.r) : [...this.b.poly, this.b.poly[0]]; },
  mid() { if (this.b.mode === 'r') return this.b.c; const p = this.b.poly; return [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]; },
  sq() { if (!this.has()) return 0; if (this.b.mode === 'r') return Math.PI * this.b.r ** 2; const p = this.b.poly, k = Math.cos(p[0][1] * R) * 69.172, h = 69.055; let a = 0; p.forEach((q, i) => { const n = p[(i + 1) % p.length]; a += q[0] * k * n[1] * h - n[0] * k * q[1] * h; }); return Math.abs(a / 2); },
  over() { return this.sq() > this.cap() + .05 && !(this.b.o && this.b.o === this.sig(this.b)); }, sig(z) { return JSON.stringify([z.mode, z.mode === 'r' ? [z.c, z.r] : z.poly]); },
  spot() { if (!this.has()) return null; const m = this.mid(), k = m.join(); if (this._sk !== k) { this._sk = k; this._sp = LM.countyAt(m[0], m[1]); } return this._sp; },
  spotT() { const s = this.spot(); return s ? full(s.c) + ', ' + s.s : 'Your area'; },
  save() { if (this.kind === 'turf') return this.saveT(); if (this.old) return; const { mode, c, r, poly, text, name: n, type, zips, zk, ins } = this.b; keep.set('lm2_buy', { mode, c, r, poly, text, name: n, type, zips, zk, ins }); },
  /* the ZIP codes inside the area, looked up as soon as it stops moving */
  zip() {
    const b = this.b; if (!this.land_() || !b || !this.has() || this.over()) return; const k = this.sig(b); if (b.zk === k || b.zw === k) return; b.zw = k;
    b.zp = LM.zips(this.ring()).then((l) => { if (b.zw === k) b.zw = ''; if (this.sig(b) !== k) return; b.zips = l.slice(0, 8).map((q) => q.z); b.zk = k; if (this.b !== b || !this.el.classList.contains('on')) return; this.same(); this.save(); if (this.i === 1 && this.kind === 'buy') { const w = this.$('#fxw'); if (w && w.value !== b.text) w.value = b.text; this.heard(); } else if (!this.i) { if (this.kind === 'turf') this.turf0(true); else this.where(true); } });
  },
  zipsNow() { const b = this.b; return b.zk && b.zk === this.sig(b) ? b.zips || [] : null; },
  zipsC() { const z = this.zipsNow(); return this.over() || z && !z.length ? '' : `<p class="zp">${z ? `<small>ZIP${z.length > 1 ? ' codes' : ''}</small>` + z.slice(0, 6).map((q) => `<i>${esc(q)}</i>`).join('') + (z.length > 6 ? `<small>+${z.length - 6}</small>` : '') : '<small class="ld">Finding the ZIP code…</small>'}</p>`; },
  /* the two sentences that come from the map. If we wrote them, they follow the pin when it moves */
  fromMap(k) { const s = this.spot(), z = this.zipsNow() || []; return k === 'county' ? (s ? 'I buy land in ' + this.spotT() + '.' : '') : k === 'zips' && z.length ? 'ZIP code' + (z.length > 1 ? 's ' : ' ') + LM.zipT(z.slice(0, 6)) + '.' : ''; },
  same() { const b = this.b; if (this.kind !== 'buy' || !b.ins) return; for (const k in b.ins) { const now = this.fromMap(k), old = b.ins[k]; if (now && old && now !== old && b.text.includes(old)) { b.text = b.text.replace(old, now); b.ins[k] = now; } } },
  count() { if (!this.has() || this.over()) return null; const m = this.mid(), rr = Math.sqrt(this.sq() / Math.PI), t = LM.read(this.b.text), inn = (d) => this.b.mode === 'r' ? miles(m[1], m[0], d.lat, d.lng) <= this.b.r : inRing(d.lng, d.lat, this.b.poly), g = LM.geo; return { d: g.deals.filter((d) => inn(d) && (t.a == null || !d.a || d.a >= t.a) && (t.b == null || !d.a || d.a <= t.b) && (t.price == null || !d.$ || (t.unit === 'acre' && d.a ? d.$ / d.a : d.$) <= t.price)).length, w: new Set(g.areas.filter((a) => miles(m[1], m[0], a.lat, a.lng) <= rr + (a.r || 1)).map((a) => a.owner || a.who || a.c)).size, near: new Set(g.areas.filter((a) => miles(m[1], m[0], a.lat, a.lng) <= 100).map((a) => a.owner || a.who || a.c)).size }; },
  snap() { this.hist.push(JSON.stringify([this.b.mode, this.b.c, this.b.r, this.b.poly])); if (this.hist.length > 30) this.hist.shift(); },
  drop(lng, lat) { this.snap(); this.b.c = [lng, lat]; this.armed = false; this.upd(); this.fit(); },
  fit(ms) { this.see(this.ring(), 13.5, ms); },
  area() { if (!this.mok || !this.land_()) return; this.clear(); const h = this.has(), w = this.kind === 'turf'; this.m.getSource('areas').setData(this.fc(w ? this.rest() : [])); this.spotOn(h); if (h) { const e = document.createElement('div'); e.className = w ? 'mk w me' : 'mk b free me'; const b = document.createElement('span'); b.className = 'bt'; { const q = w ? this.t : this.b; b.append(LM.map.face({ who: q.company || q.name || A.name(), img: q.photo || A.img() }, LM.map.logo(), w ? 'w' : 'free')); } e.append(b); const c = this.mid(), k = new maplibregl.Marker({ element: e, draggable: this.i === 0 && this.b.mode === 'r' }).setLngLat(c).addTo(this.m); k.on('dragstart', () => this.snap()); k.on('drag', () => { const q = k.getLngLat(); this.b.c = [q.lng, q.lat]; this.spotOn(true); }); k.on('dragend', () => this.upd()); this.mk.push(k); } },
  spotOn(h) { const b = this.b, c = h && this.mid(); LM.focus(this.m, h ? { lng: c[0], lat: c[1], col: this.over() ? '#FBBF24' : this.tint(), ...(b.mode === 'r' ? { r: b.r } : { ring: this.ring() }) } : null); },
  /* ---- drawing by hand ---- */
  far() { return !this.m || this.m.getZoom() < 9.6; },
  pen(m) {
    const c = m.getCanvasContainer(), at = (e) => { const r = c.getBoundingClientRect(), q = m.unproject([e.clientX - r.left, e.clientY - r.top]); return [q.lng, q.lat]; }, ready = () => this.land_() && !this.i && this.b.mode === 'd' && this.armed, show = (l) => m.getSource('sel').setData(this.fc(l)); let on = null, p = [], miss = null;
    const stop = () => { on = null; m.dragPan.enable(); show([]); };
    c.addEventListener('pointerdown', (e) => { if (!ready() || e.button > 0) return; if (on != null) { stop(); this.area(); return; } if (this.far()) { miss = miss ? null : { id: e.pointerId, x: e.clientX, y: e.clientY, q: at(e) }; return; } on = e.pointerId; p = [at(e)]; this.slip = null; m.dragPan.disable(); try { c.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); e.stopPropagation(); }, true);
    c.addEventListener('pointermove', (e) => { if (miss && e.pointerId === miss.id && Math.hypot(e.clientX - miss.x, e.clientY - miss.y) > 9) { const q = miss.q; miss = null; this.tooFar(q); return; } if (e.pointerId !== on) return; p.push(at(e)); if (p.length > 2) show([this.poly([...p, p[0]], { col: this.tint() })]); }, true);
    const up = (e) => { if (miss && e.pointerId === miss.id) { const q = miss.q; miss = null; if (e.type === 'pointerup') this.tooFar(q); return; } if (e.pointerId !== on) return; stop(); const r = e.type === 'pointerup' ? LM.loop(p) : null; if (!r) { this.area(); if (e.type === 'pointerup') { this.slip = 1; this.tools(); this.note('slip', true); } return; } this.snap(); this.b.poly = r; this.armed = false; this.upd(); };
    c.addEventListener('pointerup', up, true); c.addEventListener('pointercancel', up, true); m.on('zoomend', () => this.land_() && this.tools()); m.on('zoom', () => { const f = this.far(); if (f !== this.wasFar) { this.wasFar = f; if (ready()) this.tools(); } });
  },
  /* pressing the map from too far away says so, and offers the way in */
  tooFar(q) { this.fq = q; this.tools(); this.note('far', true); if (navigator.vibrate) try { navigator.vibrate(35); } catch (e) {} },
  closer() { const q = this.fq || this.m.getCenter().toArray(); this.fq = null; this.tools(); this.see(LM.circle(q[0], q[1], this.maxR() * 1.25), 13.5); },
  note(k, hit) {
    const n = this.$('.fx-note'), T = { tap: 'Tap the map to drop your pin', zoom: 'Zoom in or search a place, then draw', draw: 'Hold and drag to draw your area', drag: 'Drag the pin onto the lot' }, w = { far: ['You’re too far out to draw', 'Get closer first, then draw your area.', 'Zoom in here'], slip: ['That didn’t close into an area', 'Hold down and go all the way around it.'] }[k];
    n.className = 'fx-note' + (w ? ' bad' : ''); n.innerHTML = w ? `${WARN}<span><b>${w[0]}</b>${w[1]}</span>${w[2] ? `<button type="button" data-a="closer">${w[2]}</button>` : ''}` : T[k] || ''; if (hit) { const g = this.$('.fx-map'); n.classList.remove('hit'); g.classList.remove('no'); void n.offsetWidth; n.classList.add('hit'); g.classList.add('no'); clearTimeout(this.nt); this.nt = setTimeout(() => g.classList.remove('no'), 900); }
  },
  mode(v) { this.snap(); const b = this.b; b.mode = v; this.armed = v === 'd' && !b.poly; this.upd(); if (this.has()) this.fit(); else if (this.armed && b.c && this.far()) this.see(LM.circle(b.c[0], b.c[1], this.maxR() * 1.25), 13.5); },
  redo() { this.armed = !this.armed; this.tools(); }, undo() { const h = this.hist.pop(); if (!h) return; [this.b.mode, this.b.c, this.b.r, this.b.poly] = JSON.parse(h); this.upd(); if (this.has()) this.fit(); }, wipe() { this.snap(); if (this.b.mode === 'r') this.b.c = null; else this.b.poly = null; this.armed = this.b.mode === 'd'; this.upd(); },
  tools() {
    const t = this.$('.fx-tools'), b = this.b || {}, on = this.i === 0 && this.land_(), d = on && b.mode === 'd' && this.armed, far = d && this.far(); if (!d) this.slip = null; if (!far) this.fq = null; this.el.classList.toggle('pen', d); this.el.classList.toggle('far', far);
    t.innerHTML = !on ? '' : `<button data-a="mode:r" aria-pressed="${b.mode === 'r'}">${I.ring}Radius</button><button data-a="${b.mode === 'd' ? 'redo' : 'mode:d'}" aria-pressed="${b.mode === 'd' && this.armed}">${I.draw}${b.poly && b.mode === 'd' ? 'Redraw' : 'Draw'}</button><i></i><button data-a="undo" aria-label="Undo"${this.hist.length ? '' : ' disabled'}>${I.undo}</button><button data-a="wipe" aria-label="Clear"${this.has() ? '' : ' disabled'}>${I.x}</button>`;
    this.note(!on ? '' : d ? (far ? (this.fq ? 'far' : 'zoom') : this.slip ? 'slip' : 'draw') : !this.has() ? 'tap' : '');
  },
  upd() { if (this.kind === 'turf') this.turf0(true); else this.where(true); this.area(); this.same(); this.save(); this.zip(); },
  where(soft) {
    const at = document.activeElement && document.activeElement.id === 'fxr';
    this.i = 0; const b = this.b, a = this.sq(), h = this.has(), o = this.over(), c = this.count(); this.el.dataset.lay = 'map'; this.steps(['Area', 'Your words', 'Review'], 0); this.tools();
    const mx = this.maxR(), top = Math.max(mx, b.r), CAP = this.cap(), pro = A.lim().pro;
    this.paint(`<h1>${this.old ? 'Edit your buy box' : 'Where do you buy?'}</h1><p class="sub">${this.old ? 'Move the pin or change how far around it you buy.' : b.mode === 'd' ? 'Search a place, then hold and drag around the area where you buy.' : 'Search a place or tap the map to drop your pin. Then set how far around it you buy.'}</p>${b.mode === 'r' ? `<div class="fx-lab"><label for="fxr">Radius</label><b>${b.r.toFixed(1)} mi <small>${(Math.PI * b.r ** 2).toFixed(1)} sq mi</small></b></div><input class="lm-range" id="fxr" type="range" min="0.5" max="${top}" step="0.1" value="${b.r}" style="--v:${(b.r - .5) / (top - .5) * 100}%"><div class="fx-ends"><span>0.5 mi</span><span>${top} mi${pro ? '' : ', free limit'}</span></div>` : `<div class="fx-lab"><span>Your shape</span><b>${a.toFixed(1)} <small>of ${CAP.toFixed(1)} sq mi</small></b></div><div class="fx-bar"><i style="width:${Math.min(100, a / CAP * 100)}%"${o ? ' class="bad"' : ''}></i></div>`}${o ? `<p class="fx-warn">That is over your limit of ${CAP.toFixed(1)} sq mi. Draw a smaller area to continue.</p>` : ''}${h ? `<div class="fx-card spot">${I.pin}<div><b>${esc(this.spotT())}</b>${this.zipsC()}<span>${c ? [c.d ? pl(c.d, 'deal') + ' for sale here' : '', c.w ? pl(c.w, 'wholesaler') + ' working here' : c.near ? pl(c.near, 'wholesaler') + ' marketing within 100 miles' : 'No wholesaler is marketing near here yet'].filter(Boolean).join(', ') : ''}</span></div></div>` : ''}<p class="fx-fine">${pro ? 'Buyer Pro includes 5 areas, up to 5 miles each.' : (this.old ? 'The free plan includes 1 buy box, so this changes the one you have. ' : 'Free includes 1 buy box. ') + `<a href="${SITE}/pricing" target="_blank" rel="noopener">Buyer Pro</a> gives you 5, up to 5 miles each.`}</p>`,
      `<button class="lm-btn lm-red" data-a="words"${h && !o ? '' : ' disabled'}>Continue ${I.go}</button>`, soft); if (at) this.$('#fxr').focus({ preventScroll: true }); if (!soft) this.$('.fx-find input').value = '';
  },
  words() { this.i = 1; this.el.dataset.lay = 'map words'; this.steps(['Area', 'Your words', 'Review'], 1); this.tools(); this.area(); this.paint(`<h1>Write your buy box in your own words</h1><p class="sub">Write it the way you’d text a wholesaler. We pick out the details for you.</p><textarea id="fxw" rows="5" maxlength="1200" aria-label="Your buy box in your own words" placeholder="I buy land in ${esc(this.spotT())}.${this.zipsNow() && this.zipsNow().length ? ' ZIP ' + esc(LM.zipT(this.zipsNow().slice(0, 3))) + '.' : ''} I want 1 to 5 acres, up to $20,000 per lot. Cash buyer, I can close in 30 days.">${esc(this.b.text)}</textarea><div class="fx-chips"></div><h2>We picked up</h2><div class="fx-got"></div><div class="fx-cow"></div>`, `<button class="lm-btn lm-ghost" data-a="back1" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="review" id="fxn">Review buy box ${I.go}</button>`); this.heard(); setTimeout(() => this.m && this.m.resize(), 40); },
  back1() { this.where(); this.m && (this.m.resize(), this.area(), this.fit(0)); },
  heard() {
    const b = this.b, t = LM.read(b.text), s = this.spot(), z = this.zipsNow() || [], few = (l) => l.slice(0, 3).join(', ') + (l.length > 3 ? ' +' + (l.length - 3) : ''), got = { county: t.county, zips: few(t.zips), size: size(t.a, t.b), price: t.price != null ? usd(t.price) + (t.unit ? ' per ' + t.unit : '') : '', utils: t.utils.join(', '), pay: t.pay.join(', '), close: t.close ? t.close + ' days' : '', emd: t.emd ? usd(t.emd) : '' }, all = { ...got, county: got.county || (s ? this.spotT() : ''), zips: got.zips || few(z) };
    /* what the map already knows shows as picked up; the button adds it to the text. The buttons are only redrawn when they change: redrawing them as the text loses focus would swallow the press */
    { const c = this.$('.fx-chips'), h = IDEAS.filter((q) => !got[q[0]]).map((q) => `<button data-a="idea:${q[0]}">${I.plus}${q[0] === 'zips' && z.length ? (z.length > 1 ? 'ZIPs ' : 'ZIP ') + esc(few(z)) : q[1]}</button>`).join(''); if (c.innerHTML === '' || this.ch !== h) { this.ch = h; c.innerHTML = h; } } this.$('.fx-got').innerHTML = IDEAS.map((q) => `<div class="${all[q[0]] ? 'y' : ''}"><i>${all[q[0]] ? I.ok : ''}</i><span><small>${q[1]}</small><b>${esc(all[q[0]] || 'Not yet')}</b></span></div>`).join('');
    this.$('.fx-cow').innerHTML = t.county && s && bare(t.county.split(',')[0]) !== bare(s.c) ? `<p class="fx-warn">You wrote ${esc(t.county)}, but your pin is in ${esc(this.spotT())}. Move the pin or change the text.</p>` : ''; const n = this.$('#fxn'); if (n) n.disabled = b.text.trim().length < 10;
  },
  async idea(k, btn) {
    const w = this.$('#fxw'), b = this.b; if (!w) return; if (k === 'zips' && !this.zipsNow()) { this.zip(); if (btn) { btn.disabled = true; btn.textContent = 'Finding the ZIP…'; } await b.zp; if (!w.isConnected || this.b !== b) return; this.heard(); }
    const mine = this.fromMap(k), t = mine ? mine + ' ' : IDEAS.find((q) => q[0] === k)[2]; if (mine) (b.ins = b.ins || {})[k] = mine; const v = w.value; w.value = v + (v && !/\s$/.test(v) ? ' ' : '') + t; b.text = w.value; w.focus(); w.setSelectionRange(w.value.length, w.value.length); w.scrollTop = w.scrollHeight; this.save(); this.heard();
  },
  who() { return { who: A.me ? A.name() : this.b.name.trim() || 'Your name', img: this.b.photo || (A.me ? A.img() : ''), p: A.lim().pro ? 1 : 0 }; }, kindT() { return this.b.type || (A.prof && A.prof.buyer_type) || ''; },
  review() { this.i = 2; this.el.dataset.lay = 'map words'; this.steps(['Area', 'Your words', 'Review'], 2); this.tools(); this.area(); const b = this.b, t = LM.read(b.text), tags = [t.pay.join(' or '), t.close && 'Close in ' + t.close + ' days', t.emd && usd(t.emd) + ' earnest money', ...t.types, ...t.utils].filter(Boolean), w = this.who();
    this.paint(`<h1>Review your buy box</h1><p class="sub">This is what wholesalers see. A photo or logo helps them trust you.</p><article class="fx-card prev"><div class="fx-me"><button class="fx-ph" data-a="photo" aria-label="${w.img ? 'Change' : 'Add'} photo or logo">${av(w, 'xl')}<span>${w.img ? I.pen : I.plus}</span></button><div><b id="fxnm">${esc(w.who)}</b><span id="fxty">${esc((this.kindT() || 'Land buyer').replace(/ \(.*/, ''))}</span><button class="lm-link" data-a="photo">${w.img ? 'Change photo' : 'Add photo or logo'}</button></div></div><p class="where">${I.pin}${esc(this.spotT())}, ${b.mode === 'r' ? b.r.toFixed(1) + '-mile radius' : 'custom area'}</p>${this.zipsC()}<p class="said">${esc(b.text.trim())}</p><div class="fx-two"><div><small>Acreage</small><b>${esc(size(t.a, t.b) || 'Flexible')}</b></div><div><small>Max price</small><b>${t.price != null ? usd(t.price) + (t.unit ? '<small> / ' + t.unit + '</small>' : '') : 'Flexible'}</b></div></div>${tags.length ? '<div class="fx-tags">' + tags.map((x) => '<span>' + esc(x) + '</span>').join('') + '</div>' : ''}</article><input type="file" accept="image/jpeg,image/png,image/webp" id="fxf" hidden><div class="${A.me ? '' : 'fx-row'}">${A.me ? '' : `<label class="fx-in"><span>Your name or company</span><input id="fxname" autocomplete="organization" maxlength="80" value="${esc(b.name)}" placeholder="Name or LLC"></label>`}<label class="fx-in"><span>Buyer type</span><select id="fxtype"><option value="">Select</option>${TYPES.map((x) => `<option${this.kindT() === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div><p class="fx-err" role="alert"></p>${A.me ? '' : '<p class="fx-test">You create your free account or log in when you publish. Your answers are kept.</p>'}`, `<button class="lm-btn lm-ghost" data-a="words" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="publish" id="fxn"${A.me || b.name.trim() ? '' : ' disabled'}>${this.old ? 'Save changes' : 'Publish buy box'}</button>`); setTimeout(() => this.m && (this.m.resize(), this.fit(600)), 40); },
  photo() { this.$('#fxf').click(); },
  /* the button shows what is happening and an error never loses the work */
  work(t) { this.busy = !!t; const b = this.$('.fx-foot .lm-btn:not(.lm-ghost)'); if (!b) return; if (t) { b.dataset.t = b.dataset.t || b.innerHTML; b.textContent = t; b.disabled = true; } else { if (b.dataset.t) b.innerHTML = b.dataset.t; b.disabled = false; } }, oops(e) { this.work(''); const p = this.$('.fx-err'); if (p) { p.textContent = typeof e === 'string' ? e : A.why(e); p.scrollIntoView({ block: 'center', behavior: 'smooth' }); } },
  ask(t, p, yes, no, fn) { this.sure = fn; this.i = 2; this.paint(`<div class="fx-end"><h1>${esc(t)}</h1><p class="sub">${esc(p)}</p><p class="fx-err" role="alert"></p></div>`, `<button class="lm-btn lm-ghost" data-a="close">${esc(no)}</button><button class="lm-btn lm-red" data-a="yes">${esc(yes)}</button>`); }, yes() { if (!this.busy && this.sure) this.sure(); },
  end(h, p, foot, extra = '') { this.i = 9; this.el.dataset.lay = 'form'; const st = [...this.el.querySelectorAll('.fx-steps li span')].map((q) => q.textContent); this.steps(st, st.length); this.paint(`<div class="fx-end"><span class="fx-ok">${I.ok}</span><h1>${esc(h)}</h1><p class="sub">${esc(p)}</p>${extra}</div>`, foot); },
  seeIt(v) { const [k, id] = v.split('|'); LM.leave(this, () => LM.main.show(k, id)); },
  async publish(v, b, ev, sure) {
    if (this.busy) return; const q = this.b, was = !!A.me; if (!(await A.need({ role: 'buyer', why: 'Create your free account to put your buy box on the map. Your answers are kept.', pre: { company: q.name, type: q.type } }))) return; if (!this.el.classList.contains('on') || this.kind !== 'buy') return;
    try {
      this.work(this.old ? 'Saving…' : 'Publishing…'); if (!was) A.emit(); if (!this.old && !sure) { const r = await A.mine(), n = r.reduce((s, x) => s + (x.zones || []).length, 0), z = n && r[0].zones[0], at = z ? [z.county, z.state].filter(Boolean).join(', ') : ''; if (n >= A.lim().boxes) { this.work(''); if (n === 1) return this.ask('You already have a buy box' + (at ? ' in ' + at : '') + '.', 'The free plan includes 1 buy box. Do you want to change it to this one in ' + this.spotT() + '?', 'Change it to this one', 'Keep the one I have', () => { this.old = r[0]; this.b.o = ''; this.b.fresh = true; this.publish(0, 0, 0, true); }); return this.oops('Your plan includes ' + pl(A.lim().boxes, 'buy box', 'buy boxes') + ' and you already have ' + n + '. Edit them from your posts.'); } }
      this.work(this.old ? 'Saving…' : 'Publishing…'); const m = this.mid(), row = await A.saveBox({ ...q, mid: m, ring: this.ring(), sq: this.sq(), keep: !!(this.old && q.o && q.o === this.sig(q)) }, this.old); keep.del('lm2_buy'); this.work(''); await A.fresh(); const live = row.approved !== false; this.end(this.old && live ? 'Your changes are live' : live ? 'Your buy box is live' : 'Your buy box is saved', live ? 'Wholesalers can see it on the map now. You’ll get a message here and by email when someone sends you a deal.' : 'Confirm your email and it goes on the map by itself.', live ? `<button class="lm-btn lm-ghost" data-a="close">Done</button><button class="lm-btn lm-red" data-a="seeIt:b|${esc(row.id)}">See it on the map</button>` : `<button class="lm-btn lm-ghost" data-a="close">Done</button><button class="lm-btn lm-red" data-a="mailMe">Confirm my email</button>`);
    } catch (e) { this.oops(e); }
  },
  async mailMe() { if (await A.gate('put your buy box on the map')) { await A.fresh(); this.end('Your buy box is live', 'Wholesalers can see it on the map now.', '<button class="lm-btn lm-red" data-a="close">Done</button>'); } },

  /* every field in one place */
  typed(t, ch) {
    const id = t.id, v = t.value; if (t.closest('.fx-find')) { if (!ch) this.search(v); return; }
    if (this.kind === 'deal') return this.dealT(t, ch); if (this.kind === 'send') return this.sendT(t, ch); if (this.kind === 'turf' && id !== 'fxr') return this.turfT(t, ch); if (this.land_()) { const b = this.b; if (id === 'fxr') { b.r = +v; t.style.setProperty('--v', (b.r - .5) / (+t.max - .5) * 100 + '%'); this.$('.fx-lab b').innerHTML = b.r.toFixed(1) + ' mi <small>' + (Math.PI * b.r ** 2).toFixed(1) + ' sq mi</small>'; if (b.c && this.mok) { this.spotOn(true); if (ch) this.upd(); } else this.save(); } if (id === 'fxw') { b.text = v; this.heard(); this.save(); } if (id === 'fxname') { b.name = v; this.$('#fxnm').textContent = v.trim() || 'Your name'; this.$('.fx-ph .lm-av').firstChild.textContent = LM.initials(v.trim() || 'Your name'); this.$('#fxn').disabled = !v.trim(); this.save(); } if (id === 'fxtype') { b.type = v; this.$('#fxty').textContent = (v || 'Land buyer').replace(/ \(.*/, ''); this.save(); } if (id === 'fxf' && ch && t.files[0]) { const r = new FileReader(); r.onload = () => { b.photo = r.result; this.review(); }; r.readAsDataURL(t.files[0]); } return; }
  }
};
/* write to someone: opens a chat, asks for the account only when they press Send, as on LandMatch */
const M = LM.msg = {
  buyer(d) { const p = full(d.c) + ', ' + d.s, n = this.hi(d.who); this.open(d, { to: d.owner, role: 'wholesaler', kind: d.type || 'Land buyer', where: p, sum: [size(d.a, d.b) || 'Any acreage', d.$ ? 'up to ' + big(d.$) + (d.u === 'a' ? ' an acre' : ' a lot') : 'open on price', { cash: 'cash', financing: 'financing', either: 'cash or financing' }[d.fund], d.close && 'closes in ' + d.close + ' days'].filter(Boolean).join(', '), sumT: 'Their buy box', url: d.slug && 'https://landmatchusa.com/b/' + encodeURIComponent(d.slug), say: [['I have a lot that may fit', `Hi${n}, I have a lot in ${p} that may fit your buy box. Want me to send you the details?`], ['Are you still buying here?', `Hi${n}, are you still buying land in ${p}?`], ['What are you paying?', `Hi${n}, what are you paying for land in ${p} right now?`]] }); },
  seller(d) { const p = full(d.c) + ', ' + d.s, n = this.hi(d.who); this.open(d, { to: d.owner, role: 'buyer', kind: 'Wholesaler', where: p, tone: 'wh', sumT: 'Their area', sum: (d.r || 1) + '-mile area in ' + p, url: d.slug && 'https://landmatchusa.com/b/' + encodeURIComponent(d.slug), say: [['Send me deals', `Hi${n}, I am a land buyer on LandMatch. Could you send me deals that fit what I’m looking for?`], ['What do you have now?', `Hi${n}, what land do you have available in ${p} right now?`]] }); },
  deal(d) { const p = full(d.c) + ', ' + d.s, t = (d.a ? d.a + (d.a === 1 ? ' acre' : ' acres') : 'the lot') + ' in ' + p; this.open({ ...d, who: d.who && d.who !== 'LandMatch member' ? d.who : 'Seller' }, { to: d.owner, role: 'buyer', kind: 'Seller', where: p, tone: 'wh', sumT: 'This deal', sum: t + (d.$ ? ', ' + usd(d.$) : ''), url: 'https://landmatchusa.com/' + (d.id ? 'd/' + d.id : ''), say: [['Is it still available?', `Hi, is your deal still available? ${t[0].toUpperCase() + t.slice(1)}.`], ['Can you send more details?', `Hi, I have a question about your deal: ${t}. Can you send me more details?`], ['What’s your best price?', `Hi, what is your best price on ${t}?`]] }); },
  hi(n) { n = (n || '').trim(); return !n || n === 'LandMatch member' ? '' : ' ' + (/^[A-Z][a-z]+ [A-Z][a-z]+$/.test(n) && !/land|home|buy|group|propert|ventur|enterpr|capital|invest|realty|holding|lots|acre|acqui/i.test(n) ? n.split(' ')[0] : n.slice(0, 48)); },
  open(d, o) {
    if (!this.el) { const e = this.el = document.createElement('div'); e.className = 'lm mg'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); document.body.append(e); addEventListener('popstate', (pe) => { if (LM.popped(this, pe)) { this.pushed = false; this.close(true); } }); addEventListener('keydown', (k) => { if (k.key === 'Escape' && e.classList.contains('on')) this.close(); }); e.addEventListener('click', (ev) => { const b = ev.target.closest('[data-m]'); if (ev.target === e || b && b.dataset.m === 'x') this.close(); else if (b && b.dataset.m === 'send') this.go(); else if (b) { const t = this.el.querySelector('textarea'); t.value = this.o.say[+b.dataset.m][1]; this.type(); t.focus(); } }); e.addEventListener('input', () => this.type()); e.addEventListener('keydown', (k) => { if (k.target.tagName === 'TEXTAREA' && k.key === 'Enter' && !k.shiftKey && !matchMedia('(pointer: coarse)').matches) { k.preventDefault(); this.go(); } }); }
    this.last = document.activeElement; this.d = d; this.o = o; this.el.setAttribute('aria-label', 'Message ' + d.who); if (!this.el.classList.contains('on')) LM.still(true); if (!this.pushed) { LM.push({ fx: 1 }); this.pushed = true; } this.busy = false; this.draw(''); this.el.classList.add('on'); setTimeout(() => { const t = this.el.querySelector('textarea'); if (t && !matchMedia('(pointer: coarse)').matches) t.focus(); }, 60);
  },
  close(pop) { if (!this.el || !this.el.classList.contains('on')) return; this.el.classList.remove('on'); LM.still(false); LM.pop(); if (this.pushed && !pop) { this.pushed = false; LM.back(); } this.pushed = false; if (this.last && this.last.focus) this.last.focus({ preventScroll: true }); },
  head() { const d = this.d, o = this.o; return `<header>${av({ who: d.who, img: d.img, p: d.p }, 'md ' + (o.tone || ''))}<div><b>${esc(d.who || 'LandMatch member')}</b><small>${esc(o.kind.replace(/ \(.*/, ''))} in ${esc(o.where)}</small></div><button class="lm-ic" data-m="x" aria-label="Close">${I.x}</button></header>`; },
  draw(v) { const o = this.o; this.el.innerHTML = `<section>${this.head()}<div class="mg-list"><div class="mg-sum"><small>${o.sumT}</small><b>${esc(o.sum[0].toUpperCase() + o.sum.slice(1))}</b></div><div class="mg-say"><p>Start with one of these, or write your own.</p>${o.say.map((q, i) => `<button data-m="${i}">${esc(q[0])}</button>`).join('')}</div></div><div class="mg-form"><textarea rows="3" maxlength="4000" aria-label="Your message" placeholder="Write a message…">${esc(v)}</textarea><button class="lm-btn lm-red" data-m="send">Send${I.go}</button></div><p class="mg-fine" role="status">${A.me ? 'It goes straight to their LandMatch inbox and email.' : 'You create your free account only when you press Send.'}</p></section>`; this.type(); },
  type() { const t = this.el.querySelector('textarea'), b = this.el.querySelector('[data-m=send]'); if (t) b.disabled = t.value.trim().length < 2; },
  async go() {
    const t = this.el.querySelector('textarea'), v = t ? t.value.trim() : '', o = this.o, b = this.el.querySelector('[data-m=send]'), f = this.el.querySelector('.mg-fine'), who = this.d.who && this.d.who !== 'LandMatch member' ? this.d.who : 'them'; if (v.length < 2 || this.busy) return; this.busy = true; const say = (x) => { f.textContent = x; f.classList.toggle('bad', !!x); };
    try { if (!(await A.need({ role: o.role, why: 'Your message is ready. Create your free account or log in to send it to ' + who + '.' }))) return; b.disabled = true; b.textContent = 'Sending…'; say(''); if (!(await A.gate('send your message'))) return say('Confirm your email, then press Send again. Your message is kept.'); const id = await A.send(o.to, v); LM.leave(this, () => LM.desk.open('chat', id)); } catch (e) { say(A.why(e)); } finally { this.busy = false; if (b.isConnected) { b.disabled = false; b.innerHTML = 'Send' + I.go; } }
  }
};
/* show as many faces as fit without covering each other; the rest stay as dots */
LM.spread = (list, gap) => { const kept = []; list.forEach((o) => { const ok = !o.off && !kept.some((q) => Math.hypot(q.x - o.p.x, q.y - o.p.y) < gap); if (ok) kept.push(o.p); o.el.classList.toggle('face', ok); }); return kept.length; };
})();
/* For wholesalers: post a deal on the map, or the areas where they are marketing now.
   Same fields, same records and same limits as landmatchusa.com, in three steps each. */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const A = LM.acct, F = LM.flow, { esc, usd, pl, miles, bare, full, ico, I, av, name, fits, wants, keep, counties, n0 } = LM.fxkit, SITE = 'https://landmatchusa.com', num = (v) => (Math.round(+v * 100) / 100).toLocaleString('en-US'), tidy = (s) => String(s || '').trim().replace(/\s+/g, ' ');
const J = { cam: ico('<path d="M4 8.500h3l1.600-2.500h6.800L17 8.500h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.500a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.300" r="3.400"/>', 24, 1.8), star: ico('<path d="M12 4l2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z"/>', 15, 2), link: ico('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>', 17, 2) };

/* ---- reads a deal written in plain words; lines with a contract price or a fee never leave this page ---- */
const PRIV = /contract price|under contract (?:for|at)\b|(?:my|assignment|wholesale|finder'?s?)\s+fee|\bfees?\b|\bmy (?:cost|price)\b|\bi (?:got|have) it (?:for|at)\b|\b(?:i|we) (?:am|are|'m|'re)?\s*pa(?:id|ying)\b|\bpaid\b/i, MONEY = /\$\s?\d{1,3}(?:,\d{3})+(?:\.\d+)?(?:\s?k\b)?|\$\s?\d+(?:\.\d+)?(?:\s?k\b)?|\b\d+(?:\.\d+)?\s?k\b/i, parts = (t) => String(t || '').match(/[^\n]*?[.!?]+(?=\s|$)\s?|[^\n]+\n?|\n/g) || [];
const secret = (x) => PRIV.test(x.replace(/\b(?:no|hoa|poa|association|impact|tap|road|annual|yearly|monthly|maintenance|closing|title|recording)\s+fees?\b/gi, ' ')) && /\$\s?\d|\d\s?k\b|\d,\d{3}|\d{3}/i.test(x);
/* takes out only the words that give away the contract price or the fee; if in doubt, the whole sentence */
const open_ = (x) => {
  if (!secret(x)) return [x, 0]; let n = 0; const y = x.replace(/\s*\b(?:which is |it is |it's |is )?under contract (?:for|at)\s*\$?\s?\d+(?:,\d{3})*(?:\.\d+)?(?:\s?k\b)?/gi, () => { n++; return ''; }), bits = y.split(/(\s*[,;]\s+|\s+-\s+|\s+and\s+)/), keep_ = []; let cut = 0;
  for (let i = 0; i < bits.length; i += 2) { if (secret(bits[i])) cut++; else keep_.push([bits[i], bits[i - 1] || '']); } if (!n && !cut) return ['', 1]; const z = keep_.map((q, i) => (i ? q[1] : '') + q[0]).join('').trim(); if (secret(z) || !/[a-z]/i.test(z)) return ['', 1]; return [(z[0].toUpperCase() + z.slice(1)).replace(/[\s,;-]+$/, '') + (/[.!?]$/.test(z) ? '' : '.') + (/\n$/.test(x) ? '\n' : ' '), 1];
};
LM.dealText = (t) => parts(t).map((x) => open_(x)[0]).join('').replace(/[ \t]+\n/g, '\n').replace(/ {2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
LM.readDeal = (text) => {
  text = LM.plain(text); const all = parts(text).map(open_), ok = all.map((q) => q[0]).filter(Boolean), v = {}, hit = (re, fn) => ok.some((x) => { const m = re.exec(x); return m && fn(m) !== false; }), one = (k, list) => list.some(([re, val]) => hit(re, () => { v[k] = val; })); let em = null;
  hit(/(?:earnest money|earnest|emd|deposit)\D{0,14}?(\$?\s?\d[\d,]*(?:\.\d+)?\s?k?\b)|(\$\s?\d[\d,]*(?:\.\d+)?\s?k?\b|\b\d+(?:\.\d+)?\s?k\b)\s*(?:in\s+)?(?:earnest money|earnest|emd|deposit)/i, (m) => { const n = n0(m[1] || m[2]); if (!(n > 0)) return false; v.emd = n; em = m[0]; });
  hit(/\b(\d+(?:\.\d+)?)\s*(?:\+\/-\s*|±\s*)?(?:acres?|ac)\b/i, (m) => { if (!(+m[1] > 0 && +m[1] < 1e6)) return false; v.ac = +m[1]; });
  let best = null; for (const x0 of ok) { const x = em ? x0.replace(em, ' ') : x0, re = new RegExp(MONEY.source, 'gi'); let m; while ((m = re.exec(x))) { const end = m.index + m[0].length, after = x.slice(end, end + 14), before = x.slice(Math.max(0, m.index - 22), m.index), n = n0(m[0]); if (!(n > 0) || /^\s*(?:in\s+)?(?:earnest|emd|deposit)/i.test(after)) continue; const w = /asking|price|for|at|only|list|sell/i.test(before) ? 2 : 1; if (!best || w > best.w) best = { n, w, per: /^\s*(?:\/\s*ac(?:re)?|per acre|an acre|a acre)\b/i.test(after) }; } if (best && best.w === 2) break; } if (!best) hit(/\b(?:asking(?: price)?|price)\s*(?:is|of|:|=)?\s*(\d{1,3}(?:,\d{3})+|\d{4,7})\b(?!\s*(?:acres?|ac\b|sq|sf\b|ft\b|feet|days?))/i, (m) => { best = { n: n0(m[1]), w: 2 }; }); if (best) v.price = best.per ? (v.ac ? Math.round(best.n * v.ac) : null) : best.n;
  const pay = []; if (hit(/\bcash\b/i, () => {})) pay.push('cash'); if (hit(/\b(?:seller|owner)[- ](?:financ\w*|carry|terms)|\bterms available\b|\bfinancing available\b/i, () => {})) pay.push('seller_finance'); if (pay.length) v.pay = pay;
  hit(/\bclos(?:e|ing)\s+(?:with)?in\s+(\d{1,3})\s*days?\b|\b(\d{1,3})[-\s]?days?\s+clos(?:e|ing)\b/i, (m) => { const n = +(m[1] || m[2]); if (!(n > 0 && n <= 365)) return false; v.close = n; }); hit(/\b(\d{1,3})[-\s]?days?\s+(?:of\s+)?(?:inspection|due diligence|dd|feasibility)\b|\b(?:inspection|due diligence|feasibility)(?:\s+period)?\s+(?:of\s+)?(\d{1,3})\s*days?\b/i, (m) => { const n = +(m[1] || m[2]); if (n > 365) return false; v.dd = n; });
  one('road', [[/\bpaved\b|\basphalt\b/i, 'Paved'], [/\bgravel\b/i, 'Gravel'], [/\bdirt road\b/i, 'Dirt'], [/\blandlocked\b|\bno (?:road )?access\b/i, 'Landlocked'], [/\beasement\b/i, 'Easement']]);
  one('power', [[/\bno (?:power|electric(?:ity)?)\b/i, 'None'], [/\b(?:power|electric(?:ity)?)\s+(?:is\s+)?(?:at|on|along)\s+(?:the\s+)?(?:road|street)\b/i, 'At road'], [/\b(?:power|electric(?:ity)?)\s+(?:is\s+)?on[\s-]?(?:site|the (?:lot|property|land))\b/i, 'On site'], [/\b(?:power|electric(?:ity)?)\b/i, 'Nearby']]);
  one('water', [[/\bno water\b/i, 'None'], [/\b(?:public|city|county|municipal)\s+water\b|\bwater\s+(?:is\s+)?(?:at|on|along)\s+(?:the\s+)?(?:road|street)\b|\bwater tap\b/i, 'Public at road'], [/\bwells?\b/i, 'Well']]);
  one('sewer', [[/\b(?:public|city|county|municipal)\s+sewer\b|\bsewer\s+(?:is\s+)?(?:at|on)\s+(?:the\s+)?(?:road|street)\b/i, 'Public sewer'], [/\b(?:needs?|requires?|no|without|will need)\s+(?:a\s+|new\s+)?septic\b|\bseptic\s+(?:is\s+)?(?:needed|required)\b/i, 'Septic needed'], [/\bper[ck](?:ed|s)?\b|\bseptic\s+(?:is\s+)?(?:approved|ok|permit\w*|installed|on[\s-]?site|in place|already)\b|\b(?:has|have|with|existing|and|installed)\s+(?:a\s+|an?\s+)?septic\b/i, 'Septic OK'], [/\bsewer\b/i, 'Public sewer']]);
  one('flood', [[/\bno flood\w*\b|\bnot in (?:a |the )?flood ?zone\b|\boutside (?:of )?(?:the |a )?flood ?zone\b|\b(?:flood ?)?zone x\b/i, 'None'], [/\bpart(?:ially)? in (?:a |the )?flood\w*\b|\bsome flood\w*\b/i, 'Partial'], [/\bflood ?zone (?:a|ae|ve|v)\b|\bin (?:a |the )?flood ?zone\b|\bflood ?plain\b/i, 'In flood zone']]);
  one('how', [[/\bdouble[- ]clos(?:e|ing)\b/i, 'double_close'], [/\bassign(?:ment|able)\b/i, 'assignment']]);
  hit(/\bzon(?:ed|ing)(?:\s+is)?\s*(?:as\s+)?:?\s*(residential|agricultural|commercial|industrial|mixed[- ]use|[A-Z]{1,4}-?\d{0,3}[A-Z]?)\b/i, (m) => { const z = m[1]; if (/^(is|as|for|the|and|to|in|by|of)$/i.test(z)) return false; v.zon = z.length > 4 ? z[0].toUpperCase() + z.slice(1).toLowerCase() : z.toUpperCase(); }); if (!v.zon) hit(/\b([A-Z]{1,3}-?\d{1,3}[A-Z]?)\s+zon(?:ed|ing)\b/i, (m) => { v.zon = m[1].toUpperCase(); });
  return { v, hid: all.reduce((n, q) => n + q[1], 0) };
};
/* reads how a wholesaler works */
const HOW = ['Direct mail', 'Texting', 'Cold calling', 'Driving for dollars', 'Online ads / SEO'], KIND = ['Vacant land', 'Infill lots', 'Rural acreage', 'Mobile home lots', 'Farm / ranch'], YEARS = ['Under 1 year', '1–2 years', '3–5 years', '5+ years'], CLOSE = ['Assignment', 'Double close'];
LM.readWork = (t) => { const on = (l) => l.filter((q) => q[0].test(t)).map((q) => q[1]), m = /\b(\d{1,2})\s*(\+)?\s*(?:years?|yrs?)\b/i.exec(t), y = m ? +m[1] : null; return { ch: on([[/\b(direct mail|mail|mailers?|mailing|postcards?|letters?)\b/i, HOW[0]], [/\b(texts?|texting|sms)\b/i, HOW[1]], [/\b(cold[- ]?call(?:s|ing)?|calling|phone calls?|dialers?)\b/i, HOW[2]], [/\b(driving for dollars|d4d)\b/i, HOW[3]], [/\b(ads|ppc|seo|google|facebook|online)\b/i, HOW[4]]]), ty: on([[/\bvacant\b|\braw land\b/i, KIND[0]], [/\binfill\b/i, KIND[1]], [/\brural\b|\bacreage\b/i, KIND[2]], [/\bmobile homes?\b|\bmanufactured\b/i, KIND[3]], [/\bfarms?\b|\branch(es)?\b/i, KIND[4]]]), close: on([[/\bassign(ment|ments|ing|ed|s)?\b/i, CLOSE[0]], [/\bdouble[- ]?clos(e|es|ing)\b/i, CLOSE[1]]]), years: y != null ? (m[2] && y >= 5 ? YEARS[3] : y < 1 ? YEARS[0] : y <= 2 ? YEARS[1] : y <= 5 ? YEARS[2] : YEARS[3]) : /\b(new to|just start\w*|first year|under a year|less than a year)\b/i.test(t) ? YEARS[0] : '' }; };

const LAND = { road: ['Road', ['Paved', 'Gravel', 'Dirt', 'Easement', 'Landlocked']], power: ['Power', ['At road', 'On site', 'Nearby', 'None']], water: ['Water', ['Public at road', 'Well', 'None', 'Not sure']], sewer: ['Sewer', ['Public sewer', 'Septic OK', 'Septic needed', 'Not sure']], flood: ['Flood zone', ['None', 'Partial', 'In flood zone', 'Not sure']] }, TERM = { pay: ['Payment', [['cash', 'Cash'], ['seller_finance', 'Seller financing']]], close: ['Buyer closes in', [7, 14, 30, 45, 60].map((n) => [n, n + ' days'])], how: ['Transfer', [['assignment', 'Assignment'], ['double_close', 'Double close']]] }, ROWS = { ...LAND, ...TERM };
const DS = ['The land', 'Details', 'Review'], TS = ['Where you market', 'How you work', 'Review'], IN = (id, l, v, ph, x = '') => `<label class="fx-in"><span>${l}</span><input id="${id}" value="${esc(v)}" placeholder="${ph}" autocomplete="off" ${x}></label>`, blank = () => ({ id: '', st: '', co: '', apn: '', at: null, src: '', rec: 0, words: '', ac: '', price: '', road: '', power: '', water: '', sewer: '', flood: '', zon: '', pay: [], close: null, emd: '', dd: '', how: '', url: '', auto: {}, photos: [] }), newZ = () => ({ mode: 'r', c: null, r: 1.5, poly: null, ch: [], ty: [], keep: null, o: '' });

Object.assign(F, {
  /* ================= POST A DEAL ================= */
  deal(o = {}) {
    this.open('deal'); if (!this.el) return; this.l = { ...blank(), ...(o.id || o.pre ? {} : keep.get('lm2_deal') || {}), photos: [] }; const l = this.l; if (o.s) { l.st = o.s; l.co = o.c; } if (o.lng != null) { l.at = [o.lng, o.lat]; l.src = o.src || 'county'; } if (o.pre) { Object.assign(l, o.pre); l.price = l.price ? (+l.price).toLocaleString('en-US') : ''; }
    this.lp = n0(l.price) || 0; if (o.id) return this.reopen(o.id); if (o.src && o.src !== 'county' && l.co) return this.facts(); this.land(); this.atL();
  },
  async reopen(id) {
    this.steps(DS, 1); this.el.dataset.lay = 'form'; this.paint('<div class="fx-end"><p class="sub">Opening your deal…</p></div>', ''); let x; try { x = await A.deal(id); } catch (e) { x = null; } if (this.kind !== 'deal') return; if (!x) return this.paint('<div class="fx-end"><h1>This deal didn’t open.</h1><p class="sub">Close this window and try again.</p></div>', '<button class="lm-btn lm-red" data-a="close">Close</button>');
    const p = x.asking_price ?? x.price, ph = (Array.isArray(x.photos) && x.photos.length ? x.photos : x.photo_url ? [x.photo_url] : []).filter((u) => /^https:\/\//.test(u)), s = (v) => v == null ? '' : String(+v); this.l = { ...blank(), id: x.id, st: x.state || '', co: String(x.county || '').replace(/ county$/i, ''), apn: x.apn || '', apn0: x.apn || '', at: x.approx_lng != null ? [+x.approx_lng, +x.approx_lat] : null, src: 'saved', words: x.own_words || String(x.description || '').replace(/\n*Terms: [^\n]*$/, ''), ac: s(x.acres), price: p != null ? Math.round(+p).toLocaleString('en-US') : '', road: x.road_access || '', power: x.power || '', water: x.water || '', sewer: x.sewer || '', flood: x.flood_zone || '', zon: x.zoning || '', pay: Array.isArray(x.terms) ? x.terms.slice() : [], close: x.close_days || null, emd: x.emd != null ? usd(+x.emd) : '', dd: s(x.dd_days), how: x.deal_structure || '', url: x.property_url || '', photos: ph.slice(0, 10).map((url) => ({ url })) }; this.facts();
  },
  atL() { this.gl(() => { this.spotL(); if (this.l.at) this.nearL(0); else this.m.jumpTo({ center: [-88, 35.500], zoom: this.$('.fx-map').clientWidth < 700 ? 3.3 : 4.3 }); }); },
  saveL() { if (this.l.id) return; const { photos, id, ...l } = this.l; keep.set('lm2_deal', l); },
  /* buyers whose area is here, and those whose size and price also fit */
  wanted() { const l = this.l, ac = +l.ac, p = n0(l.price) || 0; if (!l.at && !l.co) return { here: [], fit: [] }; const here = LM.buyers().map((x) => { let b = null, f = null, mi = 1e9; x.all.forEach((q) => { const d = l.at ? miles(l.at[1], l.at[0], q.lat, q.lng) : 1e9, h = q.s === l.st && bare(q.c) === bare(l.co) || d <= (q.r || 1); if (!h) return; if (!b || d < mi) { b = q; mi = d; } if (ac > 0 && p > 0 && fits(q, ac, p)) f = q; }); return b && { ...x, b: f || b, f: !!f, mi }; }).filter(Boolean).sort((a, b) => b.f - a.f || (b.b.p ? 1 : 0) - (a.b.p ? 1 : 0) || a.mi - b.mi); return { here, fit: here.filter((x) => x.f) }; },
  whereL() { const l = this.l; return l.co ? full(l.co) + ', ' + l.st : ''; },
  tell(t) { const e = this.$('.fx-err'); if (e) { e.textContent = t; if (t) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } },
  land(soft) {
    const l = this.l, st = LM.geo.states.slice().sort((a, b) => a.n < b.n ? -1 : 1), w = this.wanted().here.length, s = l.src; this.i = 0; this.el.dataset.lay = 'map'; this.steps(DS, 0); this.tools(); this.$('.fx-note').textContent = l.at ? '' : 'Tap the map to drop your pin';
    this.paint(`<h1>Where is the land?</h1><p class="sub">Type the APN, search an address above, or tap the map. You can drag the pin.</p><div class="fx-row"><label class="fx-in"><span>State</span><select id="lst"><option value="">Select state</option>${st.map((q) => `<option value="${q.a}"${q.a === l.st ? ' selected' : ''}>${q.n}</option>`).join('')}</select></label><label class="fx-in"><span>County</span><select id="lco"${l.st ? '' : ' disabled'}><option value="">Select county</option>${this.cosL()}</select></label></div><div class="fx-apn">${IN('lap', 'APN <em>Optional</em>', l.apn, 'e.g. 07-123-456', 'maxlength="80" spellcheck="false"')}<button class="lm-btn sm lm-ghost" data-a="findApn">Find the lot</button></div><p class="fx-err" role="alert"></p>${l.at && l.co ? `<div class="fx-card spot gr">${I.pin}<div><b>${esc(this.whereL())}</b><span>${[s === 'county' ? 'The pin is at the center of the county. Drag it onto the land.' : s === 'apn' ? 'Lot found by its APN' + (l.rec ? ', ' + num(l.rec) + ' acres in the county record' : '') + '.' : '', w ? pl(w, 'buyer') + (w === 1 ? ' wants' : ' want') + ' land here.' : s === 'county' ? '' : 'No buy box here yet. You can still post it.'].filter(Boolean).join(' ')}</span></div></div>` : ''}<p class="fx-fine">Buyers see about where it is. If you add the APN, they also see that number and the outline of the lot.</p>`,
      `<button class="lm-btn lm-green" data-a="facts"${l.at && l.co ? '' : ' disabled'}>Continue ${I.go}</button>`, soft); if (!soft) this.$('.fx-find input').value = '';
  },
  cosL() { return counties(this.l.st).map((c) => c.n).sort().map((n) => `<option value="${esc(n)}"${bare(n) === bare(this.l.co) ? ' selected' : ''}>${esc(n)}</option>`).join(''); },
  put(lng, lat, src) { const l = this.l; l.at = [+lng.toFixed(6), +lat.toFixed(6)]; l.src = src; if (src !== 'apn') { if (src !== 'county') { const c = LM.countyAt(lng, lat); if (c) { l.st = c.s; l.co = c.c; } } if (l.rec && l.auto.ac) { l.ac = ''; delete l.auto.ac; } l.rec = 0; } this.saveL(); this.land(true); this.spotL(); if (src !== 'drag') this.nearL(); },
  nearL(ms) { const l = this.l; if (l.at && this.mok) this.see(LM.circle(l.at[0], l.at[1], l.src === 'county' ? 15 : .8), 15.4, ms); },
  spotL() { if (!this.mok || this.kind !== 'deal') return; this.clear(); const l = this.l; this.m.getSource('areas').setData(this.fc([])); LM.focus(this.m, null); if (!l.at) return; const e = document.createElement('div'); e.className = 'dpin lt' + (l.src === 'county' ? ' new' : ''); e.innerHTML = '<span class="tg"><span><b>Your land</b></span></span>'; const k = new maplibregl.Marker({ element: e, draggable: this.i === 0 }).setLngLat(l.at).addTo(this.m); k.on('dragstart', () => { e.classList.add('drag'); e.classList.remove('new'); }); k.on('dragend', () => { const q = k.getLngLat(); this.put(q.lng, q.lat, 'drag'); }); this.mk.push(k); },
  async findApn() {
    const l = this.l; if (!l.st || !l.co) return this.tell('Choose the state and county first.'); if (!tidy(l.apn)) { this.tell('Type the APN first.'); this.$('#lap').focus(); return; } if (this.busy || !(await A.need({ role: 'wholesaler', why: 'APN search is for members. Create your free account or log in to find the exact lot.' })) || this.kind !== 'deal' || this.i) return;
    const b = this.$('[data-a=findApn]'); this.busy = true; b.disabled = true; b.textContent = 'Finding…'; this.tell(''); try { const r = await A.apn(l.apn, l.co, l.st); if (this.kind !== 'deal' || this.i) return; l.rec = r.acres; if (r.acres && (!l.ac || l.auto.ac)) { l.ac = String(r.acres); l.auto.ac = 1; } this.put(r.lng, r.lat, 'apn'); } catch (e) { this.tell((e.message || 'The search didn’t work.') + ' You can also drag the pin onto the land.'); } finally { this.busy = false; const q = this.$('[data-a=findApn]'); if (q) { q.disabled = false; q.textContent = 'Find the lot'; } }
  },
  backL() { this.land(); this.m ? (this.m.resize(), this.spotL(), this.nearL(0)) : this.atL(); },
  facts() {
    const l = this.l; if (!l.at || !l.co) return this.tell('Drop the pin on the land first.'); this.i = 1; this.el.dataset.lay = 'form'; this.steps(DS, 1); this.tools(); this.$('.fx-note').textContent = '';
    this.paint(`<div class="fx-cols dl"><form><h1>${l.id ? 'Edit your deal' : 'Tell buyers about it'}</h1><p class="sub">Write it like a text to a buyer. We fill in the details below and you check them.</p><textarea id="lwo" rows="5" maxlength="3000" aria-label="Your deal in your own words" placeholder="Paved road, power at the road, no flood zone. Zoned AR. $39,500 cash, close in 14 days. Assignment.">${esc(l.words)}</textarea><div class="dl-hid"></div><div class="fx-row">${IN('lac', 'Acres', l.ac, 'e.g. 3.2', 'inputmode="decimal"')}<label class="fx-in usd"><span>Asking price</span><div>$<input id="lpr" value="${esc(l.price)}" placeholder="39,500" inputmode="numeric" autocomplete="off"></div></label></div><div class="fx-in"><span>Photos <em>Up to 10. The first one is the cover</em></span><div class="dl-ph"></div><input id="lph" type="file" accept="image/*" multiple hidden></div><h2>The land <small>Optional</small></h2><div class="dl-set">${Object.keys(LAND).map((k) => `<div class="rw" data-k="${k}"></div>`).join('')}<label class="rw"><span>Zoning</span><input id="lzo" value="${esc(l.zon)}" maxlength="60" placeholder="e.g. AR or R-1" autocomplete="off"></label></div><h2>The terms <small>Optional</small></h2><div class="dl-set">${Object.keys(TERM).map((k) => `<div class="rw" data-k="${k}"></div>`).join('')}<label class="rw"><span>Earnest money</span><input id="lem" value="${esc(l.emd)}" placeholder="$2,000" inputmode="numeric" autocomplete="off"></label><label class="rw"><span>Inspection days</span><input id="ldd" value="${esc(l.dd)}" placeholder="e.g. 10" inputmode="numeric" autocomplete="off"></label><label class="rw"><span>Link</span><input id="lur" type="url" value="${esc(l.url)}" placeholder="https://" inputmode="url" autocomplete="off"></label></div><p class="fx-err" role="alert"></p></form><aside><p class="dl-h">How buyers see it</p><div class="dl-c"></div></aside></div>`,
      `<button class="lm-btn lm-ghost" data-a="backL" aria-label="Back">${I.back}</button><button class="lm-btn lm-green" data-a="check">Review your deal ${I.go}</button>`); Object.keys(ROWS).forEach((k) => this.rowL(k)); this.phL(); this.heardL();
  },
  rowL(k) { const r = this.$('.rw[data-k=' + k + ']'), l = this.l, [t, o] = ROWS[k], v = l[k], extra = k === 'close' && v && !o.some((q) => q[0] === v) ? [[v, v + ' days']] : []; if (r) r.innerHTML = `<span>${t}</span><div class="cs" role="group" aria-label="${t}">${[...o, ...extra].map((q) => { const [a, b] = Array.isArray(q) ? q : [q, q], on = Array.isArray(v) ? v.includes(a) : v === a; return `<button type="button" aria-pressed="${on}" data-a="chipL:${k}|${esc(a)}">${esc(b)}</button>`; }).join('')}</div>`; },
  chipL(x) { const i = x.indexOf('|'), k = x.slice(0, i), l = this.l; let v = x.slice(i + 1); if (k === 'close') v = +v; if (Array.isArray(l[k])) l[k] = l[k].includes(v) ? l[k].filter((q) => q !== v) : [...l[k], v]; else l[k] = l[k] === v ? (k === 'close' ? null : '') : v; delete l.auto[k]; this.rowL(k); this.liveL(); },
  /* the words fill in what the person has not set by hand */
  heardL() {
    const l = this.l, r = LM.readDeal(l.words), v = r.v, set = { lac: 'ac', lpr: 'price', lzo: 'zon', lem: 'emd', ldd: 'dd' }, txt = { ac: (q) => String(q), price: (q) => Math.round(q).toLocaleString('en-US'), emd: (q) => usd(q), dd: String, zon: String };
    for (const k of ['ac', 'price', 'zon', 'emd', 'dd', ...Object.keys(ROWS)]) { const no = Array.isArray(l[k]) ? !l[k].length : !l[k], got = v[k] != null; if (got && (l.auto[k] || no)) { l[k] = txt[k] ? txt[k](v[k]) : Array.isArray(v[k]) ? v[k].slice() : v[k]; l.auto[k] = 1; } else if (!got && l.auto[k] && !(k === 'ac' && l.rec)) { l[k] = k === 'pay' ? [] : k === 'close' ? null : ''; delete l.auto[k]; } }
    for (const id in set) { const i = this.$('#' + id); if (i && document.activeElement !== i && i.value !== l[set[id]]) i.value = l[set[id]]; } Object.keys(ROWS).forEach((k) => this.rowL(k)); this.$('.dl-hid').innerHTML = r.hid ? `<p class="fx-warn">We took out the part with your contract price or fee. Buyers never see it.</p>` : ''; this.liveL();
  },
  liveL() { this.saveL(); const c = this.$('.dl-c'); if (c) c.innerHTML = this.cardL(); },
  /* the photo grid, shared by Post a deal and Send a deal */
  pho() { return this.kind === 'send' ? this.pics : this.l.photos; }, phOk() { this.phL(); if (this.kind === 'send') this.keepD(); else this.liveL(); },
  phL() { const l = this.pho(), b = this.$('.dl-ph'); if (!b) return; b.innerHTML = l.map((p, i) => `<figure style="background-image:url(&quot;${esc(p.url || p.obj)}&quot;)">${i ? `<button type="button" data-a="topPh:${i}" aria-label="Make this the cover">${J.star}</button>` : '<figcaption>Cover</figcaption>'}<button type="button" class="rm" data-a="cutPh:${i}" aria-label="Remove photo">${I.x}</button></figure>`).join('') + (l.length < 10 ? `<button type="button" class="add" data-a="addPh">${J.cam}<b>${l.length ? 'Add more' : 'Add photos'}</b></button>` : ''); },
  addPh() { this.$('#lph').click(); }, cutPh(i) { const p = this.pho().splice(+i, 1)[0]; if (p && p.obj) URL.revokeObjectURL(p.obj); this.phOk(); }, topPh(i) { const l = this.pho(), p = l.splice(+i, 1)[0]; l.unshift(p); this.phOk(); },
  addPics(t) { const l = this.pho(), ok = [...t.files].filter((f) => /^image\//.test(f.type) || !f.type), room = 10 - l.length; this.tell(ok.length > room ? 'You can add up to 10 photos, so we kept the first ones.' : ok.length < t.files.length ? 'Only photos can go here.' : ''); ok.slice(0, room).forEach((file) => l.push({ file, obj: URL.createObjectURL(file) })); t.value = ''; this.phOk(); },
  termsL() { const l = this.l; return [l.pay.map((q) => (q === 'cash' ? 'Cash' : 'Seller financing')).join(' or '), l.close && 'Close in ' + l.close + ' days', n0(l.emd) > 0 && usd(n0(l.emd)) + ' earnest money', l.dd !== '' && +l.dd >= 0 && l.dd + '-day inspection', l.how && (l.how === 'assignment' ? 'Assignment' : 'Double close')].filter(Boolean); },
  descL() { const t = this.termsL(), d = LM.dealText(this.l.words), e = t.length && !/^Terms: /m.test(d) ? 'Terms: ' + t.join(' · ') + '.' : ''; return e ? [LM.short(d, 596 - e.length), e].filter(Boolean).join('\n\n') : d; },
  cardL() { const l = this.l, p = n0(l.price) || 0, hit = p !== this.lp && p > 0; this.lp = p; return LM.dealCard({ price: p, acres: +l.ac || 0, place: this.whereL(), photos: l.photos.map((q) => q.url || q.obj), at: l.src !== 'county' ? l.at : null, tiles: [['Road', l.road], ['Power', l.power], ['Water', l.water], ['Sewer', l.sewer], ['Zoning', l.zon], ['Flood zone', l.flood]].filter((q) => q[1]), tags: this.termsL(), text: LM.short(LM.dealText(l.words), 420) }, { hit }); },
  check() {
    const l = this.l, bad = (id, t) => { this.tell(t); const i = this.$('#' + id); if (i) i.focus(); }; if (!(+l.ac > 0)) return bad('lac', 'Add the acres.'); if (!(n0(l.price) > 0)) return bad('lpr', 'Add your asking price.'); if (l.url.trim() && !/^https:\/\/\S+$/.test(l.url.trim())) return bad('lur', 'The link has to start with https://');
    const said = LM.readDeal(l.words).v, off = [said.price && Math.abs(said.price - n0(l.price)) > 1 && ['price', usd(said.price), usd(n0(l.price))], said.ac && Math.abs(said.ac - +l.ac) > .06 && ['size', num(said.ac) + ' acres', num(+l.ac) + ' acres']].filter(Boolean), warn = off.map((q) => `<p class="fx-warn">Your text says ${q[1]}, but the ${q[0]} you set is ${q[2]}. Go back if one of them is wrong.</p>`).join('');
    this.i = 2; this.steps(DS, 2); const w = this.wanted(), f = w.fit, n = f.length; this.paint(`<div class="fx-cols dl rv"><div><h1>${l.id ? 'Check your changes' : 'Check it and publish'}</h1><p class="sub">This is what buyers see when they open your deal on the map.</p>${warn}${this.cardL()}<p class="fx-err" role="alert"></p>${A.me ? '' : '<p class="fx-test">You create your free account or log in when you publish. Your deal is kept.</p>'}</div><aside class="fx-card dl-who"><b class="lm-num">${n}</b><h3>${n === 1 ? 'buy box fits this deal' : 'buy boxes fit this deal'}</h3><p>${n ? 'They get an alert when you publish. Buyer Pro right away, free members after 24 hours.' : 'None in this county at this size and price yet. It still shows on the map: right away for Buyer Pro, in 24 hours for everyone else.'}</p>${n ? `<ul>${f.slice(0, 5).map((x) => `<li>${av(x.b, 'md')}<span><b>${esc(name(x.b))}</b><small>${esc(wants(x.b).join(', '))}</small></span></li>`).join('')}</ul>${n > 5 ? `<small>And ${n - 5} more</small>` : ''}` : ''}</aside></div>`, `<button class="lm-btn lm-ghost" data-a="facts" aria-label="Back">${I.back}</button><button class="lm-btn lm-green" data-a="postL">${l.id ? 'Save changes' : 'Publish deal'}</button>`);
  },
  async postL() {
    if (this.busy) return; const l = this.l; if (!(await A.need({ role: 'wholesaler', why: 'Create your free account to put this deal on the map. What you wrote is kept.' })) || this.kind !== 'deal') return;
    try {
      this.work(l.id ? 'Saving…' : 'Publishing…'); if (!(await A.gate('publish your deal'))) return this.oops('Confirm your email, then press Publish again. Your deal is kept.');
      if (!l.id) { const q = await A.sb.rpc('lm_my_deal_quota'); if (q.data && q.data.plan === 'free' && q.data.used >= 3) return this.oops('You’ve posted your 3 free deals this month. Wholesaler Pro has no limit, or wait until the 1st.'); }
      const id = await A.saveDeal({ ...l, price: n0(l.price), emd: n0(l.emd), desc: this.descL() }, (t) => this.work(t)), was = !!l.id, u = SITE + '/d/' + id; keep.del('lm2_deal'); this.work(''); await A.fresh(); this.link = u; const n = this.wanted().fit.length;
      this.end(was ? 'Your changes are live' : 'Your deal is on the map', was ? 'Buyers see the new version now.' : n ? pl(n, 'buy box fits', 'buy boxes fit') + ' it and will get an alert. Buyer Pro members see it right away, everyone else in 24 hours.' : 'Buyer Pro members see it right away and everyone else in 24 hours. You can also send it straight to the buyers you choose.', `<button class="lm-btn lm-ghost" data-a="${was ? 'close' : 'sendToo'}">${was ? 'Done' : 'Send it to buyers'}</button><button class="lm-btn lm-green" data-a="seeIt:d|${esc(id)}">See it on the map</button>`, id ? `<button class="dl-link" data-a="copyL">${J.link}<span>${esc(u.replace('https://', '').slice(0, 38))}…</span><b>Copy link</b></button>` : '');
    } catch (e) { this.oops(e); }
  },
  copyL(v, b) { const t = b.querySelector('b'); if (navigator.clipboard) navigator.clipboard.writeText(this.link).then(() => { t.textContent = 'Copied'; setTimeout(() => { t.textContent = 'Copy link'; }, 1800); }, () => {}); },
  sendToo() { const l = this.l; keep.set('lm2_send', { st: l.st, co: l.co, apn: l.apn, ac: l.ac, price: l.price, zon: l.zon, at: l.at, src: l.src, rec: l.rec || 0, close: '', sale: { assignment: 'Assignment of contract', double_close: 'Double close' }[l.how] || '', fee: '', exp: '', con: 'LandMatch chat', notes: LM.short(LM.dealText(l.words), 700) }); this.send({ pics: l.photos.slice(), go: true }); },
  dealT(t, ch) {
    const id = t.id, l = this.l; let v = t.value; if (id === 'lph') { if (ch) this.addPics(t); return; }
    if (id === 'lst') { if (ch && v !== l.st) { l.st = v; l.co = ''; if (l.at) { l.at = null; l.src = ''; } this.saveL(); this.land(true); this.spotL(); this.$('#lco').focus(); } return; } if (id === 'lco') { if (ch && v !== l.co) { l.co = v; const c = counties(l.st).find((q) => q.n === v); if (c) this.put(c.lng, c.lat, 'county'); } return; } if (id === 'lap') { l.apn = v; this.saveL(); this.tell(''); return; } if (id === 'lwo') { l.words = v; if (!ch) this.heardL(); return; }
    const k = { lac: 'ac', lpr: 'price', lzo: 'zon', lem: 'emd', ldd: 'dd', lur: 'url' }[id]; if (!k) return; if (id === 'lpr' || id === 'lem') { const n = v.replace(/[^\d]/g, ''); v = t.value = n ? (id === 'lem' ? '$' : '') + (+n).toLocaleString('en-US') : ''; } if (id === 'lac') v = t.value = v.replace(/[^\d.]/g, ''); if (id === 'ldd') v = t.value = v.replace(/[^\d]/g, '').slice(0, 3); if (l[k] !== v) { l[k] = v; delete l.auto[k]; } this.tell(''); this.liveL();
  },

  /* ================= THE WHOLESALER'S MAP ================= */
  turf(o = {}) {
    this.open('turf'); if (!this.el) return; const d = keep.get('lm2_turf') || {}; this.t = { zs: [newZ()], zi: 0, text: '', years: '', close: [], company: '', phone: true, photo: '', row: null, had: 0, hand: {}, ...d }; this.t.zs = this.t.zs.map((z) => ({ ...newZ(), ...z })); this.hist = []; this.armed = false; this.me_(); if (o.lng != null) { const z = this.t.zs[0]; z.c = [o.lng, o.lat]; z.mode = 'r'; } this.b = this.t.zs[this.t.zi] || this.t.zs[0]; this.turf0(); this.go0(); if (A.me) this.loadT();
  },
  me_() { if (!A.me) return; const t = this.t, p = A.prof; if (!t.company) t.company = tidy(p.company); if (!t.hand.phone) t.phone = p.bb_show_phone !== false; },
  /* the areas already published come in first, so nothing gets lost */
  async loadT() { let r; try { r = await A.area(); } catch (e) { return; } const z = r && Array.isArray(r.zones) ? r.zones : []; if (this.kind !== 'turf' || this.i || this.busy) return; this.t.row = r; if (!z.length) return; this.fromT(r); this.turf0(); this.go0(); },
  fromT(r) { const t = this.t, z = r.zones; t.row = r; t.had = z.length; t.zs = z.map((q) => { const g = q.polygon && q.polygon.coordinates && q.polygon.coordinates[0], o = { ...newZ(), mode: g ? 'd' : 'r', c: [+q.lng, +q.lat], r: Math.max(.25, +q.radius_mi || 1), poly: g ? g.slice(0, -1).map((p) => [+p[0], +p[1]]) : null, ch: (q.channels || []).filter((c) => HOW.includes(c)), ty: (q.types || []).filter((c) => KIND.includes(c)), keep: q.county || q.state ? { county: q.county, state: q.state, zips: q.zips || [] } : null }; o.o = this.sig(o); if (q.zips && q.zips.length) { o.zips = q.zips.map(String); o.zk = o.o; } return o; }); t.zi = 0; this.b = t.zs[0]; t.text = String(r.about_text || z[0].note || r.note || ''); t.years = YEARS.includes(r.years_bucket || z[0].years) ? r.years_bucket || z[0].years : ''; t.close = (r.close_methods && r.close_methods.length ? r.close_methods : z[0].close || []).filter((c) => CLOSE.includes(c)); t.hand = { ...t.hand, ch: 1, ty: 1, years: 1, close: 1 }; },
  saveT() { const t = this.t; if (t.row && t.had) return; const { zs, zi, text, years, close, company, phone, hand } = t; keep.set('lm2_turf', { zs: zs.map(({ mode, c, r, poly, ch, ty }) => ({ mode, c, r, poly, ch, ty })), zi, text, years, close, company, phone, hand }); },
  hasZ(z) { return z.mode === 'r' ? !!z.c : !!z.poly; }, ringZ(z) { return z.mode === 'r' ? LM.circle(z.c[0], z.c[1], z.r) : [...z.poly, z.poly[0]]; }, rest() { return this.t.zs.filter((z) => z !== this.b && this.hasZ(z)).map((z) => this.poly(this.ringZ(z), { col: '#A855F7', o: 1, dash: 1 })); },
  onZ(z, f) { const b = this.b; this.b = z; const r = f.call(this); this.b = b; return r; }, atZ(z) { return z.keep && z.keep.county && z.o === this.sig(z) ? [z.keep.county, z.keep.state].filter(Boolean).join(', ') : this.hasZ(z) ? this.onZ(z, this.spotT) : ''; }, listT() { const p = this.placesT(); return p.length < 3 ? p.join(' and ') : 'your ' + p.length + ' areas'; }, placesT() { return [...new Set(this.t.zs.filter((z) => this.hasZ(z)).map((z) => this.atZ(z)))]; },
  buyersT() { const m = new Set(); for (const z of this.t.zs) { if (!this.hasZ(z)) continue; const [c, s] = [this.onZ(z, this.mid), this.onZ(z, this.spot)]; LM.geo.boxes.forEach((b) => { if (s && b.s === s.s && bare(b.c) === bare(s.c) || miles(c[1], c[0], b.lat, b.lng) <= (z.r || 1) + (b.r || 1)) m.add(b.owner || b.who || b.id || b.c + b.s + b.d); }); } return m.size; },
  turf0(soft) {
    const at = document.activeElement && document.activeElement.id === 'fxr', t = this.t, b = this.b, L = A.lim(), top = Math.max(L.areaR, b.r), cap = this.cap(), a = this.sq(), o = this.over(), h = this.has(), max = Math.max(L.areas, t.had, t.zs.length), ok = t.zs.some((z) => this.hasZ(z)) && !t.zs.some((z) => this.hasZ(z) && this.onZ(z, this.over)), n = h ? this.buyersT() : 0; this.i = 0; this.el.dataset.lay = 'map'; this.steps(TS, 0); this.tools();
    this.paint(`<h1>Where are you marketing right now?</h1><p class="sub">Mark where you have campaigns running as a wholesaler. Buyers who want land there can find you and ask for deals.</p>${max > 1 ? `<div class="fx-tabs">${t.zs.map((z, i) => `<button data-a="pickZ:${i}" aria-pressed="${z === b}"><b>Area ${i + 1}</b><small>${esc(this.atZ(z) || 'Not marked yet')}</small></button>`).join('')}${t.zs.length < max ? `<button class="add" data-a="addZ">${I.plus}Add area</button>` : ''}</div>` : ''}${b.mode === 'r' ? `<div class="fx-lab"><label for="fxr">Radius</label><b>${b.r.toFixed(1)} mi <small>${(Math.PI * b.r ** 2).toFixed(1)} sq mi</small></b></div><input class="lm-range vi" id="fxr" type="range" min="0.5" max="${top}" step="0.1" value="${b.r}" style="--v:${(b.r - .5) / (top - .5) * 100}%"><div class="fx-ends"><span>0.5 mi</span><span>${top} mi${L.wpro ? '' : ', free limit'}</span></div>` : `<div class="fx-lab"><span>Your shape</span><b>${a.toFixed(1)} <small>of ${cap.toFixed(1)} sq mi</small></b></div><div class="fx-bar"><i style="width:${Math.min(100, a / cap * 100)}%"${o ? ' class="bad"' : ''}></i></div>`}${o ? `<p class="fx-warn">That is over your limit of ${cap.toFixed(1)} sq mi. Draw a smaller area to continue.</p>` : ''}${h ? `<div class="fx-card spot vi">${I.pin}<div><b>${esc(this.atZ(b))}</b>${this.zipsC()}<span>${n ? pl(n, 'buyer') + (n === 1 ? ' wants' : ' want') + ' land in your ' + (t.zs.length > 1 ? 'areas' : 'area') : 'No buy box here yet. You’ll be the first one buyers find.'}</span></div></div>` : ''}${t.zs.length > 1 ? `<button class="lm-link fx-cut" data-a="cutZ">Remove area ${t.zs.indexOf(b) + 1}</button>` : ''}<p class="fx-fine">${L.wpro ? 'Wholesaler Pro includes ' + L.areas + ' areas, up to 3 miles each.' : `Free includes 1 area, up to 1.5 miles. <a href="${SITE}/pricing" target="_blank" rel="noopener">Wholesaler Pro</a> gives you 5, up to 3 miles each.`}</p>`,
      `<button class="lm-btn lm-violet" data-a="turf1"${ok ? '' : ' disabled'}>Continue ${I.go}</button>`, soft); if (at) this.$('#fxr').focus({ preventScroll: true }); if (!soft) this.$('.fx-find input').value = '';
  },
  pickZ(i) { const t = this.t; t.zi = +i; this.b = t.zs[t.zi]; this.hist = []; this.armed = this.b.mode === 'd' && !this.b.poly; this.turf0(true); this.area(); this.zip(); if (this.has()) this.fit(); }, addZ() { const t = this.t, z = newZ(); z.r = Math.min(1.5, this.maxR()); z.ch = t.zs[0].ch.slice(); z.ty = t.zs[0].ty.slice(); t.zs.push(z); this.pickZ(t.zs.length - 1); }, cutZ() { const t = this.t; t.zs.splice(t.zs.indexOf(this.b), 1); this.pickZ(Math.max(0, t.zi - 1)); this.saveT(); },
  turf1() {
    const t = this.t; t.zs = t.zs.filter((z) => this.hasZ(z)); if (!t.zs.includes(this.b)) { this.b = t.zs[0]; t.zi = 0; } this.i = 1; this.el.dataset.lay = 'map words'; this.steps(TS, 1); this.tools(); this.area();
    this.paint(`<h1>How do you work?</h1><p class="sub">Tell buyers how you find land, in your own words. We mark the rest for you.</p><textarea id="two" rows="4" maxlength="2000" aria-label="How you work, in your own words" placeholder="I mail and text vacant land owners in ${esc(this.placesT()[0] || 'my county')}. I assign most deals. Wholesaling for 3 years.">${esc(t.text)}</textarea><div class="dl-set tf"><div class="rw" data-t="ch"></div><div class="rw" data-t="ty"></div><div class="rw" data-t="close"></div><div class="rw" data-t="years"></div></div>`, `<button class="lm-btn lm-ghost" data-a="backT" aria-label="Back">${I.back}</button><button class="lm-btn lm-violet" data-a="turf2">Review ${I.go}</button>`); this.heardT(); setTimeout(() => this.m && this.m.resize(), 40);
  },
  backT() { this.turf0(); this.m && (this.m.resize(), this.area(), this.has() && this.fit(0)); },
  unionT(k) { return [...new Set(this.t.zs.flatMap((z) => z[k]))]; },
  chipsT() { const t = this.t, R = { ch: ['You find land with', HOW, this.unionT('ch')], ty: ['You send buyers', KIND, this.unionT('ty')], close: ['You close with', CLOSE, t.close], years: ['Wholesaling for', YEARS, [t.years]] }; for (const k in R) { const e = this.$('.rw[data-t=' + k + ']'); if (e) e.innerHTML = `<span>${R[k][0]}</span><div class="cs" role="group" aria-label="${R[k][0]}">${R[k][1].map((v) => `<button type="button" aria-pressed="${R[k][2].includes(v)}" data-a="chipT:${k}|${v}">${v}</button>`).join('')}</div>`; } },
  chipT(x) { const i = x.indexOf('|'), k = x.slice(0, i), v = x.slice(i + 1), t = this.t, flip = (a) => (a.includes(v) ? a.filter((q) => q !== v) : [...a, v]); t.hand[k] = 1; if (k === 'years') t.years = t.years === v ? '' : v; else if (k === 'close') t.close = flip(t.close); else { const on = !this.unionT(k).includes(v); t.zs.forEach((z) => { z[k] = on ? [...new Set([...z[k], v])] : z[k].filter((q) => q !== v); }); } this.chipsT(); this.saveT(); },
  heardT() { const t = this.t, r = LM.readWork(t.text); if (!t.hand.ch) t.zs.forEach((z) => { z.ch = r.ch.slice(); }); if (!t.hand.ty) t.zs.forEach((z) => { z.ty = r.ty.slice(); }); if (!t.hand.close) t.close = r.close; if (!t.hand.years) t.years = r.years; this.chipsT(); this.saveT(); },
  turf2() {
    const t = this.t, w = { who: tidy(t.company) || (A.me ? A.name() : 'Your name'), img: t.photo || (A.me ? A.img() : '') }, n = this.buyersT(), tags = [...this.unionT('ch'), ...this.unionT('ty')], line = [t.years && 'Wholesaling ' + t.years.replace('Under', 'under'), t.close.join(' or ').toLowerCase()].filter(Boolean).join(', '); this.i = 2; this.el.dataset.lay = 'map words'; this.steps(TS, 2); this.tools(); this.area();
    this.paint(`<h1>Check it and post it</h1><p class="sub">This is what buyers see when they tap your pin.</p><article class="fx-card prev vi"><div class="fx-me"><button class="fx-ph" data-a="photoT" aria-label="${w.img ? 'Change' : 'Add'} photo or logo">${av(w, 'xl wh')}<span>${w.img ? I.pen : I.plus}</span></button><div><b id="tnm">${esc(w.who)}</b><span>Wholesaler</span><button class="lm-link" data-a="photoT">${w.img ? 'Change photo' : 'Add photo or logo'}</button></div></div>${this.placesT().map((q) => `<p class="where">${I.pin}${esc(q)}</p>`).join('')}${t.text.trim() ? `<p class="said">${esc(LM.short(t.text, 400))}</p>` : ''}${tags.length ? `<div class="fx-tags">${tags.map((q) => `<span>${esc(q)}</span>`).join('')}</div>` : ''}${line ? `<p class="ln">${esc(line[0].toUpperCase() + line.slice(1))}</p>` : ''}</article><input type="file" accept="image/jpeg,image/png,image/webp" id="tph" hidden>${IN('tco', 'Company <em>Optional</em>', t.company, 'Your LLC', 'maxlength="80" autocomplete="organization"')}<label class="fx-sw"><span><b>Let buyers call or text you</b><small>Pro members see your phone. Off: they message you here.</small></span><input type="checkbox" id="tsw" role="switch"${t.phone ? ' checked' : ''}><i></i></label><p class="fx-reach"><b class="lm-num">${n}</b> ${n === 1 ? 'buyer wants' : 'buyers want'} land in your ${t.zs.length > 1 ? 'areas' : 'area'}</p><p class="fx-err" role="alert"></p>${A.me ? '' : '<p class="fx-test">You create your free account or log in when you post it. What you marked is kept.</p>'}`, `<button class="lm-btn lm-ghost" data-a="turf1" aria-label="Back">${I.back}</button><button class="lm-btn lm-violet" data-a="postT">${t.had ? 'Save changes' : t.zs.length > 1 ? 'Post your areas' : 'Post your area'}</button>`); setTimeout(() => { if (!this.m) return; this.m.resize(); this.m.getSource('areas').setData(this.fc(this.rest())); this.see(t.zs.flatMap((z) => this.ringZ(z)), 13.5, 600); }, 40);
  },
  photoT() { this.$('#tph').click(); },
  async postT(v, b, ev, sure) {
    if (this.busy) return; const t = this.t; if (!(await A.need({ role: 'wholesaler', why: 'Create your free account to show buyers where you wholesale. What you marked is kept.', pre: { company: t.company } })) || this.kind !== 'turf') return;
    try {
      this.work(t.had ? 'Saving…' : 'Publishing…'); this.me_(); if (!(await A.gate('post your area'))) return this.oops('Confirm your email, then press the button again. What you marked is kept.');
      if (!t.had && !sure) { const r = await A.area(), old = r && Array.isArray(r.zones) ? r.zones : []; t.row = r; if (old.length) { const mine = t.zs, max = A.lim().areas, was = old.map((z) => [z.county, z.state].filter(Boolean).join(', ')).filter(Boolean).join(' and '); if (old.length + mine.length <= max) { const s = { text: t.text, years: t.years, close: t.close }; this.fromT(r); t.zs = [...t.zs, ...mine]; Object.keys(s).forEach((k) => { if (s[k] && s[k].length) t[k] = s[k]; }); } else { this.work(''); return this.ask('You already have ' + (old.length > 1 ? 'areas' : 'an area') + ' in ' + (was || 'another place') + '.', 'Your plan includes ' + pl(max, 'area') + '. Do you want to change it to ' + this.listT() + '?', 'Change it to this one', 'Keep the one I have', () => this.postT(0, 0, 0, true)); } } }
      this.work('Publishing…'); const row = await A.saveArea({ ...t, zs: t.zs.map((z) => ({ ...z, keep: z.keep && z.o === this.sig(z) ? z.keep : null, mid: this.onZ(z, this.mid), sq: this.onZ(z, this.sq), ring: this.ringZ(z) })) }), where = this.listT(), was = t.had; keep.del('lm2_turf'); this.work(''); await A.fresh(); this.end(was ? 'Your changes are live' : 'You’re on the map', row.is_public === false ? 'It’s saved but hidden from the public map. You can show it from your account on LandMatch.' : 'Buyers who want land in ' + where + ' can find you now and message you.', `<button class="lm-btn lm-ghost" data-a="deal">Post a deal</button><button class="lm-btn lm-violet" data-a="seeIt:w|${esc(A.me.id)}">See it on the map</button>`);
    } catch (e) { this.oops(e); }
  },
  turfT(e, ch) { const t = this.t, id = e.id, v = e.value; if (id === 'two') { t.text = v; if (!ch) this.heardT(); } if (id === 'tco') { t.company = v; this.$('#tnm').textContent = tidy(v) || (A.me ? A.name() : 'Your name'); this.saveT(); } if (id === 'tsw') { t.phone = e.checked; t.hand.phone = 1; this.saveT(); } if (id === 'tph' && ch && e.files[0]) { const r = new FileReader(); r.onload = () => { t.photo = r.result; this.turf2(); }; r.readAsDataURL(e.files[0]); } }
});
})();
/* Send a deal to the buyers you choose, in four steps: the lot, where it is, who gets it, the terms.
   The message is the one landmatchusa.com reads. Photos and the exact spot travel in its link. */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const A = LM.acct, F = LM.flow, { esc, usd, pl, miles, bare, full, ico, I, size, av, name, fits, wants, keep, counties, n0 } = LM.fxkit, tidy = (s) => String(s || '').trim().replace(/\s+/g, ' '), num = (v) => (Math.round(+v * 100) / 100).toLocaleString('en-US'), KEY = 'lm2_send';
const SS = ['Deal details', 'Location', 'Buyers', 'Terms'], NEW = { st: '', co: '', auto: 0, apn: '', ac: '', price: '', zon: '', at: null, src: '', rec: 0, close: '', sale: '', fee: '', exp: '', con: 'LandMatch chat', notes: '' }, ends = (l) => l.join(', ').replace(/, ([^,]*)$/, ' and $1');

Object.assign(F, {
  /* ---- 1. the lot ---- */
  send(o = {}) {
    this.open('send'); if (!this.el) return; const old = keep.get(KEY) || {}, d = this.d = { ...NEW, ...old }; if (old.zy === false) d.zon = ''; delete d.zy; if (o.pics) this.pics = o.pics; this.pics = this.pics || [];
    this.to = o.to && LM.buyers().find((x) => x.k === o.to) || null; this.sel = new Set(this.to ? [this.to.k] : []); this.tried = this.moved = ''; this.lp = this.money(d.price);
    /* starts in the county of the buyer they came from, unless this deal already has its own */
    const blank = !(d.apn.trim() || d.ac || d.price || this.pics.length); if (this.to && (!d.st || d.auto && blank)) { d.st = o.s || this.to.b.s; d.co = o.c || this.to.b.c; d.auto = 1; d.at = null; d.src = ''; } else if (!this.to && d.auto && blank) { d.st = d.co = ''; d.auto = 0; d.at = null; }
    if (o.go && !this.miss().length) this.toBuyers(); else this.details();
  },
  money(v) { return n0(v) || 0; }, placeT() { const d = this.d; return d.co ? full(d.co) + ', ' + d.st : ''; }, sumT() { const d = this.d; return d.ac && d.co ? num(d.ac) + (+d.ac === 1 ? ' acre' : ' acres') + ' in ' + this.placeT() : ''; },
  exact() { const d = this.d; return !!(d.at && d.src && d.src !== 'county'); }, center() { const d = this.d, c = counties(d.st).find((q) => bare(q.n) === bare(d.co)); return c ? [c.lng, c.lat] : null; },
  miss() { const d = this.d; return [!d.st && ['sst', 'the state'], !d.co && ['sco', 'the county'], !d.apn.trim() && ['sap', 'the APN'], !(+d.ac > 0) && ['sac', 'the acreage'], !this.money(d.price) && ['spr', 'your asking price']].filter(Boolean); },
  /* the deal as the buyer gets it, updated with every key */
  cardS() {
    const d = this.d, end = this.i > 2, p = this.money(d.price), hit = p !== this.lp && p > 0; this.lp = p; const t = end ? [['APN', d.apn.trim()], ...(d.zon.trim() ? [['Zoning', d.zon.trim()]] : []), ['Closing', d.close], ['Sale type', d.sale], ...(this.money(d.fee) ? [['Assignment fee', usd(this.money(d.fee))]] : []), ...(d.exp ? [['Offer expires', d.exp]] : []), ...(d.con && d.con !== 'LandMatch chat' ? [['Best way to reach you', d.con]] : [])] : [['APN', d.apn.trim()], ['Zoning', d.zon.trim()]];
    return LM.dealCard({ price: p, acres: +d.ac || 0, place: this.placeT(), photos: this.pics.map((q) => q.url || q.obj), at: this.exact() ? d.at : null, tiles: t, text: end ? d.notes.trim() : '' }, { hit });
  },
  keepD() { keep.set(KEY, this.d); const c = this.$('.dl-c'); if (c) c.innerHTML = this.cardS(); },
  cos() { return counties(this.d.st).map((c) => c.n).sort().map((n) => `<option value="${esc(n)}"${bare(n) === bare(this.d.co) ? ' selected' : ''}>${esc(n)}</option>`).join(''); },
  details() {
    const d = this.d, st = LM.geo.states.slice().sort((a, b) => a.n < b.n ? -1 : 1), IN = (id, l, v, ph, x = '') => `<label class="fx-in"><span>${l}</span><input id="${id}" value="${esc(v)}" placeholder="${ph}" autocomplete="off" ${x}></label>`; this.i = 0; this.el.dataset.lay = 'form'; this.steps(SS, 0); this.tools();
    this.paint(`<div class="fx-cols dl"><form><h1>Send a deal to a cash buyer</h1><p class="sub">${this.to ? `Going to ${esc(name(this.to.b))}. Add the lot, then check who else wants it.` : 'Add the lot. Then you’ll see the buyers who want it and choose who gets it.'}</p><div class="fx-row"><label class="fx-in"><span>State</span><select id="sst"><option value="">Select state</option>${st.map((s) => `<option value="${s.a}"${s.a === d.st ? ' selected' : ''}>${s.n}</option>`).join('')}</select></label><label class="fx-in"><span>County</span><select id="sco"${d.st ? '' : ' disabled'}><option value="">Select county</option>${this.cos()}</select></label></div><div class="fx-row">${IN('sap', 'APN (parcel number)', d.apn, 'e.g. 07-123-456', 'maxlength="80" spellcheck="false"')}${IN('sac', 'Acreage', d.ac, 'e.g. 3', 'inputmode="decimal"')}</div><div class="fx-row pz"><label class="fx-in big"><span>Asking price</span><div>$<input id="spr" value="${esc(d.price)}" placeholder="60,000" inputmode="numeric" autocomplete="off"></div></label>${IN('szo', 'Zoning <em>Optional</em>', d.zon, 'e.g. R-20', 'maxlength="60"')}</div><div class="fx-in"><span>Photos <em>Optional, up to 10</em></span><div class="dl-ph"></div><input id="lph" type="file" accept="image/*" multiple hidden></div><p class="fx-err" role="alert"></p></form><aside><p class="dl-h">What the buyer gets</p><div class="dl-c">${this.cardS()}</div></aside></div>`, `<span class="fx-hint">No sign-up needed to continue.</span><button class="lm-btn lm-red" data-a="toSpot">Continue ${I.go}</button>`); this.phL();
  },
  toSpot() { const m = this.miss(); if (m.length) { this.tell('Please add ' + ends(m.map((q) => q[1])) + '.'); const f = this.$('#' + m[0][0]); if (f) f.focus(); return; } this.locate(); },

  /* ---- 2. where it is: the deal is on the map and moves with the finger ---- */
  locate(soft) {
    soft = soft === true; const d = this.d; this.i = 1; this.el.dataset.lay = 'map'; this.steps(SS, 1); this.tools(); if (!d.at) { d.at = this.center(); d.src = 'county'; d.rec = 0; } const c = d.src === 'county'; this.note(c && !this.finding ? 'drag' : '');
    const say = this.finding ? 'Looking for the lot by its APN…' : c ? 'The pin is in the middle of the county. If you leave it there, buyers only see the county.' : (d.src === 'apn' ? 'We found the lot by its APN' + (d.rec ? '. The county record says ' + num(d.rec) + (d.rec === 1 ? ' acre' : ' acres') : '') + '.' : 'This is the spot buyers will open.') + (this.moved ? ' It is in ' + this.moved + ', so we changed the county.' : '');
    this.paint(`<h1>Where is the lot?</h1><p class="sub">Drag the pin onto the land, or tap the map. Buyers get this exact spot.</p><div class="fx-card spot gr${c ? '' : ' ok'}">${c ? I.pin : I.ok}<div><b>${esc(this.placeT())}</b><span>${esc(say)}</span></div></div>${d.src === 'apn' && !this.finding ? '' : `<button class="lm-btn lm-ghost fx-apb" data-a="apnS"${this.finding ? ' disabled' : ''}>${I.find}<span>${this.finding ? 'Looking for it…' : 'Find it by APN'}<small>${esc(d.apn.trim())}</small></span></button>`}<p class="fx-err" role="alert"></p><p class="fx-fine">Only the buyers you choose see where it is. Satellite view helps you find the exact lot.</p>`,
      `<button class="lm-btn lm-ghost" data-a="details" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="toBuyers">See who wants it ${I.go}</button>`, soft);
    if (soft) return; this.$('.fx-find input').value = ''; this.gl(() => { if (this.kind !== 'send' || this.i !== 1) return; this.m.resize(); this.spotS(); this.nearS(0); if (A.me && c && this.tried !== this.apnK()) this.apnGo(); });
  },
  apnK() { const d = this.d; return [tidy(d.apn), d.co, d.st].join('|').toLowerCase(); },
  spotS() {
    if (!this.mok || this.kind !== 'send') return; this.clear(); this.m.getSource('areas').setData(this.fc([])); LM.focus(this.m, null); this.dealPin(true);
  },
  dealPin(move) {
    const d = this.d, at = d.at || this.center(); if (!at) return; const e = document.createElement('div'), p = this.pics[0]; e.className = 'dpin' + (move ? '' : ' sm') + (move && d.src === 'county' ? ' new' : ''); e.innerHTML = `<span class="tg">${p ? `<i style="background-image:url(&quot;${esc(p.url || p.obj)}&quot;)"></i>` : ''}<span><b>${esc(usd(this.money(d.price)))}</b><small>${esc(num(d.ac) + (+d.ac === 1 ? ' acre' : ' acres'))}</small></span></span>`; if (move) e.setAttribute('aria-label', 'Your deal. Drag it onto the lot.');
    const k = new maplibregl.Marker({ element: e, draggable: !!move }).setLngLat(at).addTo(this.m); if (move) { k.on('dragstart', () => { e.classList.add('drag'); e.classList.remove('new'); this.note(''); }); k.on('dragend', () => { const q = k.getLngLat(); this.putS(q.lng, q.lat, 'drag'); }); } this.mk.push(k);
  },
  putS(lng, lat, src) {
    const d = this.d, c = LM.countyAt(lng, lat); d.at = [+lng.toFixed(6), +lat.toFixed(6)]; d.src = src; if (src !== 'apn') d.rec = 0; this.moved = ''; if (c && (c.s !== d.st || bare(c.c) !== bare(d.co))) { this.moved = full(c.c) + ', ' + c.s; d.st = c.s; d.co = c.c; } d.auto = 0; keep.set(KEY, d); this.locate(true); this.spotS(); this.nearS();
  },
  /* from far away each tap also gets closer; once near, the map stays where the person left it */
  nearS(ms) {
    const d = this.d, m = this.m, z = m.getZoom(), t = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms ?? 1200; if (!d.at) return; if (d.src === 'county') return this.see(LM.circle(d.at[0], d.at[1], 11), 12, t); if (!this.sky && (d.src === 'apn' || d.src === 'addr')) this.sat();
    const want = d.src === 'apn' || d.src === 'addr' || ms === 0 ? 16 : z < 14 ? Math.min(15.6, Math.max(12.6, z + 2.6)) : 0; if (want) m.easeTo({ center: d.at, zoom: want, offset: [0, 30], duration: t });
  },
  async apnS() { if (this.busy || this.finding || !(await A.need({ role: 'wholesaler', why: 'APN search is for members. Create your free account or log in and we take the pin to the lot.' })) || this.kind !== 'send' || this.i !== 1) return; this.apnGo(true); },
  async apnGo(ask) {
    const d = this.d, k = this.tried = this.apnK(); this.finding = true; this.locate(true); let r = null, er = ''; try { r = await A.apn(d.apn, d.co, d.st); } catch (e) { er = e.message || 'The search didn’t work.'; } this.finding = false; if (this.kind !== 'send' || this.i !== 1 || !this.el.classList.contains('on')) return;
    /* a pin the person already moved by hand stays where they left it */
    const use = this.apnK() === k && (ask || d.src === 'county'); if (use && r) { d.rec = r.acres; this.putS(r.lng, r.lat, 'apn'); } else { this.locate(true); if (use) this.tell(er + ' You can still drag the pin onto the lot.'); }
  },

  /* ---- 3. who gets it ---- */
  toBuyers() { this.rank(); this.people(); },
  rank() {
    const d = this.d, P = this.money(d.price), at = this.lot = this.exact() ? d.at : this.center() || [-90, 36], all = LM.buyers().map((x) => { let near = null, m = false, here = false; x.all.forEach((b) => { const mi = miles(at[1], at[0], b.lat, b.lng), h = b.s === d.st && bare(b.c) === bare(d.co), f = h && fits(b, +d.ac, P); if (f && !m || !m && (!near || h && !here || h === here && mi < near.mi)) near = { b, mi }; m = m || f; here = here || h; }); return { ...x, b: near.b, mi: near.mi, here, m }; }), by = (a, b) => a.mi - b.mi || (b.b.p ? 1 : 0) - (a.b.p ? 1 : 0), M = all.filter((x) => x.m).sort(by), rest = all.filter((x) => !x.m).sort((a, b) => (b.here - a.here) || by(a, b)), k = Math.min(rest.length, Math.max(3, 5 - M.length));
    const mine = this.to && all.find((x) => x.k === this.to.k), no = (x) => x !== mine; if (mine) mine.mine = 1; this.L = { M, C: rest.slice(0, k), O: rest.slice(k).filter(no) }; this.L.rec = [...(mine ? [mine] : []), ...M.filter(no), ...this.L.C.filter(no)]; this.L.n = M.length + k; this.L.all = [...this.L.rec, ...this.L.O]; [...this.sel].forEach((q) => { if (!this.L.all.some((x) => x.k === q)) this.sel.delete(q); });
  },
  people() {
    this.i = 2; this.el.dataset.lay = 'map list'; this.steps(SS, 2); this.tools(); const L = this.L; if (this.sky) this.sat();
    this.paint(`<h1>${pl(L.n, 'recommended buyer')}</h1><p class="sub">${L.M.length ? pl(L.M.length, 'buy box matches', 'buy boxes match') + ' ' : 'No buy box matches '}${esc(this.placeT())}${L.M.length ? '' : ' yet'}. ${L.C.length ? 'The closest buyers come next.' : ''} ${A.lim().wpro ? 'Pick as many as you like.' : 'Pick up to 3 on the free plan.'}</p><div class="fx-ppl"></div><h2>Other buy boxes <small>${L.O.length}</small></h2><div class="fx-ppl oth"></div>`, ''); this.list(); this.gl(() => { if (this.i !== 2) return; this.pins(); this.see([this.lot, ...[...L.M, ...L.C].slice(0, 5).map((x) => [x.b.lng, x.b.lat])], 9.5, 0); }); setTimeout(() => this.m && this.m.resize(), 40);
  },
  row(x, i) { const s = this.sel.has(x.k), b = x.b, d = Math.round(x.mi); return `<button class="fx-p${s ? ' on' : ''}" data-a="pick:${this.L.all.indexOf(x)}" aria-pressed="${s}">${av(b, 'md')}<span class="t"><b>${esc(name(b))}</b><small>${x.mine ? '<em class="m">Your pick</em>' : ''}${x.m ? '<em class="m">Match</em>' : x.here ? '<em>Same county</em>' : i != null ? '<em>' + (d < 1 ? 'Under 1' : d) + ' mi</em>' : ''}${esc(b.c + ', ' + b.s)}</small><small>${esc(wants(b).join(', '))}</small></span><i class="ck">${s ? I.ok : ''}</i></button>`; },
  list() { const L = this.L, [a, b] = this.el.querySelectorAll('.fx-ppl'), n = this.sel.size; a.innerHTML = L.rec.map((x, i) => this.row(x, i)).join(''); b.innerHTML = L.O.map((x) => this.row(x)).join(''); this.$('.fx-foot').innerHTML = `<button class="lm-btn lm-ghost" data-a="locate" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="terms"${n ? '' : ' disabled'}>${n ? 'Continue with ' + pl(n, 'buyer') : 'Pick a buyer'} ${I.go}</button>`; },
  pick(i) { const x = this.L.all[i], s = this.sel; if (s.has(x.k)) s.delete(x.k); else if (s.size >= A.lim().send) { this.full(); return; } else s.add(x.k); const y = this.$('.fx-scroll').scrollTop; this.list(); this.$('.fx-scroll').scrollTop = y; (this.mk || []).forEach((k) => k.x && k.getElement().classList.toggle('sel', s.has(k.x.k))); this.rings(); this.spread(); },
  full() { const f = this.$('.fx-foot'); let n = f.querySelector('.fx-max'); if (!n) { n = document.createElement('p'); n.className = 'fx-max'; n.setAttribute('role', 'status'); f.prepend(n); } n.innerHTML = `Free sends each deal to 3 buyers. Remove one, or get <a href="https://landmatchusa.com/pricing" target="_blank" rel="noopener">Wholesaler Pro</a>.`; },
  rings() { if (!this.mok) return; this.m.getSource('areas').setData(this.fc(this.L.all.map((x) => this.poly(LM.circle(x.b.lng, x.b.lat, x.b.r || 1), { col: x.b.p ? '#FF2D46' : '#38BDF8', o: 1, dash: 0 })))); this.m.getSource('sel').setData(this.fc(this.L.all.filter((x) => this.sel.has(x.k)).map((x) => this.poly(LM.circle(x.b.lng, x.b.lat, x.b.r || 1), { col: '#10B981' })))); },
  pins() {
    this.clear(); LM.focus(this.m, null); this.L.all.slice().reverse().forEach((x) => { const e = document.createElement('div'); e.className = 'mk b ' + (x.b.p ? 'pro' : 'free') + (this.sel.has(x.k) ? ' sel' : ''); const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', name(x.b)); const t = document.createElement('span'); t.className = 'dot'; b.append(t, LM.map.face(x.b, LM.map.logo())); e.append(b); const k = new maplibregl.Marker({ element: e }).setLngLat([x.b.lng, x.b.lat]).addTo(this.m); k.x = x; b.addEventListener('click', (ev) => { ev.stopPropagation(); this.pick(this.L.all.indexOf(x)); const r = this.$('.fx-p.on[data-a="pick:' + this.L.all.indexOf(x) + '"]'); if (r) r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); this.mk.push(k); });
    this.dealPin(); this.rings(); this.spread();
  },
  spread() { if (this.kind !== 'send' || this.i !== 2 || !this.mok) return; const far = this.m.getZoom() < 5.2, ps = this.mk.filter((k) => k.x), o = (k) => (this.sel.has(k.x.k) ? 0 : 1000) + this.L.all.indexOf(k.x); LM.spread(ps.sort((a, b) => o(a) - o(b)).map((k) => ({ el: k.getElement(), p: this.m.project(k.getLngLat()), off: far && !this.sel.has(k.x.k) })), 56); },

  /* ---- 4. the terms ---- */
  opts(k, list) { return `<div class="fx-opts" role="radiogroup">${list.map((v) => `<button type="button" role="radio" aria-checked="${this.d[k] === v}" data-a="opt:${k}|${v}">${v}</button>`).join('')}</div>`; },
  opt(v, b) { const [k, x] = b.dataset.a.slice(4).split('|'); this.d[k] = x; [...b.parentNode.children].forEach((c) => c.setAttribute('aria-checked', c === b)); this.keepD(); this.tell(''); },
  picked() { return this.L.all.filter((x) => this.sel.has(x.k)); },
  terms() {
    this.i = 3; const d = this.d, to = this.picked(); this.el.dataset.lay = 'form'; this.steps(SS, 3); this.tools();
    this.paint(`<div class="fx-cols dl"><form><h1>Set the terms</h1><p class="sub">Tell buyers how you want to close this deal.</p><div class="fx-to">${to.map((x) => `<span>${av(x.b, 'sm')}${esc(name(x.b))}</span>`).join('')}<button type="button" class="lm-link" data-a="people">Change</button></div><div class="fx-in"><span>Closing timeline</span>${this.opts('close', ['Within 7 days', 'Within 14 days', 'Within 30 days', 'Flexible'])}</div><div class="fx-in"><span>How are you selling it?</span>${this.opts('sale', ['Assignment of contract', 'Double close', 'I own it (direct sale)'])}</div><div class="fx-row"><label class="fx-in"><span>Assignment fee <em>Optional</em></span><input id="sfe" value="${esc(d.fee)}" placeholder="$10,000" inputmode="numeric" autocomplete="off"></label><label class="fx-in"><span>Offer expires <em>Optional</em></span><select id="sex">${['', 'In 3 days', 'In 7 days', 'In 14 days', 'In 30 days'].map((v) => `<option value="${v}"${v === d.exp ? ' selected' : ''}>${v || 'No expiration'}</option>`).join('')}</select></label></div><div class="fx-in"><span>How should buyers reach you?</span>${this.opts('con', ['LandMatch chat', 'Phone call', 'Text message'])}</div><label class="fx-in"><span>Notes for the buyer <em>Optional</em></span><textarea id="sno" rows="3" maxlength="800" placeholder="Access, utilities, anything buyers should know">${esc(d.notes)}</textarea></label><p class="fx-err" role="alert"></p>${A.me ? '' : '<p class="fx-test">You create your free account or log in when you send. Your deal is kept.</p>'}</form><aside><p class="dl-h">What the buyer gets</p><div class="dl-c">${this.cardS()}</div></aside></div>`, `<button class="lm-btn lm-ghost" data-a="people" aria-label="Back">${I.back}</button><button class="lm-btn lm-red" data-a="done">Send deal to ${pl(to.length, 'buyer')}</button>`);
  },
  /* photos go up once, however many buyers get the deal */
  async upS(say) { const l = this.pics.filter((q) => q.file && !/^https:/.test(q.url || '')); let n = 0; for (const q of l) { say(l.length > 1 ? 'Uploading photo ' + ++n + ' of ' + l.length + '…' : 'Uploading the photo…'); q.url = await A.upload(q.file, 'sent/', 2000); q.file = null; } },
  body() {
    const d = this.d, P = this.money(d.price), ac = +d.ac, F$ = this.money(d.fee), ph = this.pics.map((q) => LM.photoKey(q.url)).filter(Boolean), at = this.exact() ? d.at : null, days = +(/\d+/.exec(d.exp) || [0])[0], words = d.notes.trim(), co = d.co.replace(/\s+county$/i, '').trim();
    const open = ph.length || at ? [ph.length ? pl(ph.length, 'photo') : '', at ? 'the exact spot on the map' : ''].filter(Boolean).join(' and ') + ': open the link below.' : '', n = [open && open[0].toUpperCase() + open.slice(1), d.zon.trim() && 'Zoning: ' + d.zon.trim(), d.close && 'Closing: ' + d.close, d.sale && 'Sale type: ' + d.sale, F$ && 'Assignment fee: ' + usd(F$), d.exp && 'Offer expires: ' + d.exp, d.con && 'Preferred contact: ' + d.con, words].filter(Boolean);
    const link = (w) => LM.pack({ v: 1, d: Math.floor(Date.now() / 864e5), p: P, a: ac, c: co, s: d.st, n: d.apn.trim(), ...(d.zon.trim() ? { z: d.zon.trim() } : {}), ...(at ? { g: at.map((v) => +v.toFixed(5)) } : {}), ...(ph.length ? { u: ph[0][0], f: ph.filter((q) => q[0] === ph[0][0]).map((q) => q[1]) } : {}), t: { c: d.close, s: d.sale, ...(F$ ? { f: F$ } : {}), ...(days ? { x: days } : {}), r: d.con }, ...(w ? { w } : {}), b: A.me ? A.name().slice(0, 80) : '' });
    const make = (w) => '[[deal]]' + JSON.stringify({ apn: d.apn.trim(), county: co, state: d.st, acres: ac ? String(ac) : '', price: P || null, link: open ? link(w) : null, notes: n.join('\n').slice(0, 800), title: this.sumT() }); let w = words, b = make(w); while (b.length > 3900 && w) { w = LM.short(w, Math.max(0, w.length - 80)); if (w.length < 90) w = ''; b = make(w); } return b;
  },
  async done() {
    if (this.busy) return; const d = this.d, m = [!d.close && 'a closing timeline', !d.sale && 'how you are selling it'].filter(Boolean); if (m.length) return this.tell('Please choose ' + m.join(' and ') + '.');
    if (!(await A.need({ role: 'wholesaler', why: 'Your deal is ready. Create your free account or log in to send it to the buyers you picked.' })) || this.kind !== 'send') return; const to = this.picked(), ok = [], bad = []; let body;
    try {
      this.work('Sending…'); if (!(await A.gate('send your deal'))) return this.oops('Confirm your email, then press Send again. Your deal is kept.'); await this.upS((t) => this.work(t)); body = this.body(); this.sent = this.sent && this.sent.b === body ? this.sent : { b: body, by: {} };
      for (const x of to) { this.work(to.length > 1 ? 'Sending ' + (ok.length + bad.length + 1) + ' of ' + to.length + '…' : 'Sending…'); try { const id = this.sent.by[x.k] || (this.sent.by[x.k] = await A.send(x.b.owner, body)); ok.push({ x, id }); } catch (e) { bad.push({ x, e: A.why(e) }); } }
    } catch (e) { return this.oops(e); }
    this.work(''); if (!ok.length) return this.oops(bad[0].e); keep.del(KEY); this.sent = null; const card = this.cardS(), n = this.pics.length;
    this.end('Deal sent to ' + pl(ok.length, 'buyer'), 'A chat is open with each one. They can accept, counter or pass from there.' + (n ? ' Your ' + (n === 1 ? 'photo goes' : pl(n, 'photo') + ' go') + ' with it.' : ''), `<button class="lm-btn lm-ghost" data-a="postToo">Post it on the map too</button><button class="lm-btn lm-red" data-a="chat:${esc(ok[0].id)}">Open the chat</button>`, `<div class="fx-to mid">${ok.map((q) => `<span>${av(q.x.b, 'sm')}${esc(name(q.x.b))}</span>`).join('')}</div>${bad.length ? `<p class="fx-warn">${bad.map((q) => esc(name(q.x.b)) + ' didn’t get it. ' + esc(q.e)).join('<br>')}</p>` : ''}<div class="fx-sentc">${card}</div>`); this.gone = this.pics; this.pics = [];
  },
  chat(id) { LM.leave(this, () => LM.desk.open('chat', id)); },
  postToo() { const d = this.d, x = this.exact(), at = x ? d.at : this.center(); this.deal({ s: d.st, c: d.co, ...(at ? { lng: at[0], lat: at[1], src: x ? 'drag' : 'county' } : {}), pre: { apn: d.apn, ac: d.ac, price: String(this.money(d.price) || ''), zon: d.zon, how: /assign/i.test(d.sale) ? 'assignment' : /double/i.test(d.sale) ? 'double_close' : '', words: d.notes, photos: this.gone || [] } }); },

  sendT(t, ch) {
    const d = this.d, id = t.id, v = t.value; if (id === 'lph') { if (ch) this.addPics(t); return; }
    if (id === 'sst') { if (v === d.st) return; d.st = v; d.co = ''; d.auto = 0; d.at = null; d.src = ''; const c = this.$('#sco'); c.disabled = !v; c.innerHTML = '<option value="">Select county</option>' + this.cos(); this.keepD(); this.tell(''); return; } if (id === 'sco') { if (v === d.co) return; d.co = v; d.auto = 0; d.at = null; d.src = ''; this.keepD(); this.tell(''); return; }
    const k = { sap: 'apn', sac: 'ac', szo: 'zon', spr: 'price', sfe: 'fee', sex: 'exp', sno: 'notes' }[id]; if (!k) return; if (id === 'spr' || id === 'sfe') { const n = v.replace(/[^\d]/g, '').slice(0, 10); t.value = n ? (id === 'sfe' ? '$' : '') + (+n).toLocaleString('en-US') : ''; } if (id === 'sac') t.value = v.replace(/[^\d.]/g, '').slice(0, 9); if (d[k] === t.value) return; d[k] = t.value; if (k === 'apn' && d.src === 'apn') { d.at = null; d.src = ''; d.rec = 0; } this.keepD(); this.tell('');
  }
});
})();
/* The signed-in side: messages and everything the person has posted. */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const A = LM.acct, esc = LM.esc, SITE = 'https://landmatchusa.com', DEAL = '[[deal]]', BACK = '[[deal-reply]]', UU = /^[0-9a-f-]{36}$/i, usd = (n) => '$' + Math.round(+n).toLocaleString('en-US'), num = (v) => (Math.round(+v * 100) / 100).toLocaleString('en-US'), https = (u) => /^https:\/\//.test(u || '') ? u : '', full = (c) => /(county|parish|borough)$/i.test(c) ? c : c + ' County', cap = (s) => s ? s[0].toUpperCase() + s.slice(1) : '';
const svg = (d, w = 18, s = 2) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, I = { x: svg('<path d="M6 6l12 12M18 6L6 18"/>'), back: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>', 19, 2.2), go: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 18, 2.2), chat: svg('<path d="M20.500 11.500a8 8 0 0 1-11.700 7.100L4 20l1.400-4.500A8 8 0 1 1 20.500 11.500z"/>', 26, 1.7), out: svg('<path d="M8 16L16.500 7.500M9.500 7h7.500v7.500"/>', 16) };
const when = (t) => { const d = new Date(t), n = new Date(); return d.toDateString() === n.toDateString() ? d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(d.getFullYear() !== n.getFullYear() ? { year: 'numeric' } : {}) }); }, dayOf = (t) => { const d = new Date(t), n = new Date(), y = new Date(n - 864e5); return d.toDateString() === n.toDateString() ? 'Today' : d.toDateString() === y.toDateString() ? 'Yesterday' : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); };
const json = (s, k) => { try { return JSON.parse(s.slice(k.length)); } catch (e) { return null; } }, replyT = (d) => !d ? '' : d.r === 'accept' ? 'Accepted this deal. Let’s get the agreement signed.' : d.r === 'counter' ? 'Counter offer: ' + usd(d.amount) : 'Not interested in this one, thanks for sending it.';
const lineOf = (m, me) => { if (!m) return 'Open the chat'; const b = String(m.body || ''), t = m.deal_offer_id ? 'Deal under contract' : b.startsWith(DEAL) ? 'Sent a deal' : b.startsWith(BACK) ? replyT(json(b, BACK)) : b; return (m.sender_id === me ? 'You: ' : '') + t.replace(/\s+/g, ' ').slice(0, 90); };
const face = (p, cls = '') => { const n = (p.company || p.name || 'LandMatch member').trim(), i = https(p.logo_url) || https(p.avatar_url); return `<i class="lm-av ${p.role === 'wholesaler' ? 'wh' : 'free'} ${cls}">${esc(LM.initials(n))}${i ? `<img src="${esc(i)}" alt="" loading="lazy">` : ''}</i>`; }, nameOf = (p) => (p.company || p.name || 'LandMatch member').trim(), roleOf = (p) => p.role === 'wholesaler' ? 'Wholesaler' : p.role === 'both' ? 'Buyer and wholesaler' : (p.buyer_type || 'Land buyer').replace(/ \(.*/, '');
const links = (s) => esc(s).replace(/https:\/\/[^\s<]+[^\s<.,;:!?)]/g, (u) => `<a href="${u}" target="_blank" rel="noopener nofollow">${u.length > 46 ? u.slice(0, 44) + '…' : u}</a>`);

const D = LM.desk = {
  async open(tab = 'chat', id) {
    if (!(await A.need({ mode: 'login', why: 'Log in to see your messages and everything you’ve posted.' }))) return; this.make(); if (!this.el.classList.contains('on')) { this.last = document.activeElement; this.el.classList.add('on'); LM.still(true); if (!this.pushed) { LM.push({ fx: 1 }); this.pushed = true; } } this.tab = tab; if (id) this.thread(id); else this.home();
  },
  make() {
    if (this.el) return; const e = this.el = document.createElement('div'); e.className = 'lm dk'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-label', 'Your LandMatch'); e.innerHTML = '<aside></aside>'; document.body.append(e);
    addEventListener('popstate', (pe) => { if (LM.popped(this, pe)) { this.pushed = false; this.close(true); } }); addEventListener('keydown', (k) => { if (k.key === 'Escape' && e.classList.contains('on') && !document.querySelector('.ac.on')) this.close(); });
    e.addEventListener('mousedown', (ev) => { if (ev.target === e) this.close(); }); e.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || b.disabled) return; const i = b.dataset.d.indexOf(':'), k = i < 0 ? b.dataset.d : b.dataset.d.slice(0, i), v = i < 0 ? '' : b.dataset.d.slice(i + 1); if (this.on[k]) this.on[k].call(this, v, b); });
    e.addEventListener('change', (ev) => { if (ev.target.dataset.st) this.status(ev.target); }); e.addEventListener('submit', (ev) => { ev.preventDefault(); const f = ev.target; if (f.dataset.to) { const a = +String(f.amt.value).replace(/[^\d]/g, ''); if (a) this.say(BACK + JSON.stringify({ to: +f.dataset.to, r: 'counter', amount: a })); } });
    e.addEventListener('input', (ev) => { if (ev.target.tagName === 'TEXTAREA') this.grow(ev.target); if (ev.target.name === 'amt') { const n = ev.target.value.replace(/[^\d]/g, ''); ev.target.value = n ? (+n).toLocaleString('en-US') : ''; } }); e.addEventListener('keydown', (k) => { if (k.target.tagName === 'TEXTAREA' && k.key === 'Enter' && !k.shiftKey && !matchMedia('(pointer: coarse)').matches) { k.preventDefault(); this.on.send.call(this); } });
    A.on(() => { if (e.classList.contains('on') && !A.me) this.close(); });
  },
  close(pop) { if (!this.el || !this.el.classList.contains('on')) return; this.stop(); this.el.classList.remove('on'); LM.still(false); LM.pop(); if (this.pushed && !pop) { this.pushed = false; LM.back(); } this.pushed = false; if (this.last && this.last.isConnected && this.last.focus) this.last.focus({ preventScroll: true }); },
  stop() { clearInterval(this.tick); if (this.live) { try { A.sb.removeChannel(this.live); } catch (e) {} this.live = null; } this.conv = null; this.fq = []; },
  put(h) { const a = this.el.querySelector('aside'); a.innerHTML = h; return a; },
  head() { const l = A.lim(), i = A.img(), n = A.name(); return `<header class="dk-h"><i class="lm-av ${l.pro ? 'pro' : A.prof.role === 'wholesaler' ? 'wh' : 'free'}">${esc(LM.initials(n))}${i ? `<img src="${esc(i)}" alt="">` : ''}</i><div><b>${esc(n)}</b><small>${[l.pro ? 'Buyer Pro' : '', l.wpro ? 'Wholesaler Pro' : ''].filter(Boolean).join(' and ') || 'Free plan'}</small></div><button class="lm-ic" data-d="x" aria-label="Close">${I.x}</button></header><div class="dk-t" role="tablist"><button role="tab" aria-selected="${this.tab === 'chat'}" data-d="tab:chat">Messages${A.unread ? `<b>${A.unread > 9 ? '9+' : A.unread}</b>` : ''}</button><button role="tab" aria-selected="${this.tab === 'posts'}" data-d="tab:posts">Your posts</button></div>`; },
  home() { this.stop(); const a = this.put(this.head() + '<div class="dk-b"><div class="dk-l"><i></i><i></i><i></i></div></div><footer class="dk-f"><a href="' + SITE + '/pricing" target="_blank" rel="noopener">Plans and billing</a><button data-d="out">Log out</button></footer>'); const f = this.tab === 'chat' ? this.chats() : this.posts(); f.then((h) => { if (this.el.contains(a.querySelector('.dk-b')) && !this.conv) a.querySelector('.dk-b').innerHTML = h; }).catch((e) => { const b = a.querySelector('.dk-b'); if (b) b.innerHTML = `<div class="dk-n"><h2>This didn’t load.</h2><p>${esc(A.why(e))}</p><button class="lm-btn sm lm-ghost" data-d="tab:${this.tab}">Try again</button></div>`; }); },

  /* ---- messages ---- */
  async chats() {
    const c = A.sb, me = A.me.id, k = 'id,buyer_id,seller_id,buy_box_id,last_message_at', [x, y] = await Promise.all([c.from('conversations').select(k).eq('buyer_id', me), c.from('conversations').select(k).eq('seller_id', me)]); if (x.error) throw x.error; const all = [...(x.data || []), ...(y.data || [])].sort((a, b) => new Date(b.last_message_at) - new Date(a.last_message_at));
    if (!all.length) return `<div class="dk-n">${I.chat}<h2>No messages yet.</h2><p>Open a buyer on the map and press Message, or send them a deal.</p><button class="lm-btn sm lm-red" data-d="find">Find buyers</button></div>`;
    const ids = all.map((o) => o.id), who = [...new Set(all.map((o) => o.buyer_id === me ? o.seller_id : o.buyer_id))], [p, m] = await Promise.all([c.from('profiles_public').select('id,name,company,buyer_type,role,logo_url,avatar_url,slug').in('id', who), c.from('messages').select('id,conversation_id,sender_id,body,created_at,deal_offer_id').in('conversation_id', ids).order('created_at', { ascending: false }).limit(500)]), by = {}, last = {}; (p.data || []).forEach((q) => { by[q.id] = q; }); (m.data || []).forEach((q) => { last[q.conversation_id] = last[q.conversation_id] || q; }); this.P = by; this.C = {}; const un = new Set((A.notes || []).map((n) => (/[?&]c=([0-9a-f-]{36})/i.exec(n.link || '') || [])[1]).filter(Boolean).map((s) => s.toLowerCase()));
    return all.map((o) => { const peer = o.buyer_id === me ? o.seller_id : o.buyer_id, q = by[peer] || {}, l = last[o.id]; this.C[o.id] = peer; return `<button class="dk-c${un.has(o.id) ? ' un' : ''}" data-d="chat:${o.id}">${face(q)}<span><b>${esc(nameOf(q))}</b><small>${esc(lineOf(l, me))}</small></span><time>${l ? when(l.created_at) : ''}</time></button>`; }).join('');
  },
  async thread(id) {
    this.stop(); this.conv = id; this.ids = new Set(); const me = A.me.id; this.put(`<header class="dk-h th"><button class="lm-ic" data-d="tab:chat" aria-label="Back to messages">${I.back}</button><span class="dk-w"></span><button class="lm-ic" data-d="x" aria-label="Close">${I.x}</button></header><div class="dk-m" aria-live="polite"><div class="dk-l"><i></i><i></i></div></div><p class="dk-e" role="alert"></p><div class="mg-form"><textarea rows="1" maxlength="4000" aria-label="Your message" placeholder="Write a message…"></textarea><button class="lm-btn lm-red" data-d="send" disabled>Send</button></div>`);
    try {
      let peer = this.C && this.C[id]; if (!peer) { const r = await A.sb.from('conversations').select('buyer_id,seller_id').eq('id', id).maybeSingle(); if (r.data) peer = r.data.buyer_id === me ? r.data.seller_id : r.data.buyer_id; } let p = this.P && this.P[peer]; if (!p && peer) p = (await A.sb.from('profiles_public').select('id,name,company,buyer_type,role,logo_url,avatar_url,slug').eq('id', peer).maybeSingle()).data; if (this.conv !== id) return; p = p || {}; this.peer = p;
      this.el.querySelector('.dk-w').innerHTML = `${face(p)}<span><b>${esc(nameOf(p))}</b><small>${esc(roleOf(p))}${p.slug ? ` · <a href="${SITE}/b/${encodeURIComponent(p.slug)}" target="_blank" rel="noopener">View profile</a>` : ''}</small></span>`;
      const r = await A.sb.from('messages').select('*').eq('conversation_id', id).order('created_at', { ascending: false }).limit(200); if (r.error) throw r.error; if (this.conv !== id) return; const box = this.el.querySelector('.dk-m'); box.innerHTML = ''; this.day = ''; (r.data || []).reverse().forEach((m) => this.add(m)); if (!(r.data || []).length) box.innerHTML = '<p class="dk-0">Say hello and tell them what you have.</p>'; box.scrollTop = box.scrollHeight;
      const t = this.el.querySelector('textarea'); if (this.seed) { t.value = this.seed; this.seed = ''; } this.grow(t); if (!matchMedia('(pointer: coarse)').matches) t.focus();
      const n = (A.notes || []).filter((q) => String(q.link || '').toLowerCase().includes('c=' + id)).map((q) => q.id); if (n.length) A.sb.rpc('notifications_mark_read', { p_ids: n }).then(() => A.count());
      const more = async () => { if (this.conv !== id || document.hidden) return; const q = await A.sb.from('messages').select('*').eq('conversation_id', id).order('created_at', { ascending: false }).limit(20); (q.data || []).reverse().forEach((m) => this.add(m, true)); }; this.tick = setInterval(more, 9000);
      try { this.live = A.sb.channel('conv-' + id).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: 'conversation_id=eq.' + id }, (h) => this.conv === id && this.add(h.new, true)).subscribe(); } catch (e) {}
    } catch (e) { const b = this.el.querySelector('.dk-m'); if (b) b.innerHTML = `<div class="dk-n"><h2>This chat didn’t load.</h2><p>${esc(A.why(e))}</p><button class="lm-btn sm lm-ghost" data-d="chat:${esc(id)}">Try again</button></div>`; }
  },
  add(m, live) {
    if (this.ids.has(m.id)) return; this.ids.add(m.id); const box = this.el.querySelector('.dk-m'); if (!box) return; const o = box.querySelector('.dk-0'); if (o) o.remove(); const mine = m.sender_id === A.me.id, d = dayOf(m.created_at), b = String(m.body || ''), low = box.scrollHeight - box.scrollTop - box.clientHeight < 90; if (d !== this.day) { this.day = d; box.insertAdjacentHTML('beforeend', `<p class="dk-d">${d}</p>`); }
    let h; if (m.deal_offer_id) h = `<a class="dk-s" href="${SITE}/deals" target="_blank" rel="noopener">There’s a deal under contract with this person. Open it on LandMatch${I.out}</a>`; else if (b.startsWith(DEAL) && json(b, DEAL)) h = this.card(json(b, DEAL), mine, m.id); else if (/^(?:📷|🎤|📎) Sent a/u.test(b)) { h = `<div class="mg-bub" data-at="${+m.id}">${esc(b)}</div>`; (this.fq = this.fq || []).push(+m.id); clearTimeout(this.ft); this.ft = setTimeout(() => this.files(), 60); } else h = `<div class="mg-bub">${links(b.startsWith(BACK) ? replyT(json(b, BACK)) : b)}</div>`;
    box.insertAdjacentHTML('beforeend', `<div class="dk-x${mine ? ' me' : ''}">${h}<time>${new Date(m.created_at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</time></div>`); if (low || mine) box.scrollTop = box.scrollHeight;
  },
  card(d, mine, id) {
    const x = LM.unpack(d.link), loc = [d.county && full(d.county), d.state].filter(Boolean).join(', '), label = mine ? 'You sent a deal' : 'Off-market deal for you', o = x ? { ...x, place: LM.placeOf(x), tiles: LM.tilesOf(x), text: x.notes, label } : { price: d.price, acres: d.acres, place: loc, tiles: d.apn ? [['APN', d.apn]] : [], label };
    return LM.dealCard(o, { cls: 'dk-k', said: !x && d.notes ? links(String(d.notes)) : '', foot: (x ? `<a class="lm-btn sm lm-green dk-o" href="${esc(d.link)}" target="_blank" rel="noopener">${x.photos.length ? 'See photos' + (x.at ? ' and map' : '') : 'See it on the map'}${I.out}</a>` : https(d.link) ? `<a class="dk-u" href="${esc(d.link)}" target="_blank" rel="noopener nofollow">Open link</a>` : '') + (mine ? '' : `<div class="dk-r"><button class="lm-btn sm lm-red" data-d="yes:${+id}">Accept</button><button class="lm-btn sm lm-ghost" data-d="counter">Counter</button><button class="lm-btn sm lm-ghost" data-d="no:${+id}">Pass</button></div><form data-to="${+id}" hidden><input name="amt" inputmode="numeric" placeholder="Your offer, $" aria-label="Your offer in dollars" autocomplete="off"><button class="lm-btn sm lm-red">Send offer</button></form>`) });
  },
  /* photos, voice notes and files sent from the chat of landmatchusa.com */
  async files() {
    const ids = this.fq.splice(0), id = this.conv; if (!ids.length) return; try {
      const r = await A.sb.from('message_attachments').select('message_id,kind,path,file_name,size_bytes').in('message_id', ids), l = r.data || []; if (!l.length || this.conv !== id) return; const u = await A.sb.storage.from('chat-attachments').createSignedUrls(l.map((q) => q.path), 3600), at = {}; (u.data || []).forEach((q) => { at[q.path] = q.signedUrl; }); if (this.conv !== id) return;
      const box = this.el.querySelector('.dk-m'), low = box.scrollHeight - box.scrollTop - box.clientHeight < 130; l.forEach((q) => { const e = this.el.querySelector(`[data-at="${+q.message_id}"]`), h = https(at[q.path]); if (!e || !h) return; const n = q.file_name || 'File'; e.outerHTML = q.kind === 'photo' ? `<a class="dk-pic" href="${esc(h)}" target="_blank" rel="noopener"><img src="${esc(h)}" alt="${esc(n)}"></a>` : q.kind === 'voice' ? `<audio class="dk-au" controls preload="metadata" src="${esc(h)}"></audio>` : `<a class="mg-bub" href="${esc(h)}" target="_blank" rel="noopener">${esc(n)}</a>`; }); if (low) { box.scrollTop = box.scrollHeight; box.querySelectorAll('.dk-pic img').forEach((m) => m.addEventListener('load', () => { box.scrollTop = box.scrollHeight; }, { once: true })); }
    } catch (e) {}
  },
  grow(t) { t.style.height = 'auto'; t.style.height = Math.min(150, Math.max(46, t.scrollHeight)) + 'px'; const b = this.el.querySelector('[data-d=send]'); if (b) b.disabled = !t.value.trim() || this.busy; },
  async say(v) { const id = this.conv, er = this.el.querySelector('.dk-e'); if (!id || this.busy) return false; this.busy = true; er.textContent = ''; try { if (!(await A.need({ mode: 'login' })) || !(await A.gate('send messages'))) return false; const m = await A.reply(id, v); if (this.conv === id) this.add(m, true); return true; } catch (e) { if (this.conv === id) er.textContent = A.why(e); return false; } finally { this.busy = false; } },

  /* ---- what the person has posted ---- */
  async posts() {
    const c = A.sb, me = A.me.id, [b, l, w] = await Promise.all([A.mine(), c.from('wholesaler_listings').select('id,county,state,acres,price,asking_price,status,photo_url,created_at').eq('owner', me).order('created_at', { ascending: false }).limit(100), A.area()]); if (l.error) throw l.error; this.B = b; this.W = w; const zones = (w && w.zones) || [], sec = (t, add, act, body, none) => `<section class="dk-g"><header><h2>${t}</h2><button class="lm-btn sm lm-ghost" data-d="${act}">${add}</button></header>${body || `<p>${none}</p>`}</section>`;
    const crit = (z, x) => { const q = (z && z.crit) || {}, a = q.min_acres ?? x.min_acres, m = q.max_acres ?? x.max_acres, p = q.max_price ?? x.max_price, u = q.price_unit || x.price_unit; return [a != null && m != null ? (+a === +m ? num(a) : num(a) + '–' + num(m)) + ' acres' : a != null ? num(a) + '+ acres' : m != null ? 'Up to ' + num(m) + ' acres' : 'Any size', p ? 'up to ' + usd(p) + (u === 'acre' ? ' an acre' : ' a lot') : 'open on price'].join(', '); };
    const boxes = b.map((x) => (x.zones || []).map((z, i) => { const live = x.approved && x.is_public && !x.hidden_by_admin; return `<div class="dk-p"><i class="lm-g b"></i><div><b>${esc([z.county, z.state].filter(Boolean).join(', ') || 'Your area')}</b><small>${esc(crit(z, x))}</small><em class="${live ? 'ok' : ''}">${live ? 'Live on the map' : x.pending_plan ? 'Waiting for your plan' : x.rejected_at ? 'Not approved' : 'Off the map until you confirm your email'}</em></div>${i ? '' : (x.zones || []).length === 1 ? `<button class="lm-link" data-d="box:${esc(x.id)}">Edit</button>` : `<a class="lm-link" href="${SITE}/" target="_blank" rel="noopener">Edit</a>`}</div>`; }).join('')).join('');
    const deals = (l.data || []).map((x) => `<div class="dk-p deal">${https(x.photo_url) ? `<img src="${esc(x.photo_url)}" alt="" loading="lazy">` : '<i class="lm-g d"></i>'}<div><b>${x.acres ? num(x.acres) + (+x.acres === 1 ? ' acre' : ' acres') + ' in ' : ''}${esc(full(x.county))}, ${esc(x.state)}</b><small>${x.asking_price || x.price ? usd(x.asking_price || x.price) : 'No price'}, posted ${when(x.created_at)}</small><select data-st="${esc(x.id)}" aria-label="Status of this deal">${[['available', 'Available'], ['under_contract', 'Under contract'], ['sold', 'Sold']].map((s) => `<option value="${s[0]}"${s[0] === x.status ? ' selected' : ''}>${s[1]}</option>`).join('')}</select></div><span><button class="lm-link" data-d="deal:${esc(x.id)}">Edit</button><button class="lm-link" data-d="drop:${esc(x.id)}">Remove</button></span></div>`).join('');
    const areas = zones.map((z, i) => `<div class="dk-p"><i class="lm-g w"></i><div><b>${esc([z.county, z.state].filter(Boolean).join(', ') || 'Your area')}</b><small>${num(z.radius_mi || 1)}-mile area</small><em class="${w.is_public ? 'ok' : ''}">${w.is_public ? 'Live on the map' : 'Hidden'}</em></div>${i ? '' : '<button class="lm-link" data-d="turf">Edit</button>'}</div>`).join('');
    return sec('Your buy box', b.length ? 'See the map' : 'Post one', b.length ? 'find' : 'buy', boxes, 'Tell wholesalers what land you buy and where.') + sec('Your deals', 'Post a deal', 'newdeal', deals, 'Put a lot on the map so every buyer can see it.') + sec('Where you wholesale', zones.length ? 'Change it' : 'Post it', 'turf', areas, 'Mark where you’re marketing so buyers come to you.');
  },
  async status(s) { const v = s.value; s.disabled = true; const r = await A.sb.from('wholesaler_listings').update({ status: v }).eq('id', s.dataset.st); s.disabled = false; if (r.error) { LM.toast(A.why(r.error)); this.home(); } else A.fresh(); },

  on: {
    x() { this.close(); }, tab(v) { this.tab = v; this.home(); }, chat(v) { if (UU.test(v)) this.thread(v); }, find() { LM.leave(this, () => LM.main.find()); }, async out() { this.close(); await A.out(); },
    async send() { const t = this.el.querySelector('.mg-form textarea'), v = t ? t.value.trim() : ''; if (!v || this.busy) return; t.value = ''; this.grow(t); if (!(await this.say(v)) && t.isConnected && !t.value) { t.value = v; this.grow(t); } else if (t.isConnected) { this.grow(t); t.focus(); } },
    yes(id) { this.say(BACK + JSON.stringify({ to: +id, r: 'accept' })); }, no(id) { this.say(BACK + JSON.stringify({ to: +id, r: 'pass' })); }, counter(v, b) { const f = b.closest('article').querySelector('form'); f.hidden = !f.hidden; if (!f.hidden) f.amt.focus(); },
    buy() { LM.leave(this, () => LM.flow.buy()); }, newdeal() { LM.leave(this, () => LM.flow.deal()); }, turf() { LM.leave(this, () => LM.flow.turf()); }, box(id) { const b = (this.B || []).find((q) => q.id === id); if (b) LM.leave(this, () => LM.flow.buy({ old: b })); }, deal(id) { LM.leave(this, () => LM.flow.deal({ id })); },
    async drop(id, b) { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Remove for good?'; setTimeout(() => { if (b.isConnected) { b.dataset.sure = ''; b.textContent = 'Remove'; } }, 4000); return; } b.disabled = true; const r = await A.sb.from('wholesaler_listings').delete().eq('id', id); if (r.error) { b.disabled = false; LM.toast(A.why(r.error)); return; } this.home(); A.fresh(); }
  }
};
})();
/* Find a parcel by its number (APN). For members, with the same search landmatchusa.com uses. */
(() => {
const LM = window.LM = window.LM || {}; if (typeof document === 'undefined') return;
const A = LM.acct, { esc, I, full, bare, counties } = LM.fxkit, tidy = (s) => String(s || '').trim().replace(/\s+/g, ' ');
LM.apn = {
  v: { st: '', co: '', apn: '' },
  /* does what someone typed look like a parcel number? */
  like(q) { q = q.trim(); return q.length > 5 && /^[\dA-Za-z][\dA-Za-z .\/-]+$/.test(q) && (q.match(/\d/g) || []).length > 4 && (/\d[.\/-]\s?[\dA-Za-z]/.test(q) || /^\d{7,}$/.test(q)) && !LM.isAddress(q); },
  open(o = {}) { if (!LM.geo || !LM.map) return; if (LM.map.film) LM.map.endFilm(true); this.v = { ...this.v, ...o }; this.draw(''); },
  draw(err) {
    const v = this.v, st = LM.geo.states.slice().sort((a, b) => a.n < b.n ? -1 : 1), el = A.box(`<header class="ac-h">${LM.logo(24)}<button class="lm-ic" data-c="x" aria-label="Close" type="button">${I.x}</button></header><div class="ac-b ac-n"><h1>Search by APN</h1><p class="sub">Type the parcel number and we take you to the lot on the map.</p><form novalidate><div class="fx-row"><label class="fx-in"><span>State</span><select name="st"><option value="">Select state</option>${st.map((q) => `<option value="${q.a}"${q.a === v.st ? ' selected' : ''}>${q.n}</option>`).join('')}</select></label><label class="fx-in"><span>County</span><select name="co"${v.st ? '' : ' disabled'}>${this.cos()}</select></label></div><label class="fx-in"><span>APN (parcel number)</span><input name="apn" value="${esc(v.apn)}" placeholder="e.g. 07-123-456" maxlength="80" autocomplete="off" spellcheck="false"></label><p class="ac-m" role="alert">${esc(err)}</p><button class="lm-btn lm-red" type="submit">Find the lot</button></form><p class="ac-l">You’ll find the APN on the tax bill or the county’s website.</p></div>`, 'Search by APN');
    A.sub = () => this.go(); el.querySelector('[name=st]').addEventListener('change', (e) => { this.v.st = e.target.value; this.v.co = ''; const c = el.querySelector('[name=co]'); c.disabled = !this.v.st; c.innerHTML = this.cos(); if (this.v.st) c.focus(); }); el.querySelector('[name=co]').addEventListener('change', (e) => { this.v.co = e.target.value; }); el.querySelector('[name=apn]').addEventListener('input', (e) => { this.v.apn = e.target.value; });
    const f = !v.st ? 'st' : !v.co ? 'co' : 'apn'; if (!matchMedia('(pointer: coarse)').matches) el.querySelector('[name=' + f + ']').focus();
  },
  cos() { return '<option value="">Select county</option>' + counties(this.v.st).map((c) => c.n).sort().map((n) => `<option value="${esc(n)}"${bare(n) === bare(this.v.co) ? ' selected' : ''}>${esc(n)}</option>`).join(''); },
  async go() {
    const v = this.v; if (this.busy) return; if (!v.st || !v.co) return A.say('Choose the state and the county.'); if (tidy(v.apn).length < 3) return A.say('Type the APN.'); this.busy = true;
    try {
      if (!(await A.need({ why: 'APN search is for members. Create your free account or log in and we take you to the lot.' }))) return; this.draw(''); const b = A.el.querySelector('form [type=submit]'); b.disabled = true; b.textContent = 'Searching…';
      const r = await A.apn(v.apn, v.co, v.st); if (!A.el.classList.contains('on')) return; await A.shut(true); const at = full(v.co) + ', ' + v.st; LM.map.goXY([r.lng, r.lat], .45, true, 'APN ' + tidy(v.apn), { note: at + (r.acres ? ', ' + r.acres.toLocaleString('en-US') + (r.acres === 1 ? ' acre' : ' acres') + ' in the county record' : ''), lot: { lng: r.lng, lat: r.lat, s: v.st, c: v.co, pre: { apn: tidy(v.apn), src: 'apn', rec: r.acres || 0, ac: r.acres ? String(r.acres) : '', auto: r.acres ? { ac: 1 } : {} } } }); if (LM.main) LM.main.up();
    } catch (e) { if (A.el.classList.contains('on')) this.draw(e.message || 'The search didn’t work. Try again.'); } finally { this.busy = false; }
  }
};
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
    q: '', qo: false, tip: { t: '', s: '' },
    sat: false, n: 0, pc: null, ready: false, sheet: 1, geoS: [], bt: '', dem: false, adr: '', near: null, more: false, ph: 0, shared: false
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
  you = [-83.4, 33.35];
  narrow() { return (this.w || 1440) <= 760; }

  /* ---------- lifecycle ---------- */
  held() { return !!this.film; }
  componentDidMount() {
    this.alive = true; this.pins = []; this.hot = null; this.lit = {}; const LM = window.LM; LM.map = this; this.geo = null; this.size();
    this.sm = Math.min(innerWidth, innerHeight) < 700; this.ctx = this.canvas.getContext('2d');
    if (!window.maplibregl) return this.root.classList.add('nomap');
    const h = this.camOf(this.usa(), this.homePads()); let m; this.filmOn = !this.calm() && this.state.view === 'home' && !/[?&]film=0/.test(location.search);
    try { m = this.map = new maplibregl.Map({ container: this.gl, style: LM.mapStyle(this.sm), center: h.center, zoom: h.zoom, minZoom: .6, maxZoom: 18.4, maxPitch: 60, attributionControl: false, fadeDuration: 180, dragRotate: false, pitchWithRotate: false, canvasContextAttributes: { antialias: !this.sm, preserveDrawingBuffer: /[?&]shot/.test(location.search) } }); } catch (e) { return this.root.classList.add('nomap'); }
    m.setPadding(this.homePads()); m.touchZoomRotate.disableRotation(); m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right'); LM.credits(m); this.modes(); if (this.filmOn) this.filmCam(0);
    m.on('error', (e) => { this.errs = (this.errs || 0) + 1; if (/[?&]debug/.test(location.search)) console.warn(String(e.error && e.error.message || e.error).slice(0, 160)); });
    m.on('style.load', () => { this.ready = true; LM.geo && this.load(LM.geo); }); m.on('render', () => this.paint()); m.on('zoom', () => this.zoomed()); m.on('moveend', () => { this.faces(); setTimeout(() => this.alive && this.paint(), 60); }); m.on('move', () => { const t = performance.now(); if (!this.film && t - (this.ft || 0) > 130) { this.ft = t; this.faces(); } }); m.on('resize', () => { this.size(); if (this.film) return; if (performance.now() - (this.viewAt || 0) < 700) this.aim(); else this.go(0); });
    m.on('mousemove', (e) => this.mover(e)); m.on('mouseout', () => { this.hotPin = null; this.hover(null); }); m.on('click', (e) => this.tap(e)); m.on('movestart', () => this.hover(null));
    this.on(this.root, 'pointerdown', () => this.film && this.endFilm(true)); document.addEventListener('click', (e) => { if (this.alive && this.state.add && !(e.target.closest && e.target.closest('.lm-add'))) this.setState({ add: false }); }); document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.alive && this.state.add) this.setState({ add: false }); }); this.zoomed(); this.timer = setInterval(() => this.nextPing(), 2600);
    const av = (e) => e.target.tagName === 'IMG' && e.target.closest('.lm-av'); this.root.addEventListener('error', (e) => { if (av(e)) e.target.style.visibility = 'hidden'; }, true); this.root.addEventListener('load', (e) => { if (av(e)) this.fitImg(e.target); }, true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!this.alive) return; this.size(); this.goalHome = null; if (!this.film && this.state.view === 'home') this.go(0); });
    this.io = new IntersectionObserver((es) => { this.seen = es[0].isIntersecting; }, { threshold: .15 }); this.io.observe(this.root);
  }
  componentWillUnmount() { this.alive = false; clearInterval(this.timer); cancelAnimationFrame(this.raf); if (this.io) this.io.disconnect(); if (this.map) this.map.remove(); }
  componentDidUpdate(prev) {
    prev = prev || {}; const s = this.state;
    if (prev.view !== this.props.view && this.props.view && this.props.view !== s.view) this.setView(this.props.view, true);
    if (prev.audience !== this.props.audience || prev.hero !== this.props.hero) { if (this.narrow() && this.map && this.ready && !this.film && s.view === 'home') requestAnimationFrame(() => { this.size(); this.goalHome = null; this.go(500); this.paint(); }); }
    if (this.props.go && prev.go !== this.props.go) this.obey(this.props.go);
    if (this.wasView !== s.view) { this.wasView = s.view; this.modes(); }
    const k = [s.view, s.st, s.cty && s.cty.s + s.cty.n, s.sel && s.sel.k + s.sel.i, s.L.b, s.L.w, s.L.d, s.pc && s.pc.lng + '' + s.pc.lat, s.sat, s.bt, s.dem].join('|'); if (k !== this.sk) { this.sk = k; this.sync(); }
  }
  on(el, ev, fn) { el.addEventListener(ev, (e) => fn.call(this, e)); }
  modes() { const m = this.map; if (!m) return; const on = this.state.view !== 'home', a = ['scrollZoom', 'dragPan', 'touchZoomRotate', 'doubleClickZoom', 'keyboard', 'boxZoom']; a.forEach((k) => m[k][on ? 'enable' : 'disable']()); if (on) m.touchZoomRotate.disableRotation(); this.canvas.style.touchAction = 'none'; const c = m.getCanvasContainer(); c.style.touchAction = on ? 'none' : 'pan-y'; this.root.classList.toggle('home', !on); }
  obey(g) { if (!this.geo || !this.ready) { this.wait = g; return; } if (this.film) this.endFilm(true); if (g.state) { this.setView('explore', false, true); this.openState(g.state); } if (g.deal) { const i = this.geo.deals.findIndex((d) => d.c === g.deal && d.a); this.setView('explore', false, i >= 0); if (i >= 0) this.select('d', i); } }

  /* data comes twice: a saved copy at once, then the live records */
  load(g) {
    if (!this.alive || !this.ready) return; const first = !this.geo, m = this.map, LM = window.LM, was = !first && this.state.sel && this.pinOf(this.state.sel), wk = this.state.sel && this.state.sel.k; this.geo = g; this._top = null;
    if (first) {
      this.states = g.states; this.byS = {}; const st = [], nm = [], ft = (properties, type, coordinates) => ({ type: 'Feature', properties, geometry: { type, coordinates } }), fc = (features) => ({ type: 'FeatureCollection', features });
      g.states.forEach((s) => { this.byS[s.a] = s; const poly = LM.rings(s.d, g.q).map((r) => [r]), q = poly.flat(2), x = q.map((p) => p[0]), y = q.map((p) => p[1]); s.bb = [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; st.push(ft({ a: s.a, n: s.n }, 'MultiPolygon', poly)); nm.push(ft({ k: 's', n: s.n }, 'Point', LM.inv(s.c[0], s.c[1]))); });
      this.cp = {}; for (const a in g.counties) this.cp[a] = g.counties[a].map((c) => { const q = LM.inv(c[1], c[2]); return { n: c[0], x: c[1], y: c[2], lng: q[0], lat: q[1], s: a }; });
      m.getSource('states').setData(fc(st)); m.getSource('names').setData(fc(nm)); if (LM.land) m.getSource('land').setData(LM.land); const on = new Set(g.boxes.map((b) => b.s + b.c)), ct = []; for (const a in g.counties) g.counties[a].forEach((c) => { if (on.has(a + c[0])) ct.push(ft({ id: a + c[0], s: a, n: c[0] }, 'MultiPolygon', LM.rings(c[3], g.q).map((r) => [r]))); }); m.getSource('counties').setData(fc(ct));
    }
    for (const k of ['boxes', 'areas', 'deals']) g[k].forEach((d) => { if (d.lng == null) { const q = LM.inv(d.x, d.y); d.lng = q[0]; d.lat = q[1]; } });
    this.pins.forEach((p) => p.mk && p.mk.remove()); this.pins = []; this.hotPin = null; const at = {}, mk = (k, a) => a.forEach((d, i) => { const id = d.lng.toFixed(2) + ',' + d.lat.toFixed(2), n = at[id] = (at[id] || 0) + 1; this.pins.push(this.pin({ k, i, x: d.x, y: d.y, s: d.s, c: d.c, d, stack: n - 1 })); }); mk('w', g.areas); mk('d', g.deals); mk('b', g.boxes); this.apart(); this.order = this.pins.slice().sort((a, b) => b.d.lat - a.d.lat || (a.k === 'b') - (b.k === 'b'));
    if (was) { const o = was.d, n = this.pins.find((p) => p.k === wk && (o.id ? p.d.id === o.id : p.d.owner === o.owner) && p.d.c === o.c && p.d.s === o.s); this.setState({ sel: n ? { k: wk, i: n.i } : null }); }
    const heat = [...new Set(g.boxes.map((b) => b.s + b.c))]; for (const id of ['heat', 'heat-l']) m.setFilter(id, ['in', ['get', 'id'], ['literal', heat]]);
    this.setState({ ready: true, n: this.state.n + 1 }); this.sk = null; this.sync(); if (this.filmOn && first) this.holdFilm(); else if (!this.film) { this.light(first); if (first) this.later(); }
    if (this.narrow()) { this.size(); if (!this.film && this.state.view === 'home') requestAnimationFrame(() => { this.size(); this.go(0); }); }
    if (this.wait) { const w = this.wait; this.wait = null; this.obey(w); }
  }
  counties(s) { return (this.cp && this.cp[s]) || []; }
  /* every county, set when nothing is moving */
  fill() { if (this.filled || !this.map || !this.ready || !window.LM.geo) return; this.filled = true; const f = window.LM.shapes(window.LM.geo); this.map.getSource('counties').setData(f.counties); this.map.getSource('names').setData(f.names); }
  later() { const go = () => this.alive && !this.film && this.fill(); setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 2500 }) : go()), 900); }

  /* ---------- pins: points of light drawn with the map; a face or a price is built only when it shows ---------- */
  fitImg(i) { const q = i.naturalWidth / (i.naturalHeight || 1); i.style.visibility = 'visible'; i.style.objectFit = q > 1.45 || q < .6 ? 'contain' : 'cover'; i.style.padding = q > 1.45 ? '0 3px' : ''; }
  /* a round pin: the photo or initials, a clean white line and a ring in the color of its kind */
  face(d, cls, tone) {
    const p = document.createElement('span'); p.className = 'pin ' + (tone || (d.p ? 'pro' : 'free')) + (d.who || d.img ? '' : ' sym');
    const a = document.createElement('span'); a.className = 'av'; if (d.who) a.textContent = window.LM.initials(d.who); else a.innerHTML = cls; if (d.img) { const i = new Image(); i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.onerror = () => i.remove(); i.onload = () => this.fitImg(i); i.src = d.img; a.append(i); } p.append(a); return p;
  }
  pin(p) {
    const d = p.d, n = p.stack; p.ll = new maplibregl.LngLat(d.lng, d.lat); p.art = p.k === 'b' ? (d.p ? 'pro' : 'free') : p.k; p.n = n; p.dl = Math.max(0, d.lng + 125) * 9; return p;
  }
  dom(p) {
    const e = document.createElement('div'), d = p.d, b = document.createElement('button'); e.className = 'mk ' + (p.k === 'b' ? (d.p ? 'b pro' : 'b free') : p.k); b.type = 'button'; b.tabIndex = -1; e.append(b); p.bt = b;
    if (p.k === 'd') { const t = document.createElement('span'); t.className = 'tag'; t.innerHTML = '<i>' + (d.ring ? '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="' + window.LM.outline(d.ring) + '"></path></svg>' : '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 30L62 16L84 48L70 84L26 74Z"></path></svg>') + '</i>'; const q = document.createElement('b'); q.textContent = (d.$ ? this.usdk(d.$) : 'Ask') + (d.a ? ' · ' + this.num(d.a) + ' ac' : ''); t.append(q); b.append(t); } else b.append(this.face(d, '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>', p.k === 'w' ? 'w' : ''));
    if (d.isNew) { const w = document.createElement('span'); w.className = 'nw'; w.textContent = 'NEW'; b.append(w); }
    b.setAttribute('aria-label', (p.k === 'b' ? 'Buy box' : p.k === 'd' ? 'Deal' : 'Wholesaler') + ' in ' + p.c + ', ' + p.s);
    b.addEventListener('click', (ev) => { ev.stopPropagation(); this.click({ k: p.k, p }); }); b.addEventListener('mouseenter', () => { p.over = true; this.hover({ k: p.k, p }, this.xy(d.lng, d.lat)); }); b.addEventListener('mouseleave', () => { p.over = false; this.hover(null); });
    p.el = e; p.mk = new maplibregl.Marker({ element: e, anchor: 'center', opacityWhenCovered: '0' }).setLngLat(p.ll);
  }
  wear(p, on) {
    if (on === !!p.up) return; p.up = on; clearTimeout(p.tm); if (on) { if (!p.mk) this.dom(p); this.dress(p); if (!p.on) { p.mk.addTo(this.map); p.on = true; } const e = p.el; p.tm = setTimeout(() => p.up && e.classList.add('face'), 24); }
    else { p.over = false; p.el.classList.remove('face'); p.tm = setTimeout(() => { if (!p.up && p.on) { p.mk.remove(); p.on = false; } }, 260); }
  }
  dress(p) { if (!p.el) return; const c = p.el.classList; c.toggle('dim', !!p.dim); c.toggle('sel', !!p.sel); c.toggle('hot', !!p.hot); }
  heat(p, on) { if (!p) return; p.hot = on; this.dress(p); this.paint(); }
  /* the small pins seen from afar: circles with whole-pixel edges, drawn once per kind and size at the screen's own resolution */
  art(k, s, off) {
    const S = this.spr || (this.spr = {}), id = k + s + (off ? 'x' : ''); if (S[id]) return S[id]; const r = this.dpr, q = (v) => Math.round(v * r), c = document.createElement('canvas'), x = c.getContext('2d'), a = q((k === 'pro' ? 7 : 5.8) * s), b = a + Math.max(1, q(s < .75 ? 1.5 : 2)), e = b + Math.max(1, q(1)), o = e + 1, C = (off ? { free: '#1D5F8C', pro: '#8A2440', w: '#563189', d: '#17634F' } : { free: '#17A9F2', pro: '#FF2A47', w: '#9B45F5', d: '#12B981' })[k];
    c.width = c.height = o * 2; for (const [n, f] of [[e, '#0A1020'], [b, off ? '#8496B6' : '#fff'], [a, C]]) { x.fillStyle = f; x.beginPath(); x.arc(o, o, n, 0, 7); x.fill(); } return S[id] = { c, x: o, y: o, R: b / r };
  }
  /* pins that would sit on top of each other move a few pixels apart, so each one shows whole. Worked out once for some zooms and blended in between */
  dotS(z) { return Math.round(Math.min(1.25, Math.max(.58, z < 3.6 ? .86 - (3.6 - z) * .27 : .86 + (z - 3.6) * .12)) * 20) / 20; }
  apart() {
    const P = this.pins, n = P.length, rad = (p) => (p.art === 'pro' ? 9.6 : 8.4); this.lv = [2.2, 2.7, 3.2, 3.7, 4.2, 4.8, 5.3, 5.8, 6.3, 7]; P.forEach((p) => { p.o = []; });
    this.lv.forEach((z) => {
      const k = 512 / 360 * 2 ** z / .8, S = this.dotS(z), far = 17 * Math.min(1, S / .86), X = new Float64Array(n), Y = new Float64Array(n), L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = P[i].d, b = P[j].d, dy = (b.lat - a.lat) * k, dx = (a.lng - b.lng) * k * Math.cos((a.lat + b.lat) * Math.PI / 360); if (Math.abs(dx) < 70 && Math.abs(dy) < 70) L.push([i, j, dx, dy, (rad(P[i]) + rad(P[j])) * S]); }
      for (let t = 0; t < 90; t++) { for (const [i, j, dx, dy, need] of L) { let x = dx + X[i] - X[j], y = dy + Y[i] - Y[j], d = Math.hypot(x, y); if (d >= need) continue; if (d < .01) { x = Math.cos(i * 2.4 + j); y = Math.sin(i * 2.4 + j); d = 1; } const f = (need - Math.min(d, need)) * .45 / d; X[i] += x * f; Y[i] += y * f; X[j] -= x * f; Y[j] -= y * f; } for (let i = 0; i < n; i++) { X[i] *= .985; Y[i] *= .985; const h = Math.hypot(X[i], Y[i]); if (h > far) { X[i] *= far / h; Y[i] *= far / h; } } }
      P.forEach((p, i) => p.o.push([X[i], Y[i]]));
    });
  }
  dots(x) {
    this.seenDots = []; if (!this.pins.length || !this.lit1) return false; const m = this.map, z = m.getZoom(), o = 1 - this.smooth(z, 6.95, 7.3); if (o <= 0) return false; const t = m.transform, hid = z < 6 && t.isLocationOccluded ? (l) => t.isLocationOccluded(l) : () => false, now = performance.now(), w = this.w, h = this.h, r = this.dpr, home = this.state.view === 'home', slim = this.narrow(), cb = home && slim ? this.cb0 || 0 : 0, still = !this.film && !m.isMoving(), size = this.dotS(z), top = [], lv = this.lv; let more = false, j = 0; x.setTransform(1, 0, 0, 1, 0, 0);
    while (j < lv.length - 2 && z > lv[j + 1]) j++; const u0 = this.clamp((z - lv[j]) / (lv[j + 1] - lv[j]), 0, 1);
    const put = (p, X, Y, k, on) => { const a = this.art(p.art, on ? Math.round(size * 1.4 * 20) / 20 : size, p.dim && !on), l = (v) => (still && k === 1 ? Math.round(v) : v), cx = l(X * r), cy = l(Y * r); x.drawImage(a.c, cx - a.x * k, cy - a.y * k, a.c.width * k, a.c.height * k); if (p.d.isNew && k > .7) { const e = Math.round(a.R * .74 * r); for (const [n, f] of [[4.5, '#0A1020'], [3.4, '#FFE14D']]) { x.fillStyle = f; x.beginPath(); x.arc(cx + e, cy - e, n * r * Math.min(1, size / .8), 0, 7); x.fill(); } } this.seenDots.push([X, Y, p]); };
    const g = this.ping, gu = g ? (now - g.t) / 1500 : 1; if (gu >= 1) this.ping = null;
    for (const p of this.order || this.pins) {
      if (p.off || p.up) continue; const q = m.project(p.ll); if (q.x < -20 || q.y < -20 || q.x > w + 20 || q.y > h + 20 || hid(p.ll)) continue; let k = 1; if (this.wave) { const u = (now - this.wave - p.dl) / 420; if (u < 1) more = true; if (u <= 0) continue; if (u < 1) { const v = u - 1; k = 1 + 2.6 * v * v * v + 1.6 * v * v; } }
      const on = p === this.hotPin || p.hot || p.sel, A = p.o[j], B = p.o[j + 1], X = q.x + A[0] + (B[0] - A[0]) * u0, Y = q.y + A[1] + (B[1] - A[1]) * u0, c = !home ? 1 : slim ? this.smooth(Y, cb + 8, cb + 36) : this.smooth(X / w, .31, .42); if (c < .02) continue; x.globalAlpha = c * o;
      if (g && g.p === p && gu < 1 && home) { more = true; const v = 1 - Math.pow(1 - gu, 2.4); x.globalAlpha = c * (1 - gu) * .95; x.strokeStyle = { free: '#4CC3FF', pro: '#FF5A70', w: '#B97BFF', d: '#34D9A3' }[p.art]; x.lineWidth = 1.6 * r; x.beginPath(); x.arc(X * r, Y * r, (9 + 17 * v) * size / .86 * r, 0, 7); x.stroke(); x.globalAlpha = c * o; }
      if (on) top.push([p, X, Y, k, x.globalAlpha]); else put(p, X, Y, k);
    }
    for (const q of top) { x.globalAlpha = q[4]; put(q[0], q[1], q[2], q[3], true); } x.globalAlpha = 1; x.setTransform(r, 0, 0, r, 0, 0); if (this.wave && !this.pins.some((p) => now - this.wave - p.dl < 420)) this.wave = 0; return more;
  }
  hitPin(q, r) { let b = null, m = r * r; for (const [x, y, p] of this.seenDots || []) { const d = (x - q.x) ** 2 + (y - q.y) ** 2; if (d <= m) { m = d; b = p; } } return b; }
  /* the dots light up from west to east */
  light(wave) { this.root.classList.add('live'); if (this.lit1) return; this.lit1 = true; this.wave = wave && !this.calm() ? performance.now() : 0; this.kick(); }
  sync() {
    const g = this.geo, m = this.map, s = this.state; if (!g || !m || !this.ready) return; const post = s.view === 'post', same = (p) => s.sel && s.sel.k === p.k && s.sel.i === p.i, COL = { b: (d) => (d.p ? '#FF2D46' : '#38BDF8'), w: () => '#A855F7', d: () => '#10B981' }, fs = [];
    for (const p of this.pins) { p.sel = !!same(p); p.off = !s.L[p.k] || !!(s.bt && p.k === 'b' && this.typeOf(p.d) !== s.bt); p.dim = !!(s.view === 'explore' && s.st && p.s !== s.st); this.dress(p);
      if (!p.off && p.k !== 'd' && !p.sel) fs.push({ type: 'Feature', properties: { col: COL[p.k](p.d), o: 1, dash: p.k === 'w' || !p.d.p ? 1 : 0 }, geometry: { type: 'Polygon', coordinates: [window.LM.circle(p.d.lng, p.d.lat, p.d.r || 1)] } }); }
    m.getSource('areas').setData({ type: 'FeatureCollection', features: fs }); const sp = s.sel && this.pinOf(s.sel), one = post && s.pc ? { d: { ...s.pc, r: 2 }, k: 'b', me: 1 } : sp && sp.k !== 'd' ? sp : null; { const fk = one ? one.k + one.d.lng + one.d.lat : ''; if (fk !== this.fk) { this.fk = fk; window.LM.focus(m, one ? { lng: one.d.lng, lat: one.d.lat, r: one.d.r || 1, col: one.me ? '#FF2D46' : COL[one.k](one.d), near: this.pins.filter((q) => q !== one && q.k !== 'd' && Math.hypot(q.d.lng - one.d.lng, q.d.lat - one.d.lat) < .2).map((q) => [q.d.lng, q.d.lat]) } : null); if (one) m.once('moveend', () => this.fk === fk && window.LM.flash(m)); const box = this.root.querySelector('.lm-one'); if (box) box.scrollTop = 0; } }
    m.setFilter('open-l', ['==', ['get', 'a'], s.view === 'explore' && s.st || '']); m.setFilter('opc-l', ['==', ['get', 'id'], post && s.pc ? s.pc.s + s.pc.n : s.cty ? s.cty.s + s.cty.n : '']);
    if (post && s.pc) { if (!this.me) { const e = document.createElement('div'); e.className = 'mk b pro me'; const b = document.createElement('button'); b.type = 'button'; b.append(this.face({}, this.logo(), 'pro')); e.append(b); this.me = new maplibregl.Marker({ element: e, anchor: 'center' }); } this.me.setLngLat([s.pc.lng, s.pc.lat]).addTo(m); } else if (this.me) { this.me.remove(); this.me = null; }
    { const v = s.view === 'explore' && s.st ? 'visible' : 'none'; if (this.cv !== v) { this.cv = v; m.setLayoutProperty('cty-hit', 'visibility', v); } }
    if (this.satOn !== !!s.sat) { this.satOn = !!s.sat; window.LM.satellite(m, this.satOn); }
    { const n = {}; g.boxes.forEach((b) => { if (!s.bt || this.typeOf(b) === s.bt) n[b.s] = (n[b.s] || 0) + 1; }); const k = Object.keys(n), top = Math.max(1, ...Object.values(n)); m.setLayoutProperty('demand', 'visibility', s.dem && s.view === 'explore' ? 'visible' : 'none'); if (k.length) m.setPaintProperty('demand', 'fill-opacity', ['match', ['get', 'a'], ...k.flatMap((a) => [a, .16 + .56 * Math.sqrt(n[a] / top)]), 0]); }
    this.faces();
  }
  faces() {
    const m = this.map; if (!m || this.film || !this.pins || !this.geo) return; const z = m.getZoom(), s = this.state, w = this.w, h = this.h, hi = z > 7.1, far = s.view === 'home' || !(hi || s.st || s.cty || s.sel || s.near || z > 5.4), kept = [], rank = (p) => (p.sel ? 0 : p.k === 'b' ? (p.d.img ? 1 : p.d.p ? 2 : 3) : p.k === 'd' ? 6 : p.d.img ? 4 : 5);
    if (far) this.pins.forEach((p) => this.wear(p, false)); else this.pins.map((p) => ({ p, r: rank(p) })).sort((a, b) => a.r - b.r).forEach(({ p }) => { let on = false; if (!p.off) { const q = m.project(p.ll); if (hi) on = q.x > -90 && q.y > -40 && q.x < w + 90 && q.y < h + 90; else if (p.k !== 'd' && !p.dim && q.x >= 20 && q.y >= 40 && q.x <= w - 20 && q.y <= h) { on = !kept.some((k) => Math.hypot(k.x - q.x, k.y - q.y) < 52); if (on) kept.push(q); } } this.wear(p, on); });
    if (!far) this.aside(hi);
    this.paint();
  }
  /* faces that would cover each other step aside; the one that is open stays on its spot */
  aside(hi) {
    const L = this.pins.filter((p) => p.up && p.k !== 'd').map((p) => { const q = this.map.project(p.ll); return { p, x: q.x, y: q.y, a: 0, b: 0, r: p.k === 'w' ? 28 : p.sel ? 38 : 31.5 }; }), n = L.length;
    if (hi && n < 140) for (let t = 0; t < 26; t++) { let hit = false; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const A = L[i], B = L[j], need = A.r + B.r; let x = A.x + A.a - B.x - B.a, y = A.y + A.b - B.y - B.b; if (Math.abs(x) >= need || Math.abs(y) >= need) continue; let d = Math.hypot(x, y); if (d >= need) continue; hit = true; if (d < 1) { x = (i + j) % 2 ? 1 : -1; y = .12 * (A.p.n - B.p.n); d = Math.hypot(x, y); } const f = (need - Math.min(d, need)) / d * .52, u = A.p.sel ? 0 : B.p.sel ? 1 : .5; A.a += x * f * u; A.b += y * f * u; B.a -= x * f * (1 - u); B.b -= y * f * (1 - u); } if (!hit) break; }
    L.forEach((q) => { const k = Math.round(q.a) + ',' + Math.round(q.b); if (q.p.ak === k) return; q.p.ak = k; q.p.bt.style.setProperty('--hx', Math.round(q.a) + 'px'); q.p.bt.style.setProperty('--hy', Math.round(q.b) + 'px'); });
  }
  logo() { return '<svg viewBox="112 165 168 182" width="25" height="27" aria-hidden="true"><polygon points="140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240" fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linejoin="round"></polygon><circle cx="193" cy="257" r="19" fill="#FFFFFF"></circle></svg>'; }
  zoomed() { const z = this.map.getZoom(), k = z > 7.1 ? 'hi' : 'lo'; if (this.root.dataset.z !== k) this.root.dataset.z = k; }

  /* ---------- camera ---------- */
  size() { const w = Math.max(2, this.root.clientWidth), h = Math.max(2, this.root.clientHeight); this.w = w; this.h = h; this.dpr = Math.min(3, window.devicePixelRatio || 1); if (this.narrow()) { this.cb0 = this.copyEnd(); this.root.style.setProperty('--cb', this.cb0 + 'px'); } const W = Math.round(w * this.dpr), H = Math.round(h * this.dpr); if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; this.spr = null; } }
  usa() { return [-124.7, 24.6, -67, 49.3]; }
  copyEnd() { const c = this.narrow() && document.querySelector('.lm-herocopy'); return c ? c.offsetTop + c.offsetHeight : 0; }
  homePads() { const n = this.narrow(), w = this.w, h = this.h; return n ? { left: 10, right: 10, top: Math.min(h - 260, this.copyEnd() + 26), bottom: 92 } : w <= 980 ? { left: 20, right: 20, top: 20, bottom: 104 } : { left: Math.round(w <= 1240 ? w * .40 : Math.max(440, Math.min(w * .335, w / 2 - 110))), right: 24, top: h < 800 ? 92 : 104, bottom: h < 800 ? 104 : 124 }; }
  pads() { if (this.state.view === 'home') return this.homePads(); const t = this.full() ? 68 : 76; return this.narrow() ? { left: 18, right: 18, top: 76, bottom: Math.round(this.h * .5 + 18) } : { left: (this.w <= 1080 ? 350 : 400) + 48, right: 76, top: t + 28, bottom: 108 }; }
  camOf(b, p, max) { const Y = (l) => .5 - Math.log(Math.tan(Math.PI / 4 + l * Math.PI / 360)) / (2 * Math.PI), y0 = Y(b[3]), y1 = Y(b[1]), aw = Math.max(80, this.w - p.left - p.right), ah = Math.max(80, this.h - p.top - p.bottom), zoom = Math.min(Math.log2(aw / (512 * (b[2] - b[0]) / 360)), Math.log2(ah / (512 * (y1 - y0))), max || 15), y = (y0 + y1) / 2; return { center: [(b[0] + b[2]) / 2, (2 * Math.atan(Math.exp((.5 - y) * 2 * Math.PI)) - Math.PI / 2) * 180 / Math.PI], zoom }; }
  round(lng, lat, mi) { const a = mi / 69, k = Math.cos(lat * Math.PI / 180); return [lng - a / k, lat - a, lng + a / k, lat + a]; }
  goal() {
    const s = this.state, p = this.pads(); let b = this.usa(), max = 15; if (s.view === 'home') { const c = this.camOf(b, p); c.zoom += .06; return { ...c, padding: p }; }
    if (s.view === 'post' && s.pc) b = this.round(s.pc.lng, s.pc.lat, 3.4); else if (s.sel) { const q = this.pinOf(s.sel); if (q) b = this.round(q.d.lng, q.d.lat, q.k === 'd' ? 2.6 : Math.max(.6, (q.d.r || 1) * 1.55)); } else if (s.near) b = this.round(s.near.q[0], s.near.q[1], s.near.mi); else if (s.cty) { const c = this.counties(s.cty.s).find((o) => o.n === s.cty.n); if (c) b = this.round(c.lng, c.lat, 19); } else if (s.st && this.byS) b = this.byS[s.st].bb; else b = [-124.7, 24.6, -67, 49.3];
    return { ...this.camOf(b, p, max), padding: p };
  }
  go(ms) { const m = this.map; if (!m) return; const g = this.goal(); if (ms === 0 || this.calm()) { m.jumpTo({ ...g, bearing: 0, pitch: 0 }); return; } const c = m.getCenter(), dz = Math.abs(m.getZoom() - g.zoom), dx = Math.hypot(c.lng - g.center[0], c.lat - g.center[1]) * Math.pow(2, Math.max(m.getZoom(), g.zoom)) / 500; m.flyTo({ ...g, bearing: 0, pitch: 0, curve: 1.3, duration: ms || this.clamp(700 + dz * 190 + Math.log2(1 + dx) * 90, 800, 2600), essential: true }); }
  aim() { requestAnimationFrame(() => { if (this.alive) this.go(); }); }
  xy(lng, lat) { const p = this.map.project([lng, lat]); return [p.x, p.y]; }

  /* ---------- pointer ---------- */
  at(pt) { const m = this.map; if (!this.geo) return null; const s = this.state, need = s.view === 'post' || (s.st && s.view === 'explore'); if (need) { const f = m.queryRenderedFeatures(pt, { layers: ['cty-hit'] })[0]; if (f && (s.view === 'post' || f.properties.s === s.st)) { const c = this.counties(f.properties.s).find((q) => q.n === f.properties.n); if (c) return { k: 'c', c, s: this.byS[f.properties.s] }; } } const f = m.queryRenderedFeatures(pt, { layers: ['st-hit'] })[0]; return f ? { k: 's', s: this.byS[f.properties.a] } : null; }
  mover(e) { if (this.film || this.map.isMoving() || this.pins.some((p) => p.over)) return; const z = this.map.getZoom(), d = this.hitPin(e.point, 13); if (d !== (this.hotPin || null)) { this.hotPin = d; this.paint(); } if (d) { this.hover({ k: d.k, p: d }, [e.point.x, e.point.y]); return; } this.hover(z > 9.5 && this.state.view !== 'post' ? null : this.at(e.point), [e.point.x, e.point.y]); }
  tap(e) { if (this.film) { this.endFilm(true); return; } const d = this.hitPin(e.point, matchMedia('(pointer: coarse)').matches ? 24 : 15); if (d) { this.click({ k: d.k, p: d }); return; } const h = this.at(e.point); if (this.state.view === 'explore' && this.map.getZoom() > 9.5) return; if (h) h.ll = e.lngLat; this.click(h); }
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
    if (this.film) this.endFilm(true); const base = { view: v, qo: false, q: '' }; if (v === 'home') { Object.assign(base, { st: null, cty: null, sel: null, pc: null, sat: false, dem: false, bt: '' }); this.unmark(); } if (v === 'explore') { base.pc = null; this.fill(); }
    this.viewAt = performance.now(); this.setState(base); this.hover(null); if (!quiet && this.props.viewChange) this.props.viewChange(v); if (!still) this.aim();
  }
  openState(a) { this.unmark(); this.setState({ st: a, cty: null, sel: null }); this.aim(); }
  select(k, i) { const p = this.pinOf({ k, i }); if (!p) return; if (k === 'd') window.LM.dealPage(p.d.id).then((x) => x && this.alive && this.setState({ n: this.state.n + 1 })); this.setState({ sheet: 1, more: false, ph: 0, sel: { k, i }, st: this.byS[p.s] && !this.state.near ? p.s : null, cty: null, tab: k }); this.aim(); }
  unmark() { if (this.here) { this.here.remove(); this.here = null; } if (this.state.near) this.setState({ near: null }); }
  pinOf(s) { return this.pins && this.pins.find((p) => p.k === s.k && p.i === s.i); }
  back() { const s = this.state; if (s.sel) { this.setState({ sel: null }); if (s.near) { this.goXY(s.near.q, s.near.mi, true, s.near.t, { note: s.near.note, lot: s.near.lot }); return; } } else if (s.near) this.unmark(); else if (s.cty) this.setState({ cty: null }); else this.setState({ st: null }); this.aim(); }
  pick(s, c, ll) { const lng = ll ? ll.lng : c.lng, lat = ll ? ll.lat : c.lat, q = window.LM.fwd(lng, lat); this.setState({ pc: { s, n: c.n, x: q[0], y: q[1], lng, lat } }); this.hover(null); this.aim(); }
  find(q) {
    if (!this.geo) return []; q = q.trim().toLowerCase().replace(/ county/, ''); const cnt = (f) => this.geo.boxes.filter(f).length, lab = (n) => n ? n + (n === 1 ? ' buy box' : ' buy boxes') : '';
    if (!q) return this.top().slice(0, 6).map((s) => ({ t: s.n, r: lab(s.c), on: () => this.goS(s.a) }));
    if (/^\d{3,5}$/.test(q)) return this.pins.filter((p) => p.k !== 'd' && (p.d.zips || []).some((o) => String(o).startsWith(q))).slice(0, 7).map((p) => ({ t: (p.d.zips.find((o) => String(o).startsWith(q))) + ', ' + p.c + ', ' + p.s, r: p.k === 'b' ? 'Buy box' : 'Wholesaler', on: () => { if (this.state.view === 'home') this.setView('explore', false, true); this.setState({ q: '', qo: false }); this.select(p.k, p.i); } }));
    const m = /^(.*?)[, ]+([a-z]{2})$/.exec(q), out = [];
    if (this.state.view !== 'post') this.states.forEach((s) => { if (s.n.toLowerCase().startsWith(q) || s.a.toLowerCase() === q) out.push({ w: 0, t: s.n, r: lab(cnt((b) => b.s === s.a)) || 'State', on: () => this.goS(s.a) }); });
    for (const s of this.states) for (const c of this.geo.counties[s.a] || []) { const n = c[0].toLowerCase(); if (n.startsWith(q) || (m && n.startsWith(m[1]) && s.a.toLowerCase() === m[2])) { const k = cnt((b) => b.s === s.a && b.c === c[0]); out.push({ w: 2 - Math.min(k, 1) + (n === q ? -.5 : 0), t: c[0] + ' County, ' + s.a, r: lab(k), on: () => this.goC(s.a, c) }); } }
    return out.sort((a, b) => a.w - b.w).slice(0, 7);
  }
  sugs(q) { const a = this.find(q); if (window.LM.apn && window.LM.apn.like(q)) return [{ t: 'Find APN ' + q.trim(), r: 'Parcel number', on: () => { this.setState({ qo: false }); setTimeout(() => window.LM.apn.open({ apn: q.trim() }), 0); } }, ...a.slice(0, 4)]; if (window.LM.isAddress(q)) return [{ t: { busy: 'Searching…', none: 'We couldn’t find that address' }[this.state.adr] || 'Find “' + q.trim() + '”', r: this.state.adr ? '' : 'Address', on: () => { this.setState({ adr: 'busy', qo: true }); window.LM.address(q).then((o) => { if (!this.alive) return; if (o) { this.setState({ adr: '' }); this.goXY([o.lng, o.lat], 1.6, true, o.t); } else this.setState({ adr: 'none', qo: true }); }); } }]; return [...a.slice(0, this.state.geoS.length > 1 ? 4 : 6), ...this.state.geoS.map((o) => ({ t: o.t, r: o.s.split(' · ')[1] || o.s, on: () => this.goXY([o.lng, o.lat], 5, true, o.t) }))].slice(0, 8); }
  spotNow() { const s = this.state, c = s.cty && this.counties(s.cty.s).find((o) => o.n === s.cty.n); return c ? { lng: c.lng, lat: c.lat, s: c.s, c: c.n } : {}; }
  post0() { const s = this.state, c = s.cty && this.counties(s.cty.s).find((o) => o.n === s.cty.n); window.LM.flow.buy(c ? { lng: c.lng, lat: c.lat } : {}); }
  goS(a) { if (this.state.view === 'home') this.setView('explore', false, true); this.setState({ q: '', qo: false }); this.openState(a); }
  goC(a, c) { this.unmark(); const o = this.counties(a).find((q) => q.n === c[0]); if (this.state.view === 'post') { this.setState({ q: '' }); if (o) this.pick(a, o); return; } if (this.state.view === 'home') this.setView('explore', false, true); this.setState({ q: '', qo: false, st: a, sel: null, cty: { s: a, n: c[0], x: c[1], y: c[2] } }); this.aim(); }
  goXY(c, mi, mark, t, x) { if (this.here) { this.here.remove(); this.here = null; } if (this.state.view === 'home') this.setView('explore', false, true); const q = c.length > 2 ? window.LM.inv(c[1], c[2]) : c; if (mark) { const e = document.createElement('div'); e.className = 'lm-here'; this.here = new maplibregl.Marker({ element: e }).setLngLat(q).addTo(this.map); } const o = window.LM.fwd(q[0], q[1]), near = mark ? { x: o[0], y: o[1], t, mi: mi || 9, q, ...x } : null; this.setState({ q: '', qo: false, st: null, sel: null, cty: null, near, sheet: 1 }); requestAnimationFrame(() => { const p = this.pads(); this.map.flyTo({ ...this.camOf(this.round(q[0], q[1], mi || 9), p), padding: p, duration: 2000 }); }); }
  top() { if (this._top) return this._top; const m = {}; this.geo.boxes.forEach((b) => { m[b.s] = (m[b.s] || 0) + 1; }); return this._top = Object.keys(m).map((a) => ({ a, n: this.byS[a].n, c: m[a] })).sort((x, y) => y.c - x.c || (x.n < y.n ? -1 : 1)); }
  miles(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) * this.geo.mi; }

  /* now and then a thin ring leaves one of the pins, so the map feels live without covering it */
  nextPing() {
    if (!this.lit1 || !this.map || this.film || this.wave || this.state.view !== 'home' || this.seen === false || document.hidden || this.calm() || this.map.isMoving() || document.documentElement.classList.contains('fx-lock')) return;
    const l = (this.order || []).filter((p) => !p.off && (p.d.isNew || p.k === 'd' || p.art === 'pro')); if (!l.length) return; this.pi = ((this.pi || 0) + 7) % l.length; this.ping = { p: l[this.pi], t: performance.now() }; this.kick();
  }

  /* ---------- the opening scene: a buyer drops a pin and deals come in ---------- */
  filmCam(t) {
    const n = this.narrow(), p = this.homePads(), aw = this.w - p.left - p.right, ah = this.h - p.top - p.bottom, r = Math.min(aw, ah) * (n ? .50 : .53), Z = (lat) => Math.log2(2 * Math.PI * r * Math.cos(lat * Math.PI / 180) / 512), E = (a, b) => { const u = this.clamp((t - a) / (b - a), 0, 1); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }, O = (a, b) => 1 - Math.pow(1 - this.clamp((t - a) / (b - a), 0, 1), 3), L = (a, b, u) => a + (b - a) * u, y = this.you, h = this.goalHome || (this.goalHome = this.goal()), a = O(0, 2.3), b = E(1.5, 3.5), c = E(8.3, 10.5), drift = this.clamp((t - 1.5) / 7, 0, 1);
    const lng = L(L(28, y[0] - 6 + drift * 7, a), h.center[0], c), lat = L(L(14, y[1] + (n ? 1.7 : 2.5), a), h.center[1], c), z1 = L(Z(lat), n ? 4.35 : 4.95, b), zoom = L(z1, h.zoom, c) - Math.sin(Math.PI * c) * .25; this.map.jumpTo({ center: [lng, lat], zoom, pitch: 38 * b * (1 - c), bearing: L(-14, 12, drift) * b * (1 - c), padding: p });
  }
  /* before it starts, every camera of the scene is drawn once out of sight, so nothing has to load halfway */
  holdFilm() {
    const m = this.map, t0 = performance.now(), cams = [3.5, 5.6, 8.8, 10.5, .02], end = () => { if (!this.alive) return; this.root.classList.remove('hold'); if (this.state.view === 'home') return this.startFilm(); this.filmOn = false; this.light(true); this.later(); }, ok = () => ['land', 'states', 'relief', 'counties'].every((k) => m.isSourceLoaded(k));
    const step = () => { if (!this.alive) return; const late = performance.now() - t0; if (this.state.view !== 'home' || late > 2600) { if (this.state.view === 'home') this.filmCam(0); return end(); } if (!ok() && late < 1700) return setTimeout(step, 30); if (!cams.length) return end(); this.filmCam(cams.shift()); let n = 0; const see = () => { n++; if (n > 2 && m.areTilesLoaded() || n > 16) step(); else requestAnimationFrame(see); }; requestAnimationFrame(see); };
    this.root.classList.add('hold'); setTimeout(step, 40);
  }
  startFilm() {
    this.film = { t: 0, last: 0, step: 0, got: [] }; this.root.classList.add('filming'); this.root.classList.remove('live'); this.lit1 = false; document.documentElement.classList.add('lm-film'); const e = document.createElement('div'); e.className = 'mk b pro you'; const b = document.createElement('span'); b.className = 'bt'; const s = document.createElement('span'); s.className = 'say'; b.append(this.face({}, this.logo(), 'pro'), s); e.append(b); this.youEl = e; this.sayEl = s; this.youMk = new maplibregl.Marker({ element: e, anchor: 'center', opacityWhenCovered: '0' }).setLngLat(this.you).addTo(this.map);
    const want = [['Gilmer'], ['Charleston'], ['Hamilton'], ['King William']]; let l = want.map((w) => this.pins.find((p) => p.k === 'd' && p.c === w[0] && p.d.$ && p.d.a)).filter(Boolean); if (l.length < 3) l = this.pins.filter((p) => p.k === 'd' && p.d.$ && p.d.a).slice(0, 4); this.film.deals = l.slice(0, this.narrow() ? 3 : 4); this.inbox.textContent = ''; this.film.raf = requestAnimationFrame((t) => this.reel(t));
  }
  reel(now) {
    const f = this.film; if (!f || !this.alive) return; const raw = f.last ? now - f.last : 16, gap = Math.min(60, raw); f.last = now; if (!document.hidden) f.t += gap / 1000; this.pace(raw); const t = f.t, say = 'I’m looking for land here'; this.filmCam(t);
    if (t > 2.9 && f.step < 1) { f.step = 1; this.youEl.classList.add('in'); } if (t > 3.25) { const n = Math.min(say.length, Math.floor((t - 3.25) / .038)); if (f.n !== n && t < 8) { f.n = n; this.sayEl.textContent = say.slice(0, n); this.sayEl.classList.add('on'); } }
    f.deals.forEach((p, i) => { const a = 4.5 + i * .72; if (t > a + .95 && !f.got[i]) { f.got[i] = 1; this.mail(p, i); this.youEl.classList.remove('hit'); void this.youEl.offsetWidth; this.youEl.classList.add('hit'); } });
    if (t > 7.75 && f.step < 2) { f.step = 2; this.sayEl.textContent = f.deals.length + ' deals sent to you'; this.sayEl.classList.add('ok'); } if (t > 8.5 && f.step < 3) { f.step = 3; this.youEl.classList.add('out'); this.inbox.classList.add('out'); this.light(true); }
    if (t > 10.55) return this.endFilm(false); f.raf = requestAnimationFrame((q) => this.reel(q));
  }
  /* a slow computer draws the scene at a lower resolution instead of skipping frames */
  pace(g) { const f = this.film; if (f.t < .3 || document.hidden) return; (f.g = f.g || []).push(g); if (f.g.length < 32) return; const q = f.g.sort((a, b) => a - b)[16]; f.g = []; if (q > 21 && (this.cuts || 0) < 3) { this.cuts = (this.cuts || 0) + 1; this.map.setPixelRatio(Math.max(.6, (window.devicePixelRatio || 1) * [.72, .54, .42][this.cuts - 1])); } }
  mail(p, i) { const e = document.createElement('div'), d = p.d; e.className = 'ml lm-float'; const o = document.createElement('span'); o.className = 'mo'; if (d.ring) o.innerHTML = '<svg viewBox="0 0 100 100"><path d="' + window.LM.outline(d.ring) + '"></path></svg>'; else o.innerHTML = '<svg viewBox="0 0 100 100"><path d="M20 30L62 16L84 48L70 84L26 74Z"></path></svg>'; const x = document.createElement('span'), a = document.createElement('b'), b = document.createElement('span'); a.textContent = this.usd(d.$) + ' · ' + this.num(d.a >= 10 ? Math.round(d.a * 10) / 10 : d.a) + ' ac'; b.textContent = this.county(p.c) + ', ' + p.s; x.append(a, b); const n = document.createElement('em'); n.textContent = 'New deal'; e.append(o, x, n); this.inbox.prepend(e); if (this.narrow()) while (this.inbox.children.length > 1) this.inbox.lastChild.remove(); }
  endFilm(cut) { const f = this.film; if (!f) return; cancelAnimationFrame(f.raf); this.film = null; this.filmOn = false; this.goalHome = null; this.root.classList.remove('filming'); document.documentElement.classList.remove('lm-film'); this.light(true); this.later(); if (this.cuts) setTimeout(() => { if (this.alive && !this.film) { this.cuts = 0; this.map.setPixelRatio(window.devicePixelRatio || 1); } }, 700); this.inbox.classList.add('out'); if (this.youEl) this.youEl.classList.add('out'); setTimeout(() => { if (this.youMk && !this.film) { this.youMk.remove(); this.youMk = null; } if (this.inbox && !this.film) { this.inbox.textContent = ''; this.inbox.classList.remove('out'); } }, 500); if (cut) this.aim(); this.faces(); }
  replay() { if (this.film || !this.map || !this.geo || this.calm()) return false; if (this.state.view !== 'home') this.setView('home', false, true); this.ping = null; if (this.youMk) { this.youMk.remove(); this.youMk = null; } this.inbox.classList.remove('out'); this.filmOn = true; setTimeout(() => { this.goalHome = null; this.startFilm(); }, 40); return true; }

  /* ---------- thin overlay: the small pins and the deals in flight ---------- */
  kick() { if (!this.raf && this.alive) this.raf = requestAnimationFrame(() => { this.raf = 0; this.paint(); }); }
  paint() {
    const x = this.ctx, s = this.state; if (!x || !this.map) return; const { w, h, dpr } = this; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); if (this.dots(x) && !this.film) this.kick();
    if (this.film) this.flights(x);
    if (this.scaleEl && this.scaleT && s.view !== 'home') { const c = this.map.getCenter(), mi = Math.cos(c.lat * Math.PI / 180) * 24901 / (512 * Math.pow(2, this.map.getZoom())), v = [.05, .1, .2, .5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 300, 500, 1000].filter((o) => o / mi <= 120).pop() || .05; this.scaleEl.style.width = Math.round(v / mi) + 'px'; const tx = v < .2 ? Math.round(v * 5280 / 50) * 50 + ' ft' : v + ' mi'; if (this.scaleT.textContent !== tx) this.scaleT.textContent = tx; }
  }
  flights(x) {
    const f = this.film, t = f.t, y = this.xy(...this.you), end = 1 - this.clamp((t - 8.4) / .5, 0, 1); if (end <= 0) return;
    f.deals.forEach((p, i) => {
      const a = 4.5 + i * .72, u = this.clamp((t - a) / .95, 0, 1); if (t < a - .3) return; const s = this.xy(p.d.lng, p.d.lat), d = Math.hypot(y[0] - s[0], y[1] - s[1]), m = [(s[0] + y[0]) / 2, (s[1] + y[1]) / 2 - Math.max(50, d * .42)], at = (q) => { const v = 1 - q; return [v * v * s[0] + 2 * v * q * m[0] + q * q * y[0], v * v * s[1] + 2 * v * q * m[1] + q * q * y[1]]; }, e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, k = this.clamp((t - a + .3) / .3, 0, 1);
      x.globalAlpha = end * k; for (const [n, f] of [[9.4, '#0A1020'], [8.2, '#fff'], [6, '#12B981']]) { x.fillStyle = f; x.beginPath(); x.arc(s[0], s[1], n * k, 0, 7); x.fill(); }
      const n = 44, line = (q0, q1, w, c) => { x.beginPath(); for (let j = 0; j <= n; j++) { const g = at(q0 + (q1 - q0) * j / n); j ? x.lineTo(g[0], g[1]) : x.moveTo(g[0], g[1]); } x.lineWidth = w; x.strokeStyle = c; x.lineCap = 'round'; x.stroke(); }; if (e > 0) { line(0, e, 1.6, 'rgba(52,211,153,.5)'); if (u < 1) { line(Math.max(0, e - .28), e, 7, 'rgba(52,211,153,.22)'); line(Math.max(0, e - .2), e, 2.8, '#6EE7B7'); const g = at(e), q = x.createRadialGradient(g[0], g[1], 0, g[0], g[1], 20); q.addColorStop(0, 'rgba(209,250,229,.95)'); q.addColorStop(.25, 'rgba(52,211,153,.6)'); q.addColorStop(1, 'rgba(52,211,153,0)'); x.fillStyle = q; x.beginPath(); x.arc(g[0], g[1], 20, 0, 7); x.fill(); } }
    }); x.globalAlpha = 1;
  }

  /* ---------- what the panel shows ---------- */
  rowB(b, i, deep) { const p = this.pinOf({ k: 'b', i }); return { key: 'b' + i, off: '', av: b.who ? window.LM.initials(b.who) : '', im: b.img || '', avc: !b.who ? '' : b.p ? 'pro' : 'free', t: b.who || this.county(b.c), r: b.$ == null ? 'Open' : this.usdk(b.$), s: b.who ? this.county(b.c) + (deep ? '' : ', ' + b.s) + ', ' + this.acres(b) : this.acres(b), u: b.$ == null ? 'on price' : b.u === 'a' ? 'an acre' : 'a lot', on: () => this.select('b', i), enter: () => this.heat(p, true), leave: () => this.heat(p, false), bar: null }; }
  rowD(d, i, deep) { const p = this.pinOf({ k: 'd', i }); return { key: 'd' + i, off: '', t: this.county(d.c) + (deep ? '' : ', ' + d.s), r: d.$ ? this.usd(d.$) : 'Ask', s: d.a ? this.num(d.a) + (d.a === 1 ? ' acre' : ' acres') + (d.st === 'u' ? ', under contract' : '') : 'Size not listed', u: d.$ && d.a ? this.usdk(d.$ / d.a) + ' an acre' : '', on: () => this.select('d', i), enter: () => this.heat(p, true), leave: () => this.heat(p, false), bar: null }; }
  rowW(a, i, deep) { const p = this.pinOf({ k: 'w', i }); return { key: 'w' + i, off: '', av: a.who ? window.LM.initials(a.who) : '', im: a.img || '', avc: a.who ? 'wh' : '', t: a.who || this.county(a.c), r: '', s: a.who ? this.county(a.c) + (deep ? '' : ', ' + a.s) + ', ' + this.num(a.r) + '-mile area' : 'Wholesaler sourcing here', u: '', on: () => this.select('w', i), enter: () => this.heat(p, true), leave: () => this.heat(p, false), bar: null }; }
  sizeT(b) { return b.a && b.b ? this.near1(b.a) + '–' + this.near1(b.b) : b.a ? this.near1(b.a) + '+' : b.b ? 'Up to ' + this.num(b.b) : 'Any size'; }
  keyOf(d) { return d.owner || d.who || d.id || d.c + d.s + d.d; }
  /* your own posts say Edit instead of Message */
  item(sel) {
    const r = this.item0(sel), LM = window.LM, A = LM.acct, q = this.pinOf(sel), d = q && q.d; if (!A || !A.me || !d || d.owner !== A.me.id) return r; const posts = () => LM.desk.open('posts');
    return { ...r, mask: '', a1p: false, a1m: false, a1T: 'Edit', a1: () => (sel.k === 'd' ? LM.flow.deal({ id: d.id }) : sel.k === 'w' ? LM.flow.turf() : A.mine().then((l) => { const b = l.find((o) => o.id === d.id); if (b && (b.zones || []).length === 1) LM.flow.buy({ old: b }); else posts(); }, posts)), a2T: 'Your posts', a2m: false, a2h: '', a2: posts };
  }
  item0(sel) {
    const s = this.state, g = this.geo, LM = window.LM, p = this.pinOf(sel), d = p.d, place = this.county(d.c) + ', ' + d.s, near = (list, row) => list.map((q, i) => ({ q, i, m: this.miles(d, q) })).sort((a, b) => a.m - b.m).slice(0, 4).map((o) => ({ ...row.call(this, o.q, o.i), u: Math.max(1, Math.round(o.m)) + ' mi away' })), url = d.slug ? 'https://landmatchusa.com/b/' + encodeURIComponent(d.slug) : '', open = !!s.more, X = sel.k === 'd' && LM.dx[d.id] || {}, says = String(X.description || d.says || '').replace(/\n{3,}/g, '\n\n'), T = (k, v, x) => v ? [{ k, v, s: x || '' }] : [], chips = (t, c, l) => l.length ? [{ key: t, t, c, l: l.map((q) => typeof q === 'string' ? { key: q, t: q, p: true } : { key: q.t, ...q, p: false }) }] : [];
    const pics = sel.k !== 'd' ? [] : (Array.isArray(X.photos) && X.photos.length ? X.photos : [d.pic]).filter((u) => /^https:\/\//.test(u || '')).slice(0, 10), css = (u) => 'url("' + u.replace(/["\\\n]/g, '') + '")', ph = Math.min(s.ph || 0, Math.max(0, pics.length - 1));
    const base = { pic: '', pics: false, picL: [], av: '', im: '', avc: '', cover: d.cover ? 'url("' + d.cover.replace(/["\\\n]/g, '') + '")' : '', badges: [], price: '', per: '', ring: '', tiles: [], sets: [], says, open: open ? 'all' : '', long: says.length > 210, more: () => this.setState({ more: !open }), moreT: open ? 'Show less' : 'Read more', mask: '', since: '', links: !!url, prof: url, shareT: s.shared ? 'Link copied' : 'Share', share: () => { const done = () => { this.setState({ shared: true }); setTimeout(() => this.alive && this.setState({ shared: false }), 1800); }; if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ title: d.who || place, url }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => {}); }, loc: place, locS: '', a1p: false, a1m: false, a2: null, a2m: true, a2h: '', near: false, nearT: '', nearL: [] };
    if (sel.k === 'b') {
      const k = this.keyOf(d), av = { hoa: 'HOA', wetlands: 'Wetlands', flood: 'Flood zone', powerlines: 'Power lines', main_road: 'Main road' }, need = { w: 'Water', s: 'Sewer or septic', p: 'Power' };
      const dl = g.deals.map((q, i) => ({ q, i })).filter((o) => o.q.a && o.q.$ && this.fits(d, o.q.a, o.q.$)).map((o) => ({ ...o, m: this.miles(d, o.q) })).filter((o) => o.m <= 150).sort((u, v) => u.m - v.m).slice(0, 3), more = d.owner ? g.boxes.map((q, i) => ({ q, i })).filter((o) => o.q.owner === d.owner && o.i !== sel.i) : [];
      return { ...base, tone: d.p ? 'pro' : 'free', av: d.who ? LM.initials(d.who) : '', im: d.img || '', avc: d.p ? 'pro' : 'free', badges: [...(d.isNew ? [{ key: 'n', t: 'New', c: 'nw' }] : []), { key: 'p', t: d.p ? 'Buyer Pro' : 'Active buyer', c: d.p ? 'pp' : '' }], t: d.who || place, kind: this.typeOf(d).replace(/ \((.*)\)$/, ', $1'), loc: place, locS: this.num(d.r) + '-mile radius' + ((d.zips || []).length ? ', ZIP ' + d.zips.slice(0, 3).join(', ') : ''), since: 'Posted ' + this.day(d.d),
        tiles: [...T('Acres', this.sizeT(d)), ...T('Max price', d.$ == null ? 'Open' : this.usdT(d.$), d.$ == null ? '' : d.u === 'a' ? 'per acre' : 'per lot'), ...T('Pays with', { cash: 'Cash', financing: 'Financing', either: 'Cash or loan' }[d.fund]), ...T('Closes in', d.close ? d.close + ' days' : ''), ...T('Earnest money', d.emd ? this.usd(d.emd) : ''), ...T('Wants', d.l ? d.l + (d.l === 1 ? ' lot' : ' lots') : '')],
        saysT: 'What they’re looking for', sets: [...chips('Must have', 'ok', d.w.split('').map((q) => need[q]).filter(Boolean)), ...chips('Avoids', 'no', [...(d.avoid || []).map((q) => av[q] || q), ...(d.avoidX ? [d.avoidX] : [])]), ...chips('Zoning', '', d.zon ? d.zon.split(/\s*,\s*/).slice(0, 5) : []), ...chips('Also buys in', '', more.map((o) => ({ t: o.q.c + ', ' + o.q.s, on: () => this.select('b', o.i) })))],
        mask: d.mask || '', a1p: true, a1T: 'Send a deal', a1: () => LM.flow.send({ to: k, s: d.s, c: d.c }), a2T: 'Message', a2: () => LM.msg.buyer(d), near: dl.length > 0, nearT: 'Closest deals of this size and price', nearL: dl.map((o) => ({ ...this.rowD(o.q, o.i), u: Math.max(1, Math.round(o.m)) + ' mi away' })) };
    }
    if (sel.k === 'd') {
      const list = d.a && d.$ ? g.boxes.map((q, i) => ({ q, i })).filter((o) => this.fits(o.q, d.a, d.$)).map((o) => ({ ...o, m: this.miles(d, o.q) })).sort((u, v) => u.m - v.m) : [], f = d.f || {};
      const xf = { zoning: X.zoning, road: X.road_access, water: X.water, sewer: X.sewer, power: X.power, flood: X.flood_zone }; Object.keys(xf).forEach((k) => { if (!xf[k]) delete xf[k]; }); Object.assign(xf, Object.fromEntries(Object.entries(f).filter((q) => !(q[0] in xf))));
      return { ...base, tone: 'deal', links: false, cover: pics.length ? css(pics[ph]) : '', pic: pics.length ? 'pic' : '', pics: pics.length > 1, picL: pics.map((u, i) => ({ key: i + u, u: css(u), c: i === ph ? 'on' : '', a: 'Photo ' + (i + 1) + ' of ' + pics.length, on: () => this.setState({ ph: i }) })), badges: [{ key: 's', t: d.st === 'u' ? 'Under contract' : 'Available', c: d.st === 'u' ? 'nw' : 'gd' }], t: d.a ? this.num(d.a) + (d.a === 1 ? ' acre' : ' acres') : 'Land', kind: 'Off-market deal', loc: place, locS: 'Listed ' + this.day(d.d) + (d.who && d.who !== 'LandMatch member' ? ' by ' + d.who : ''), price: d.$ ? this.usd(d.$) : 'Ask for price', per: d.$ && d.a ? this.usd(d.$ / d.a) + ' an acre' : '', ring: d.ring ? LM.outline(d.ring, 100, 6) : '', saysT: 'About this deal', tiles: [['Road', xf.road], ['Power', xf.power], ['Water', xf.water], ['Sewer', xf.sewer], ['Zoning', xf.zoning], ['Flood zone', xf.flood], ['APN', X.apn]].flatMap((q) => T(q[0], q[1])), a1m: true, a1T: 'Message seller', a1: () => LM.msg.deal(d), a2T: 'View parcel', a2h: 'https://landmatchusa.com/' + (d.id ? 'd/' + d.id : ''), near: list.length > 0, nearT: list.length + (list.length === 1 ? ' buyer wants' : ' buyers want') + ' this size and price', nearL: list.slice(0, 4).map((o) => ({ ...this.rowB(o.q, o.i), u: Math.max(1, Math.round(o.m)) + ' mi away' })) };
    }
    const cnt = (n) => String(g.boxes.filter((b) => this.miles(b, d) <= n).length); return { ...base, tone: 'wh', av: d.who ? LM.initials(d.who) : '', im: d.img || '', avc: 'wh', badges: [{ key: 'w', t: 'Sourcing now', c: '' }], t: d.who || place, kind: 'Wholesaler', locS: d.r ? this.num(d.r) + '-mile marketing area' : 'Marketing here now', saysT: 'How they work', tiles: [...T('Buyers within 50 mi', cnt(50)), ...T('Within 100 mi', cnt(100)), ...T('Wholesaling for', d.years)], sets: [...chips('Finds land with', '', d.ch || []), ...chips('Sends buyers', '', d.ty || []), ...chips('Closes with', '', d.ends || []), ...chips('Also works in', '', d.owner ? g.areas.map((q, i) => ({ q, i })).filter((o) => o.q.owner === d.owner && o.i !== sel.i).map((o) => ({ t: o.q.c + ', ' + o.q.s, on: () => this.select('w', o.i) })) : [])], mask: d.mask || '', a1m: true, a1T: 'Message', a1: () => LM.msg.seller(d), a2T: url ? 'View profile' : 'Open LandMatch', a2h: url || 'https://landmatchusa.com/', links: false, near: true, nearT: 'Closest buy boxes', nearL: near(g.boxes, this.rowB) };
  }
  renderVals() {
    const s = this.state, g = s.ready ? this.geo : null, v = s.view, set = (o) => () => this.setState(o), tog = (k) => () => this.setState({ L: { ...this.state.L, [k]: !this.state.L[k] } });
    const inS = (q) => (!s.st || q.s === s.st) && (!s.cty || q.c === s.cty.n), B = g ? g.boxes.map((d, i) => ({ d, i })).filter((o) => inS(o.d) && (!s.bt || this.typeOf(o.d) === s.bt)) : [], D = g ? g.deals.map((d, i) => ({ d, i })).filter((o) => inS(o.d)) : [], A = g ? g.areas.map((d, i) => ({ d, i })).filter((o) => inS(o.d)) : [];
    let rows = [], chips = [], title = '', sub = '', crumb = '', empty = '';
    if (g && !s.sel && v === 'explore') {
      const src = s.tab === 'b' ? B : s.tab === 'd' ? D : A, by = (x) => { const m = {}; x.forEach((o) => { m[o.d.s] = (m[o.d.s] || 0) + 1; }); return m; };
      if (!s.st) {
        const all = by(B), mk = s.tab === 'b' ? this.rowB : s.tab === 'd' ? this.rowD : this.rowW; rows = src.map((o) => ({ ...mk.call(this, o.d, o.i), im0: o.d.img ? 1 : 0 })); rows.sort((x, y) => y.im0 - x.im0);
        chips = Object.keys(all).sort((x, y) => all[y] - all[x] || (this.byS[x].n < this.byS[y].n ? -1 : 1)).map((k) => ({ t: this.byS[k].n, n: all[k], on: () => this.openState(k), enter: () => this.hover({ k: 's', s: this.byS[k] }), leave: () => this.hover(null) }));
        if (s.near) { const m = new Map(src.map((o) => [(s.tab === 'b' ? 'b' : s.tab === 'd' ? 'd' : 'w') + o.i, this.miles(o.d, s.near)])); rows.sort((x, y) => m.get(x.key) - m.get(y.key)).forEach((x) => { const d = Math.round(m.get(x.key)); x.u = (d < 1 ? 'Under 1' : d.toLocaleString('en-US')) + ' mi'; }); chips = []; }
        title = 'Who’s buying land'; sub = B.length + (B.length === 1 ? ' buy box in ' : ' buy boxes in ') + new Set(B.map((o) => o.d.s + o.d.c)).size + ' counties'; if (s.near) { title = s.near.lot ? s.near.t : 'Closest to ' + s.near.t; sub = s.near.note ? s.near.note + '. Buyers and deals below, nearest first.' : 'Nearest first'; crumb = 'All states'; }
      } else {
        const mk = s.tab === 'b' ? this.rowB : s.tab === 'd' ? this.rowD : this.rowW; rows = src.map((o) => mk.call(this, o.d, o.i, true));
        const nc = new Set(B.map((o) => o.d.c)).size; title = s.cty ? this.county(s.cty.n) : this.byS[s.st].n; crumb = s.cty ? this.byS[s.st].n : 'All states';
        sub = s.cty ? this.byS[s.st].n : B.length ? B.length + (B.length === 1 ? ' buy box in ' : ' buy boxes in ') + nc + (nc === 1 ? ' county' : ' counties') : 'No buy boxes here yet';
        if (!rows.length) empty = s.tab === 'b' ? 'No one has posted a buy box here yet. Post yours and you’ll be the first buyer wholesalers see.' : s.tab === 'd' ? 'No live deals here today. Post a buy box and you’ll hear when one lands.' : 'No wholesaler has listed this area yet.';
      }
    }
    if (s.sel && g) { const q = this.pinOf(s.sel); crumb = s.near ? (s.near.lot ? '' : 'Closest to ') + s.near.t : q ? this.byS[q.s].n : ''; }
    const blank = { tone: '', pic: '', pics: false, picL: [], cover: '', badges: [], t: '', kind: '', loc: '', locS: '', price: '', ring: '', tiles: [], sets: [], says: '', long: false, mask: '', links: false, near: false, nearT: '', nearL: [] };
    return {
      rootRef: this.ref('root'), canvasRef: this.ref('canvas'), boxRef: this.ref('gl'), inboxRef: this.ref('inbox'), tipRef: this.ref('tipEl'), scaleRef: this.ref('scaleEl'), scaleTxt: this.ref('scaleT'),
      full: this.full(), embedded: !this.full(), isHome: v === 'home', showPanel: v !== 'home', notPost: v === 'explore', isList: v === 'explore' && !s.sel, isItem: v === 'explore' && !!s.sel && !!g, oneC: v === 'explore' && s.sel && g ? 'one' : s.near && s.near.lot ? 'lot' : '', ptop: this.full() ? '88px' : '92px', scaleO: v === 'home' ? 0 : 1,
      n: { b: g ? g.boxes.length : 52, d: g ? g.deals.length : 12, w: g && g.people || 24 }, satOn: s.sat, mapOn: !s.sat, setSat: set({ sat: true }), setMap: set({ sat: false }), L: s.L, togB: tog('b'), togW: tog('w'), togD: tog('d'), tip: s.tip,
      q: s.q, onQ: (e) => { const q = e.target.value; this.setState({ q, qo: true, geoS: [], adr: '' }); if (q.trim().length > 1) window.LM.geocode(q).then((l) => { if (l && this.alive && this.state.q === q) this.setState({ geoS: l }); }); }, onQFocus: () => { window.LM.index(); this.setState({ qo: true }); }, onQBlur: () => setTimeout(() => this.alive && this.setState({ qo: false }), 140), onQKey: (e) => { if (e.key === 'Enter') { const f = this.sugs(s.q)[0]; if (f) { f.on(); e.target.blur(); } } if (e.key === 'Escape') { this.setState({ qo: false }); e.target.blur(); } }, showSug: s.qo && !!g, sug: s.qo && g ? this.sugs(s.q) : [],
      openMap: () => this.setView('explore'), closeMap: () => this.setView('home'), startPost: () => this.post0(), closePost: () => this.setView(this.full() ? 'explore' : 'home'),
      title, sub, crumb, back: () => this.back(), tabs: { b: s.tab === 'b', d: s.tab === 'd', w: s.tab === 'w' }, tabB: set({ tab: 'b' }), tabD: set({ tab: 'd' }), tabW: set({ tab: 'w' }), cnt: { b: B.length, d: D.length, w: A.length }, rows, chips, hasRow: chips.length > 0 || (s.tab === 'b' && !s.sel && v === 'explore'), hdc: s.st || s.near ? '' : 'us', bt: s.bt, btc: s.bt ? 'on' : '', types: g ? [...new Set(g.boxes.map((b) => this.typeOf(b)))].sort().map((t) => ({ key: t, v: t })) : [], onType: (e) => this.setState({ bt: e.target.value }), dem: s.dem, togDem: () => { this.setState({ dem: !s.dem }); if (!s.dem && this.map.getZoom() > 7.5) { this.setState({ st: null, cty: null, sel: null }); this.aim(); } }, footGo: () => (s.near && s.near.lot ? window.LM.flow.deal(s.near.lot) : s.tab === 'b' ? this.post0() : s.tab === 'd' ? window.LM.flow.deal(this.spotNow()) : window.LM.flow.turf(this.spotNow())), sheet: ['peek', 'half', 'tall'][s.sheet], grip: () => { if (Date.now() - (this.gripped || 0) > 300) this.setState({ sheet: s.sheet === 1 ? 2 : 1 }); }, gripDown: (e) => { const y = e.clientY, up = (q) => { removeEventListener('pointerup', up); const dy = q.clientY - y; if (Math.abs(dy) > 24) { this.gripped = Date.now(); this.setState({ sheet: this.clamp(this.state.sheet + (dy < 0 ? 1 : -1), 0, 2) }); } }; addEventListener('pointerup', up); }, empty, footC: s.near && s.near.lot || s.tab === 'd' ? 'lm-green' : s.tab === 'w' ? 'lm-violet' : 'lm-red', postLabel: s.near && s.near.lot ? 'Post this lot as a deal' : s.tab === 'd' ? 'Post a deal' : s.tab === 'w' ? 'Post where you wholesale' : s.cty ? 'Post a buy box in ' + this.county(s.cty.n) : 'Post your buy box',
      it: s.sel && g ? this.item(s.sel) : blank,
      apnGo: () => window.LM.apn.open(s.q && window.LM.apn.like(s.q) ? { apn: s.q.trim() } : {}), showKey: v === 'explore', plus: (this.props.hero || 'a') === 'a', addOn: !!s.add, togAdd: (e) => { e.stopPropagation(); this.setState({ add: !s.add }); }, addBox: () => { this.setState({ add: false }); window.LM.flow.buy(); }, addDeal: () => { this.setState({ add: false }); window.LM.flow.deal(); }, addArea: () => { this.setState({ add: false }); window.LM.flow.turf(); },
      zoomIn: () => this.map && this.map.zoomIn({ duration: 320 }), zoomOut: () => this.map && this.map.zoomOut({ duration: 320 }), resetMap: () => { this.unmark(); this.setState({ st: null, cty: null, sel: null, pc: null }); this.aim(); }
    };
  }
}
Component.prototype.view = (v) => h('div', { class: "lm lm-map", ref: v.rootRef, style: "position: absolute; inset: 0; overflow: hidden; background: #0B1120; color: #F8FAFC" }, 
      h('div', { ref: v.boxRef, class: "lm-gl", role: "region", "aria-label": "Interactive map of buy boxes, wholesalers and off-market deals" }),
      h('canvas', { ref: v.canvasRef, "aria-hidden": "true", style: "position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; z-index: 2" }),
      h('div', { ref: v.inboxRef, class: "lm-inbox", "aria-hidden": "true" }),
      v.isHome ? h('div', { class: "lm-veil", style: "position: absolute; inset: 0; pointer-events: none; background: linear-gradient(0deg, #0B1120 0%, rgba(11,17,32,0) 15%), linear-gradient(90deg, #0B1120 0%, rgba(11,17,32,.88) 20%, rgba(11,17,32,.5) 33%, rgba(11,17,32,0) 46%)" }) : null,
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
          h('button', { class: "lm-btn sm lm-red", onClick: v.startPost }, "Post your buy box")) : null,
      v.isHome ? h('div', { class: "lm-dock lm-float" }, 
          h('div', { class: "lm-search" }, 
            h('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "aria-hidden": "true" }, h('circle', { cx: "11", cy: "11", r: "6.5" }), h('path', { d: "M20 20l-4.2-4.2" })),
            h('input', { type: "text", "aria-label": "Search a county, state or city", placeholder: "County, city, ZIP or address", autocomplete: "off", value: v.q, onInput: v.onQ, onFocus: v.onQFocus, onBlur: v.onQBlur, onKeyDown: v.onQKey }),
            h('button', { class: "lm-apnb", type: "button", "aria-label": "Search by parcel number (APN)", onClick: v.apnGo }, "APN"),
            v.showSug ? h('div', { class: "lm-sug lm-float up" }, 
                (v.sug || []).map((s, i) => h(F, { key: s.key ?? i }, h('button', { onMouseDown: s.on }, $(s.t), h('span', null, $(s.r)))))) : null),
          h('span', { class: "lm-sep" }),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.b, onClick: v.togB }, h('i', { class: "lm-g b" }), "Buy boxes ", h('b', { class: "lm-hide-m" }, $(v.n?.b))),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.w, onClick: v.togW }, h('i', { class: "lm-g w" }), "Wholesalers ", h('b', { class: "lm-hide-m" }, $(v.n?.w))),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.d, onClick: v.togD }, h('i', { class: "lm-g d" }), "Deals ", h('b', { class: "lm-hide-m" }, $(v.n?.d))),
          h('span', { class: "lm-sep" }),
          v.plus ? h('div', { class: "lm-add" }, 
              h('button', { class: "lm-btn sm lm-ghost", "aria-haspopup": "true", "aria-expanded": v.addOn, onClick: v.togAdd }, 
                h('svg', { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" })),
                "Post"),
              v.addOn ? h('div', { class: "lm-dropm lm-float up" }, 
                  h('button', { onClick: v.addBox }, 
                    h('i', { class: "lm-g b" }),
                    h('span', null, h('b', null, "Your buy box"), h('small', null, "What you buy and where"))),
                  h('button', { onClick: v.addDeal }, 
                    h('i', { class: "lm-g d" }),
                    h('span', null, h('b', null, "A deal"), h('small', null, "A lot for every buyer to see"))),
                  h('button', { onClick: v.addArea }, 
                    h('i', { class: "lm-g w" }),
                    h('span', null, h('b', null, "Where you wholesale"), h('small', null, "Areas you’re marketing now")))) : null) : null,
          h('button', { class: "lm-btn sm lm-dark lm-open", onClick: v.openMap }, 
            "Open full map ",
            h('svg', { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" })))) : null,
      v.showPanel ? h('aside', { class: "lm-panel lm-float " + $(v.sheet) + " " + $(v.oneC), "aria-label": "Map results", style: "--ptop: " + $(v.ptop) }, 
          h('button', { class: "lm-grip", "aria-label": "Resize the list", onClick: v.grip, onPointerDown: v.gripDown }, h('i', null)),
          v.notPost ? h('div', { class: "lm-find", style: "position: relative; display: flex; align-items: center; height: 58px; border-bottom: 1px solid #232E44; padding-right: 7px; flex: none" }, 
              h('div', { class: "lm-search", style: "padding: 0 10px 0 22px" }, 
                h('svg', { width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "aria-hidden": "true" }, h('circle', { cx: "11", cy: "11", r: "6.5" }), h('path', { d: "M20 20l-4.2-4.2" })),
                h('input', { type: "text", "aria-label": "Search a county, state or city", placeholder: "County, city, ZIP or address", autocomplete: "off", value: v.q, onInput: v.onQ, onFocus: v.onQFocus, onBlur: v.onQBlur, onKeyDown: v.onQKey }),
                h('button', { class: "lm-apnb", type: "button", "aria-label": "Search by parcel number (APN)", onClick: v.apnGo }, "APN")),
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
              h('button', { class: "lm-btn sm " + $(v.footC), style: "width: 100%; height: 48px", onClick: v.footGo }, $(v.postLabel)))) : null,
          v.isItem ? h('div', { class: "lm-scroll lm-fade lm-one " + $(v.it?.tone) }, 
              h('div', { class: "cv " + $(v.it?.pic) }, 
                v.it?.cover ? h('span', { class: "ph", style: "background-image: " + $(v.it?.cover) }) : null,
                h('button', { class: "lm-crumb", onClick: v.back }, 
                  h('svg', { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M19 12H5M11 6l-6 6 6 6" })),
                  $(v.crumb)),
                h('div', { class: "bd" }, 
                  (v.it?.badges || []).map((b, i) => h(F, { key: b.key ?? i }, h('span', { class: b.c }, $(b.t)))))),
              h('div', { class: "hd" }, 
                v.it?.av ? h('i', { class: "lm-av big " + $(v.it?.avc) }, $(v.it?.av), v.it?.im ? h('img', { src: v.it?.im, alt: "" }) : null) : null,
                h('div', { class: "tx" }, h('h2', null, $(v.it?.t)), h('p', null, $(v.it?.kind)))),
              v.it?.pics ? h('div', { class: "pics" }, 
                  (v.it?.picL || []).map((g, i) => h(F, { key: g.key ?? i }, h('button', { type: "button", class: g.c, "aria-label": g.a, onClick: g.on, style: "background-image: " + $(g.u) })))) : null,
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
                    v.it?.a2m ? h('svg', { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                        h('path', { d: "M20.500 11.500a8 8 0 0 1-11.700 7.100L4 20l1.400-4.500A8 8 0 1 1 20.500 11.500z" })) : null,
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
                      h('span', null, $(r.u))))))) : null) : null) : null,
      v.showKey ? h('div', { class: "lm-test lm-float", style: "right: auto; padding: 0 9px 0 8px" }, 
          h('button', { class: "lm-tog", "aria-pressed": v.L?.b, onClick: v.togB }, h('i', { class: "lm-g b" }), "Buy boxes"),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.w, onClick: v.togW }, h('i', { class: "lm-g w" }), "Wholesalers"),
          h('button', { class: "lm-tog", "aria-pressed": v.L?.d, onClick: v.togD }, h('i', { class: "lm-g d" }), "Deals"),
          h('button', { class: "lm-tog", "aria-pressed": v.dem, onClick: v.togDem }, h('i', { class: "lm-g h" }), "Demand map"),
          h('span', { class: "lm-sep lm-hide-m" }),
          h('div', { class: "lm-add lm-hide-m" }, 
            h('button', { class: "lm-btn sm lm-dark", "aria-haspopup": "true", "aria-expanded": v.addOn, onClick: v.togAdd }, 
              h('svg', { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "aria-hidden": "true" }, h('path', { d: "M12 5v14M5 12h14" })),
              "Post on the map"),
            v.addOn ? h('div', { class: "lm-dropm lm-float up" }, 
                h('button', { onClick: v.addBox }, 
                  h('i', { class: "lm-g b" }),
                  h('span', null, h('b', null, "Your buy box"), h('small', null, "What you buy and where"))),
                h('button', { onClick: v.addDeal }, 
                  h('i', { class: "lm-g d" }),
                  h('span', null, h('b', null, "A deal"), h('small', null, "A lot for every buyer to see"))),
                h('button', { onClick: v.addArea }, 
                  h('i', { class: "lm-g w" }),
                  h('span', null, h('b', null, "Where you wholesale"), h('small', null, "Areas you’re marketing now")))) : null)) : null,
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
  state = { role: (() => { try { return localStorage.getItem('lm2_side') === 'w' ? 'wholesaler' : 'buyer'; } catch (e) { return 'buyer'; } })(), view: 'home', go: null, menu: false, sell: false, bar: false, year: true, cut: 8000, acct: 0, hero: (() => { try { const m = /[?&]v=([abc])\b/i.exec(location.search); return m ? m[1].toLowerCase() : 'a'; } catch (e) { return 'a'; } })(), pick: (() => { try { return /[?&]v=/.test(location.search); } catch (e) { return false; } })(), geo: (typeof window !== 'undefined' && window.LM && window.LM.geo) || null };
  componentDidMount() { this.alive = true; this.scr = () => { const b = scrollY > innerHeight * .72; if (b !== this.state.bar) this.setState({ bar: b }); }; addEventListener('scroll', this.scr, { passive: true }); this.hv = 'home'; this.fitWord(); addEventListener('resize', () => this.fitWord()); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.fitWord()); addEventListener('popstate', () => { window.LM.pop(); const h = history.state; if (this.state.view === 'explore' && !(h && (h.map || h.fx))) this.setState({ view: 'home' }); }); addEventListener('click', (e) => { if (this.state.sell && !(e.target.closest && e.target.closest('.lm-drop, .lm-bottom, .lm-dropm'))) this.setState({ sell: false }); }); addEventListener('keydown', (e) => { if (e.key === 'Escape' && (this.state.sell || this.state.menu)) this.setState({ sell: false, menu: false }); }); if (window.LM.acct) window.LM.acct.on(() => this.alive && this.setState({ acct: this.state.acct + 1 })); }
  /* the white box takes the width of the word it shows */
  fitWord() { const i = this.state.role === 'wholesaler' ? 1 : 0; document.querySelectorAll('.lm-flip .w').forEach((w) => { const b = w.children[i]; if (b && b.offsetWidth) w.style.width = Math.ceil(b.getBoundingClientRect().width + .5) + 'px'; }); }
  find() { this.setState({ view: 'explore' }); this.up(); }
  /* opens one thing that was just posted */
  show(k, id) { const g = window.LM.geo, l = { b: g.boxes, d: g.deals, w: g.areas }[k] || [], i = l.findIndex((q) => (k === 'w' ? q.owner : q.id) === id); this.setState({ view: 'explore', geo: g }); this.up(); const m = window.LM.map; m.setView('explore', false, i >= 0); if (i >= 0) m.select(k, i); }
  componentWillUnmount() { this.alive = false; }
  data(g) { this.setState({ geo: g }); }
  componentDidUpdate(prev) { if (this.rw !== this.state.role + this.state.hero) { this.rw = this.state.role + this.state.hero; this.fitWord(); } const v = this.state.view, h = history.state; if (this.hv !== v) { this.hv = v; if (v === 'explore' && !(h && h.map)) window.LM.push({ map: 1 }); else if (v === 'home' && h && h.map) window.LM.back(); } if (prev && prev.role !== this.props.role && this.props.role) this.setState({ role: this.props.role }); }
  fits(b, a, p) { return (b.a == null || a >= b.a) && (b.b == null || a <= b.b) && (b.$ == null || (b.u === 'a' ? p / a <= b.$ : p <= b.$)); }
  up() { if (innerWidth <= 760) { scrollTo({ top: 0, behavior: 'instant' }); return; } if (this.hero && this.hero.scrollIntoView) this.hero.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  plate(a) {
    const g = this.state.geo, s = g.states.find((q) => q.a === a), Q = g.q, cs = g.counties[a], on = new Set(), n = g.boxes.filter((b) => b.s === a && on.add(b.c)).length; this.pl = this.pl || {}; const base = this.pl[a] || (this.pl[a] = { mesh: cs.map((c) => c[3]).join(''), vb: [(s.b[0] - .6) * Q, (s.b[1] - .6) * Q, (s.b[2] - s.b[0] + 1.2) * Q, (s.b[3] - s.b[1] + 1.2) * Q].map((v) => Math.round(v)).join(' ') });
    return { key: a, n: s.n, c: n, w: n === 1 ? '\u00a0buy box' : '\u00a0buy boxes', vb: base.vb, mesh: base.mesh, out: s.d, yes: cs.filter((c) => on.has(c[0])).map((c) => c[3]).join(''), aria: s.n + ': ' + n + (n === 1 ? ' buy box' : ' buy boxes'), on: () => { this.setState({ go: { state: a } }); this.up(); } };
  }
  people() {
    const g = this.state.geo; if (!g) return { faces: [], hasFaces: false, buyers: [], three: [] }; const LM = window.LM, seen = new Set(), all = []; g.boxes.forEach((b, i) => { const k = b.owner || b.who || b.c + b.s + i; if (seen.has(k)) return; seen.add(k); all.push({ b, i, k: b.owner || b.who || b.id || b.c + b.s + b.d }); });
    const bad = (this.bad = this.bad || new Set()), ph = all.filter((o) => o.b.img), rest = all.filter((o) => !o.b.img && (o.b.says || !o.b.who)), num = (v) => (Math.round(v * 100) / 100).toLocaleString('en-US'), size = (b) => b.a && b.b ? num(b.a) + '–' + num(b.b) : b.a ? num(b.a) + '+' : b.b ? 'Up to ' + num(b.b) : 'Any size', usd = (v) => v >= 1e6 ? '$' + num(v / 1e6) + 'M' : '$' + v.toLocaleString('en-US'), kind = { i: 'Individual buyer', l: 'Land investor', m: 'Mobile home investor', b: 'Builder', d: 'Developer' };
    const see = (o) => () => { this.setState({ view: 'explore' }); this.up(); const m = LM.map; m.setView('explore', false, true); m.select('b', o.i); };
    const say = (b) => [size(b) + (b.a || b.b ? ' acres' : ''), b.$ ? 'up to ' + usd(b.$) + (b.u === 'a' ? ' an acre' : '') : ''].filter(Boolean).join(', ');
    return { three: [...ph, ...rest].slice(0, 3).map((o) => ({ key: o.k, n: LM.initials(o.b.who || 'Land Buyer'), im: o.b.img || '', c: o.b.p ? 'pro' : 'free', t: o.b.who || o.b.c + ' County, ' + o.b.s, w: say(o.b) })), hasFaces: ph.length > 2, faces: ph.slice(0, 5).map((o) => ({ key: o.k, n: LM.initials(o.b.who), im: o.b.img, c: o.b.p ? 'pro' : 'free' })), buyers: [...ph, ...rest].slice(0, 8).map((o) => { const b = o.b; return { key: o.k, n: b.who ? LM.initials(b.who) : 'LM', im: b.img || '', c: b.p ? 'pro' : 'free', t: b.who || b.c + ' County, ' + b.s, k: (b.type || kind[b.t] || 'Land buyer').replace(/ \(.*/, ''), at: b.c + ' County, ' + b.s, a: size(b), p: b.$ ? usd(b.$) + (b.u === 'a' ? '/ac' : '') : 'Open', says: b.says || '', send: () => LM.flow.send({ to: o.k, s: b.s, c: b.c }), msg: () => LM.msg.buyer(b), see: see(o) }; }) };
  }
  /* how long one deal pays for the plan */
  calc(n, yr) { const m = Math.floor(n / (yr ? 582 : 1164) * 12), y = Math.floor(m / 12), r = m % 12, w = (k, o) => k + ' ' + o + (k === 1 ? '' : 's'); return { n, v: '$' + n.toLocaleString('en-US'), p: ((n - 1000) / 290).toFixed(1) + '%', t: y > 4 || !r ? w(y, 'year') : (y ? w(y, 'year') + ' and ' : '') + w(r, 'month'), y: Array.from({ length: 52 }, (_, i) => ({ key: i, c: i < y ? 'on' : '' })) }; }
  /* same prices and limits as landmatchusa.com/pricing */
  plan(w, yr, F, go) {
    const li = (a) => a.map((t) => ({ key: t, t })), o = { a: yr ? '48' : '97', nt: yr ? '$582 paid once a year. Special price for the first 100 users.' : '$97 billed every month. Cancel anytime.', u: 'https://landmatchusa.com/pricing?billing=' + (yr ? 'annual' : 'monthly') };
    return w ? { ...o, c: 'w', n: 'Wholesaler Pro', h: 'Call the buyers directly.', l: li(['Buyer phone numbers, with call and text', 'Unlimited buyer chats and deals', 'Matching buyers get an alert when you post', 'See who opened your deals', '5 marketing areas, up to 3 miles each']), fr: li(['Browse every buy box', '3 new buyer chats and 3 deals a month', '1 marketing area, up to 1.5 miles', 'Buyer phone numbers stay hidden']), gt: 'Post a deal free', go: go(() => F.deal()) } : { ...o, c: 'b', n: 'Buyer Pro', h: 'See every deal a day before everyone else.', l: li(['An alert the moment a matching deal is posted', 'New deals 24 hours before free members', '5 buy boxes, up to 5 miles each', 'Red featured pin, first in buyer search', 'Weekly news for the areas you buy in']), fr: li(['Browse every buy box and chat', '1 buy box, up to 2 miles', 'New deals 24 hours after Pro', 'Small blue pin on the map']), gt: 'Post your buy box free', go: go(() => F.buy()) };
  }
  renderVals() {
    const s = this.state, g = s.geo, A = window.LM.acct, me = A && A.me;
    const role = (r) => () => { this.setState({ role: r, sw: 'in' }); try { localStorage.setItem('lm2_side', r === 'wholesaler' ? 'w' : 'b'); } catch (e) {} }, view = (v) => () => { this.setState({ view: v }); this.up(); }, home = s.view === 'home', deal = (c) => (e) => { e.preventDefault(); this.setState({ go: { deal: c } }); this.up(); };
    const m = {}; if (g) g.boxes.forEach((b) => { m[b.s] = (m[b.s] || 0) + 1; }); const nm = (a) => g.states.find((q) => q.a === a).n, order = Object.keys(m).sort((x, y) => m[y] - m[x] || (nm(x) < nm(y) ? -1 : 1));
    const n = (a, p) => g ? g.boxes.filter((b) => this.fits(b, a, p)).length : '…', rest = order.slice(6).map(nm), go = (f) => () => { this.setState({ menu: false, sell: false }); f(); }, F = window.LM.flow;
    return {
      again: (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'instant' }); if (window.LM && window.LM.map && window.LM.map.replay) window.LM.map.replay(); },
      live: { b: g ? g.boxes.length : 52, w: g && g.people || 24, d: g ? g.deals.length : 12 }, yes: true, heroRef: (el) => { this.hero = el; }, view: s.view, role: s.role, go: s.go, viewChange: (v) => this.setState({ view: v }),
      is: { buyer: s.role === 'buyer', wholesaler: s.role === 'wholesaler', realtor: s.role === 'realtor' }, hero: s.hero, hA: s.hero === 'a', hB: s.hero === 'b', hC: s.hero === 'c', pick: s.pick && home, picks: [['a', 'Dos botones'], ['b', 'Dos tarjetas'], ['c', 'Palabra que gira']].map(([k, t]) => ({ k: k.toUpperCase(), t, on: s.hero === k, go: () => { this.setState({ hero: k }); try { history.replaceState(history.state, '', '?film=0&v=' + k); } catch (e) {} } })), buySide: s.role !== 'wholesaler', sb: s.role !== 'wholesaler' ? 'on' : '', ss: s.role === 'wholesaler' ? 'on' : '', fl: (s.role === 'wholesaler' ? 's' : 'b') + (s.sw ? '' : ' hint'), flip: role(s.role === 'wholesaler' ? 'buyer' : 'wholesaler'), flipL: s.role === 'wholesaler' ? 'I’m selling land. Change to buying' : 'I’m buying land. Change to selling', asBuyer: role('buyer'), asWholesaler: role('wholesaler'), asRealtor: role('realtor'),
      copyO: home ? 1 : 0, copyV: home ? 'visible' : 'hidden', copyT: home ? 'none' : 'translateX(-40px)', copyD: home ? '0s' : '.4s',
      post: go(() => F.buy()), sendDeal: go(() => F.send()), postDeal: go(() => F.deal()), postMap: go(() => F.turf()), login: go(() => A.need({ mode: 'login' })), inbox: go(() => window.LM.desk.open('chat')), mine: go(() => window.LM.desk.open('posts')), out: !me, me: me ? { on: true, n: A.unread ? (A.unread > 9 ? '9+' : A.unread) : '', lab: A.unread ? 'Messages, ' + A.unread + ' new' : 'Messages', i: window.LM.initials(A.name()), im: A.img(), c: A.lim().pro ? 'pro' : A.prof.role === 'wholesaler' ? 'wh' : 'free' } : { on: false, n: '', lab: '', i: '', im: '', c: '' }, sell: s.sell, toggleSell: (e) => { e.stopPropagation(); this.setState({ sell: !s.sell, menu: false }); }, closeSell: () => this.setState({ sell: false }), menu: s.menu, toggleMenu: () => this.setState({ menu: !s.menu, sell: false }), closeMenu: () => this.setState({ menu: false }), barOn: s.bar && home ? 'on' : '', explore: view('explore'), ...this.people(), allDeals: view('explore'), seeDeals: () => { view('explore')(); window.LM.map.setView('explore', false); window.LM.map.setState({ tab: 'd', sheet: 1 }); },
      statesN: order.length || 13, plates: g ? order.slice(0, 6).map((a) => this.plate(a)) : [], more: rest.length ? rest.slice(0, -1).join(', ') + ' and ' + rest[rest.length - 1] : 'seven more states',
      d: { ham: deal('Hamilton'), gil: deal('Gilmer'), kw: deal('King William'), cha: deal('Charleston') },
      f: { ham: n(2.1, 14000), gil: n(1.55, 40000), kw: n(21.89, 200000), cha: n(.9, 50000) },
      yearly: s.year, monthly: !s.year, setYear: () => this.setState({ year: true }), setMonth: () => this.setState({ year: false }), onCalc: (e) => this.setState({ cut: +e.target.value }), calc: this.calc(s.cut, s.year), pr: this.plan(s.role === 'wholesaler', s.year, F, go)
    };
  }
}
Component.prototype.view = (v) => h('div', { class: "lm lm-page", style: "background: #0B1120; color: #F8FAFC; overflow: clip" }, 
      h('header', { class: "lm-navbar", style: "position: sticky; top: 0; z-index: 20; height: 76px; background: #0B1120; border-bottom: 1px solid rgba(148,163,184,.13)" }, 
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
            h('div', { class: "lm-drop" }, 
              h('button', { class: "lm-nav", "aria-haspopup": "true", "aria-expanded": v.sell, onClick: v.toggleSell }, 
                "Sell land",
                h('svg', { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M4 6l4 4 4-4" }))),
              v.sell ? h('div', { class: "lm-dropm lm-float" }, 
                  h('button', { onClick: v.sendDeal }, 
                    h('svg', { class: "s", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                      h('path', { d: "M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z" })),
                    h('span', null, h('b', null, "Send a deal"), h('small', null, "Pick the buyers who get it"))),
                  h('button', { onClick: v.postDeal }, 
                    h('svg', { class: "d", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                      h('path', { d: "M12 21.500s7.500-6.600 7.500-12a7.500 7.500 0 0 0-15 0c0 5.400 7.500 12 7.500 12z" }),
                      h('path', { d: "M12 6.300v6.400M8.800 9.500h6.400" })),
                    h('span', null, h('b', null, "Post a deal"), h('small', null, "Put it on the map for every buyer"))),
                  h('button', { onClick: v.postMap }, 
                    h('svg', { class: "w", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                      h('circle', { cx: "12", cy: "12", r: "8.800", "stroke-dasharray": "3.700 2.830" }),
                      h('circle', { cx: "12", cy: "12", r: "2.600", fill: "currentColor", stroke: "none" })),
                    h('span', null, h('b', null, "Post where you wholesale"), h('small', null, "Show buyers where you’re marketing now")))) : null),
            h('a', { class: "lm-nav", href: "#how" }, "How it works"),
            h('a', { class: "lm-nav", href: "https://landmatchusa.com/feed", target: "_blank", rel: "noopener" }, "Community"),
            h('a', { class: "lm-nav", href: "#pricing" }, "Pricing ", h('span', { class: "lm-off" }, "50% off")),
            h('a', { class: "lm-nav", href: "#questions" }, "Help")),
          h('div', { class: "lm-navend" }, 
            v.out ? h('button', { class: "lm-nav lm-login", onClick: v.login }, "Log in") : null,
            h('button', { class: "lm-btn sm lm-ghost lm-findb", onClick: v.explore }, "Find buyers"),
            h('button', { class: "lm-btn sm lm-red lm-postb", onClick: v.post }, "Post your buy box"),
            v.me?.on ? h(F, null, h('button', { class: "lm-inb", "aria-label": v.me?.lab, onClick: v.inbox }, 
                h('svg', { width: "21", height: "21", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                  h('path', { d: "M20.500 11.500a8 8 0 0 1-11.700 7.100L4 20l1.400-4.500A8 8 0 1 1 20.500 11.500z" })),
                v.me?.n ? h('b', null, $(v.me?.n)) : null), h('button', { class: "lm-meb", "aria-label": "Your account and posts", onClick: v.mine }, 
                h('i', { class: "lm-av " + $(v.me?.c) }, $(v.me?.i), v.me?.im ? h('img', { src: v.me?.im, alt: "" }) : null))) : null,
            h('button', { class: "lm-burger", "aria-label": "Menu", "aria-expanded": v.menu, onClick: v.toggleMenu }, h('i', null), h('i', null)))),
        v.menu ? h('div', { class: "lm-menu", onClick: v.closeMenu }, 
            h('button', { onClick: v.post }, "Post your buy box", h('span', null, "I buy land")),
            h('button', { onClick: v.sendDeal }, "Send a deal", h('span', null, "Pick who gets it")),
            h('button', { onClick: v.postDeal }, "Post a deal", h('span', null, "For every buyer")),
            h('button', { onClick: v.postMap }, "Post where you wholesale", h('span', null, "Where I’m marketing now")),
            h('button', { onClick: v.explore }, "Find buyers", h('span', null, "Open the map")),
            h('a', { href: "#how" }, "How it works"),
            h('a', { href: "#pricing" }, "Pricing", h('span', null, "50% off yearly")),
            h('a', { href: "https://landmatchusa.com/feed", target: "_blank", rel: "noopener" }, "Community"),
            h('a', { href: "#questions" }, "Help"),
            v.out ? h('button', { class: "lm-btn lm-ghost", onClick: v.login }, "Log in or create an account") : null,
            v.me?.on ? h('button', { class: "lm-btn lm-ghost", onClick: v.mine }, "Your account and posts") : null) : null),
      h('section', { id: "top", ref: v.heroRef, class: "lm-hero", "data-view": v.view, "aria-label": "LandMatch map", style: "position: relative; height: clamp(640px, 100vh, 836px); margin-top: -77px" }, 
        h('div', { class: "lm-heromap", style: "position: absolute; inset: 0" }, 
          h(LM.C.LandMap, { chrome: "none", view: v.view, audience: v.role, hero: v.hero, go: v.go, viewChange: v.viewChange })),
        h('div', { class: "lm-herocopy", style: "position: absolute; left: max(56px, calc(50% - 664px)); bottom: 146px; width: 480px; opacity: " + $(v.copyO) + "; visibility: " + $(v.copyV) + "; transform: " + $(v.copyT) + "; transition: opacity .4s ease, transform .6s cubic-bezier(.22,.8,.2,1), visibility 0s linear " + $(v.copyD) }, 
          v.hA ? h('div', { class: "hv" }, 
              h('h1', { class: "lm-h1" }, 
                h('span', { class: "ln" }, 
                  h('span', { style: "--i: 0" }, 
                    h('span', null, "Post the land you want."),
                    " ",
                    h('span', null, h('em', null, "Off-market deals"), " come to you."))),
                " "),
              h('p', { class: "lm-lead" }, 
                "Buyers post exactly what they want. Wholesalers send them the lots that match. Free to start."),
              h('div', { class: "lm-two" }, 
                h('button', { class: "a", onClick: v.post }, 
                  h('span', null, h('b', null, "Post your buy box"), h('small', null, "For buyers")),
                  h('svg', { class: "go", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12h14M13 6l6 6-6 6" }))),
                h('button', { class: "z", onClick: v.sendDeal }, 
                  h('span', null, h('b', null, "Send a deal"), h('small', null, "For wholesalers")),
                  h('svg', { class: "go", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12h14M13 6l6 6-6 6" })))),
              h('button', { class: "lm-proof lm-num", onClick: v.explore }, 
                v.hasFaces ? h('span', { class: "lm-stack" }, 
                    (v.faces || []).map((f, i) => h(F, { key: f.key ?? i }, h('i', { class: "lm-av " + $(f.c) }, $(f.n), h('img', { src: f.im, alt: "" }))))) : null,
                h('span', null, 
                  h('b', null, $($(v.live?.b) + " live buy boxes")),
                  h('small', null, $($(v.live?.w) + " wholesalers, " + $(v.live?.d) + " deals"))))) : null,
          v.hB ? h('div', { class: "hv" }, 
              h('h1', { class: "lm-h1" }, 
                h('span', { class: "ln" }, 
                  h('span', { style: "--i: 0" }, h('span', null, "Land deals,"), " ", h('span', null, h('em', null, "matched.")))),
                " "),
              h('div', { class: "lm-doors" }, 
                h('article', null, 
                  h('p', { class: "k" }, h('i', { class: "lm-g b" }), "Buyers"),
                  h('h2', null, "Post what you want. Deals come to you."),
                  h('button', { class: "lm-btn lm-red", onClick: v.post }, "Post your buy box"),
                  h('button', { class: "t", onClick: v.seeDeals }, $("See " + $(v.live?.d) + " deals"))),
                h('article', null, 
                  h('p', { class: "k" }, h('i', { class: "lm-g w" }), "Wholesalers"),
                  h('h2', null, "Send your lots to buyers who want them."),
                  h('button', { class: "lm-btn lm-white", onClick: v.sendDeal }, "Send a deal"),
                  h('button', { class: "t", onClick: v.postDeal }, "Post a deal"),
                  h('button', { class: "t", onClick: v.postMap }, "Post where you wholesale"))),
              h('button', { class: "lm-proof lm-num", onClick: v.explore }, 
                v.hasFaces ? h('span', { class: "lm-stack" }, 
                    (v.faces || []).map((f, i) => h(F, { key: f.key ?? i }, h('i', { class: "lm-av " + $(f.c) }, $(f.n), h('img', { src: f.im, alt: "" }))))) : null,
                h('span', null, 
                  h('b', null, $($(v.live?.b) + " live buy boxes")),
                  h('small', null, $($(v.live?.w) + " wholesalers, " + $(v.live?.d) + " deals"))))) : null,
          v.hC ? h('div', { class: "hv" }, 
              h('h1', { class: "lm-h1" }, 
                h('span', { class: "ln" }, 
                  h('span', { style: "--i: 0" }, 
                    h('span', { class: "iam" }, 
                      "I’m ",
                      h('button', { class: "lm-flip " + $(v.fl), type: "button", "aria-label": v.flipL, onClick: v.flip }, 
                        h('span', { class: "w", "aria-hidden": "true" }, h('b', null, "buying"), h('b', null, "selling")),
                        h('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                          h('path', { d: "M7.500 9.500L12 5l4.500 4.500M7.500 14.500L12 19l4.500-4.500" }))),
                      " land."),
                    " ",
                    h('span', { class: "lm-alt" }, 
                      h('span', { class: v.sb }, h('em', null, "Off-market deals"), " come to you."),
                      h('span', { class: v.ss }, h('em', null, "Send it to buyers"), " who want it.")))),
                " "),
              h('div', { class: "lm-alt sd" }, 
                h('div', { class: v.sb }, 
                  h('p', { class: "lm-lead" }, 
                    "Wholesalers across the US see exactly what you buy and send you the lots that match. Free to post."),
                  h('div', { class: "lm-cta" }, 
                    h('button', { class: "lm-btn lm-red", onClick: v.post }, "Post your buy box"),
                    h('button', { class: "lm-btn lm-ghost", onClick: v.seeDeals }, $("See " + $(v.live?.d) + " deals"))),
                  h('button', { class: "lm-proof lm-num", onClick: v.explore }, 
                    v.hasFaces ? h('span', { class: "lm-stack" }, 
                        (v.faces || []).map((f, i) => h(F, { key: f.key ?? i }, h('i', { class: "lm-av " + $(f.c) }, $(f.n), h('img', { src: f.im, alt: "" }))))) : null,
                    h('span', null, 
                      h('b', null, $($(v.live?.b) + " live buy boxes")),
                      h('small', null, $($(v.live?.w) + " wholesalers, " + $(v.live?.d) + " deals"))))),
                h('div', { class: v.ss }, 
                  h('div', { class: "lm-do" }, 
                    h('button', { class: "top", onClick: v.sendDeal }, 
                      h('svg', { class: "s", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                        h('path', { d: "M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z" })),
                      h('span', null, h('b', null, "Send a deal"), h('small', null, "Straight to the buyers you pick")),
                      h('svg', { class: "go", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12h14M13 6l6 6-6 6" }))),
                    h('button', { onClick: v.postDeal }, 
                      h('svg', { class: "d", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                        h('path', { d: "M12 21.500s7.500-6.600 7.500-12a7.500 7.500 0 0 0-15 0c0 5.400 7.500 12 7.500 12z" }),
                        h('path', { d: "M12 6.300v6.400M8.800 9.500h6.400" })),
                      h('span', null, h('b', null, "Post a deal"), h('small', null, "On the map for every buyer")),
                      h('svg', { class: "go", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12h14M13 6l6 6-6 6" }))),
                    h('button', { onClick: v.postMap }, 
                      h('svg', { class: "w", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                        h('circle', { cx: "12", cy: "12", r: "8.800", "stroke-dasharray": "3.700 2.830" }),
                        h('circle', { cx: "12", cy: "12", r: "2.600", fill: "currentColor", stroke: "none" })),
                      h('span', null, h('b', null, "Post where you wholesale"), h('small', null, "Where you’re marketing now")),
                      h('svg', { class: "go", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12h14M13 6l6 6-6 6" })))),
                  h('button', { class: "lm-proof lm-num", onClick: v.explore }, 
                    v.hasFaces ? h('span', { class: "lm-stack" }, 
                        (v.faces || []).map((f, i) => h(F, { key: f.key ?? i }, h('i', { class: "lm-av " + $(f.c) }, $(f.n), h('img', { src: f.im, alt: "" }))))) : null,
                    h('span', null, 
                      h('b', null, $($(v.live?.b) + " live buy boxes")),
                      h('small', null, $($(v.live?.w) + " wholesalers, " + $(v.live?.d) + " deals"))))))) : null)),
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
      h('section', { id: "sell", class: "lm-sec lm-sell" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('h2', { class: "lm-h2" }, "Selling land? Start here."),
          h('p', { class: "lm-sub2" }, 
            "Three ways to put a lot in front of the buyers on this map. All free to start."),
          h('div', { class: "lm-ways" }, 
            h('article', null, 
              h('div', { class: "vz sd" }, 
                (v.three || []).map((b, i) => h(F, { key: b.key ?? i }, h('span', { class: "pp" }, 
                    h('i', { class: "lm-av " + $(b.c) }, 
                      $(b.n),
                      b.im ? h('img', { src: b.im, alt: "", loading: "lazy" }) : null),
                    h('span', null, h('b', null, $(b.t)), h('small', null, $(b.w))),
                    h('em', null, 
                      h('svg', { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12.500l4.500 4.500L19 7.500" }))))))),
              h('h3', null, "Send a deal"),
              h('p', null, 
                "Pick up to 3 buyers and send them the lot. A chat opens with each one."),
              h('button', { class: "lm-btn lm-red", onClick: v.sendDeal }, "Send a deal")),
            h('article', null, 
              h('div', { class: "vz" }, 
                h('svg', { viewBox: "0 0 400 260", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" }, 
                  h('rect', { width: "400", height: "260", fill: "#12203B" }),
                  h('g', { fill: "#182947" }, h('path', { d: "M-10 -10H118V74L-10 92Z" }), h('path', { d: "M150 -10H262L254 60 150 68Z" }), h('path', { d: "M300 -10H410V58L292 56Z" }), h('path', { d: "M-10 126L112 110 104 196-10 214Z" }), h('path', { d: "M292 96L410 98V182L282 176Z" }), h('path', { d: "M-10 246L96 230 92 270H-10Z" }), h('path', { d: "M132 226L252 218 250 270H130Z" }), h('path', { d: "M280 212L410 218V270H276Z" })),
                  h('g', { fill: "none", stroke: "#2B3F66", "stroke-width": "1" }, 
                    h('path', { d: "M54 -10L48 84M196 -10V64M356 -10L352 57M52 118L46 205M350 97L344 180M190 222V270M340 215V270" })),
                  h('g', { fill: "none", "stroke-linecap": "round" }, 
                    h('path', { d: "M-20 108L132 90 410 78M132 90L112 270M272 -20L264 84 262 270M112 212L262 204 420 200", stroke: "#0C1529", "stroke-width": "15" }),
                    h('path', { d: "M-20 108L132 90 410 78M132 90L112 270M272 -20L264 84 262 270M112 212L262 204 420 200", stroke: "#41557F", "stroke-width": "10" })),
                  h('path', { d: "M142 100L254 94 252 195 127 201Z", fill: "#10B981", "fill-opacity": ".16", stroke: "#10B981", "stroke-opacity": ".35", "stroke-width": "10", "stroke-linejoin": "round" }),
                  h('path', { d: "M142 100L254 94 252 195 127 201Z", fill: "#10B981", "fill-opacity": ".28", stroke: "#5EEBB5", "stroke-width": "2.6", "stroke-linejoin": "round" }),
                  h('text', { x: "190", y: "176", "text-anchor": "middle", "font-family": "DM Sans, sans-serif", "font-size": "14", "font-weight": "650", fill: "#C9FBE6" }, "3.8 acres"),
                  h('g', { transform: "translate(195 128)" }, 
                    h('path', { d: "M-8 15L0 26 8 15Z", fill: "#0B1120", stroke: "#0B1120", "stroke-width": "5", "stroke-linejoin": "round" }),
                    h('rect', { x: "-52", y: "-18", width: "104", height: "36", rx: "18", fill: "#10B981", stroke: "#0B1120", "stroke-width": "3" }),
                    h('path', { d: "M-8 15L0 25 8 15Z", fill: "#10B981" }),
                    h('text', { x: "0", y: "6", "text-anchor": "middle", "font-family": "DM Sans, sans-serif", "font-size": "17.500", "font-weight": "750", fill: "#03150E" }, "$39,500")))),
              h('h3', null, "Post a deal"),
              h('p', null, 
                "Put it on the map with photos, price and terms. Buyers it fits get an alert."),
              h('button', { class: "lm-btn lm-green", onClick: v.postDeal }, "Post a deal")),
            h('article', null, 
              h('div', { class: "vz rl" }, 
                h('img', { loading: "lazy", decoding: "async", src: LM.u.end, alt: "", style: "position: absolute; left: 0; top: 0; width: 3840px; height: 2784px; max-width: none; transform-origin: 0 0; transform: translate(-8803.7px,-6203.8px) scale(3.5000)" }),
                h('svg', { viewBox: "14961.2 9571.0 909.5 752.4", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" }, 
                  h('path', { d: "M15489 10271l19-2l6-47l6-9l-3-22l166-23l2 14l-10 21l8 25l-8 39l10 17l7-3l-13 26l2 34l-15 27l3 9l-16 15l3 11l-22 19l-10-2l-8 18l-8-26l-14-22l-19-16l-22 0l-10-17l-39-15l-6-46zM15791 10150l27-22l2-24l17-15l48 2l11 16l26 0l29 14l34-8l25 3l12 24l14 1l13 26l5 24l13 95l2 15l-33 7l-23 10l-8-4l-4-25l-80 11l-63 11l-4-27l-41 7l-2-14l-18-123zM15470 9984l49-7l5 37l13 33l19 6l10-9l39 9l2 8l25 13l4 9l19 6l16 16l4 17l21 14l-1 29l-12 3l-166 23l-13 2l-4-31l-8 1zM15519 9977l13-27l-4-15l15-22l4-16l28-14l4 5l31-6l16 4l37 20l38 9l25 168l14 8l-14 18l-25 14l-5 13l-21-14l-4-17l-16-16l-19-6l-4-9l-25-13l-2-8l-39-9l-10 9l-19-6l-13-33zM15616 10438l8-18l10 2l22-19l-3-11l16-15l-3-9l15-27l-2-34l13-26l69-7l8 10l42-7l2 14l41-7l4 27l63-11l20 129l-56 8l12 81l-25 11l-6 11l-33-7l-10 3l-17 20l-5-29l-25-7l6-15l-5-20l-11-3l-72 0l-11 23l-10 3l-19-39l2-20l-23-10zM15726 10109l14-18l-14-8l-25-168l22 7l22-12l14-32l-12-27l-16-8l-17-39l13-20l44-4l52-3l30 214l4 15l-25 18l-6 28l-12 16l23 21l-17 15l-2 24l-27 22l-33-10l-16-16l-4-14zM14958 10276l41-25l1 12l-22 19l-16 4zM14800 10208l5-21l193-21l13 9l18-9l15 11l41 3l3 29l-15 5l-23-4l-9-9l-35 13l-42 36l-91 66l-9 0l8-19l-15-4l-9 18l-20 19l-54 6l22 18l4 15l25 7l43-27l41-22l37-39l5 4l-32 38l-40 23l-49 34l-18 7l-16-12l-25-6l-38-17l7-17l36-36l29-5l6-14l-20-48l13-21zM14825 9845l201-14l40-3l-17 46l-14 9l-4 26l0 22l-8 11l-41 11l-48 36l-15 2l-1-14l-14 2l-2-21l-28 4l-4-29l-15-5l-27 3l-4-35l-21 3l10-8zM15177 10015l-10-77l11-20l-3-24l27-3l-17-40l-4-30l108-8l55-3l8 33l-12 15l-15 2l-23 25l10 35l-12 25l-14 2l-3 16l9 10l-12 15l-6 12l-30 21l-3 28l-8 2l-11 51l-14-7l-22 6zM15683 10168l12-3l1-29l5-13l25-14l12 1l4 14l16 16l33 10l2 4l18 123l-42 7l-8-10l-69 7l-7 3l-10-17l8-39l-8-25l10-21zM15853 9991l130-22l1 16l-27 41l-14 5l-15 38l-43 22l-48-2l-23-21l12-16l6-28l25-18zM14911 10035l190-24l6 13l70-9l9 86l-31 15l-48-6l0 15l-35 33l13 22l-41-3l-15-11l-18 9l-13-9l-21-7l-17-14l-21-29l-3-26l-16-29l-17-8zM14934 9989l48-36l41-11l8-11l0-22l4-26l14-9l17-46l82-5l33-2l4 30l17 40l-27 3l3 24l-11 20l10 77l-70 9l-6-13l-190 24l-3-16zM15885 10091l43-22l15-38l14-5l27-41l-1-16l39-6l30 190l0 14l-3 0l-13-26l-14-1l-12-24l-25-3l-34 8l-29-14l-26 0zM15280 9988l146-20l2 21l42-5l22 179l8-1l4 31l13-2l3 22l-6 9l-6 47l-19 2l-19-2l-17-14l-20-4l-23-23l-2-17l-16-13l-10-20l-23-15l-45-20l-63-22l-29-19l11-51l8-2l3-28l30-21zM15484 9800l57-3l186-13l-13 20l17 39l16 8l12 27l-14 32l-22 12l-22-7l-38-9l-37-20l-16-4l-31 6l-4-5l-28 14l-4 16l-6-11l-18-4l1-16l-13-7l0-21zM15823 9777l16-1l85-6l-6 6l6 23l12 10l0 30l20 28l28-8l23-1l6 43l6 41l3 21l-39 6l-130 22zM14750 10103l12-15l18-90l-8-5l20-13l-9-6l1-33l19-42l21-3l4 35l27-3l15 5l4 29l28-4l2 21l14-2l1 14l15-2l-26 30l3 16l-8 18l17 8l16 29l3 26l21 29l17 14l21 7l-193 21l-5 21l-2-7l-38-13l-10-9l-3-20l-7-2zM14820 9837l8-22l23-17l8-47l-7-70l7-15l36-4l-1-5l41-5l15-1l54-7l22 187l-201 14zM15271 9371l-2-14l61-7l2 12l33 4l12 8l10 23l17 1l-13 7l4 31l-23 28l-9 13l-22 2l-57 6zM15004 9644l106-13l7 52l20 29l11 111l-82 5l-40 3zM15488 9414l74-9l1 7l48-6l12 17l77-11l5 43l-28 2l4 27l14 17l-123 17l-31 5l-5-23l5-22l-14-25l-24-15zM14885 9570l43-3l7 85l-41 5l1 5l-36 4l-78 7l-9-88zM15483 9389l12-4l17-45l-3-22l15-14l5-20l-7-51l7-7l45-1l11-18l10 69l84-12l8 55l13-2l5 43l-12 2l7 50l-77 11l-12-17l-48 6l-1-7l-74 9zM15321 9227l111-13l13-4l18 14l22-1l24 13l13-3l7 51l-73 8l2 13l-37 3l-1-12l-24 3l-5-37l-52 7zM15927 9552l20-3l5-32l53 6l12 2l2 31l10 6l-6 25l9-1l2 44l-19 0l-10 26l-18-1l7 9l-10 8l4 20l-2 26l23 35l3 50l-6 20l5 24l-4 11l-23 1l-28 8l-20-28l0-30l-12-10l-6-23l6-6l11-108l-12-1l-99 12l-13-105zM15700 9412l-7-50l12-2l42-6l10 24l26-4l14 24l3 26l17 21l20 15l13-1l3 15l32 6l6 41l36 31l-116 16l13 105l99-12l12 1l-11 108l-85 6l-6-15l-18-99l-23 4l-9-69l-11 1l-15-16l-19-6l-43-75l-14-17l-4-27l28-2zM15575 9682l18-13l54 10l9 25l17 16l41-1l41 4l10 7l6 50l-44 4l-186 13l-9-80l11-9l4-22zM15110 9631l47-6l3 18l109-13l20 183l-108 8l-33 2l-11-111l-20-29zM15572 9518l123-17l43 75l19 6l15 16l11-1l9 69l23-4l18 99l6 15l-16 1l-52 3l-6-50l-10-7l-41-4l-41 1l-17-16l-9-25l-54-10zM14877 9486l60-5l16-15l8 8l90-10l27-6l-3 13l-16 13l1 18l-45 22l-16 42l-52 63l3 22l-15 1l-7-85l-43 3zM14942 9386l62-8l104-14l9-14l10 11l9 88l-58 9l-27 6l-90 10l6-11l-26-60zM15078 9458l58-9l7 52l14 124l-47 6l-106 13l-54 7l-3-22l52-63l16-42l45-22l-1-18l16-13zM14738 9677l43-4l78-7l-7 15l7 70l-8 47l-23 17l-8 22l-18-10l-12-30l-7-34l-19-19l-13-32zM15372 9464l23-28l-4-31l13-7l79-9l5 25l15 24l24 15l14 25l-5 22l5 23l7 17l-53 7l6 40l-14 3l3 17l-40 5l4-19l-22-24l5-24l-14-10l-3-26l-22-4l-25-24zM15541 9523l31-5l21 151l-18 13l-5-26l-12-20l-56 6l-5-36l-7 1l-3-17l14-3l-6-40l53-7zM15376 9619l74-7l40-5l7-1l5 36l56-6l12 20l5 26l-28 4l-4 22l-11 9l9 80l-57 3l-34 2l-4-10l-33-10l-23-28l11-8l-1-25l11 0l27-17l-10-19l-29-7l2-21zM15330 9350l-2-49l14-9l-3-23l52-7l5 37l24-3l1 12l37-3l-2-13l73-8l-5 20l-15 14l3 22l-17 45l-12 4l-79 9l-17-1l-10-23l-12-8l-33-4zM15195 9265l77-10l-3-24l52-4l18 42l3 23l-14 9l2 49l-61 7l2 14l-32-23l-32 4zM15143 9501l141-16l57-6l10 58l-10 15l-9 50l3 22l-66 6l-109 13l-3-18zM15341 9479l22-2l9-13l1 17l25 24l22 4l3 26l14 10l-5 24l22 24l-4 19l-74 7l-32-6l-12-11l9-50l10-15zM15269 9630l66-6l-3-22l12 11l32 6l25 38l-2 21l29 7l10 19l-27 17l-11 0l1 25l-11 8l23 28l33 10l4 10l-106 8l-55 3zM15137 9251l38 3l20 11l12 87l32-4l32 23l13 114l-141 16l-7-52l-9-88l-10-11l-10-31l14-26l-11-16l13-2z", fill: "none", stroke: "#8FA3C2", "stroke-opacity": ".3", "stroke-width": "1", "vector-effect": "non-scaling-stroke" })),
                h('svg', { viewBox: "0 0 400 260", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" }, 
                  h('circle', { cx: "200", cy: "134", r: "84", fill: "#A855F7", "fill-opacity": ".2", stroke: "#C084FC", "stroke-width": "2.4", "stroke-dasharray": "7 6" }),
                  h('g', { transform: "translate(148 104)" }, 
                    h('circle', { r: "10", fill: "#38BDF8", "fill-opacity": ".22" }),
                    h('circle', { r: "5.500", fill: "#38BDF8", stroke: "#0B1120", "stroke-width": "1.8" })),
                  h('g', { transform: "translate(252 170)" }, 
                    h('circle', { r: "10", fill: "#38BDF8", "fill-opacity": ".22" }),
                    h('circle', { r: "5.500", fill: "#38BDF8", stroke: "#0B1120", "stroke-width": "1.8" })),
                  h('g', { transform: "translate(236 92)" }, 
                    h('circle', { r: "10", fill: "#FF2D46", "fill-opacity": ".22" }),
                    h('circle', { r: "5.500", fill: "#FF2D46", stroke: "#0B1120", "stroke-width": "1.8" })),
                  h('g', { transform: "translate(162 178)" }, 
                    h('circle', { r: "10", fill: "#38BDF8", "fill-opacity": ".22" }),
                    h('circle', { r: "5.500", fill: "#38BDF8", stroke: "#0B1120", "stroke-width": "1.8" })),
                  h('g', { transform: "translate(330 70)" }, 
                    h('circle', { r: "10", fill: "#38BDF8", "fill-opacity": ".22" }),
                    h('circle', { r: "5.500", fill: "#38BDF8", stroke: "#0B1120", "stroke-width": "1.8" })),
                  h('g', { transform: "translate(62 196)" }, 
                    h('circle', { r: "10", fill: "#38BDF8", "fill-opacity": ".22" }),
                    h('circle', { r: "5.500", fill: "#38BDF8", stroke: "#0B1120", "stroke-width": "1.8" })),
                  h('g', { transform: "translate(200 134)" }, 
                    h('circle', { r: "24", fill: "#0B1120" }),
                    h('circle', { r: "22", fill: "#9B45F5" }),
                    h('circle', { r: "18.500", fill: "#fff" }),
                    h('circle', { r: "16.500", fill: "#4E1C92" }),
                    h('polygon', { points: "140,188 195,174 210,196 240,207 270,252 232,320 185,338 125,300 121,265 140,240", transform: "scale(.1) translate(-196 -256)", fill: "none", stroke: "#FFFFFF", "stroke-width": "17", "stroke-linejoin": "round" })),
                  h('g', { transform: "translate(200 176)" }, 
                    h('rect', { x: "-66", y: "-14", width: "132", height: "29", rx: "14.500", fill: "#FFFFFF" }),
                    h('text', { x: "0", y: "5", "text-anchor": "middle", "font-family": "DM Sans, sans-serif", "font-size": "13.500", "font-weight": "700", fill: "#0B1120" }, "I’m marketing here")))),
              h('h3', null, "Post where you wholesale"),
              h('p', null, 
                "Mark where your marketing campaigns are running. Buyers who want land there find you and ask for deals."),
              h('button', { class: "lm-btn lm-violet", onClick: v.postMap }, "Post your marketing area"))))),
      h('section', { id: "demand", class: "lm-sec", style: "padding-top: 128px; scroll-margin-top: 20px" }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "lm-split", style: "display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 80px; align-items: start" }, 
            h('div', { class: "lm-stick", style: "position: sticky; top: 116px" }, 
              h('h2', { class: "lm-h2" }, "Where buyers are looking."),
              h('p', { style: "margin-top: 20px; max-width: 400px; font-size: 18px; line-height: 1.55; color: #CBD5E1" }, 
                "Every red county has a live buy box. Open a state to see who’s there and what they pay."),
              h('div', { style: "display: flex; align-items: flex-end; gap: 16px; margin-top: 38px" }, 
                h('span', { class: "lm-num", style: "font-size: 104px; line-height: .78; font-weight: 600; font-stretch: 108%; letter-spacing: -.055em; color: #FF2D46" }, $(v.live?.b)),
                h('span', { style: "font-size: 17px; line-height: 1.35; color: #CBD5E1" }, "live buy boxes", h('br', null), $("in " + $(v.statesN) + " states"))),
              h('div', { class: "lm-cta", style: "display: flex; gap: 10px; margin-top: 34px" }, 
                h('button', { class: "lm-btn lm-ghost", onClick: v.explore }, "Open the map"))),
            h('div', null, 
              h('div', { class: "lm-plates", style: "display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px 20px" }, 
                (v.plates || []).map((p, i) => h(F, { key: p.key ?? i }, h('button', { class: "lm-plate", onClick: p.on }, 
                    h('span', { class: "fr", style: "display: block; padding: 20px 18px" }, 
                      h('svg', { viewBox: p.vb, height: "158", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": p.aria }, 
                        h('path', { d: p.out, fill: "#16223B" }),
                        h('path', { d: p.mesh, fill: "none", stroke: "#2A3752", "stroke-width": "1", "vector-effect": "non-scaling-stroke" }),
                        h('path', { d: p.yes, fill: "#E11D48", stroke: "#FFFFFF", "stroke-width": "1", "vector-effect": "non-scaling-stroke" }),
                        h('path', { d: p.out, fill: "none", stroke: "#F8FAFC", "stroke-width": "1.3", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }))),
                    h('span', { style: "display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 13px 2px 0" }, 
                      h('span', { class: "nm", style: "font-size: 18px; font-weight: 600; font-stretch: 104%; letter-spacing: -.012em" }, $(p.n)),
                      h('span', { class: "lm-num", style: "font-size: 15px; color: #CBD5E1; white-space: nowrap" }, 
                        h('b', { style: "font-weight: 600; color: #F8FAFC" }, $(p.c)),
                        $(p.w))))))),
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
                  h('svg', { width: "32", height: "32", viewBox: "0 0 32 32", "aria-hidden": "true", style: "position: absolute; left: -16px; top: -16px" }, 
                    h('circle', { cx: "16", cy: "16", r: "15.500", fill: "#0B1120" }),
                    h('circle', { cx: "16", cy: "16", r: "14", fill: "#fff" }),
                    h('circle', { cx: "16", cy: "16", r: "11", fill: "#FF2A47" }))),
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
      h('section', { id: "pricing", class: "lm-sec lm-price " + $(v.pr?.c) }, 
        h('div', { class: "lm-wrap", style: "max-width: 1440px; margin: 0 auto; padding: 0 56px" }, 
          h('div', { class: "pr-top" }, 
            h('h2', { class: "lm-h2" }, "One good deal pays for years of Pro."),
            h('div', { class: "pr-sw" }, 
              h('p', { class: "pr-iam" }, 
                "I’m ",
                h('button', { class: "lm-flip " + $(v.fl), type: "button", "aria-label": v.flipL, onClick: v.flip }, 
                  h('span', { class: "w", "aria-hidden": "true" }, h('b', null, "buying"), h('b', null, "selling")),
                  h('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                    h('path', { d: "M7.500 9.500L12 5l4.500 4.500M7.500 14.500L12 19l4.500-4.500" }))),
                " land"),
              h('div', { class: "lm-who", role: "group", "aria-label": "How you pay" }, 
                h('button', { "aria-pressed": v.yearly, onClick: v.setYear }, "Yearly", h('em', null, "50% off")),
                h('button', { "aria-pressed": v.monthly, onClick: v.setMonth }, "Monthly")))),
          h('div', { class: "pr-grid" }, 
            h('article', { class: "pr-pro" }, 
              h('div', { class: "l" }, 
                h('p', { class: "nm" }, $(v.pr?.n)),
                h('h3', null, $(v.pr?.h)),
                h('p', { class: "amt lm-num" }, 
                  h('b', null, h('i', null, "$"), $(v.pr?.a), v.yearly ? h('sup', null, ".50") : null),
                  h('span', null, v.yearly ? h('s', null, "$97") : null, "a month")),
                h('p', { class: "nt" }, $(v.pr?.nt)),
                h('a', { class: "lm-btn pr-go", href: v.pr?.u, target: "_blank", rel: "noopener" }, 
                  $("Get " + $(v.pr?.n)),
                  h('svg', { class: "go", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12h14M13 6l6 6-6 6" }))),
                h('ul', null, 
                  (v.pr?.l || []).map((f, i) => h(F, { key: f.key ?? i }, h('li', null, 
                      h('svg', { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12.500l4.500 4.500L19 7.500" })),
                      h('span', null, $(f.t))))))),
              v.buySide ? h('div', { class: "r", "aria-hidden": "true" }, 
                  h('div', { class: "ph" }, 
                    h('div', { class: "bz" }, 
                      h('i', { class: "lm-g b" }),
                      h('span', null, h('b', null, "New deal that fits your buy box"), h('small', null, "0.9 acres, Charleston County, SC")),
                      h('em', null, "$50,000"))),
                  h('div', { class: "tl" }, 
                    h('span', { class: "a" }, h('i', { class: "lm-g b" }), h('b', null, "You"), "Right now"),
                    h('u', null, h('i', null)),
                    h('span', { class: "z" }, h('i', { class: "lm-g b f" }), h('b', null, "Free members"), "24 hours later")),
                  h('p', null, 
                    "You see it, call and lock it up while everyone else is still waiting.")) : null,
              v.is?.wholesaler ? h('div', { class: "r", "aria-hidden": "true" }, 
                  h('div', { class: "ph" }, 
                    h('div', { class: "bz by" }, 
                      h('i', { class: "lm-av pro" }, "LB"),
                      h('span', null, h('b', null, "Land buyer"), h('small', null, "Buys in your county, 1 to 5 acres"))),
                    h('div', { class: "nb" }, h('span', { class: "k" }, "(704) •••-••••"), h('span', { class: "o" }, "(704) 555-0123")),
                    h('div', { class: "cl" }, h('span', null, "Call"), h('span', null, "Text"))),
                  h('p', null, 
                    "With Pro the number opens and you call or text right there. On Free it stays hidden.")) : null),
            h('article', { class: "pr-free" }, 
              h('p', { class: "nm" }, "Free"),
              h('p', { class: "amt lm-num" }, h('b', null, h('i', null, "$"), "0")),
              h('p', { class: "nt" }, "No card needed."),
              h('ul', null, 
                (v.pr?.fr || []).map((f, i) => h(F, { key: f.key ?? i }, h('li', null, 
                    h('svg', { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, h('path', { d: "M5 12.500l4.500 4.500L19 7.500" })),
                    h('span', null, $(f.t)))))),
              h('button', { class: "lm-btn lm-ghost", onClick: v.pr?.go }, $(v.pr?.gt)))),
          h('div', { class: "pr-calc" }, 
            h('div', { class: "q" }, 
              h('label', { for: "prc" }, "What do you make on one deal?"),
              h('b', { class: "lm-num" }, $(v.calc?.v)),
              h('input', { id: "prc", class: "lm-range", type: "range", min: "1000", max: "30000", step: "500", value: v.calc?.n, onInput: v.onCalc, style: "--v: " + $(v.calc?.p) })),
            h('div', { class: "an" }, 
              h('p', null, "That one deal pays for"),
              h('b', { class: "lm-num" }, $(v.calc?.t)),
              h('p', null, $("of " + $(v.pr?.n) + ".")),
              h('div', { class: "yr", "aria-hidden": "true" }, 
                (v.calc?.y || []).map((y, i) => h(F, { key: y.key ?? i }, h('i', { class: y.c })))))),
          h('p', { class: "pr-fine" }, 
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
              h('button', { class: "lm-nav", onClick: v.post, style: "line-height: 30px; text-align: left" }, "Post your buy box"),
              h('button', { class: "lm-nav", onClick: v.sendDeal, style: "line-height: 30px; text-align: left" }, "Send a deal"),
              h('button', { class: "lm-nav", onClick: v.postDeal, style: "line-height: 30px; text-align: left" }, "Post a deal"),
              h('button', { class: "lm-nav", onClick: v.postMap, style: "line-height: 30px; text-align: left" }, "Post where you wholesale"),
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
        h('button', { class: "lm-btn lm-ghost", onClick: v.toggleSell }, "Sell land"),
        h('button', { class: "lm-btn lm-red", onClick: v.post }, "Post your buy box")),
      v.sell ? h('div', { class: "lm-sheet", onClick: v.closeSell }, 
          h('div', { class: "lm-dropm" }, 
            h('p', null, "What do you want to do?"),
            h('button', { onClick: v.sendDeal }, 
              h('svg', { class: "s", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                h('path', { d: "M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z" })),
              h('span', null, h('b', null, "Send a deal"), h('small', null, "Pick the buyers who get it"))),
            h('button', { onClick: v.postDeal }, 
              h('svg', { class: "d", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                h('path', { d: "M12 21.500s7.500-6.600 7.500-12a7.500 7.500 0 0 0-15 0c0 5.400 7.500 12 7.500 12z" }),
                h('path', { d: "M12 6.300v6.400M8.800 9.500h6.400" })),
              h('span', null, h('b', null, "Post a deal"), h('small', null, "Put it on the map for every buyer"))),
            h('button', { onClick: v.postMap }, 
              h('svg', { class: "w", width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, 
                h('circle', { cx: "12", cy: "12", r: "8.800", "stroke-dasharray": "3.700 2.830" }),
                h('circle', { cx: "12", cy: "12", r: "2.600", fill: "currentColor", stroke: "none" })),
              h('span', null, h('b', null, "Post where you wholesale"), h('small', null, "Show buyers where you’re marketing now"))))) : null,
      v.pick ? h('div', { class: "lm-pick", role: "group", "aria-label": "Opciones de portada" }, 
          h('span', null, "Portada"),
          (v.picks || []).map((p, i) => h(F, { key: p.key ?? i }, h('button', { "aria-pressed": p.on, onClick: p.go }, h('b', null, $(p.k)), h('small', null, $(p.t)))))) : null);
return Component;
})();
})();
/* start: saved copy first, live records as soon as they arrive */
(async () => { const LM = window.LM, box = document.getElementById('page'), j = (u) => fetch(u).then((r) => r.json()); const live = LM.live().catch((e) => { console.warn('live data not available', e.message); return null; });
  const [geo, land] = await Promise.all([j('assets/land.json?v=2fdbbd74'), j('assets/world.json?v=0c5a707d').catch(() => null)]); LM.land = land; const quick = await Promise.race([live, new Promise((r) => setTimeout(() => r(0), 1800))]); LM.geo = quick ? { ...geo, ...quick } : geo; box.textContent = ''; preact.render(preact.h(LM.C.Main, { ref: (m) => { LM.main = m; } }), box); LM.up = true; LM.acct.boot(); if (window.LMq) { const q = window.LMq, F = LM.flow; if (/where you wholesale|marketing area/i.test(q)) F.turf(); else if (/post your/i.test(q)) F.buy(); else if (/send a deal/i.test(q)) F.send(); else if (/post a deal/i.test(q)) F.deal(); else if (/^log in/i.test(q)) LM.acct.need({ mode: 'login' }); else if (/^buyingselling$/i.test(q)) LM.main.setState({ role: LM.main.state.role === 'wholesaler' ? 'buyer' : 'wholesaler', sw: 'in' }); else if (/^sell land/i.test(q)) LM.main.setState({ sell: true }); }
  if (!quick) { const l = await live; if (l) { while (LM.map && LM.map.film) await new Promise((r) => setTimeout(r, 400)); LM.geo = { ...geo, ...l }; LM.main.data(LM.geo); if (LM.map && LM.map.ready) LM.map.load(LM.geo); } } })();
