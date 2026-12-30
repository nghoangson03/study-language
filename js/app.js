/* ===== app.js · nối các phần lại: tiêu đề, 4 thứ tiếng, ngăn mục lục, mục lục trong bài, cuối bài. Nạp sau cùng ===== */
(()=>{
const body=document.body;
/* trang có thể đánh dấu "đã học" */
const READ={en:['home','daily','lis','rea','wt1','wt2','spk','pro','gra','vs','vslis','vsrea','vswri','vsspk'],zh:['tongquan','phatam','chuhan','nguphap','hoithoai'],jp:['tongquan','kana','phatam','kanji','nguphap','hoithoai'],ko:['tongquan','hangul','phatam','nguphap','hoithoai']};
const read=r=>!!LS.get('read',{})[r];

/* ---------- mỗi lần đổi mục ---------- */
let route='',lang='en',home='en';
document.addEventListener('nav',e=>{
  ({route,lang,home}=e.detail);const page=route.split('/').slice(0,2).join('/'),hub=!route.includes('/'),it=Nav.item(page);
  body.dataset.page=hub?lang+'/hub':page;
  $$('#rail [data-subj]').forEach(b=>b.setAttribute('aria-current',b.dataset.subj===home));
  $('#tb-menu .pic').dataset.l=hub?'app':home;
  /* tem của bài trên tiêu đề, dấu bưu điện khi đã học */
  const st=!hub&&(/^en\/lib\//.test(route)&&Lib.pic(route.slice(7))||TEM[page.split('/')[1]]),de=document.documentElement;if(st){de.dataset.stamp=st;de.style.setProperty('--stamp','url("'+new URL('img/tem-'+st+'.webp',document.baseURI).href+'")')}else delete de.dataset.stamp;body.classList.toggle('learned',read(page));
  $('#nav-name').textContent=SUBJ[home].n;$('#nav-goal').textContent=SUBJ[home].goal;
  $$('#tabbar button').forEach(b=>{const t=b.dataset.tab;b.setAttribute('aria-current',t==='menu'?false:page===tab(t))});
  Settings.bar();drawer(false);endnav();toc();place();bar();
  const on=$('.nb.on');if(on&&on.offsetParent)into($('#navlist'),on)});
/* bài ngữ pháp, bộ bài tập, bộ thẻ đổi nội dung trong cùng một mục */
document.addEventListener('redraw',()=>{toc();place();bar()});
/* tên trên thanh, nút quay lại, và chế độ tập trung: đang làm bài hay lật thẻ thì cất thanh dưới cho rộng chỗ */
function place(){
  const [l,v,s]=Nav.route.split('/'),sec=$('main>section.on'),it=Nav.item(l+(v?'/'+v:''));if(!sec||!it)return;
  const quiz=l!=='en'&&v==='luyentap'&&$('.quiz',sec),h=/^(ngp|test|lib)$/.test(v)&&s&&$('h1',sec);let k=s;try{k=s&&decodeURIComponent(s)}catch(e){}
  const t=!v?'':h?h.textContent:v==='drill'&&k?k==='mix'?'10 câu trộn':(DRILLS[k]||{n:it[2]}).n:v==='flash'&&k?k==='ALL'?'Tất cả chủ đề':k:it[2],task=(s||quiz)&&Plans.doing();
  $('#tb-title').textContent=t||SUBJ[Nav.home].n;$('#tb-sub').textContent=task?'Lộ trình, tuần '+task:!t?'Học ngoại ngữ':s?it[2]:SUBJ[Nav.home].n;document.title=(t?t+' · ':'')+SUBJ[Nav.home].n+' · Học Ngoại Ngữ';
  const up=!!(s||quiz);$('#tb-back').hidden=!up;$('#tb-menu').hidden=up;$('#tb-back').setAttribute('aria-label',task?'Về lộ trình':'Quay lại '+it[2]);
  const doing=!!(quiz&&$('.qtop',quiz));body.classList.toggle('focus',doing||!!(s&&/^(drill|flash|test|vstest)$/.test(v)));guard(doing);segs()}
/* bài tập Trung, Nhật, Hàn không có địa chỉ riêng: nút Back của Android thoát bài về danh sách trước, chưa rời trang */
let quizBack=null;
function guard(on){
  if(!TOUCH||!window.CloseWatcher||on===!!quizBack)return;
  if(on)try{quizBack=new CloseWatcher();quizBack.onclose=()=>{quizBack=null;const q=$('main>section.on #q-quit');if(q)q.click()}}catch(e){}
  else{const c=quizBack;quizBack=null;c.destroy()}}
function up(){if(Plans.doing()){Plans.back();return}const q=$('main>section.on :is(#q-quit,#q-back)');if(q)q.click();else Nav.open(Nav.route.split('/').slice(0,2).join('/'))}
/* nhóm nút dài hơn màn thì cuộn ngang: đưa nút đang chọn vào tầm nhìn */
function segs(){$$('main>section.on :is(.seg,.dlg-list)').forEach(b=>{if(b.scrollWidth>b.clientWidth+2)into(b,$('[aria-pressed="true"]',b),1)})}

/* ---------- đổi thứ tiếng, thanh dưới, ngăn mục lục ---------- */
const tab=t=>t==='hub'?home:t==='plan'?Plans.page(home):t==='test'?testPage(home):lang==='en'?'en/drill':lang+'/luyentap';
let closer=null; /* nút Back của Android đóng ngăn mục lục trước, không rời trang */
function drawer(on){
  if(on===body.classList.contains('navopen'))return;body.classList.toggle('navopen',on);$('#tb-menu').setAttribute('aria-expanded',on);
  if(on&&window.CloseWatcher)try{closer=new CloseWatcher();closer.onclose=()=>{closer=null;drawer(false)}}catch(e){}
  else if(!on&&closer){const c=closer;closer=null;c.destroy()}
  if(on)setTimeout(()=>{const b=$('.nb.on')||$('#rail button');if(b)b.focus({preventScroll:true})},60);else if($('#nav').contains(document.activeElement)||$('#rail').contains(document.activeElement))$('#tb-menu').focus({preventScroll:true})}
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-subj]');
  if(s){const l=s.dataset.subj,keep=body.classList.contains('navopen');Nav.open(l);if(keep&&innerWidth<1100)setTimeout(()=>drawer(true),0);return}
  const u=e.target.closest('[data-ui]');if(u){drawer(false);(u.dataset.ui==='search'?Search:Settings).open();return}
  const t=e.target.closest('#tabbar [data-tab]');if(t){t.dataset.tab==='menu'?drawer(true):Nav.open(tab(t.dataset.tab));return}
  if(e.target.closest('#tb-back'))up();
  else if(e.target.closest('#tb-menu'))drawer(!body.classList.contains('navopen'));
  else if(e.target.id==='scrim')drawer(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&body.classList.contains('navopen'))drawer(false)});
