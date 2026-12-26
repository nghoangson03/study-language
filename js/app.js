/* ===== app.js · nối các phần lại: tiêu đề, 4 thứ tiếng, ngăn mục lục, mục lục trong bài, cuối bài. Nạp sau cùng ===== */
(()=>{
const body=document.body,calm=matchMedia('(prefers-reduced-motion:reduce)');
/* trang có thể đánh dấu "đã học" */
const READ={en:['home','daily','lis','rea','wt1','wt2','spk','pro','gra'],zh:['tongquan','phatam','chuhan','nguphap','hoithoai'],jp:['tongquan','kana','phatam','kanji','nguphap','hoithoai'],ko:['tongquan','hangul','phatam','nguphap','hoithoai']};
const read=r=>!!LS.get('read',{})[r];

/* ---------- mỗi lần đổi mục ---------- */
let route='',lang='en';
document.addEventListener('nav',e=>{
  ({route,lang}=e.detail);const page=route.split('/').slice(0,2).join('/'),hub=route===lang,it=Nav.item(page);
  body.dataset.page=hub?lang+'/hub':page;
  $$('#rail [data-subj]').forEach(b=>b.setAttribute('aria-current',b.dataset.subj===lang));
  const c=$('#tb-menu .cell');c.dataset.l=lang;c.textContent=LANGS[lang].g;
  $('#nav-name').textContent=LANGS[lang].n;$('#nav-goal').textContent=LANGS[lang].goal;
  $$('#tabbar button').forEach(b=>{const t=b.dataset.tab;b.setAttribute('aria-current',t==='menu'?false:page===tab(t))});
  const h=route.startsWith('en/ngp/')&&$('#ga-root h1');title(hub?'':h?h.textContent:it?it[2]:'');Settings.bar();drawer(false);endnav();toc();bar();
  const on=$('.nb.on');if(on&&on.offsetParent)on.scrollIntoView({block:'nearest'})});
/* bài ngữ pháp, bộ bài tập đổi nội dung trong cùng một mục */
document.addEventListener('redraw',()=>{const h=$('#ga-root h1');if(Nav.route.startsWith('en/ngp/')&&h)title(h.textContent);toc();bar()});
function title(t){$('#tb-title').textContent=t||LANGS[lang].n;$('#tb-sub').textContent=t?LANGS[lang].n:'Học ngoại ngữ';document.title=(t?t+' · ':'')+LANGS[lang].n+' · Học Ngoại Ngữ'}

/* ---------- đổi thứ tiếng, thanh dưới, ngăn mục lục ---------- */
const tab=t=>t==='hub'?lang:t==='drill'?lang==='en'?'en/drill':lang+'/luyentap':lang==='en'?'en/flash':lang+'/the';
function drawer(on){
  if(on===body.classList.contains('navopen'))return;body.classList.toggle('navopen',on);$('#tb-menu').setAttribute('aria-expanded',on);
  if(on)setTimeout(()=>{const b=$('.nb.on')||$('#rail button');if(b)b.focus({preventScroll:true})},60);else if($('#nav').contains(document.activeElement)||$('#rail').contains(document.activeElement))$('#tb-menu').focus({preventScroll:true})}
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-subj]');
  if(s){const l=s.dataset.subj,keep=body.classList.contains('navopen');Nav.open(l);if(keep&&innerWidth<1100)setTimeout(()=>drawer(true),0);return}
  const u=e.target.closest('[data-ui]');if(u){drawer(false);(u.dataset.ui==='search'?Search:Settings).open();return}
  const t=e.target.closest('#tabbar [data-tab]');if(t){t.dataset.tab==='menu'?drawer(true):Nav.open(tab(t.dataset.tab));return}
  if(e.target.closest('#tb-menu'))drawer(!body.classList.contains('navopen'));
  else if(e.target.id==='scrim')drawer(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&body.classList.contains('navopen'))drawer(false)});
