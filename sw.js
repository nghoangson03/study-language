/* ===== sw.js · học khi mất mạng =====
   Trang chủ: hỏi mạng trước, mất mạng hoặc quá 4 giây thì mở bản đã giữ, nên không bị kẹt ở bản cũ.
   File có ?v=: nội dung không đổi theo địa chỉ, có sẵn thì dùng luôn. File khác: hỏi mạng trước.
   Bản mới chỉ thay bản đang giữ khi mọi file của nó đã tải đủ. */
const C='hn-1',HOME=new URL('./',self.location).href;
const EXTRA=['data/hanzi-strokes.js','data/kana-strokes.js','manifest.webmanifest','img/icon-192.png'];
const isFont=u=>/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u);

async function fill(res){
  const html=await res.clone().text(),c=await caches.open(C);
  const own=[...html.matchAll(/(?:src|href)="((?:css|js|data)\/[^"]+)"/g)].map(m=>new URL(m[1],HOME).href);
  if(!own.length)return;
  await Promise.all(own.map(async u=>{if(await c.match(u))return;const r=await fetch(u);if(!r.ok)throw new Error(u);await c.put(u,r)}));
  await c.put(HOME,res);
  /* bỏ file của các bản cũ */
  for(const k of await c.keys())if(k.url.startsWith(HOME)&&k.url.includes('?v=')&&!own.includes(k.url))await c.delete(k);
  await Promise.all(EXTRA.map(async x=>{const u=new URL(x,HOME).href;if(!await c.match(u))try{const r=await fetch(u);if(r.ok)await c.put(u,r)}catch(e){}}))}

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(fetch(HOME,{cache:'no-cache'}).then(r=>r.ok?fill(r):0))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hn-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

async function home(e){
  const c=await caches.open(C),old=await c.match(HOME);
  const net=fetch(HOME,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(fill(r.clone()).catch(()=>{}));return r});
  if(!old)return net;
  const slow=new Promise(ok=>setTimeout(()=>ok(old),4000));
  return Promise.race([net.then(r=>r.ok?r:old,()=>old),slow])}
async function keep(req){const c=await caches.open(C),old=await c.match(req.url);if(old)return old;
  const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(req.url,r.clone()).catch(()=>{});return r}
async function fresh(req){const c=await caches.open(C);
  try{const r=await fetch(req);if(r.ok)c.put(req.url,r.clone()).catch(()=>{});return r}catch(err){const old=await c.match(req.url);if(old)return old;throw err}}

self.addEventListener('fetch',e=>{
  const r=e.request,u=r.url;if(r.method!=='GET'||r.headers.has('range'))return;
  if(r.mode==='navigate'){const p=new URL(u);if(p.origin+p.pathname===HOME||p.origin+p.pathname===HOME+'index.html')e.respondWith(home(e));return}
  if(isFont(u))return e.respondWith(keep(r));
  if(!u.startsWith(HOME))return;
  e.respondWith(u.includes('?v=')?keep(r):fresh(r))});
