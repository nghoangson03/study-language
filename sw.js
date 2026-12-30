/* ===== sw.js · học khi mất mạng =====
   Trang chủ: hỏi mạng trước, mất mạng hoặc quá 4 giây thì mở bản đã giữ, nên không bị kẹt ở bản cũ.
   File có ?v=: nội dung không đổi theo địa chỉ, có sẵn thì dùng luôn. File khác: hỏi mạng trước.
   Bản mới chỉ thay bản đang giữ khi mọi file chính của nó đã tải đủ. Phông, ảnh, đề và bài đọc giữ thêm sau đó, thiếu cũng không sao.
   Tiếng (audio/): bài nào đã nghe thì giữ cả tệp trong kho riêng, lần sau mất mạng vẫn nghe được. */
const C='hn-2',A='hn-tieng',HOME=new URL('./',self.location).href;
const EXTRA=['manifest.webmanifest','img/icon-192.png'];

async function fill(res){
  const html=await res.clone().text(),c=await caches.open(C),abs=x=>new URL(x,HOME).href;
  const own=[...html.matchAll(/(?:src|href)="((?:css|js|data)\/[^"]+)"/g)].map(m=>abs(m[1]));
  if(!own.length)return;
  await Promise.all(own.map(async u=>{if(await c.match(u))return;const r=await fetch(u);if(!r.ok)throw new Error(u);await c.put(u,r)}));
  await c.put(HOME,res);
  /* tải thêm: phông chữ Latin (phông Trung, Nhật, Hàn khi mở mới giữ), các tệp dữ liệu tải khi cần */
  const font=[...html.matchAll(/url\((fonts\/[^)]+)\)/g)].map(m=>abs(m[1])),ver=(html.match(/window\.VER=(\{.*?\})/)||[])[1];
  let lazy=[];try{lazy=Object.entries(JSON.parse(ver)).map(([p,v])=>abs(p+'?v='+v))}catch(e){}
  const keepAll=new Set([...own,...font,...lazy]);
  for(const k of await c.keys())if(k.url.startsWith(HOME)&&k.url.includes('?v=')&&!keepAll.has(k.url))await c.delete(k);
  const more=[...font.filter(u=>!/(han|nhat|kyo|hanquoc|gowun)\.woff2/.test(u)),...lazy,...EXTRA.map(abs)];
  for(const u of more)if(!await c.match(u))try{const r=await fetch(u);if(r.ok)await c.put(u,r)}catch(e){}}

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(fetch(HOME,{cache:'no-cache'}).then(r=>r.ok?fill(r):0))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hn-')&&k!==C&&k!==A).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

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
/* ảnh: có sẵn thì hiện luôn, đồng thời lấy bản mới cho lần sau */
async function pic(e){const c=await caches.open(C),old=await c.match(e.request.url),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request.url,r.clone()).catch(()=>{});return r});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));return old}
/* tiếng: trình duyệt xin từng khúc. Đã giữ cả tệp thì tự cắt khúc trả lại, chưa có thì lấy từ mạng rồi tải cả tệp về giữ ở phía sau */
const busy=new Set();
async function sound(e){const u=e.request.url,c=await caches.open(A),old=await c.match(u);
  if(old){const b=await old.arrayBuffer(),n=b.byteLength,m=/bytes=(\d*)-(\d*)/.exec(e.request.headers.get('range')||'');
    if(!m)return new Response(b,{headers:{'Content-Type':'audio/mpeg','Content-Length':n,'Accept-Ranges':'bytes'}});
    const s=m[1]?+m[1]:Math.max(0,n-+m[2]),t=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
    if(s>=n)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+n}});
    return new Response(b.slice(s,t+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Length':t-s+1,'Content-Range':'bytes '+s+'-'+t+'/'+n,'Accept-Ranges':'bytes'}})}
  if(!busy.has(u)){busy.add(u);e.waitUntil(fetch(u).then(async r=>{if(r.status!==200)return;await c.put(u,r);
    const p=u.split('?')[0];for(const k of await c.keys())if(k.url!==u&&k.url.split('?')[0]===p)await c.delete(k)}).catch(()=>{}).finally(()=>busy.delete(u)))}
  return fetch(e.request)}

self.addEventListener('fetch',e=>{
  const r=e.request,u=r.url;if(r.method!=='GET')return;
  if(r.mode==='navigate'){const p=new URL(u);if(p.origin+p.pathname===HOME||p.origin+p.pathname===HOME+'index.html')e.respondWith(home(e));return}
  if(!u.startsWith(HOME))return;
  if(u.startsWith(HOME+'audio/'))return e.respondWith(sound(e));
  if(r.headers.has('range'))return;
  if(u.startsWith(HOME+'img/'))return e.respondWith(pic(e));
  e.respondWith(u.includes('?v=')?keep(r):fresh(r))});
