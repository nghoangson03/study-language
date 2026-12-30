/* ===== hub.js · trang chính của mỗi thứ tiếng: bìa vở, từ hôm nay, việc học tiếp, luyện nhanh, mục lục ===== */
const Hub=(()=>{
const root=$('#hub');let L='en',turn=0;
const FONT={zh:'han',jp:'ja',ko:'ko'},HTML_LANG={zh:'zh',jp:'ja',ko:'ko'};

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

/* ---------- nhãn vở ---------- */
function label(l){
  const s=Plans.stat(l),w=Plans.W[l][s.week];
  return '<div class="nhan"><h1>'+SUBJ[l].n+'</h1><dl><div><dt>Mục tiêu</dt><dd>'+SUBJ[l].goal+'</dd></div>'+
    '<div><dt>Đang học</dt><dd>'+(s.done===s.total?'Đã xong lộ trình':'Tuần '+(s.week+1)+', '+w.n)+'</dd></div>'+
    '<div><dt>Đã xong</dt><dd>'+s.done+'/'+s.total+' việc</dd></div></dl></div>'}

/* ---------- học tiếp ---------- */
const subline=(l,s)=>Plans.W[l][s.week].n+'. Xong '+s.weeks[s.week].n+'/'+s.weeks[s.week].of+' việc. Bấm nút dưới mỗi việc để mở đúng bài.';
function next(l){
  const s=Plans.stat(l),link='<p><button type="button" class="lk" data-route="'+Plans.page(l)+'">'+icon('route')+'Xem cả lộ trình</button></p>';
  if(s.done===s.total)return '<h2>Đã xong lộ trình</h2><p class="hub-sub">Giờ ôn lại bằng bài tập, thẻ nhớ và đề thi thử, hoặc bỏ đánh dấu để học lại từ đầu.</p>'+link;
  return '<h2>'+(s.done?'Học tiếp tuần ':'Bắt đầu từ tuần ')+(s.week+1)+'</h2><p class="hub-sub">'+subline(l,s)+'</p>'+Plans.week(l,s.week)+link}

/* ---------- luyện nhanh ---------- */
const Q=(act,ic,b,small)=>'<button type="button" '+act+'>'+icon(ic)+'<span><b>'+b+'</b><small>'+small+'</small></span></button>';
/* mục xem gần nhất; người học từ bản cũ chưa có thì lấy mục đang mở dở của bản cũ */
function lastOf(l){
  const own=v=>!isEn(l)||NAV[l].some(([,xs])=>xs.some(x=>x[0]===v)),r=LS.get('last',{})[l];if(r&&own(r.split('/')[1]))return r;if(l==='vstep')return'';
  const v=store.get({en:'hn_entab',zh:'hn_view',jp:'jp_view',ko:'ko_view'}[l],''),id=LS.get('ga',{}).last;
  return !v||v==='home'||v==='tongquan'||!own(v)||!Nav.item(l+'/'+v)?'':v==='ngp'&&GA.some(g=>g.id===id)?'en/ngp/'+id:l+'/'+v}
function quick(l){
  const last=lastOf(l),it=last&&Nav.item(last.split('/').slice(0,2).join('/'));
  const les=last&&last.startsWith('en/ngp/')&&GA.find(g=>'en/ngp/'+g.id===last);
  let h=it?Q('data-route="'+last+'"','next','Mở lại '+(les?esc(les.t):it[2]),'Trang bạn xem gần nhất'):'';
  if(isEn(l)){
    const k=known(),n=VOC_ALL.filter(x=>k(x.w)).length;
    if(l==='vstep')h+=Q('data-route="en/vstest"','clipboard','Làm đề VSTEP','4 đề, ôn từng câu hoặc thi thử');
    h+=Q('data-a="mix"','dice','10 câu trộn','Lấy ngẫu nhiên từ '+Drill.keys(l).length+' bộ bài tập')+
       Q('data-a="flash"','layers','Thẻ nhớ',n?'Đã thuộc '+n+'/'+VOC_ALL.length+' cụm':VOC_ALL.length+' cụm từ theo chủ đề')}
  else{
    const X=window.__X[l],c=X.card(),d=X.decks.find(x=>x.id===c.deck),w=X.wrong();
    if(w)h+=Q('data-a="wrong"','refresh','Ôn '+w+' từ hay sai','Những từ bạn từng chọn sai');
    h+=Q('data-a="mean"','clipboard','Chọn nghĩa','Một lượt ngắn, lấy từ trong bộ bạn đang học')+
       Q('data-a="cards"','layers','Thẻ nhớ',(d?d.name:'')+(c.n?', nhóm '+c.n:', cả bộ'))}
  const g=gameStat(langOf(l));
  return h+Q('data-game="'+langOf(l)+'"','flame','Trò chơi Chuỗi từ',g.best?'Chuỗi dài nhất của bạn: '+g.best+' từ':'Gõ đúng để nối dài chuỗi')}

/* ---------- mục lục kèm tình trạng thật ---------- */
const ok=t=>'<em class="ok">'+t+'</em>',em=t=>'<em>'+(t||'')+'</em>',of=(n,t,u)=>n===t?ok('xong '+t+' '+u):em(n?n+'/'+t+' '+u:t+' '+u);
function state(l,v){
  const read=LS.get('read',{})[langOf(l)+'/'+v];
  if(v==='plan'||v==='vsplan'||v==='lotrinh'){const s=Plans.stat(l);return of(s.done,s.total,'việc')}
  if(v==='game'){const g=gameStat(langOf(l));return em(g.best?'chuỗi '+g.best:'')}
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
const contents=l=>NAV[l].map(([g,xs])=>'<div class="ml-g"><h3>'+g+'</h3>'+xs.filter(x=>x[0]!=='hub').map(([v,,n,d])=>
  '<button type="button" class="ml-i" '+(v==='game'?'data-game="'+langOf(l)+'"':'data-route="'+langOf(l)+'/'+v+'"')+'><span class="ml-l"><b>'+n+'</b><i></i>'+state(l,v)+'</span><small>'+d+'</small></button>').join('')+'</div>').join('');

function draw(l){
  L=l;
  const petal=(x,i)=>'<i style="left:'+x+'%;animation-delay:'+(-i*1.9)+'s;animation-duration:'+(11+i%3*2)+'s"></i>';
  root.innerHTML='<div class="langs" role="group" aria-label="Đổi môn học">'+Object.keys(SUBJ).map(k=>'<button type="button" data-subj="'+k+'"'+(k===l?' aria-current="true"':'')+'><span class="cell" data-l="'+k+'">'+SUBJ[k].g+'</span>'+SUBJ[k].s+'</button>').join('')+'</div>'+
    '<div class="cover" data-l="'+l+'">'+(l==='jp'?'<div class="petals" aria-hidden="true">'+[8,23,37,52,66,79,91].map(petal).join('')+'</div>':'')+label(l)+'<div class="wod" id="wod">'+wod(l)+'</div></div>'+
    '<div class="hub-2"><div id="hub-next">'+next(l)+'</div><div class="hub-q"><h2>Luyện nhanh</h2><div class="quick">'+quick(l)+'</div></div></div>'+
    (Settings.canInstall()&&!LS.get('noinst',0)?'<div class="inst">'+icon('phone')+'<p><b>Cài lên màn hình chính</b><small>Mở như một ứng dụng, học được cả khi mất mạng.</small></p><button type="button" class="btn sm" data-a="inst">Cài</button><button type="button" class="inst-x" data-a="noinst" aria-label="Ẩn lời mời cài">'+icon('x')+'</button></div>':'')+
    '<div class="ml"><h2>Mục lục</h2><div class="ml-cols">'+contents(l)+'</div></div>'}

root.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,X=window.__X[L];
  if(a==='word'){turn++;$('#wod').innerHTML=wod(L);$('#wod [data-a]').focus()}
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
/* đánh dấu xong một việc ngay tại trang chính: cập nhật con số, xong tuần thì sang tuần mới */
document.addEventListener('progress',()=>{
  if(!$('#s-hub').classList.contains('on')||!root.firstChild)return;
  $('.nhan',root).outerHTML=label(L);$('.ml-cols',root).innerHTML=contents(L);$('.quick',root).innerHTML=quick(L);
  const s=Plans.stat(L),k=$('#hub-next .task');
  if(k&&+k.dataset.k.split('-')[0]===s.week&&s.done<s.total)$('#hub-next .hub-sub').innerHTML=subline(L,s);
  else setTimeout(()=>{$('#hub-next').innerHTML=next(L)},500)});
return{draw}})();