addEventListener('resize',()=>{if(innerWidth>=1100)drawer(false);bar()});
/* vuốt sang trái để đóng ngăn mục lục */
{let x=0,y=0;['#nav','#rail','#scrim'].forEach(s=>{const el=$(s);el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  el.addEventListener('touchend',e=>{const t=e.changedTouches[0],d=x-t.clientX;if(d>56&&Math.abs(t.clientY-y)<d*.7)drawer(false)},{passive:true})})}
/* Safari chỉ đổi màu nút lúc chạm (:active) khi trang có nghe touchstart */
document.addEventListener('touchstart',()=>{},{passive:true});
/* phần màn còn thấy được khi bàn phím đang mở (iPhone không tự co trang lại) */
if(window.visualViewport){const v=visualViewport,f=()=>{const s=document.documentElement.style;if(Math.abs(v.scale-1)>.02){s.removeProperty('--vvh');s.removeProperty('--vvt');return}
  s.setProperty('--vvh',Math.round(v.height)+'px');s.setProperty('--vvt',Math.round(v.offsetTop)+'px')};v.addEventListener('resize',f);v.addEventListener('scroll',f)}
/* bấm Tìm trên bàn phím điện thoại: đóng bàn phím để xem kết quả */
document.addEventListener('keydown',e=>{if(TOUCH&&e.key==='Enter'&&!e.isComposing&&e.target.matches('main input[type="search"]'))e.target.blur()});
/* đang gõ trên điện thoại: giấu thanh dưới cho đỡ chật */
const typing=t=>t.matches&&t.matches('textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file])');
document.addEventListener('focusin',e=>body.classList.toggle('typing',typing(e.target)));
document.addEventListener('focusout',()=>setTimeout(()=>{if(!typing(document.activeElement))body.classList.remove('typing')},80));

/* ---------- thanh đọc, nút lên đầu trang ---------- */
let tick=0,last=0;
function bar(){
  const h=document.documentElement.scrollHeight-innerHeight,y=Math.max(0,scrollY),d=y-last;
  $('#readbar').style.transform='scaleX('+(h>200?Math.min(1,y/h):0)+')';
  /* điện thoại: cuộn xuống đọc thì cất thanh dưới, cuộn ngược lên hoặc tới cuối trang thì hiện lại */
  if(Math.abs(d)>6||y>=h-24){body.classList.toggle('down',d>0&&y>90&&y<h-24);last=y}
  $('#totop').classList.toggle('show',y>innerHeight*1.4&&(innerWidth>=1100||!body.classList.contains('down')));
  const h1=$('main>section.on h1');body.classList.toggle('titled',!h1||h1.getBoundingClientRect().bottom<$('#topbar').offsetHeight+4);spy()}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;bar()})},{passive:true});
$('#totop').onclick=()=>scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});

