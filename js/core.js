/* ===== core.js · công cụ dùng chung: lưu trữ, biểu tượng, điều hướng, giọng đọc tiếng Anh, thông báo =====
   Nạp đầu tiên. Các file khác dùng: $, $$, LS, store, esc, norm, icon, beep, toast, ask, Say, LANGS, NAV, Nav. */

/* ---------- chọn phần tử, lưu trữ ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* store: khoá nguyên văn · LS: khoá có tiền tố i7_ (định dạng cũ, không đổi để giữ tiến độ đã lưu) */
const store={
  get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const LS={get:(k,d)=>store.get('i7_'+k,d)??d,set:(k,v)=>store.set('i7_'+k,v)};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* bỏ dấu để tìm kiếm: "ngữ pháp" → "ngu phap" */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
/* chuỗi HTML → chữ thường */
const textOf=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content.textContent.replace(/\s+/g,' ').trim()};
const icon=(n,c)=>'<svg class="i'+(c?' '+c:'')+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

function beep(n=2){try{const a=new (window.AudioContext||window.webkitAudioContext)();
  for(let i=0;i<n;i++){const o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);
  o.frequency.value=880;g.gain.value=.12;o.start(a.currentTime+i*.35);o.stop(a.currentTime+i*.35+.22);}}catch(e){}}

/* ---------- thông báo nhỏ + hộp xác nhận (thay cho confirm()) ---------- */
let toastT=0;
/* mở dạng popover để luôn nổi trên hộp thoại đang mở (cài đặt, trò chơi) */
/* undo: hàm lấy lại thứ vừa xoá; có thì thông báo kèm nút Hoàn tác và ở lại lâu hơn */
function toast(msg,undo){const t=$('#toast');t.textContent=msg;t.classList.toggle('act',!!undo);clearTimeout(toastT);
  const hide=()=>{t.classList.remove('show');toastT=setTimeout(()=>{try{t.hidePopover()}catch(e){}},260)};
  if(undo){const b=document.createElement('button');b.type='button';b.textContent='Hoàn tác';b.onclick=()=>{clearTimeout(toastT);undo();hide()};t.appendChild(b)}
  try{if(t.matches(':popover-open'))t.hidePopover();t.showPopover()}catch(e){}
  requestAnimationFrame(()=>t.classList.add('show'));
  toastT=setTimeout(hide,undo?7000:2800)}
window.toast=toast;
/* ask({title,text,yes,danger}) → Promise<boolean> */
function ask(o){return new Promise(res=>{
  const d=document.createElement('dialog');d.className='ask';
  d.innerHTML='<form method="dialog"><h2>'+o.title+'</h2>'+(o.text?'<p>'+o.text+'</p>':'')+
    '<div class="row end"><button class="btn gh" value="">Thôi</button><button class="btn'+(o.danger?' danger':'')+'" value="1">'+o.yes+'</button></div></form>';
  document.body.appendChild(d);
  d.addEventListener('close',()=>{const ok=d.returnValue==='1';d.remove();res(ok)});
  d.addEventListener('click',e=>{if(e.target===d)d.close('')});
  d.showModal()})}