addEventListener('resize',()=>{if(innerWidth>=1100)drawer(false);bar()});
/* đang gõ trên điện thoại: giấu thanh dưới cho đỡ chật */
const typing=t=>t.matches&&t.matches('textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file])');
document.addEventListener('focusin',e=>body.classList.toggle('typing',typing(e.target)));
document.addEventListener('focusout',()=>setTimeout(()=>{if(!typing(document.activeElement))body.classList.remove('typing')},80));

/* ---------- thanh đọc, nút lên đầu trang ---------- */
let tick=0;
function bar(){const h=document.documentElement.scrollHeight-innerHeight;$('#readbar').style.transform='scaleX('+(h>200?Math.min(1,scrollY/h):0)+')';$('#totop').classList.toggle('show',scrollY>innerHeight*1.4);spy()}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;bar()})},{passive:true});
$('#totop').onclick=()=>scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});

/* ---------- mục lục trong bài ---------- */
let heads=[];
function toc(){
  const sec=$('main>section.on'),box=$('#toc');$$('.toc-in').forEach(x=>x.remove());heads=[];
  if(sec&&route!==lang&&!/\/(drill|flash|track|tools|the|luyentap|tuvung|hoithoai|lotrinh|kana|hangul|kanji|chuhan)$/.test(body.dataset.page)){
    const g=$$('.gram>details',sec);
    heads=g.length?g.map(d=>({el:d,t:($('summary h3',d)||$('summary b',d)||$('summary',d)).textContent})):
      $$(sec.id==='s-ngp'&&$('.ga-content',sec)?'.ga-content h3,h2':'h2',sec).filter(h=>!h.closest(sec.id==='s-res'?'.card,details':'.rs-box,.card,details')&&h.offsetParent).map(h=>({el:h,t:h.textContent}))}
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
['zh','jp','ko'].forEach(l=>new MutationObserver(()=>{if(lang===l&&route!==l)toc()}).observe($('#'+LANGS[l].root),{childList:true}));

/* ---------- cuối bài: đánh dấu đã học, bài trước, bài sau ---------- */
function endnav(){
  $$('.endnav.auto').forEach(x=>x.remove());const [l,v]=route.split('/');if(!READ[l]||!READ[l].includes(v))return;
  const sec=$('main>section.on'),xs=NAV[l].flatMap(g=>g[1]).filter(x=>!['hub','game'].includes(x[0])),i=xs.findIndex(x=>x[0]===v),r=l+'/'+v,p=xs[i-1],n=xs[i+1],d=read(r);
  sec.insertAdjacentHTML('beforeend','<div class="endnav auto">'+(p?'<button type="button" class="pn" data-route="'+l+'/'+p[0]+'"><small>Trước đó</small><b>'+p[2]+'</b></button>':'<span></span>')+
    '<button type="button" class="btn gh read'+(d?' on':'')+'" data-read="'+r+'">'+icon('check')+(d?'Đã học':'Đánh dấu đã học')+'</button>'+
    (n?'<button type="button" class="pn nx" data-route="'+l+'/'+n[0]+'"><small>Tiếp theo</small><b>'+n[2]+'</b></button>':'<span></span>')+'</div>')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-read]');if(!b)return;const m=LS.get('read',{}),r=b.dataset.read;if(m[r])delete m[r];else m[r]=true;LS.set('read',m);endnav();marks();$('[data-read]').focus({preventScroll:true})});

/* ---------- dấu nhỏ cạnh tên mục trong mục lục ---------- */
const badge=(r,h)=>{const b=Nav.btn(r);if(!b)return;let e=$('em.bdg',b);if(!h){if(e)e.remove();return}if(!e){e=document.createElement('em');e.className='bdg';b.appendChild(e)}if(e.innerHTML!==h)e.innerHTML=h};
function marks(){
  Object.keys(READ).forEach(l=>READ[l].forEach(v=>badge(l+'/'+v,read(l+'/'+v)?icon('check'):'')));
  Object.keys(LANGS).forEach(l=>{const s=Plans.stat(l);badge(Plans.page(l),s.done?s.done+'/'+s.total:'')});
  const g=Gram.stats();badge('en/ngp',g.d?g.d+'/'+g.n:'')}
document.addEventListener('progress',marks);marks();

stackTables(document);
Nav.start()})();
