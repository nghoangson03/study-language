/* ===== hub.js · trang chính của mỗi môn: tấm vé học tiếp, luyện nhanh, từ hôm nay, sổ tem các bài ===== */
const Hub=(()=>{
const root=$('#hub');let L='en',turn=0;
const FONT={zh:'han',jp:'ja',ko:'ko'},HTML_LANG={zh:'zh',jp:'ja',ko:'ko'};
const tem=n=>'<img src="img/tem-'+n+'.webp" alt="" width="300" height="300" decoding="async">';

/* ---------- từ hôm nay: mỗi ngày một từ, không lặp lại cho tới khi hết kho ---------- */
const PRIME=7919; /* bước nhảy cố định: thứ tự từ nhìn như ngẫu nhiên mà vẫn đi hết danh sách */
const day=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
function word(l){const a=isEn(l)?VOC_ALL:window.__W[l];return a[((day()+turn)*PRIME)%a.length]}
const SKIP=/[…~〜·,，、。.!?！？]/;
function cells(l,w){
  const cs=[...w.replace(/[（(].*?[）)]/g,'')].filter(c=>!SKIP.test(c)),sm=cs.length>5?' sm':'';
  return '<div class="wod-cells" lang="'+HTML_LANG[l]+'">'+cs.map(c=>c===' '?'<span class="gap"></span>':'<span class="cell'+sm+'" data-l="'+l+'">'+esc(c)+'</span>').join('')+'</div>'}
function wod(l){
  const x=word(l),h='<p class="wod-h">'+(turn?'Thêm một từ':'Từ hôm nay')+'<button type="button" data-a="word">'+icon('refresh')+'Từ khác</button></p>';
  if(isEn(l))return h+'<span class="wod-line" lang="en">'+esc(x.w)+'</span><div class="wod-i">'+sayBtn(x.w)+'<p><b>'+esc(x.vi)+'</b>'+(x.ex?'<small class="eng" lang="en">'+esc(x.ex)+'</small>':'')+'</p></div>';
  const w=x.h||x.w,hv=x.hv&&x.hv!=='—'?x.hv:'';
  const read=l==='zh'?x.p:l==='jp'?(x.r!==x.w?x.r+' · ':'')+window.__R.jp(x.r):window.__R.ko(x.w);
  return h+cells(l,w)+'<div class="wod-i">'+sayCJK(l,l==='jp'?x.r:w)+'<p><b>'+esc(x.vi)+'</b><small><span class="'+(l==='zh'?'py':FONT[l])+'">'+esc(read)+'</span>'+(hv?', Hán Việt: '+esc(hv):'')+'</small></p></div>'}

/* ---------- tấm vé: đúng một việc tiếp theo, bấm là vào bài ---------- */
function next(l){
  const s=Plans.stat(l),w=Plans.W[l][s.week],foot='<div class="ve-b"><div class="bar"><i style="width:'+Math.round(s.done/s.total*100)+'%"></i></div><span>'+s.done+'/'+s.total+' việc</span><button type="button" class="lk" data-route="'+Plans.page(l)+'">Xem lộ trình</button></div>';
  if(!s.next)return '<p class="ve-w"><b>Đã xong lộ trình</b></p><h2>Giờ ôn lại bằng đề thi thử, bài tập và thẻ nhớ</h2><div class="row"><button type="button" class="btn" data-a="test">'+icon('timer')+'Làm đề thi thử</button></div>'+foot;
  const t=Plans.at(l,s.next),ls=t.l.map(x=>Plans.parse(l,x));
  return '<p class="ve-w"><b>'+(s.done?'Học tiếp':'Bắt đầu')+', tuần '+(s.week+1)+'</b>: '+w.n+'</p><h2>'+t.t+'</h2>'+
    '<div class="row">'+(ls.length?'<button type="button" class="btn" data-a="go" data-q="0">'+icon(ls[0].ic)+'<span>'+esc(ls[0].label)+'</span></button>':'')+
    '<button type="button" class="btn'+(ls.length?' gh':'')+'" data-a="done">'+icon('check')+(ls.length?'Xong':'Xong việc này')+'</button></div>'+
    (ls.length>1?'<div class="ve-m">'+ls.slice(1).map((p,i)=>'<button type="button" class="lk" data-a="go" data-q="'+(i+1)+'">'+icon(p.ic)+esc(p.label)+'</button>').join('')+'</div>':'')+foot}

/* ---------- luyện nhanh ---------- */
const Q=(act,t,b,small)=>'<button type="button" '+act+'>'+tem(t)+'<span><b>'+b+'</b><small>'+small+'</small></span></button>';
/* mục xem gần nhất; người học từ bản cũ chưa có thì lấy mục đang mở dở của bản cũ */
function lastOf(l){
  const own=v=>NAV[l].some(([,xs])=>xs.some(x=>x[0]===v)),r=LS.get('last',{})[l];if(r&&own(r.split('/')[1]))return r;if(l==='vstep')return'';
  const v=store.get({en:'hn_entab',zh:'hn_view',jp:'jp_view',ko:'ko_view'}[l],''),id=LS.get('ga',{}).last;
  return !v||v==='home'||v==='tongquan'||!own(v)||!Nav.item(l+'/'+v)?'':v==='ngp'&&GA.some(g=>g.id===id)?'en/ngp/'+id:l+'/'+v}
function quick(l){
  const last=lastOf(l),v=last.split('/')[1],it=last&&Nav.item(last.split('/').slice(0,2).join('/'));
  const les=last&&last.startsWith('en/ngp/')&&GA.find(g=>'en/ngp/'+g.id===last);
  const h=[it?Q('data-route="'+last+'"',TEM[v]||'en-thu','Mở lại '+(les?esc(les.t):it[2]),'Trang bạn xem gần nhất'):isEn(l)?Q('data-a="test"','thi','Đề thi thử','Luyện từng phần hoặc thi bấm giờ'):Q('data-route="'+l+'/hoithoai"','hoithoai','Hội thoại','Nghe cả bài, nói nhại theo')];
  if(isEn(l)){
    const k=known(),n=VOC_ALL.filter(x=>k(x.w)).length;
    h.push(Q('data-a="mix"','baitap','10 câu trộn','Lấy ngẫu nhiên từ '+Drill.keys(l).length+' bộ bài tập'),
      Q('data-a="flash"','the','Thẻ nhớ',n?'Đã thuộc '+n+'/'+VOC_ALL.length+' cụm':VOC_ALL.length+' cụm từ theo chủ đề'))}
  else{
    const X=window.__X[l],c=X.card(),d=X.decks.find(x=>x.id===c.deck),w=X.wrong();
    h.push(w?Q('data-a="wrong"','en-tim','Ôn '+w+' từ hay sai','Những từ bạn từng chọn sai'):Q('data-a="mean"','baitap','Chọn nghĩa','Một lượt ngắn trong bộ đang học'),
      Q('data-a="cards"','the','Thẻ nhớ',(d?d.name:'')+(c.n?', nhóm '+c.n:', cả bộ')))}
  const g=gameStat(langOf(l));
  h.push(Q('data-game="'+langOf(l)+'"','tro','Chuỗi từ',g.best?'Chuỗi dài nhất: '+g.best+' từ':'Trò chơi: gõ đúng để nối dài chuỗi'));
  return h.join('')}

/* ---------- sổ tem kèm tình trạng thật ---------- */
const ok=t=>['ok',t],em=t=>['',t||''],of=(n,t,u)=>n===t?ok('xong '+t+' '+u):em(n?n+'/'+t+' '+u:t+' '+u);
function state(l,v){
  const read=LS.get('read',{})[langOf(l)+'/'+v];
  if(v==='plan'||v==='vsplan'||v==='lotrinh'){const s=Plans.stat(l);return of(s.done,s.total,'việc')}
  if(v==='game'){const g=gameStat(langOf(l));return em(g.best?'chuỗi '+g.best:'')}
  if(window.Exam&&(v==='test'||v==='thithu')){const s=Exam.stat(langOf(l));return s.n?of(s.d,s.n,'phần'):em()}
  if(window.Lib&&(v==='lib'||v==='doc')){const s=Lib.stat(langOf(l));return of(s.d,s.n,'bài')}
  if(isEn(l)){
    if(v==='ngp'){const s=Gram.stats();return of(s.d,s.n,'bài')}
    if(v==='voc')return em(VOC_ALL.length+' cụm');
    if(v==='flash'){const k=known(),n=VOC_ALL.filter(x=>k(x.w)).length;return em(n?'thuộc '+n+'/'+VOC_ALL.length:'')}
    if(v==='drill'){const s=LS.get('scores',{}),ks=Drill.keys(l);return of(ks.filter(k=>s[k]&&s[k].t).length,ks.length,'bộ')}
    if(v==='track'){const m=LS.get('mocks',[]);return em(m.length?m.length+' bài thi thử':'')}}
  else{
    const X=window.__X[l];
    if(v==='tuvung')return em(window.__W[l].length+' từ');
    if(v==='luyentap'){const w=X.wrong();return em(w?w+' từ cần ôn':'')}
    if(v==='the'){const n=Object.keys(X.card().done).length;return em(n?'xong '+n+' nhóm':'')}
    if(!read&&v==='nguphap')return em(X.grammar.length+' điểm');
    if(!read&&v==='hoithoai')return em(X.dialogs.length+' bài')}
  return read?ok('đã học'):em()}
const contents=l=>NAV[l].map(([g,xs])=>'<div class="alb-g"><h3>'+g+'</h3><div class="alb-l">'+xs.filter(x=>x[0]!=='hub').map(([v,,n,d])=>{const [c,t]=state(l,v);
  return '<button type="button" class="tm" title="'+esc(d)+'" '+(v==='game'?'data-game="'+langOf(l)+'"':'data-route="'+langOf(l)+'/'+v+'"')+'><span class="tem'+(c?' ok':'')+'">'+tem(TEM[v]||'en-thu')+'</span><b>'+n+'</b><small'+(c?' class="ok"':'')+'>'+t+'</small></button>'}).join('')+'</div></div>').join('');

function draw(l){
  L=l;
  root.innerHTML='<div class="langs" role="group" aria-label="Đổi môn học">'+Object.keys(SUBJ).map(k=>'<button type="button" data-subj="'+k+'"'+(k===l?' aria-current="true"':'')+'><span class="pic" data-l="'+k+'"></span>'+SUBJ[k].s+'</button>').join('')+'</div>'+
    '<div class="ve"><div class="ve-p"><img src="img/canh-'+l+'.webp" alt="" width="1280" height="853" fetchpriority="high"><header><h1>'+SUBJ[l].n+'</h1><p>'+SUBJ[l].goal+'</p></header></div><div class="ve-c" id="hub-next">'+next(l)+'</div></div>'+
    '<div class="hub-2"><div class="quick" role="group" aria-label="Luyện nhanh">'+quick(l)+'</div><div class="wod" id="wod">'+wod(l)+'</div></div>'+
    (Settings.canInstall()&&!LS.get('noinst',0)?'<div class="inst">'+icon('phone')+'<p><b>Cài lên màn hình chính</b><small>Mở như một ứng dụng, học được cả khi mất mạng.</small></p><button type="button" class="btn sm" data-a="inst">Cài</button><button type="button" class="inst-x" data-a="noinst" aria-label="Ẩn lời mời cài">'+icon('x')+'</button></div>':'')+
    '<div class="alb"><div class="alb-h"><h2>Tất cả bài học</h2></div><div class="alb-gs">'+contents(l)+'</div></div>'}

root.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,X=window.__X[L];
  if(a==='word'){turn++;$('#wod').innerHTML=wod(L);$('#wod [data-a]').focus()}
  else if(a==='go')Plans.run(L,Plans.stat(L).next,+b.dataset.q);
  else if(a==='done'){Plans.set(L,Plans.stat(L).next,true);toast('Đã xong. Việc tiếp theo đã hiện ra.')}
  else if(a==='test')Nav.open(testPage(L));
  else if(a==='inst')Settings.install();
  else if(a==='noinst'){LS.set('noinst',1);b.closest('.inst').remove()}
  else if(a==='mix')Drill.mix();
  else if(a==='flash')Flash.open(LS.get('fcdeck','ALL'));
  else if(a==='wrong')X.quiz('wrong');
  else if(a==='mean')X.quiz('mean');
  else if(a==='cards')Nav.open(L+'/the')});
document.addEventListener('nav',e=>{
  const {route,home}=e.detail;
  if(!route.includes('/')){turn=0;draw(home)}
  else{const m=LS.get('last',{});m[home]=route;LS.set('last',m)}});
/* đánh dấu xong một việc ngay tại trang chính: cập nhật con số và hiện việc kế tiếp */
document.addEventListener('progress',()=>{
  if(!$('#s-hub').classList.contains('on')||!root.firstChild)return;
  $('.alb-gs',root).innerHTML=contents(L);$('.quick',root).innerHTML=quick(L);const n=$('#hub-next');n.innerHTML=next(L);n.classList.remove('doi');void n.offsetWidth;n.classList.add('doi')});
return{draw}})();