/* ---------- đọc tiếng Anh ---------- */
const Say=(()=>{
  const S=window.speechSynthesis||null;let run=0;
  const voices=()=>{try{return S.getVoices().filter(v=>/^en[-_]/i.test(v.lang))}catch(e){return[]}};
  const GOOD=/Google|Natural|Online|Aria|Jenny|Samantha/i;
  function main(){const v=voices(),want=LS.get('envoice','');
    return v.find(x=>x.name===want)||v.find(x=>/en[-_]US/i.test(x.lang)&&GOOD.test(x.name))||v.find(x=>/en[-_](US|GB)/i.test(x.lang))||v[0]||null}
  const rate=()=>LS.get('enrate',.92);
  function stop(){run++;$$('.speaking').forEach(b=>b.classList.remove('speaking'));if(S)try{S.cancel()}catch(e){}}
  /* đọc lần lượt nhiều lượt lời: [{t:'câu', who:0|1}] · who khác nhau thì đổi giọng (hoặc đổi cao độ nếu máy chỉ có 1 giọng) */
  async function lines(list,btn,o={}){
    if(!S){toast('Trình duyệt này không đọc được tiếng. Hãy dùng Chrome hoặc Edge.');return}
    const wasOn=btn&&btn.classList.contains('speaking');const busy=S.speaking||S.pending;stop();if(wasOn)return; /* bấm lần nữa = dừng */
    const me=run,a=main(),b=voices().find(v=>a&&v.name!==a.name&&/en[-_](US|GB)/i.test(v.lang)&&GOOD.test(v.name));
    if(btn)btn.classList.add('speaking');
    if(busy)await new Promise(r=>setTimeout(r,90)); /* đọc ngay sau cancel() hay bị nuốt mất tiếng */
    for(const l of list){if(me!==run)return;
      await new Promise(res=>{const u=new SpeechSynthesisUtterance(l.t);const v=l.who&&b?b:a;if(v)u.voice=v;u.lang=v?v.lang:'en-US';
        u.rate=o.rate||rate();if(l.who&&!b)u.pitch=1.35;let done=false;const fin=()=>{if(!done){done=true;res()}};
        u.onend=fin;u.onerror=fin;setTimeout(fin,Math.max(3000,l.t.length*130));window.__u=u; /* giữ tham chiếu: Chrome có thể xoá câu đang đọc */
        try{S.resume()}catch(e){}S.speak(u)})}
    if(me===run&&btn)btn.classList.remove('speaking')}
  const say=(t,btn,o)=>lines([{t:String(t),who:0}],btn,o);
  if(S)try{S.getVoices();S.addEventListener('voiceschanged',()=>document.dispatchEvent(new Event('voices')))}catch(e){}
  return{say,lines,stop,voices,main,ok:!!S}})();
/* nút loa cho một câu tiếng Anh */
const sayBtn=(t,label)=>Say.ok?'<button type="button" class="say" data-en="'+esc(t)+'" aria-label="Nghe: '+esc(label||t)+'">'+icon('volume')+'</button>':'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-en]');if(b){e.preventDefault();e.stopPropagation();Say.say(b.dataset.en,b)}},true);

/* ---------- 4 thứ tiếng và cây mục lục ----------
   Mỗi mục: [mã, biểu tượng, tên, mô tả ngắn] · mã 'game' mở trò chơi, 'hub' là trang chính của thứ tiếng đó */
const LANGS={
  en:{n:'Tiếng Anh',s:'Anh',g:'Aa',goal:'IELTS 7.0 trở lên'},
  zh:{n:'Tiếng Trung',s:'Trung',g:'中',goal:'HSK 2, giao tiếp công việc',attr:'zv',root:'zh-main',plan:'zh'},
  jp:{n:'Tiếng Nhật',s:'Nhật',g:'あ',goal:'JLPT N4, công việc IT',attr:'jv',root:'jp-main',plan:'jp'},
  ko:{n:'Tiếng Hàn',s:'Hàn',g:'한',goal:'TOPIK I, công việc',attr:'kv',root:'ko-main',plan:'ko'}};
