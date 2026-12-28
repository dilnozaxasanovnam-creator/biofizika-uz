function ECSRC(){var EC=(()=>{var X=Object.defineProperty;var rt=Object.getOwnPropertyDescriptor;var it=Object.getOwnPropertyNames;var xt=Object.prototype.hasOwnProperty;var ot=(t,n)=>{for(var e in n)X(t,e,{get:n[e],enumerable:!0})},lt=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of it(n))!xt.call(t,i)&&i!==e&&X(t,i,{get:()=>n[i],enumerable:!(r=rt(n,i))||r.enumerable});return t};var ft=t=>lt(X({},"__esModule",{value:!0}),t);var Ht={};ot(Ht,{earcut:()=>R});var z=new Set,C=[],O=!1,W=0,K=0;function R(t,n,e=2){let r=n&&n.length,i=r?n[0]*e:t.length;z.size&&z.clear(),W=K=0;let x=_(t,0,i,e,!0),l=[];if(!x||x.next===x.prev)return l;let o=0,f=0,c=0;if(r&&(x=pt(t,n,x,e)),t.length>80*e){o=t[0],f=t[1];let s=o,g=f;for(let v=e;v<i;v+=e){let h=t[v],u=t[v+1];h<o&&(o=h),u<f&&(f=u),h>s&&(s=h),u>g&&(g=u)}c=Math.max(s-o,g-f),c=c!==0?32767/c:0}for(V(x,l,o,f,c);C.length;)V(C.pop(),l,o,f,c);return l}function _(t,n,e,r,i){let x=null,l=Bt(t,n,e,r);if(W+=i?Math.abs(l):-Math.abs(l),i===l>0)for(let o=n;o<e;o+=r)x=Q(o/r|0,t[o],t[o+1],x);else for(let o=e-r;o>=n;o-=r)x=Q(o/r|0,t[o],t[o+1],x);return x&&B(x,x.next)&&(L(x),x=x.next),x}function F(t,n=t){let e=n===t,r=t,i;do i=!1,r!==r.next&&(z.size===0||!z.has(r))&&(B(r,r.next)||y(r.prev,r,r.next)===0)?((e||r===n)&&(n=r.prev),O=!0,L(r),r=r.prev,i=!0):(e||r!==n)&&(r=r.next,i=!e);while(i||r!==n);return n}function V(t,n,e,r,i){i&&At(t,e,r,i);let x=t,l=!1,o=i?ct(t):!1,f=0;for(;t.prev!==t.next;){let c=t.prev,s=t.next,g=y(c,t,s);if(g<0&&(o||(i?ut(t,e,r,i):st(t)))){n.push(c.i,t.i,s.i),f-=g,L(t),t=s,x=s;continue}if(o=!1,t=s,t===x){if(O=!1,t=F(t),O){x=t;continue}if(!l){t=yt(t,n),x=t,l=!0;continue}ht(t);break}}K+=f}function ct(t){let n=t;do{if(y(n.prev,n,n.next)>=0)return!1;n=n.next}while(n!==t);return!0}function st(t){let n=t.prev,e=t,r=t.next,i=n.x,x=e.x,l=r.x,o=n.y,f=e.y,c=r.y,s=Math.min(i,x,l),g=Math.min(o,f,c),v=Math.max(i,x,l),h=Math.max(o,f,c),u=r.next;for(;u!==n;){if(u.x>=s&&u.x<=v&&u.y>=g&&u.y<=h&&!(i===u.x&&o===u.y)&&E(i,o,x,f,l,c,u.x,u.y)&&y(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function ut(t,n,e,r){let i=t.prev,x=t,l=t.next,o=i.x,f=x.x,c=l.x,s=i.y,g=x.y,v=l.y,h=Math.min(o,f,c),u=Math.min(s,g,v),m=Math.max(o,f,c),P=Math.max(s,g,v),nt=T(h,u,n,e,r),et=T(m,P,n,e,r),w=t.prevZ;for(;w&&w.z>=nt;){if(w.x>=h&&w.x<=m&&w.y>=u&&w.y<=P&&w!==l&&!(o===w.x&&s===w.y)&&E(o,s,f,g,c,v,w.x,w.y)&&y(w.prev,w,w.next)>=0)return!1;w=w.prevZ}let M=t.nextZ;for(;M&&M.z<=et;){if(M.x>=h&&M.x<=m&&M.y>=u&&M.y<=P&&M!==l&&!(o===M.x&&s===M.y)&&E(o,s,f,g,c,v,M.x,M.y)&&y(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function yt(t,n){let e=t,r=!1;do{let i=e.prev,x=e.next.next;d(i,e,e.next,x,!1)&&H(i,x)&&H(x,i)&&(n.push(i.i,e.i,x.i),K+=Math.abs(y(i,e,x)),L(e),L(e.next),e=t=x,r=!0),e=e.next}while(e!==t);return r?F(e):e}function ht(t){let n=t;do{let e=n.next.next;for(;e!==n.prev;){if(n.i!==e.i&&kt(n,e)){let r=tt(n,e);n=F(n,n.next),r=F(r,r.next),C.push(r,n);return}e=e.next}n=n.next}while(n!==t)}var j=!1;function pt(t,n,e,r){let i=[];for(let x=0,l=n.length;x<l;x++){let o=n[x]*r,f=x<l-1?n[x+1]*r:t.length,c=_(t,o,f,r,!1);c===c.next&&z.add(c),i.push(Zt(c))}i.sort(vt),wt(t.length/r,n.length),q(e,e),j=!0;for(let x=0;x<i.length;x++)e=gt(i[x],e);return j=!1,F(e)}function vt(t,n){return t.x-n.x||t.y-n.y||(t.next.y-t.y)/(t.next.x-t.x)-(n.next.y-n.y)/(n.next.x-n.x)}function gt(t,n){let e=at(t,n);if(!e)return n;let r=tt(e,t),i=r.next;q(e,i.next),F(r.prev,r);let x=e.prev;return y(x,e,t)===0&&(x.x-e.x)*(t.x-e.x)+(x.y-e.y)*(t.y-e.y)<0?e:F(e,e.next)}var $=16,p=new Float64Array(0),Y=0,D=[],N=[];function wt(t,n){let e=Math.ceil((t+2*n)/$)+n+2;p.length<e*4&&(p=new Float64Array(e*4)),Y=0}function q(t,n){let e=t;do{let r=Y++;D[r]=e;let i=e.x,x=e.y,l=e.x,o=e.y,f=0;do{let s=e.next;e.z=r,s.x<i&&(i=s.x),s.x>l&&(l=s.x),s.y<x&&(x=s.y),s.y>o&&(o=s.y),e=s}while(++f<$&&e!==n);N[r]=e;let c=r*4;p[c]=i,p[c+1]=x,p[c+2]=l,p[c+3]=o}while(e!==n)}function Mt(t,n){let e=t.z*4;n.x<p[e]&&(p[e]=n.x),n.y<p[e+1]&&(p[e+1]=n.y),n.x>p[e+2]&&(p[e+2]=n.x),n.y>p[e+3]&&(p[e+3]=n.y)}function G(t){let n=N[t];for(;n.prev.next!==n;)n=n.next;return N[t]=n,n}function J(t){let n=D[t];for(;n.prev.next!==n;)n=n.next;return D[t]=n,n}function at(t,n){let e=n,r=t.x,i=t.y,x=-1/0,l;if(B(t,e))return e;for(let v=0,h=0;v<Y;v++,h+=4){if(i<p[h+1]||i>p[h+3]||p[h]>r||p[h+2]<=x)continue;let u=G(v);e=J(v);do{if(B(t,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let m=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>x&&(x=m,l=e.x<e.next.x?e:e.next,m===r))return l}e=e.next}while(e!==u)}if(!l)return null;let o=l.x,f=l.y,c=Math.min(i,f),s=Math.max(i,f),g=1/0;for(let v=0,h=0;v<Y;v++,h+=4){if(p[h+2]<o||p[h]>r||p[h+3]<c||p[h+1]>s)continue;let u=G(v);e=J(v);do{if(r>=e.x&&e.x>=o&&r!==e.x&&E(i<f?r:x,i,o,f,i<f?x:r,i,e.x,e.y)){let m=Math.abs(i-e.y)/(r-e.x);(H(e,t)||e.y===i&&e.next.y===i&&e.next.x>r)&&(m<g||m===g&&(e.x>l.x||e.x===l.x&&mt(l,e)))&&(l=e,g=m)}e=e.next}while(e!==u)}return l}function mt(t,n){return y(t.prev,t,n.prev)<0&&y(n.next,t,t.next)<0}var a=[],Z=[],A=new Uint32Array(0),k=new Uint32Array(0),b=new Uint32Array(256);function At(t,n,e,r){let i=t,x=0;do i.z=T(i.x,i.y,n,e,r),a[x++]=i,i=i.next;while(i!==t);Ft(x);let l=null;for(let o=0;o<x;o++){let f=a[o];f.prevZ=l,l&&(l.nextZ=f),l=f}l.nextZ=null,a.fill(null,0,x),Z.fill(null,0,x)}function Ft(t){if(t<=32){for(let n=1;n<t;n++){let e=a[n],r=e.z,i=n-1;for(;i>=0&&a[i].z>r;)a[i+1]=a[i],i--;a[i+1]=e}return}A.length<t&&(A=new Uint32Array(t),k=new Uint32Array(t),Z=new Array(t));for(let n=0;n<t;n++)A[n]=a[n].z;S(t,a,A,Z,k,0),S(t,Z,k,a,A,8),S(t,a,A,Z,k,16),S(t,Z,k,a,A,24)}function S(t,n,e,r,i,x){b.fill(0);for(let o=0;o<t;o++)b[e[o]>>>x&255]++;let l=0;for(let o=0;o<256;o++){let f=b[o];b[o]=l,l+=f}for(let o=0;o<t;o++){let f=e[o],c=b[f>>>x&255]++;r[c]=n[o],i[c]=f}}function T(t,n,e,r,i){return t=(t-e)*i|0,n=(n-r)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function Zt(t){let n=t,e=t;do(n.x<e.x||n.x===e.x&&n.y<e.y)&&(e=n),n=n.next;while(n!==t);return e}function E(t,n,e,r,i,x,l,o){return(i-l)*(n-o)>=(t-l)*(x-o)&&(t-l)*(r-o)>=(e-l)*(n-o)&&(e-l)*(x-o)>=(i-l)*(r-o)}function kt(t,n){let e=B(t,n)&&y(t.prev,t,t.next)>0&&y(n.prev,n,n.next)>0;return t.next.i!==n.i&&(e||H(t,n)&&H(n,t)&&(y(t.prev,t,n.prev)!==0||y(t,n.prev,n)!==0))&&!bt(t,n)&&(e||zt(t,n))}function y(t,n,e){return(n.y-t.y)*(e.x-n.x)-(n.x-t.x)*(e.y-n.y)}function B(t,n){return t.x===n.x&&t.y===n.y}function d(t,n,e,r,i=!0){let x=y(t,n,e),l=y(t,n,r),o=y(e,r,t),f=y(e,r,n);return(x>0&&l<0||x<0&&l>0)&&(o>0&&f<0||o<0&&f>0)?!0:i?!!(x===0&&U(t,e,n)||l===0&&U(t,r,n)||o===0&&U(e,t,r)||f===0&&U(e,n,r)):!1}function U(t,n,e){return n.x<=Math.max(t.x,e.x)&&n.x>=Math.min(t.x,e.x)&&n.y<=Math.max(t.y,e.y)&&n.y>=Math.min(t.y,e.y)}function bt(t,n){let e=Math.min(t.x,n.x),r=Math.max(t.x,n.x),i=Math.min(t.y,n.y),x=Math.max(t.y,n.y),l=t;do{let o=l.next;if(l.x>r&&o.x>r||l.x<e&&o.x<e||l.y>x&&o.y>x||l.y<i&&o.y<i){l=o;continue}if(l.i!==t.i&&o.i!==t.i&&l.i!==n.i&&o.i!==n.i&&d(l,o,t,n))return!0;l=o}while(l!==t);return!1}function H(t,n){return y(t.prev,t,t.next)<0?y(t,n,t.next)>=0&&y(t,t.prev,n)>=0:y(t,n,t.prev)<0||y(t,t.next,n)<0}function zt(t,n){let e=t,r=!1,i=(t.x+n.x)/2,x=(t.y+n.y)/2;do{let l=e.next;e.y>x!=l.y>x&&i<(l.x-e.x)*(x-e.y)/(l.y-e.y)+e.x&&(r=!r),e=l}while(e!==t);return r}function tt(t,n){let e=I(t.i,t.x,t.y),r=I(n.i,n.x,n.y),i=t.next,x=n.prev;return t.next=n,n.prev=t,e.next=i,i.prev=e,r.next=e,e.prev=r,x.next=r,r.prev=x,r}function Q(t,n,e,r){let i=I(t,n,e);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function L(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),j&&Mt(t.prev,t.next)}function I(t,n,e){return{i:t,x:n,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Bt(t,n,e,r){let i=t[n+1],x=0;for(let l=n,o=e-r;l<e;l+=r)x+=(t[o]-t[l])*(t[l+1]-i+(t[o+1]-i)),o=l;return x}return ft(Ht);})();

return EC;}
const EC=ECSRC();
// World Drive: turns one map tile (MVT, OpenMapTiles schema) into 3D city data. `earcut` is put in front of this file by build.mjs.
function WDCITY(earcut) {
const td = new TextDecoder();
function decodeTile(u8, want) {
  let p = 0; const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const vi = () => { let r = 0, m = 1, b; do { b = u8[p++]; r += (b & 127) * m; m *= 128; } while (b > 127); return r; };
  const skip = w => { if (w === 0) vi(); else if (w === 1) p += 8; else if (w === 2) { const l = vi(); p += l; } else p += 4; };
  const out = {};
  while (p < u8.length) {
    const t = vi(); if (t >> 3 !== 3) { skip(t & 7); continue; }
    const len = vi(), end = p + len; let name = '', ext = 4096; const feats = [], keys = [], vals = [];
    while (p < end) {
      const k = vi(), f = k >> 3;
      if (f === 1) { const l = vi(); name = td.decode(u8.subarray(p, p + l)); p += l; }
      else if (f === 2) { const l = vi(); feats.push(p, p + l); p += l; }
      else if (f === 3) { const l = vi(); keys.push(td.decode(u8.subarray(p, p + l))); p += l; }
      else if (f === 4) {
        const e = vi() + p; let v = null;
        while (p < e) {
          const q = vi(), g = q >> 3;
          if (g === 1) { const l = vi(); v = td.decode(u8.subarray(p, p + l)); p += l; }
          else if (g === 2) { v = dv.getFloat32(p, true); p += 4; } else if (g === 3) { v = dv.getFloat64(p, true); p += 8; }
          else if (g === 6) { const n = vi(); v = n % 2 ? -(n + 1) / 2 : n / 2; } else if (g === 7) v = !!vi(); else v = vi();
        } vals.push(v);
      } else if (f === 5) ext = vi(); else skip(k & 7);
    }
    p = end; if (!want.includes(name)) continue;
    const list = out[name] = []; const save = p, sc = 4096 / ext;
    for (let i = 0; i < feats.length; i += 2) {
      p = feats[i]; const e = feats[i + 1], pr = {}, geo = []; let type = 0;
      while (p < e) {
        const k = vi(), f = k >> 3;
        if (f === 2) { const q = vi() + p; while (p < q) { const a = vi(), b = vi(); pr[keys[a]] = vals[b]; } }
        else if (f === 3) type = vi();
        else if (f === 4) {
          const q = vi() + p; let x = 0, y = 0, cur = null;
          while (p < q) {
            const c = vi(), id = c & 7; let n = c >> 3;
            if (id === 7) { continue; }
            while (n--) { const a = vi(), b = vi(); x += a % 2 ? -(a + 1) / 2 : a / 2; y += b % 2 ? -(b + 1) / 2 : b / 2; if (id === 1) geo.push(cur = []); cur.push(x * sc, y * sc); }
          }
        } else skip(k & 7);
      }
      list.push({ t: type, p: pr, g: geo });
    }
    p = save;
  }
  return out;
}
const area = r => { let a = 0; for (let i = 0, n = r.length, j = n - 2; i < n; j = i, i += 2) a += (r[j] - r[i]) * (r[j + 1] + r[i + 1]); return a / 2; };
function polys(g) { const o = []; for (const r of g) { if (r.length < 6) continue; const a = area(r); if (a > 0 || !o.length) o.push([r]); else o[o.length - 1].push(r); } return o; }
const h2 = (a, b) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// class -> [half width two-way, half width one-way, priority, sidewalk m, kind two-way, kind one-way, speed km/h]
const RD = {
  motorway: [6.5, 5.8, 9, 0, 2, 3, 110], trunk: [7, 5.6, 8, 0, 2, 3, 90], primary: [7, 5, 7, 3, 2, 3, 70], secondary: [6, 4.4, 6, 3, 1, 3, 60],
  tertiary: [5, 3.8, 5, 2.8, 1, 3, 50], minor: [3.9, 3, 4, 2.4, 0, 0, 40], service: [2.4, 2.2, 3, 0, 0, 0, 20], busway: [3.5, 3.5, 3, 0, 0, 0, 40], raceway: [6, 6, 5, 0, 0, 0, 200],
  track: [1.6, 1.6, 1, 0, 7, 7, 30], path: [1.3, 1.3, 0, 0, 4, 4, 0], rail: [1.5, 1.5, 2, 0, 5, 5, 0], transit: [1.4, 1.4, 2, 0, 5, 5, 0]
};
const PAL = [[226, 214, 190], [238, 232, 220], [214, 196, 168], [201, 176, 148], [178, 120, 94], [160, 98, 78], [206, 206, 202], [186, 192, 194], [232, 208, 172], [222, 190, 160], [196, 204, 190], [240, 226, 200]];
const GLASS = [[118, 142, 160], [96, 118, 136], [140, 150, 156], [86, 104, 112], [160, 166, 168], [180, 170, 154]];



function build(m) {
  const S = m.S, u8 = new Uint8Array(m.buf);
  const L = u8.length ? decodeTile(u8, ['building', 'transportation', 'transportation_name', 'water', 'waterway', 'landcover', 'landuse', 'park', 'aeroway', 'poi']) : {};
  const get = n => L[n] || [];
  /* ---------- ground ---------- */
  const G = { p: [], k: [], i: [] };
  const flat = (o, poly, k) => { const c = [], holes = []; poly.forEach((r, j) => { if (j) holes.push(c.length / 2); for (const v of r) c.push(v); }); const b = o.p.length / 3; const ix = earcut(c, holes); for (let i = 0; i < c.length; i += 2) { o.p.push(c[i] * S, 0, c[i + 1] * S); o.k && o.k.push(k); } for (const t of ix) o.i.push(t + b); };
  const luK = { residential: 1, commercial: 2, retail: 2, industrial: 2, railway: 2, suburb: 1, neighbourhood: 1, school: 1, university: 1, hospital: 1, cemetery: 3, stadium: 3, pitch: 3, playground: 3, track: 2, military: 1, quarry: 5, garages: 2, bus_station: 2 };
  const lcK = { grass: 3, wood: 4, farmland: 6, sand: 5, rock: 5, ice: 7, wetland: 3 };
  const ground = [];
  for (const f of get('landuse')) if (f.t === 3) { const k = luK[f.p.class]; if (k) ground.push([k === 3 ? 60 : k, f, k]); }
  for (const f of get('landcover')) if (f.t === 3) { const k = lcK[f.p.class]; if (k) ground.push([k === 4 ? 50 : k === 6 ? 30 : 40, f, k]); }
  ground.sort((a, b) => a[0] - b[0]);
  for (const [, f, k] of ground) for (const q of polys(f.g)) flat(G, q, k);
  for (const f of get('aeroway')) if (f.t === 3) for (const q of polys(f.g)) flat(G, q, 2);
  const W = { p: [], i: [] };
  const pack = l => { let n = 0; for (const r of l) n += r.length; const p = new Float32Array(n), c = new Uint32Array(l.length); let o = 0; l.forEach((r, i) => { p.set(r, o); c[i] = r.length; o += r.length; }); return { p, c }; }, mGreen = [], mWater = [], mBld = [], mH = [];
  for (const [, f, k] of ground) if (k === 3 || k === 4) for (const r of f.g) mGreen.push(r); for (const f of get('water')) if (f.t === 3 && f.p.brunnel !== 'tunnel') for (const r of f.g) mWater.push(r);
  for (const f of get('water')) if (f.t === 3 && f.p.brunnel !== 'tunnel') for (const q of polys(f.g)) flat(W, q);

  /* ---------- roads ---------- */
  const raw = [];
  for (const f of get('transportation')) {
    if (f.t !== 2 || f.p.brunnel === 'tunnel' || f.p.indoor) continue;
    const d = RD[f.p.class]; if (!d) continue;
    const ow = f.p.oneway ? 1 : 0; let hw = ow ? d[1] : d[0], kind = ow ? d[5] : d[4], pr = d[2], sw = d[3], cl = f.p.class;
    if (f.p.ramp) { hw = 2.9; kind = 0; sw = 0; }
    if (cl === 'path' && f.p.subclass === 'pedestrian') hw = 3;
    if (cl === 'service' && f.p.service) hw = 2;
    if (f.p.brunnel === 'bridge') sw = Math.min(sw, 1.2);
    for (const g of f.g) if (g.length >= 4) raw.push({ g, hw, kind, pr, sw, ow, cl, sp: d[6], br: f.p.brunnel === 'bridge', drv: pr >= 3 });
  }
  for (const f of get('aeroway')) if (f.t === 2) for (const g of f.g) raw.push({ g, hw: f.p.class === 'runway' ? 22 : 8, kind: f.p.class === 'runway' ? 6 : 0, pr: 3.5, sw: 0, ow: 0, cl: 'aero', sp: 200, drv: false });
  // side streets often meet a road between two of its vertices: put a shared vertex there
  const key = (x, y) => (Math.round(x) + 2000) * 10000 + Math.round(y) + 2000, CS = 64, grid = new Map();
  raw.forEach((r, ri) => { if (!r.drv) return; for (let i = 0; i + 3 < r.g.length; i += 2) { const a = r.g, x0 = Math.min(a[i], a[i + 2]) / CS | 0, x1 = Math.max(a[i], a[i + 2]) / CS | 0, y0 = Math.min(a[i + 1], a[i + 3]) / CS | 0, y1 = Math.max(a[i + 1], a[i + 3]) / CS | 0; for (let x = x0; x <= x1; x++)for (let y = y0; y <= y1; y++) { const k = x * 1000 + y; let l = grid.get(k); l || grid.set(k, l = []); l.push(ri, i); } } });
  const ins = new Map(), tol = 1.3 / S;
  raw.forEach((r, ri) => {
    if (!r.drv) return; const g = r.g;
    for (const e of [0, g.length - 2]) {
      const x = g[e], y = g[e + 1], l = grid.get((x / CS | 0) * 1000 + (y / CS | 0)); if (!l) continue;
      for (let q = 0; q < l.length; q += 2) {
        const o = l[q], i = l[q + 1]; if (o === ri) continue; const a = raw[o].g, dx = a[i + 2] - a[i], dy = a[i + 3] - a[i + 1], n = dx * dx + dy * dy; if (!n) continue;
        const t = ((x - a[i]) * dx + (y - a[i + 1]) * dy) / n; if (t <= 0 || t >= 1) continue; const px = a[i] + dx * t - x, py = a[i + 1] + dy * t - y; if (px * px + py * py > tol * tol) continue;
        if ((x === a[i] && y === a[i + 1]) || (x === a[i + 2] && y === a[i + 3])) continue;
        let z = ins.get(o); z || ins.set(o, z = []); z.push([i + t, x, y]);
      }
    }
  });
  for (const [o, z] of ins) { z.sort((a, b) => b[0] - a[0]); let last = ''; for (const [t, x, y] of z) { if (last === x + ',' + y) continue; last = x + ',' + y; raw[o].g.splice((Math.floor(t / 2 + 1e-9) * 2) + 2, 0, x, y); } }
  const deg = new Map();
  for (const r of raw) if (r.drv && r.pr >= 4) for (let i = 0; i < r.g.length; i += 2) { const k = key(r.g[i], r.g[i + 1]); let d = deg.get(k); d || deg.set(k, d = { n: 0, major: 0, w: 0, a: [] }); const en = i === 0 || i === r.g.length - 2 ? 1 : 2; d.n += en; if (r.pr >= 5) d.major += en; d.w = Math.max(d.w, r.hw); }
  const isJ = (x, y) => { const d = deg.get(key(x, y)); return d && d.n >= 3 ? d : null; };
  raw.sort((a, b) => a.pr - b.pr);
  const R = { p: [], a: [], k: [], i: [] }, K = { p: [], a: [], k: [], i: [] }, JR = 20;
  const lines = [], trees = [], lamps = [], parked = [], signals = [];
  const disc = (o, x, z, r, k) => { const b = o.p.length / 3; o.p.push(x, 0, z); o.a.push(0, 0, r, 0); o.k.push(k); for (let i = 0; i < 10; i++) { const a = i * .6283185; o.p.push(x + Math.cos(a) * r, 0, z + Math.sin(a) * r); o.a.push(0, 0, r, 0); o.k.push(k); o.i.push(b, b + 1 + (i + 1) % 10, b + 1 + i); } };
  const ribbon = (o, P, J, V, hw, k) => {
    const n = P.length / 2; let b = -1;
    for (let i = 0; i < n; i++) {
      const x = P[2 * i], z = P[2 * i + 1]; let ax = 0, az = 0, bx = 0, bz = 0;
      if (i) { ax = x - P[2 * i - 2]; az = z - P[2 * i - 1]; const l = Math.hypot(ax, az) || 1; ax /= l; az /= l; } if (i < n - 1) { bx = P[2 * i + 2] - x; bz = P[2 * i + 3] - z; const l = Math.hypot(bx, bz) || 1; bx /= l; bz /= l; }
      if (!i) { ax = bx; az = bz; } if (i === n - 1) { bx = ax; bz = az; }
      const dot = ax * bx + az * bz, put = (tx, tz, m) => { const nx = -tz * hw * m, nz = tx * hw * m; o.p.push(x - nx, 0, z - nz, x + nx, 0, z + nz); o.a.push(-hw, V[i], hw, J[i], hw, V[i], hw, J[i]); o.k.push(k, k); return o.p.length / 3 - 2; };
      const link = c => { if (b >= 0) o.i.push(b, b + 1, c, c, b + 1, c + 1); };
      if (dot < .5) { link(put(ax, az, 1)); disc(o, x, z, hw, k); b = put(bx, bz, 1); }
      else { let tx = ax + bx, tz = az + bz; const l = Math.hypot(tx, tz); tx /= l; tz /= l; const c = put(tx, tz, 1 / Math.max(.7, tx * ax + tz * az)); link(c); b = c; }
    }
  };
  for (const r of raw) {
    const g = r.g, n = g.length / 2, P = [], J = [], V = []; let v = 0;
    // resample near junctions so the shader knows how far the crossing is
    const jd = []; for (let i = 0; i < n; i++)jd.push(r.pr >= 4 && isJ(g[2 * i], g[2 * i + 1]) ? 0 : JR);
    const cum = [0]; for (let i = 1; i < n; i++)cum.push(cum[i - 1] + Math.hypot(g[2 * i] - g[2 * i - 2], g[2 * i + 1] - g[2 * i - 1]) * S);
    const js = cum.filter((_, i) => jd[i] === 0), near = s => { let d = JR; for (const q of js) d = Math.min(d, Math.abs(q - s)); return d; };
    for (let i = 0; i < n; i++) {
      if (i) { const a = cum[i - 1], b = cum[i], cuts = []; for (const q of js) for (const c of [q - JR, q + JR]) if (c > a + .3 && c < b - .3) cuts.push(c); for (let q = 1; q < js.length; q++) { const c = (js[q] + js[q - 1]) / 2; if (js[q] - js[q - 1] < 2 * JR && c > a + .3 && c < b - .3) cuts.push(c); } cuts.sort((x, y) => x - y); for (const c of cuts) { const t = (c - a) / (b - a); P.push((g[2 * i - 2] + (g[2 * i] - g[2 * i - 2]) * t) * S, (g[2 * i - 1] + (g[2 * i + 1] - g[2 * i - 1]) * t) * S); J.push(near(c)); V.push(c); } }
      P.push(g[2 * i] * S, g[2 * i + 1] * S); J.push(js.length ? near(cum[i]) : JR); V.push(cum[i]);
    }
    v = cum[n - 1];
    if (r.sw) { disc(K, P[0], P[1], r.hw + r.sw, 0); disc(K, P[P.length - 2], P[P.length - 1], r.hw + r.sw, 0); ribbon(K, P, J, V, r.hw + r.sw, r.sw); }
    if (r.kind !== 5 && r.kind !== 6) { disc(R, P[0], P[1], r.hw, r.kind === 4 || r.kind === 7 ? r.kind : 0); disc(R, P[P.length - 2], P[P.length - 1], r.hw, r.kind === 4 || r.kind === 7 ? r.kind : 0); }
    ribbon(R, P, J, V, r.hw, r.kind);
    if (r.drv) lines.push({ g: new Float32Array(g), hw: r.hw, ow: r.ow, pr: r.pr, sp: r.sp, cl: r.cl, sw: r.sw, len: v });
    r.P = P; r.V = V; r.len = v;
  }
  /* ---------- masks ---------- */
  const MS = 2048, ms = MS / 4096, mask = new Uint8Array(MS * MS);
  const cv = typeof OffscreenCanvas === 'undefined' ? Object.assign(document.createElement('canvas'), { width: MS, height: MS }) : new OffscreenCanvas(MS, MS), c = cv.getContext('2d', { willReadFrequently: true }); c.lineCap = c.lineJoin = 'round';
  const pth = g => { for (const r of g) { for (let i = 0; i < r.length; i += 2) i ? c.lineTo(r[i] * ms, r[i + 1] * ms) : c.moveTo(r[0] * ms, r[1] * ms); } };
  const take = bit => { const d = c.getImageData(0, 0, MS, MS).data; for (let i = 0, j = 3; i < mask.length; i++, j += 4)if (d[j] > 127) mask[i] |= bit; c.clearRect(0, 0, MS, MS); };
  const bl = get('building').filter(f => f.t === 3 && !f.p.hide_3d && !(f.p.render_min_height > 4));
  c.beginPath(); for (const f of bl) if (!excluded(f.g[0])) { for (const r of f.g) if (r.length > 5) { pth([r]); c.closePath(); } } c.fill('evenodd'); take(1);
  for (const r of raw) if (r.pr >= 3) { c.lineWidth = Math.max(1, r.hw * 2 / S * ms); c.beginPath(); pth([r.g]); c.stroke(); } take(2);
  c.beginPath(); for (const f of get('water')) if (f.t === 3) pth(f.g); c.fill('evenodd'); take(4);
  for (const r of raw) if (r.pr >= 3 || r.kind === 4 || r.kind === 5) { c.lineWidth = Math.max(1, (r.hw * 2 + 1.2) / S * ms); c.beginPath(); pth([r.g]); c.stroke(); } take(8);
  for (const f of get('landcover')) if (f.t === 3 && f.p.class === 'wood') { c.beginPath(); pth(f.g); c.fill('evenodd'); } take(16);
  for (const f of [...get('landcover'), ...get('landuse')]) if (f.t === 3 && (f.p.class === 'grass' && f.p.subclass !== 'pitch' || f.p.class === 'cemetery')) { c.beginPath(); pth(f.g); c.fill('evenodd'); } take(32);
  const at = (x, z) => { const i = x / S * ms | 0, j = z / S * ms | 0; return i < 0 || j < 0 || i >= MS || j >= MS ? 255 : mask[j * MS + i]; };
  function excluded(r) { const x = r[0] * S, z = r[1] * S; for (const q of m.excl) if (Math.hypot(x - q[0], z - q[1]) < q[2]) return true; return false; }
  const exP = (x, z) => { for (const q of m.excl) if (Math.hypot(x - q[0], z - q[1]) < q[2]) return true; return false; };
  /* ---------- street furniture ---------- */
  let seed = 0;
  for (const r of raw) {
    seed++; if (r.pr < 3 || r.br || r.cl === 'aero') continue; const P = r.P;
    const tr = r.pr >= 4 && r.pr <= 8 && h2(seed, m.tx) < .72, lp = r.pr >= 4, pk = r.pr === 4 && h2(seed, m.ty + 7) < .65; if (!tr && !lp && !pk) continue;
    let nt = 9, nl = 12, np = 22, sd = 1;
    for (let i = 1; i < P.length / 2; i++) {
      const x0 = P[2 * i - 2], z0 = P[2 * i - 1], dx = P[2 * i] - x0, dz = P[2 * i + 1] - z0, l = Math.hypot(dx, dz); if (l < .1) continue; const ux = dx / l, uz = dz / l, a = r.V[i - 1];
      const spot = (s, o) => [x0 + ux * (s - a) - uz * o, z0 + uz * (s - a) + ux * o];
      if (tr) while (nt < a + l) { for (const q of [-1, 1]) { const [x, z] = spot(nt, q * (r.hw + (r.sw ? 1.7 : 4))), w = at(x, z); if (!(w & 15) && h2(x * 9 | 0, z * 9 | 0) < .8 && !exP(x, z)) trees.push(x, z, .75 + h2(x * 5 | 0, z * 7 | 0) * .6, h2(z | 0, x | 0) * 6.28); } nt += 11 + h2(seed, nt | 0) * 7; }
      if (lp) while (nl < a + l) { const [x, z] = spot(nl, sd * (r.hw + .7)), w = at(x, z); if (!(w & 7)) lamps.push(x, z, Math.atan2(uz * -sd, ux * -sd) + Math.PI / 2 * 0, sd * -uz, sd * ux); sd = -sd; nl += 30; }
      if (pk) while (np < a + l) { const q = h2(seed, np | 0) < .5 ? 1 : -1, [x, z] = spot(np, q * (r.hw + .15)), w = at(x, z); if (!(w & 5) && h2(np | 0, seed) < .5 && np > 16 && np < r.len - 16) parked.push(x, z, Math.atan2(ux, -uz) + (q > 0 ? 0 : Math.PI), h2(x | 0, z | 0)); np += 6.4; }
    }
  }
  const TM = 4096 * S;
  for (let i = 0, n = 0; i < 9000 && n < 2600; i++) { const x = h2(i, m.tx) * TM, z = h2(i + 77, m.ty) * TM, w = at(x, z); if (!(w & 15) && (w & 16 || (w & 32 && i % 4 === 0))) { trees.push(x, z, .9 + h2(i, 3) * .8, i); n++; } }
  // signals: one post per approach of a big crossing
  const doneJ = [];
  for (const r of raw) if (r.pr >= 5 && r.pr <= 7) for (let i = 0; i < r.g.length; i += 2) {
    const gx = r.g[i], gy = r.g[i + 1], d = deg.get(key(gx, gy)); if (!d || d.major < 3 || d.n < 4) continue; const x = gx * S, z = gy * S; if (x < 0 || z < 0 || x > TM || z > TM) continue;
    let base = doneJ.find(q => Math.hypot(q[0] - x, q[1] - z) < 24); if (!base) doneJ.push(base = [x, z]);
    for (const o of [-2, 2]) { const j = i + o; if (j < 0 || j >= r.g.length || (r.ow && o > 0)) continue; let ux = gx - r.g[j], uz = gy - r.g[j + 1]; const l = Math.hypot(ux, uz) || 1; ux /= l; uz /= l; const s = m.left ? -1 : 1, off = 11, sx = x - ux * off - uz * s * (r.hw + .8), sz = z - uz * off + ux * s * (r.hw + .8); signals.push(sx, sz, ux, uz, base[0], base[1], r.hw); }
  }
  /* ---------- buildings, in 4 x 4 cells ---------- */
  let balc = 0; const cells = Array.from({ length: 16 }, () => ({ p: [], n: [], w: [], c: [], i: [] }));
  const blds = get('building'); let bi = 0;
  for (const f of blds) {
    bi++; if (f.t !== 3 || f.p.hide_3d) continue;
    for (const q of polys(f.g)) {
      const r = q[0]; let cx = 0, cz = 0, n = r.length / 2; for (let i = 0; i < r.length; i += 2) { cx += r[i]; cz += r[i + 1]; } cx /= n; cz /= n;
      if (cx < 0 || cz < 0 || cx >= 4096 || cz >= 4096 || excluded(r)) continue;
      const A = Math.abs(area(r)) * S * S; if (A < 6) continue;
      const rnd = h2(cx * 3 | 0, cz * 3 | 0), rn2 = h2(cz * 5 | 0, cx | 0); let h = f.p.render_height || 5; const y0 = Math.min(f.p.render_min_height || 0, h - 1);
      if (h === 5) h = A < 40 ? 3 : A < 260 ? 5.5 + rnd * 4 : 6 + rnd * 7;
      for (const ring of q) { mBld.push(ring); mH.push(Math.min(255, h)); }
      const pal = h > 38 ? GLASS : PAL; let col = pal[rn2 * pal.length | 0]; const hx = /^#([0-9a-f]{6})$/i.exec(f.p.colour || ''); if (hx) { const v = parseInt(hx[1], 16); col = [v >> 16, v >> 8 & 255, v & 255]; }
      const o = cells[(cz / 1024 | 0) * 4 + (cx / 1024 | 0)], sd = rnd * 255 | 0;
      const vert = (x, y, z, nx, ny, nz, u, l) => { o.p.push(x, y, z); o.n.push(nx * 127, ny * 127, nz * 127, 0); o.w.push(u, y, l, h); o.c.push(col[0], col[1], col[2], sd); return o.p.length / 3 - 1; };
      // simplify the closing vertex
      const pts = r.slice(); if (pts[0] === pts[pts.length - 2] && pts[1] === pts[pts.length - 1]) pts.length -= 2;
      let gable = pts.length === 8 && h < 14 && A < 420 && y0 === 0 && A > 30 && rn2 < .85; const pt = i => [pts[(i % 4) * 2] * S, pts[(i % 4) * 2 + 1] * S];
      const solid = (x, z, tx, tz, w, d, ya, yb) => { const nx = tz, nz = -tx, c4 = [[x, z], [x + tx * w, z + tz * w], [x + tx * w + nx * d, z + tz * w + nz * d], [x + nx * d, z + nz * d]], f = (p, q2, n1, n2) => { const a = vert(p[0], ya, p[1], n1, 0, n2, 0, .2), b2 = vert(q2[0], ya, q2[1], n1, 0, n2, 0, .2), c3 = vert(q2[0], yb, q2[1], n1, 0, n2, 0, .2), d2 = vert(p[0], yb, p[1], n1, 0, n2, 0, .2); o.i.push(a, b2, c3, a, c3, d2); }; f(c4[3], c4[2], nx, nz); f(c4[0], c4[3], -tx, -tz); f(c4[2], c4[1], tx, tz); for (const [y, s] of [[yb, 1], [ya, -1]]) { const v = c4.map(p => vert(p[0], y, p[1], 0, s, 0, 0, .2)); o.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); } };
      const flats = h > 8 && h <= 38 && rnd < .5 && A > 90;
      let e = h; const wall = (ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz); if (l < .05) return; const nx = dz / l, nz = -dx / l; const a = vert(ax, y0, az, nx, 0, nz, 0, l), b = vert(bx, y0, bz, nx, 0, nz, l, l), c1 = vert(bx, e, bz, nx, 0, nz, l, l), d = vert(ax, e, az, nx, 0, nz, 0, l); o.i.push(a, c1, b, a, d, c1);
        if (flats && l > 9 && balc < 1700) { const s2 = sd / 255, nw = Math.max(1, Math.floor(l / (2.4 + s2 * 1.2))), cw = l / nw, tx = dx / l, tz = dz / l, top = Math.floor((h - .7) / 3.15); for (let i = 1; i < nw - 1; i++) { if (h2(i * 7 + (rnd * 999 | 0), ax * 3 | 0) > .34) continue; for (let f = 1; f < top; f++) { const y = .35 + f * 3.15 + .02, x0 = ax + tx * cw * (i + .06), z0 = az + tz * cw * (i + .06), w = cw * .88; solid(x0, z0, tx, tz, w, 1.15, y - .14, y); solid(x0 + tz * 1.09, z0 - tx * 1.09, tx, tz, w, .06, y, y + (rn2 < .5 ? 1 : .55)); balc++; } } } };
      if (gable) e = h * .72;
      q.forEach((ring) => { const s = 1; for (let i = 0; i + 3 < ring.length; i += 2) wall(ring[i] * S, ring[i + 1] * S, ring[i + 2] * S, ring[i + 3] * S); const k = ring.length; if (ring[0] !== ring[k - 2] || ring[1] !== ring[k - 1]) wall(ring[k - 2] * S, ring[k - 1] * S, ring[0] * S, ring[1] * S); });
      if (gable) {
        let a = pt(0), b = pt(1), c1 = pt(2), d = pt(3); if (Math.hypot(b[0] - a[0], b[1] - a[1]) < Math.hypot(c1[0] - b[0], c1[1] - b[1])) [a, b, c1, d] = [b, c1, d, a];
        const m1 = [(b[0] + c1[0]) / 2, (b[1] + c1[1]) / 2], m0 = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2], t = h * 1.08;
        const slope = (p1, p2, r2, r1) => { const ux = p2[0] - p1[0], uz = p2[1] - p1[1], l = Math.hypot(ux, uz) || 1, w = Math.hypot(r1[0] - p1[0], r1[1] - p1[1]) || 1, k = Math.hypot(w, t - e), nx = uz / l * (t - e) / k, nz = -ux / l * (t - e) / k, ny = w / k; const i0 = vert(p1[0], e, p1[1], nx, ny, nz, 0, -1), i1 = vert(p2[0], e, p2[1], nx, ny, nz, l, -1), i2 = vert(r2[0], t, r2[1], nx, ny, nz, l, -1), i3 = vert(r1[0], t, r1[1], nx, ny, nz, 0, -1); o.i.push(i0, i2, i1, i0, i3, i2); };
        slope(a, b, m1, m0); slope(c1, d, m0, m1);
        const tri = (p1, p2, mm) => { const ux = p2[0] - p1[0], uz = p2[1] - p1[1], l = Math.hypot(ux, uz) || 1, nx = uz / l, nz = -ux / l; o.i.push(vert(p1[0], e, p1[1], nx, 0, nz, 0, .2), vert(mm[0], t, mm[1], nx, 0, nz, 0, .2), vert(p2[0], e, p2[1], nx, 0, nz, 0, .2)); }; tri(b, c1, m1); tri(d, a, m0);
      } else {
        const c2 = [], holes = []; q.forEach((rr, j) => { if (j) holes.push(c2.length / 2); for (const v of rr) c2.push(v * S); }); const ix = earcut(c2, holes), b = o.p.length / 3; for (let i = 0; i < c2.length; i += 2)vert(c2[i], h, c2[i + 1], 0, 1, 0, 0, 0); for (const t of ix) o.i.push(t + b);
        if (A > 130 && y0 === 0 && h > 7 && pts.length < 40) { const p = pt(0), q2 = [pts[2] * S, pts[3] * S], l = Math.hypot(q2[0] - p[0], q2[1] - p[1]) || 1, tx = (q2[0] - p[0]) / l, tz = (q2[1] - p[1]) / l, X = cx * S, Z = cz * S; solid(X - tx * 2, Z - tz * 2, tx, tz, 3.6, 2.6, h, h + 2.3); if (A > 300) { solid(X + tx * 4, Z + tz * 4, tx, tz, 1.8, 1.2, h, h + 1.1); solid(X - tx * 6, Z - tz * 6, tx, tz, 1.2, 1.2, h, h + .9); } }
        if (y0 === 0 && h > 6) for (let i = 0; i + 1 < pts.length; i += 2) { const j = (i + 2) % pts.length, ax = pts[i] * S, az = pts[i + 1] * S, bx = pts[j] * S, bz = pts[j + 1] * S, l = Math.hypot(bx - ax, bz - az); if (l > 1.5) solid(ax, az, (bx - ax) / l, (bz - az) / l, l, .16, h - .02, h + .42); }
      }
    }
  }
  const names = []; for (const f of get('transportation_name')) if (f.t === 2) { const nm = f.p['name:latin'] || f.p.name || f.p.ref; if (nm) for (const g of f.g) names.push({ g: new Float32Array(g), n: nm }); }
  const HS = 1024, hs = HS / 4096, hc = typeof OffscreenCanvas === 'undefined' ? Object.assign(document.createElement('canvas'), { width: HS, height: HS }) : new OffscreenCanvas(HS, HS), hx = hc.getContext('2d', { willReadFrequently: true }), hm = new Uint8Array(HS * HS); mBld.forEach((r, i) => { if (area(r) < 0) return; hx.fillStyle = `rgb(${Math.min(255, Math.max(1, Math.round(mH[i] / 2)))},0,0)`; hx.beginPath(); for (let j = 0; j < r.length; j += 2) j ? hx.lineTo(r[j] * hs, r[j + 1] * hs) : hx.moveTo(r[0] * hs, r[1] * hs); hx.fill(); }); { const d = hx.getImageData(0, 0, HS, HS).data; for (let i = 0; i < hm.length; i++) if (d[4 * i + 3] > 90) hm[i] = d[4 * i]; }
  const poi = []; for (const f of get('poi')) if (f.t === 1 && f.g[0]) { const n = f.p['name:latin'] || f.p.name; if (n && (f.p.rank || 99) < 60) poi.push({ x: f.g[0][0] * S, z: f.g[0][1] * S, n, c: f.p.class || '', r: f.p.rank || 50 }); } poi.sort((a, b) => a.r - b.r); if (poi.length > 260) poi.length = 260;
  const F = a => new Float32Array(a), U = a => new Uint32Array(a);
  const o = {
    ground: { p: F(G.p), k: F(G.k), i: U(G.i) }, water: { p: F(W.p), i: U(W.i) }, road: { p: F(R.p), a: F(R.a), k: F(R.k), i: U(R.i) }, walk: { p: F(K.p), a: F(K.a), k: F(K.k), i: U(K.i) },
    cells: cells.map(c => c.i.length ? { p: F(c.p), n: new Int8Array(c.n), w: F(c.w), c: new Uint8Array(c.c), i: U(c.i) } : null), trees: F(trees), lamps: F(lamps), parked: F(parked), signals: F(signals), lines, names, mask, hm, poi, map: { g: pack(mGreen), w: pack(mWater), b: pack(mBld), h: new Uint8Array(mH) }
  };
  const tr = [mask.buffer, hm.buffer]; for (const k of ['ground', 'water', 'road', 'walk']) for (const q in o[k]) tr.push(o[k][q].buffer); for (const c of o.cells) if (c) for (const q in c) tr.push(c[q].buffer); for (const k of ['trees', 'lamps', 'parked', 'signals']) tr.push(o[k].buffer); for (const l of lines) tr.push(l.g.buffer); for (const l of names) tr.push(l.g.buffer);
  return { o, tr };
}

return build;
}