/* ---------- mục lục trong bài ---------- */
let heads=[];
function toc(){
  const sec=$('main>section.on'),box=$('#toc');$$('.toc-in').forEach(x=>x.remove());heads=[];
  if(sec&&route.includes('/')&&!/\/(drill|flash|track|tools|test|lib|vstest|the|thithu|doc|luyentap|tuvung|hoithoai|lotrinh|kana|hangul|kanji|chuhan)$/.test(body.dataset.page)){
    const g=$$('.gram>details',sec);
    heads=g.length?g.map(d=>({el:d,t:($('summary h3',d)||$('summary b',d)||$('summary',d)).textContent})):
      $$(sec.id==='s-ngp'&&$('.ga-content',sec)?'.ga-content h3,h2':'h2',sec).filter(h=>!h.closest('.card,details')&&h.offsetParent).map(h=>({el:h,t:h.textContent}))}
  if(heads.length<3)heads=[];
  const li=heads.map((h,i)=>'<a href="#'+esc(route)+'" data-i="'+i+'">'+esc(h.t.trim())+'</a>');
  $('main').classList.toggle('has-toc',!!heads.length);box.hidden=!heads.length;box.innerHTML=heads.length?'<p>Trong bài này</p>'+li.join(''):'';
  if(heads.length){const at=$$('.facts,.sub,.top',sec).filter(x=>x.compareDocumentPosition(heads[0].el)&4&&!x.closest('details')).pop();
    if(at){const d=document.createElement('details');d.className='toc-in';d.innerHTML='<summary>Trong bài này, '+heads.length+' phần</summary><ol>'+li.map(x=>'<li>'+x+'</li>').join('')+'</ol>';at.after(d)}}
  spy()}
function spy(){if(!heads.length)return;let k=0;heads.forEach((h,i)=>{if(h.el.getBoundingClientRect().top<140)k=i});
  $$('#toc a').forEach((a,i)=>{if(i===k){if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');const b=$('#toc'),t=a.offsetTop-b.offsetTop;if(t<b.scrollTop||t>b.scrollTop+b.clientHeight-40)b.scrollTop=t-60}}else a.removeAttribute('aria-current')})}
document.addEventListener('click',e=>{const a=e.target.closest('#toc a,.toc-in a');if(!a)return;e.preventDefault();const h=heads[+a.dataset.i];if(!h)return;
  if(h.el.tagName==='DETAILS')h.el.open=true;const d=a.closest('.toc-in');if(d)d.open=false;h.el.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'})});
/* Trung, Nhật, Hàn vẽ lại nội dung khi đổi bộ, đổi bài */
['zh','jp','ko'].forEach(l=>{const r=$('#'+LANGS[l].root);new MutationObserver(()=>{stackTables(r);if(lang===l&&route!==l){toc();place()}}).observe(r,{childList:true})});

/* ---------- cuối bài: đánh dấu đã học, bài trước, bài sau ---------- */
function endnav(){
  $$('.endnav.auto').forEach(x=>x.remove());const [l,v]=route.split('/');if(!READ[l]||!READ[l].includes(v))return;
  const sec=$('main>section.on'),xs=NAV[home].flatMap(g=>g[1]).filter(x=>!['hub','game'].includes(x[0])),i=xs.findIndex(x=>x[0]===v),r=l+'/'+v,p=xs[i-1],n=xs[i+1],d=read(r);
  sec.insertAdjacentHTML('beforeend','<div class="endnav auto">'+(p?'<button type="button" class="pn" data-route="'+l+'/'+p[0]+'"><small>Trước đó</small><b>'+p[2]+'</b></button>':'<span></span>')+
    '<button type="button" class="btn gh read'+(d?' on':'')+'" data-read="'+r+'">'+icon('check')+(d?'Đã học':'Đánh dấu đã học')+'</button>'+
    (n?'<button type="button" class="pn nx" data-route="'+l+'/'+n[0]+'"><small>Tiếp theo</small><b>'+n[2]+'</b></button>':'<span></span>')+'</div>')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-read]');if(!b)return;const m=LS.get('read',{}),r=b.dataset.read;if(m[r])delete m[r];else m[r]=true;LS.set('read',m);body.classList.toggle('learned',!!m[r]);endnav();marks();$('[data-read]').focus({preventScroll:true})});

/* ---------- dấu nhỏ cạnh tên mục trong mục lục ---------- */
const badge=(r,h)=>{const b=Nav.btn(r);if(!b)return;let e=$('em.bdg',b);if(!h){if(e)e.remove();return}if(!e){e=document.createElement('em');e.className='bdg';b.appendChild(e)}if(e.innerHTML!==h)e.innerHTML=h};
function marks(){
  Object.keys(READ).forEach(l=>READ[l].forEach(v=>badge(l+'/'+v,read(l+'/'+v)?icon('check'):'')));
  Object.keys(SUBJ).forEach(l=>{const s=Plans.stat(l);badge(Plans.page(l),s.done?s.done+'/'+s.total:'')});
  const g=Gram.stats();badge('en/ngp',g.d?g.d+'/'+g.n:'')}
document.addEventListener('progress',marks);marks();

/* mục lục bản thu của từ và câu lẻ: tải sớm để lần chạm đầu tiên phát được ngay */
addEventListener('load',()=>setTimeout(Track.words,600));
/* học khi mất mạng: sw.js giữ một bản trong máy, có mạng thì luôn lấy bản mới */
if('serviceWorker' in navigator&&/^http/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));

stackTables(document);
Nav.start()})();