const NAV={
en:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['home','target','Mục tiêu & tính band','Hiểu đúng 7.0, bảng quy đổi điểm, máy tính band'],
  ['plan','route','Lộ trình 24 tuần','120 việc, bấm là mở đúng bài'],['daily','clock','Nhịp học mỗi ngày','Chia 120 phút hoặc 60 phút thế nào']]],
 ['Kỹ năng thi',[['lis','headphones','Listening','Cấu trúc đề, bẫy đổi ý, chính tả'],['rea','book','Reading','True/False/Not Given, headings, chia giờ'],
  ['wt1','chart','Writing Task 1','Mô tả biểu đồ, bộ xương 4 đoạn'],['wt2','pen','Writing Task 2','5 dạng đề, bài mẫu, vở viết có đồng hồ'],
  ['spk','mic','Speaking','Câu hỏi 3 phần, cue card, máy ghi âm'],['pro','volume','Phát âm','Âm cuối, phụ âm kép, nhịp câu']]],
 ['Ngữ pháp & từ vựng',[['ngp','abc','Ngữ pháp A–Z','39 bài từ gốc, mỗi bài 6 câu kiểm tra'],['gra','spell','Ngữ pháp cho band 7','4 lỗi mất điểm, 5 cấu trúc nên dùng'],
  ['voc','library','Từ vựng & collocation','Cụm từ theo chủ đề, kho paraphrase']]],
 ['Luyện tập',[['drill','clipboard','Phòng bài tập','17 bộ câu hỏi có giải thích'],['flash','layers','Thẻ nhớ','Cụm từ theo chủ đề, có giọng đọc'],
  ['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]],
 ['Theo dõi',[['track','trend','Điểm thi thử & sổ lỗi','Biểu đồ band, thống kê loại lỗi'],['tools','timer','Đồng hồ & công cụ','Đếm giờ thi, checklist ngày thi'],
  ['res','bookmark','Tài nguyên','Đề thử, sách, nguồn nghe đọc']]]],
zh:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['tongquan','target','Cần học những gì','Các kỹ năng, cấp HSK, tài liệu nên có'],['lotrinh','route','Lộ trình 12 tuần','Bấm là mở đúng bài']]],
 ['Nền tảng',[['phatam','volume','Phát âm & pinyin','4 thanh, thanh mẫu, vận mẫu, biến điệu'],['chuhan','brush','Chữ Hán & bộ thủ','Xem thứ tự nét, tập tô, bộ thủ']]],
 ['Kiến thức',[['tuvung','library','Từ vựng HSK','HSK 1–2, công việc, xuất nhập khẩu'],['nguphap','abc','Ngữ pháp','Mỗi điểm có ví dụ nghe được và bài tập'],['hoithoai','chat','Hội thoại','Nghe cả bài, nói nhại theo']]],
 ['Luyện tập',[['luyentap','clipboard','Luyện tập','Nghe, chọn nghĩa, thanh điệu, xếp câu'],['the','layers','Thẻ nhớ','Theo bộ, mỗi nhóm 25 thẻ'],['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]]],
jp:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['tongquan','target','Cần học những gì','Các kỹ năng, cấp JLPT, tài liệu nên có'],['lotrinh','route','Lộ trình 12 tuần','Bấm là mở đúng bài']]],
 ['Nền tảng',[['kana','grid','Hiragana & Katakana','Nghe, xem cách viết, tập tô'],['phatam','volume','Phát âm','Nhịp, trường âm, âm ngắt, cao độ'],['kanji','brush','Kanji N5','Hán Việt, On/Kun, thứ tự nét']]],
 ['Kiến thức',[['tuvung','library','Từ vựng','N5, công việc IT, xuất nhập khẩu'],['nguphap','abc','Ngữ pháp','28 điểm N5 có ví dụ và bài tập'],['hoithoai','chat','Hội thoại','8 tình huống, nói nhại theo']]],
 ['Luyện tập',[['luyentap','clipboard','Luyện tập','Kana, kanji, nghe, trợ từ, xếp câu'],['the','layers','Thẻ nhớ','Theo bộ, mỗi nhóm 25 thẻ'],['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]]],
ko:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['tongquan','target','Cần học những gì','Các kỹ năng, cấp TOPIK, tài liệu nên có'],['lotrinh','route','Lộ trình 12 tuần','Bấm là mở đúng bài']]],
 ['Nền tảng',[['hangul','grid','Bảng chữ Hangul','Nghe, tập tô, tự ghép âm tiết'],['phatam','volume','Phát âm & biến âm','3 loại phụ âm, quy tắc nối âm']]],
 ['Kiến thức',[['tuvung','library','Từ vựng','TOPIK I, công việc IT, xuất nhập khẩu'],['nguphap','abc','Ngữ pháp','Mỗi điểm có ví dụ nghe được và bài tập'],['hoithoai','chat','Hội thoại','Nghe cả bài, nói nhại theo']]],
 ['Luyện tập',[['luyentap','clipboard','Luyện tập','Hangul, nghe, tiểu từ, xếp câu'],['the','layers','Thẻ nhớ','Theo bộ, mỗi nhóm 25 thẻ'],['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]]]};

/* dựng mục lục bên trái. Các file sau tìm nút bằng .nb[data-t] / [data-zv] / [data-jv] / [data-kv] */
$('#navlist').innerHTML=Object.keys(NAV).map(l=>'<div class="navset" data-l="'+l+'">'+NAV[l].map(([g,xs])=>
  '<div class="navgrp">'+g+'</div>'+xs.map(([id,ic,name])=>{
    if(id==='game')return '<button type="button" class="nbx" data-game="'+l+'">'+icon(ic)+'<span>'+name+'</span></button>';
    const at=id==='hub'?'data-t="hub" data-hub="'+l+'"':l==='en'?'data-t="'+id+'"':'data-t="'+l+'" data-'+LANGS[l].attr+'="'+id+'"';
    return '<button type="button" class="nb" '+at+'>'+icon(ic)+'<span>'+name+'</span></button>'}).join('')).join('')+'</div>').join('');

/* ---------- điều hướng ----------
   Mở mục = bấm nút .nb tương ứng. Mỗi mục có địa chỉ riêng (#en/lis, #zh/tuvung, #en/ngp/articles…) nên nút Back
   của trình duyệt và điện thoại quay lại đúng mục và đúng chỗ đang đọc. */
const Nav=(()=>{
  let quiet=false,cur='',from='';const subs={};
  const routeOf=b=>b.dataset.hub?b.dataset.hub:b.dataset.zv?'zh/'+b.dataset.zv:b.dataset.jv?'jp/'+b.dataset.jv:b.dataset.kv?'ko/'+b.dataset.kv:'en/'+b.dataset.t;
  function btn(r){const [l,v]=String(r).split('/');if(!LANGS[l]||(v&&!/^[a-z0-9]+$/.test(v)))return null;
    return !v?$('.nb[data-hub="'+l+'"]'):l==='en'?$('.nb[data-t="'+v+'"]:not([data-zv],[data-jv],[data-kv])'):$('.nb[data-'+LANGS[l].attr+'="'+v+'"]')}
  function push(r){cur=r;if(quiet)return;
    try{const h='#'+r;if(location.hash===h)return;history.pushState({y:0},'',h)}catch(e){}}
  const keepY=()=>{if(quiet)return;try{history.replaceState({y:Math.round(scrollY)},'',location.href)}catch(e){}};
  function show(b){
    keepY();from=cur;const r=routeOf(b),l=r.split('/')[0];
    $$('.nb.on').forEach(x=>{x.classList.remove('on');x.removeAttribute('aria-current')});b.classList.add('on');b.setAttribute('aria-current','page');
    $$('main>section.on').forEach(s=>s.classList.remove('on'));
    const t=$('#s-'+b.dataset.t);if(t)t.classList.add('on');
    document.body.dataset.lang=l;document.body.classList.remove('navopen');
    LS.set('tab',b.dataset.t);LS.set('lang',l);if(l==='en'&&!b.dataset.hub)store.set('hn_entab',b.dataset.t);
    push(r);scrollTo({top:0});
    /* báo cho phần khác sau khi mục đã vẽ xong nội dung */
    setTimeout(()=>document.dispatchEvent(new CustomEvent('nav',{detail:{route:cur,lang:l,btn:b}})),0)}
  $$('.nb').forEach(b=>b.onclick=()=>show(b));
  /* mở theo địa chỉ, kể cả mục con */
  function open(r,o={}){const b=btn(r);if(!b)return false;const sub=r.split('/').slice(2).join('/'),v=r.split('/')[1];
    quiet=!!o.quiet;b.click();if(sub&&subs[v]){let x=sub;try{x=decodeURIComponent(sub)}catch(e){}subs[v](x);push(r)}quiet=false;return true}
  /* mục con đang mở (bài ngữ pháp, bộ bài tập): ghi thêm vào địa chỉ */
  function sub(v,s){const r='en/'+v+(s?'/'+encodeURIComponent(s):'');if(r===cur)return;if(!quiet)keepY();push(r)}
  addEventListener('popstate',e=>{const y=(e.state&&e.state.y)||0;open(location.hash.slice(1)||LS.get('lang','en'),{quiet:true});setTimeout(()=>scrollTo(0,y),0)});
  function start(){try{history.scrollRestoration='manual'}catch(e){}
    const h=location.hash.slice(1);if(h&&btn(h)){open(h,{quiet:true});return}
    const t=LS.get('tab','');const l=LS.get('lang',['zh','jp','ko'].includes(t)?t:'en');
    try{history.replaceState({y:0},'','#'+l)}catch(e){}open(l,{quiet:true})}
  const item=r=>{const [l,v]=r.split('/');for(const [,xs] of NAV[l]||[])for(const x of xs)if(x[0]===(v||'hub'))return x;return null};
  return{open,sub,subs,start,btn,routeOf,item,get route(){return cur},/* địa chỉ ngay trước lần bấm này */get from(){return from},get lang(){return cur.split('/')[0]||'en'}}})();

/* lối tắt trong bài: data-go="mục tiếng Anh" · data-ga="bài ngữ pháp" · data-route="địa chỉ bất kỳ" · data-game="thứ tiếng" */
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-go],[data-ga],[data-route],[data-game]');if(!a||(a.dataset.go&&a.closest('#s-zh,#s-jp,#s-ko')))return;e.preventDefault();
  if(a.dataset.game){document.body.classList.remove('navopen');window.gameOpen(a.dataset.game);return}
  if(a.dataset.ga){window.gaOpen(a.dataset.ga);return}
  Nav.open(a.dataset.route||'en/'+a.dataset.go)});

/* cuộn tới một chỗ trong bài rồi nháy sáng chỗ đó */
function reveal(el){
  if(!el)return;for(let p=el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
  requestAnimationFrame(()=>{el.scrollIntoView({block:'start'});el.classList.remove('flash-at');void el.offsetWidth;el.classList.add('flash-at');
    setTimeout(()=>el.classList.remove('flash-at'),2400)})}
/* tìm tiêu đề / mục gập / dòng bảng chứa một đoạn chữ */
function findText(sec,txt,sels=['h1,h2,h3,h4','details>summary','tr','b,strong']){
  const n=txt.toLowerCase();if(!sec)return null;
  for(const s of sels){const el=$$(s,sec).find(e=>e.textContent.replace(/\s+/g,' ').toLowerCase().includes(n));if(el)return el}return null}

/* bảng ≥3 cột: trên điện thoại hiện thành từng thẻ (nhãn cột lấy từ hàng tiêu đề) */
function stackTables(scope){
  $$('table:not(.stk)',scope).forEach(tb=>{
    if(tb.querySelector('[rowspan],[colspan],input,select,textarea')||tb.closest('#s-zh,#s-jp,#s-ko'))return;
    const rows=[...tb.rows];if(rows.length<2)return;
    const hd=rows[0];if(hd.querySelector('td')||!hd.querySelector('th'))return;
    const labels=[...hd.cells].map(c=>c.textContent.trim());if(labels.length<3)return;
    rows.slice(1).forEach(r=>[...r.cells].forEach((c,i)=>{if(labels[i])c.setAttribute('data-l',labels[i]);
      if(i===0&&labels[0]&&c.textContent.trim().length<=3)c.classList.add('k1');
      const sp=document.createElement('span');sp.className='cv';while(c.firstChild)sp.appendChild(c.firstChild);c.appendChild(sp)}));
    rows.forEach(r=>[...r.cells].forEach(c=>{if(c.textContent.trim().length<10)c.classList.add('nw')}));
    hd.classList.add('hd');tb.classList.add('stk')})}
window.uiStack=stackTables;

/* tải dữ liệu nặng khi cần (nét chữ). Dùng thẻ <script> nên mở bằng file:// vẫn chạy */
const loadOnce=(()=>{const m={};return src=>m[src]||(m[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;
  s.onerror=()=>{delete m[src];s.remove();no(new Error('Không tải được '+src))};document.head.appendChild(s)}))})();
window.loadOnce=loadOnce;
