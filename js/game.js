/* ===== game.js · trò chơi "Chuỗi từ": mỗi lượt một từ, gõ đúng để nối dài chuỗi =====
   Dữ liệu từ vựng lấy từ VOC (tiếng Anh) và window.__W (Trung, Nhật, Hàn). Lưu ở i7_game. */
(function(){
'use strict';
const S=Object.assign({best:{},wrong:{},seen:{},day:{last:'',n:0},mute:false,timer:true,voice:true,lang:null,mode:{},deck:{}},LS.get('game',{}));
const save=()=>LS.set('game',S);
const FONT={zh:'han',jp:'ja',ko:'ko',en:''};

/* ---------- chuẩn hoá để so đáp án ---------- */
const deacc=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
const basic=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').trim();
const nEN=s=>basic(s).replace(/\(.*?\)/g,' ').replace(/[.,!?;:"…—–\-\/]/g,' ').replace(/'/g,'').replace(/\s+/g,' ').trim()
  .replace(/^(to|a|an|the) /,'').replace(/\bsomeone\b|\bsb\b/g,'sb').replace(/\bsomething\b|\bsth\b/g,'sth');
const nPY=s=>deacc(basic(s).replace(/ü|v/g,'u')).replace(/[0-9'\s·.\-]/g,'');
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const nKANA=s=>hira(basic(s)).replace(/[\s・。、.,!?！？〜~]/g,'');
function nRO(s){ /* romaji: đưa Hepburn/Kunrei, trường âm về một dạng */
  s=deacc(basic(s).replace(/ā/g,'aa').replace(/ī/g,'ii').replace(/ū/g,'uu').replace(/ē/g,'ee').replace(/ō/g,'ou')).replace(/[\s'\-.,!?]/g,'');
  return s.replace(/sh(?=[aiueo])/g,'sy').replace(/sy(?=i)/g,'s').replace(/ch(?=[aiueo])/g,'ty').replace(/ty(?=i)/g,'t')
    .replace(/tsu/g,'tu').replace(/fu/g,'hu').replace(/j(?=[aiueo])/g,'zy').replace(/zy(?=i)/g,'z')
    .replace(/nn/g,'n').replace(/m(?=[bmp])/g,'n').replace(/ou|oo/g,'o').replace(/uu/g,'u').replace(/ei/g,'e').replace(/aa/g,'a').replace(/ii/g,'i')}
const nKO=s=>basic(s).replace(/[\s\-'.,!?]/g,'');
const nKOR=s=>deacc(basic(s)).replace(/[\s\-'.,!?]/g,'');
function lev(a,b){if(Math.abs(a.length-b.length)>1)return 9;const d=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}

/* ---------- dữ liệu từng thứ tiếng ---------- */
const W=()=>window.__W||{},R=()=>window.__R||{};
function enItems(){const out=[];if(typeof VOC==='undefined')return out;
  Object.keys(VOC).forEach(topic=>VOC[topic].forEach(r=>{const [ph,vi,ex]=r;
    const cloze=ex?ex.replace(new RegExp(ph.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+'),'i'),'_____'):'';
    out.push({id:'en:'+ph,deck:topic,word:ph,vi,ex,cloze:cloze!==ex?cloze:'',say:ph,sayL:'en-US'})}));return out}
const DATA={
  en:{decks:()=>['ALL',...(typeof VOC!=='undefined'?Object.keys(VOC):[])],deckName:d=>d==='ALL'?'Tất cả chủ đề':d,
    modes:{vi2en:{n:'Xem nghĩa, gõ cụm từ',d:'Thấy nghĩa tiếng Việt (và câu ví dụ có chỗ trống), gõ cụm tiếng Anh.'},
           listen:{n:'Nghe rồi gõ lại',d:'Nghe cụm từ, gõ lại đúng chính tả. Luyện nghe + chính tả.'}},
    items:enItems},
  zh:{decks:()=>['ALL','HSK1','HSK2','CV','XNK'],deckName:d=>({ALL:'Tất cả',HSK1:'HSK 1',HSK2:'HSK 2',CV:'Công việc & Game',XNK:'Xuất nhập khẩu'})[d]||d,
    modes:{h2py:{n:'Xem chữ Hán, gõ pinyin',d:'Không cần dấu thanh: 你好 → nihao (gõ ni3hao3 cũng được).'},
           vi2py:{n:'Xem nghĩa, gõ pinyin',d:'Thấy nghĩa tiếng Việt, gõ pinyin của từ tiếng Trung.'},
           listen:{n:'Nghe rồi gõ pinyin',d:'Nghe từ, gõ pinyin (không cần dấu).'}},
    items:()=>(W().zh||[]).map(w=>({id:'zh:'+w.id,deck:w.lv,word:w.h,read:w.p,hv:w.hv,vi:w.vi,say:w.h,sayL:'zh-CN'}))},
  jp:{decks:()=>['ALL','N5','CV','XNK'],deckName:d=>({ALL:'Tất cả',N5:'N5',CV:'Công việc & IT',XNK:'Xuất nhập khẩu'})[d]||d,
    modes:{w2r:{n:'Xem từ, gõ cách đọc',d:'Thấy từ (kanji/kana), gõ cách đọc bằng romaji hoặc kana: 先生 → sensei.'},
           vi2jp:{n:'Xem nghĩa, gõ tiếng Nhật',d:'Thấy nghĩa tiếng Việt, gõ từ tiếng Nhật bằng romaji hoặc kana.'},
           listen:{n:'Nghe rồi gõ lại',d:'Nghe từ, gõ lại bằng romaji hoặc kana.'}},
    items:()=>(W().jp||[]).map(w=>({id:'jp:'+w.id,deck:w.lv,word:w.w,read:w.r,rom:R().jp?R().jp(w.r):'',hv:w.hv,vi:w.vi,say:w.r,sayL:'ja-JP'}))},
  ko:{decks:()=>['ALL','T1','CV','XNK'],deckName:d=>({ALL:'Tất cả',T1:'TOPIK I',CV:'Công việc & IT',XNK:'Xuất nhập khẩu'})[d]||d,
    modes:{vi2ko:{n:'Xem nghĩa, gõ tiếng Hàn',d:'Thấy nghĩa tiếng Việt, gõ từ tiếng Hàn bằng chữ Hangul hoặc phiên âm (annyeonghaseyo).'},
           ko2r:{n:'Xem chữ Hàn, gõ phiên âm',d:'Thấy chữ Hangul, gõ phiên âm Latinh: 감사합니다 → gamsahamnida.'},
           listen:{n:'Nghe rồi gõ lại',d:'Nghe từ, gõ lại bằng Hangul hoặc phiên âm.'}},
    items:()=>(W().ko||[]).map(w=>({id:'ko:'+w.id,deck:w.lv,word:w.w,rom:R().ko?R().ko(w.w):'',hj:w.hj,hv:w.hv,vi:w.vi,say:w.w,sayL:'ko-KR'}))}
};
/* đáp án chấp nhận + đề bài theo chế độ */
function task(L,mode,it){
  const t={prompt:'',sub:'',big:false,listen:mode==='listen',accept:[],show:it.word,hint:''};
  if(L==='en'){t.prompt=mode==='listen'?'':it.vi;t.sub=mode==='listen'?'Gõ lại cụm từ vừa nghe':(it.cloze?'“'+it.cloze+'”':'');t.accept=[[nEN,it.word]];t.hint=it.word}
  if(L==='zh'){t.accept=[[nPY,it.read]];t.hint=nPY(it.read);
    if(mode==='h2py'){t.prompt=it.word;t.big=true;t.sub='Hán Việt: '+it.hv}else if(mode==='vi2py'){t.prompt=it.vi;t.sub='Gõ pinyin (không cần dấu)'}}
  if(L==='jp'){t.accept=[[nKANA,it.read],[nRO,it.rom],[nKANA,it.word]];t.hint=it.rom||it.read;
    if(mode==='w2r'){t.prompt=it.word;t.big=true;t.sub=it.hv&&it.hv!=='—'?'Hán Việt: '+it.hv:'Gõ romaji hoặc kana'}else if(mode==='vi2jp'){t.prompt=it.vi;t.sub='Gõ romaji hoặc kana'}}
  if(L==='ko'){t.accept=[[nKO,it.word],[nKOR,it.rom]];t.hint=it.rom||it.word;
    if(mode==='vi2ko'){t.prompt=it.vi;t.sub='Gõ Hangul hoặc phiên âm'}else if(mode==='ko2r'){t.prompt=it.word;t.big=true;t.accept=[[nKOR,it.rom]];t.sub='Gõ phiên âm Latinh'}}
  if(t.listen&&L!=='en')t.sub='Bấm loa để nghe lại';
  return t}
function check(t,input){
  if(!input.trim())return 'empty';
  for(const [f,ans] of t.accept){if(!ans)continue;const a=f(ans),b=f(input);if(a&&a===b)return 'ok'}
  for(const [f,ans] of t.accept){if(!ans)continue;const a=f(ans),b=f(input);if(a.length>=5&&lev(a,b)===1)return 'near'}
  return 'no'}

/* ---------- giọng đọc: dùng đúng giọng và tốc độ đã chọn trong Cài đặt ---------- */
let utt=null;
function speak(text,lang){
  if(!S.voice||!('speechSynthesis' in window)||!text)return;
  try{const SS=speechSynthesis,busy=SS.speaking||SS.pending;if(busy)SS.cancel();
    const L={'zh-CN':'zh','ja-JP':'jp','ko-KR':'ko'}[lang],X=L&&window.__X[L],v=X?X.voice():Say.main();
    const u=new SpeechSynthesisUtterance(text);u.lang=lang;if(v)u.voice=v;u.rate=X?X.set.rate:LS.get('enrate',.92);
    utt=u;const go=()=>{try{SS.resume()}catch(e){}SS.speak(u)};if(busy)setTimeout(go,90);else go()}catch(e){}}
/* ---------- âm báo ---------- */
let AC=null;
function sound(kind){if(S.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const seq=kind==='ok'?[[660,.07],[880,.09]]:kind==='big'?[[523,.08],[659,.08],[784,.08],[1047,.16]]:kind==='near'?[[440,.08]]:[[220,.12],[165,.18]];
  let t=AC.currentTime;seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=kind==='no'?'sawtooth':'triangle';o.frequency.value=f;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d})}catch(e){}}

/* ---------- khung trò chơi ---------- */
const ov=document.createElement('dialog');ov.id='game';ov.setAttribute('aria-label','Trò chơi Chuỗi từ');
document.body.appendChild(ov);
const X_BTN=(a,l)=>'<button type="button" class="ib gm-x" data-a="'+a+'" aria-label="'+l+'">'+icon('x')+'</button>';
let G=null; /* lượt đang chơi */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function dayStreak(){const t=today();if(S.day.last===t)return S.day.n;const y=new Date();y.setDate(y.getDate()-1);
  const ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();return S.day.last===ys?S.day.n:0}
function markDay(){const t=today();if(S.day.last===t)return;S.day.n=dayStreak()+1;S.day.last=t;save()}
const lang=()=>S.lang&&DATA[S.lang]?S.lang:(document.body.dataset.lang||'en');
const stats=xs=>'<dl class="gm-stats">'+xs.map(([n,t])=>'<div><dd>'+n+'</dd><dt>'+t+'</dt></div>').join('')+'</dl>';
/* những từ từng gõ sai mà chưa sửa được */
const wrongIds=(L,items)=>items.filter(x=>S.wrong[x.id]>0).sort((a,b)=>S.wrong[b.id]-S.wrong[a.id]).slice(0,20).map(x=>x.id);

function startScreen(){
  const L=lang();ov.dataset.lang=L;const D=DATA[L],modes=Object.keys(D.modes),mode=D.modes[S.mode[L]]?S.mode[L]:modes[0],decks=D.decks(),deck=decks.includes(S.deck[L])?S.deck[L]:'ALL';
  const all=D.items(),n=all.filter(x=>deck==='ALL'||x.deck===deck).length,bk=S.best[L+':'+mode]||{},bad=wrongIds(L,all);
  ov.innerHTML='<div class="gm-box gm-start"><div class="gm-top"><h2>Chuỗi từ</h2>'+X_BTN('close','Đóng trò chơi')+'</div>'+
    '<p class="gm-lead">Mỗi lượt một từ. Gõ đúng để nối dài chuỗi, sai thì đứt chuỗi và mất một tim. Hết 3 tim là hết lượt.</p>'+
    '<div class="seg" role="group" aria-label="Thứ tiếng">'+Object.keys(LANGS).map(k=>'<button type="button" data-lang="'+k+'" aria-pressed="'+(k===L)+'">'+LANGS[k].s+'</button>').join('')+'</div>'+
    '<div class="gm-modes" role="group" aria-label="Kiểu chơi">'+modes.map(k=>'<button type="button" data-mode="'+k+'" aria-pressed="'+(k===mode)+'"><b>'+D.modes[k].n+'</b><small>'+D.modes[k].d+'</small></button>').join('')+'</div>'+
    '<div class="gm-row"><label for="gm-deck">Bộ từ</label><select id="gm-deck">'+decks.map(d=>'<option value="'+esc(d)+'"'+(d===deck?' selected':'')+'>'+esc(D.deckName(d))+'</option>').join('')+'</select><span class="muted">'+n+' từ</span></div>'+
    '<div class="gm-opts"><label class="check"><input type="checkbox" id="gm-timer"'+(S.timer?' checked':'')+'>Đếm giờ 20 giây mỗi từ</label>'+
    '<label class="check"><input type="checkbox" id="gm-voice"'+(S.voice?' checked':'')+'>Đọc đáp án</label>'+
    '<label class="check"><input type="checkbox" id="gm-snd"'+(!S.mute?' checked':'')+'>Âm báo</label></div>'+
    '<div class="gm-end"><button type="button" class="btn" data-a="start"'+(n?'':' disabled')+'>'+icon('play')+'Bắt đầu</button>'+
      (bad.length>2?'<button type="button" class="btn gh" data-a="wrong">Ôn '+bad.length+' từ từng gõ sai</button>':'')+'</div>'+
    (bk.streak||bk.score?stats([[bk.streak||0,'chuỗi dài nhất'],[bk.score||0,'điểm cao nhất'],[all.filter(x=>S.seen[x.id]).length+'/'+all.length,'từ đã gặp']]):'')+
    (n?'':'<p class="muted">Bộ này chưa có từ nào.</p>')+'</div>';
  $('#gm-deck',ov).onchange=e=>{S.deck[L]=e.target.value;save();startScreen()};
  $('#gm-timer',ov).onchange=e=>{S.timer=e.target.checked;save()};
  $('#gm-voice',ov).onchange=e=>{S.voice=e.target.checked;save()};
  $('#gm-snd',ov).onchange=e=>{S.mute=!e.target.checked;save()}}
function pickNext(){
  const pool=G.pool.filter(x=>!G.used.has(x.id));if(!pool.length){G.used.clear();return pickNext()}
  let tot=0;const w=pool.map(x=>{const v=1+3*(S.wrong[x.id]||0)+(S.seen[x.id]?0:1.5);tot+=v;return v});
  let r=Math.random()*tot;for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}
function start(onlyIds){
  const L=lang(),D=DATA[L],mode=D.modes[S.mode[L]]?S.mode[L]:Object.keys(D.modes)[0],deck=S.deck[L]||'ALL';
  let pool=D.items().filter(x=>deck==='ALL'||x.deck===deck);
  if(onlyIds)pool=D.items().filter(x=>onlyIds.includes(x.id));
  if(L==='jp')pool=pool.filter(x=>x.read);if(L==='ko'&&mode==='ko2r')pool=pool.filter(x=>x.rom);
  if(!pool.length){startScreen();return}
  ov.dataset.lang=L;G={L,mode,deck,pool,used:new Set(),chain:[],lives:3,streak:0,maxStreak:0,score:0,ok:0,miss:[],cur:null,t:null,left:0,hintN:0,state:'ask',retry:false,review:!!onlyIds,of:pool.length};
  markDay();board();next()}
const hud=()=>'<div class="gm-hud"><span class="gm-lives" role="img" aria-label="Còn '+G.lives+' tim">'+[0,1,2].map(i=>icon('heart',i<G.lives?'':'off')).join('')+'</span>'+
  '<span class="gm-streak'+(G.streak>=5?' hot':'')+'">'+icon('flame')+'<b>'+G.streak+'</b> chuỗi</span><span class="gm-score"><b>'+G.score+'</b> điểm</span>'+X_BTN('quit','Dừng lượt chơi')+'</div>';
/* chuỗi từ đã nối: mỗi từ đúng là một mắt xích, sai thì chuỗi đứt */
const chain=()=>'<div class="gm-chain" aria-hidden="true">'+G.chain.slice(-12).map((w,i,a)=>'<span class="'+FONT[G.L]+(i===a.length-1?' new':'')+'">'+esc(w)+'</span>').join('')+'</div>';
/* màn chơi dựng một lần rồi chỉ thay nội dung: ô gõ còn nguyên nên bàn phím điện thoại không đóng mở sau mỗi từ */
function board(){
  ov.innerHTML='<div class="gm-box gm-play">'+hud()+'<div class="gm-time"'+(S.timer?'':' hidden')+'><i></i></div>'+chain()+'<div class="gm-card"></div>'+
    '<form class="gm-form" autocomplete="off"><input id="gm-in" class="'+(G.L!=='en'&&G.mode!=='ko2r'?FONT[G.L]:'')+'" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="'+(TOUCH?'Gõ đáp án':'Gõ đáp án rồi Enter')+'" aria-label="Đáp án">'+
    '<button class="btn" type="submit"><span>Trả lời</span><span class="gm-nx">Tiếp</span></button></form>'+
    '<div class="gm-btns"><button type="button" class="btn gh sm" data-a="hint">'+icon('bulb')+'Gợi ý</button><button type="button" class="btn gh sm" data-a="hear">'+icon('volume')+'Nghe</button><button type="button" class="btn gh sm" data-a="skip">Bỏ qua</button></div>'+
    '<div class="gm-fb" aria-live="polite"></div></div>';
  const inp=$('#gm-in',ov);
  /* đã trả lời: ô gõ vẫn giữ con trỏ nhưng không sửa được nữa */
  inp.addEventListener('beforeinput',e=>{if(G&&G.state!=='ask')e.preventDefault()});
  inp.addEventListener('input',()=>{if(G&&G.state!=='ask')inp.value=G.typed});
  $('.gm-form',ov).onsubmit=e=>{e.preventDefault();submit()}}
/* thanh đếm giờ: chạy từ số giây còn lại về 0 */
function drain(){const b=$('.gm-time i',ov);if(!b)return;b.style.transition='none';b.style.transform='scaleX('+G.left/20+')';b.getBoundingClientRect();b.style.transition='transform '+G.left+'s linear';b.style.transform='scaleX(0)'}
/* rời trang giữa chừng (khoá máy, có cuộc gọi) thì đồng hồ dừng, quay lại mới chạy tiếp */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&G&&G.state==='ask'&&S.timer)drain()});
function next(){
  clearInterval(G.t);
  if(!G.pool.length){over(true);return}
  G.cur=pickNext();G.used.add(G.cur.id);G.hintN=0;G.state='ask';G.retry=false;
  const it=G.cur,t=task(G.L,G.mode,it);G.task=t;
  /* cùng nghĩa tiếng Việt → từ nào cũng tính đúng */
  if(/^vi2/.test(G.mode)){G.all=G.all||DATA[G.L].items();G.all.forEach(x=>{if(x.id!==it.id&&x.vi===it.vi)t.accept=t.accept.concat(task(G.L,G.mode,x).accept)})}
  const mult=1+Math.floor(G.streak/5);
  $('.gm-play',ov).classList.remove('done');$('.gm-chain',ov).outerHTML=chain();const ch=$('.gm-chain',ov);ch.scrollLeft=ch.scrollWidth;
  $('.gm-card',ov).innerHTML=(t.listen?'<button type="button" class="gm-hear" data-a="hear" aria-label="Nghe lại">'+icon('volume')+'</button>':
      '<div class="gm-prompt '+(t.big?'big '+FONT[G.L]:'')+(t.big&&t.prompt.length>4?' long':'')+'">'+esc(t.prompt)+'</div>')+
      (t.sub?'<p class="gm-sub">'+esc(t.sub)+'</p>':'')+(mult>1?'<span class="gm-mult">điểm nhân '+mult+'</span>':'');
  $('.gm-btns [data-a="hear"]',ov).hidden=!!t.listen;
  const fb=$('.gm-fb',ov);fb.className='gm-fb';fb.innerHTML='';
  const inp=$('#gm-in',ov);inp.value='';inp.focus({preventScroll:true});
  if(t.listen)setTimeout(()=>speak(it.say,it.sayL),250);
  if(S.timer){G.left=20;$('.gm-time',ov).classList.remove('low');drain();
    const me=G,cur=G.cur;const id=setInterval(()=>{if(G!==me||me.cur!==cur||me.state!=='ask'||!ov.open){clearInterval(id);return}if(document.hidden)return;
      me.left--;const tb=$('.gm-time',ov);if(tb&&me.left<=5)tb.classList.add('low');if(me.left<=0){clearInterval(id);fail('Hết giờ.')}},1000);G.t=id}}
function answer(){const it=G.cur,L=G.L;
  const read=L==='zh'?it.read:L==='jp'?(it.read!==it.word?it.read+' · ':'')+it.rom:L==='ko'?it.rom:'';
  return '<div class="gm-ans"><b class="'+(FONT[L]||'eng')+'">'+esc(it.word)+'</b>'+(read?'<span>'+esc(read)+'</span>':'')+
    (it.hv&&it.hv!=='—'?'<span class="hv">'+esc(it.hv)+'</span>':'')+'<em>'+esc(it.vi)+'</em>'+(it.ex?'<small class="eng">'+esc(it.ex)+'</small>':'')+'</div>'}
function submit(){
  if(G.state!=='ask'){if(G.state==='over')over();else if(G.state==='wrong'||G.state==='ok')next();return}
  const inp=$('#gm-in',ov),r=check(G.task,inp.value),fb=$('.gm-fb',ov);
  if(r==='empty'){inp.focus();return}
  if(r==='near'&&!G.retry){G.retry=true;sound('near');fb.className='gm-fb near';fb.innerHTML='<p>Gần đúng, chỉ sai một chữ cái. Sửa lại rồi trả lời tiếp.</p>';inp.select();return}
  if(r==='ok')win();else fail('Chưa đúng.')}
function lock(){G.typed=$('#gm-in',ov).value;$('.gm-play',ov).classList.add('done');const b=$('.gm-time i',ov);b.style.transform=getComputedStyle(b).transform;b.style.transition='none'}
function win(){
  clearInterval(G.t);G.state='ok';const it=G.cur;S.seen[it.id]=1;if(S.wrong[it.id])S.wrong[it.id]=Math.max(0,S.wrong[it.id]-1);
  G.streak++;G.ok++;G.maxStreak=Math.max(G.maxStreak,G.streak);G.chain.push(it.word);if(G.review)G.pool=G.pool.filter(x=>x.id!==it.id);
  const mult=1+Math.floor((G.streak-1)/5),pts=Math.max(2,Math.round((10+(S.timer?G.left:5))*mult/(1+G.hintN)));G.score+=pts;
  const big=[5,10,15,20,30,40,50,75,100].includes(G.streak);sound(big?'big':'ok');
  speak(it.say,it.sayL);save();lock();
  const fb=$('.gm-fb',ov);fb.className='gm-fb ok';fb.innerHTML='<p>'+icon('check')+(big?'Chuỗi '+G.streak+' từ!':'Đúng rồi.')+' <span>+'+pts+' điểm</span></p>'+answer();
  $('.gm-hud',ov).outerHTML=hud();$('.gm-chain',ov).outerHTML=chain();const ch=$('.gm-chain',ov);ch.scrollLeft=ch.scrollWidth;
  if(big)confetti();
  const me=G,cw=G.cur;setTimeout(()=>{if(G===me&&G.cur===cw&&G.state==='ok'&&ov.open)next()},big?1900:1300)}
function fail(msg){
  clearInterval(G.t);G.state='wrong';const it=G.cur;S.wrong[it.id]=(S.wrong[it.id]||0)+1;S.seen[it.id]=1;
  G.lives--;G.streak=0;G.miss.push(it);sound('no');speak(it.say,it.sayL);save();lock();
  const fb=$('.gm-fb',ov);fb.className='gm-fb no';
  fb.innerHTML='<p>'+icon('x')+esc(msg)+' <span>Đáp án:</span></p>'+answer()+'<button type="button" class="btn" data-a="'+(G.lives>0?'next':'over')+'">'+(G.lives>0?'Từ tiếp theo':'Xem kết quả')+'</button>';
  $('.gm-chain',ov).classList.add('cut');G.chain=[];$('.gm-hud',ov).outerHTML=hud();
  setTimeout(()=>{const b=$('.gm-fb .btn',ov);if(b)b.focus()},60); /* điện thoại ẩn nút này, con trỏ ở lại ô gõ */
  if(G.lives<=0){G.state='over';$('.gm-nx',ov).textContent='Kết quả'}}
function over(cleared){
  clearInterval(G.t);G.state='done';const k=G.L+':'+G.mode,b=S.best[k]||{streak:0,score:0},rec=!G.review&&(G.maxStreak>b.streak||G.score>b.score);
  if(!G.review)S.best[k]={streak:Math.max(b.streak,G.maxStreak),score:Math.max(b.score,G.score)};save();
  const miss=[...new Map(G.miss.map(x=>[x.id,x])).values()],bk=S.best[k];
  ov.innerHTML='<div class="gm-box gm-over"><div class="gm-top"><h2>'+(cleared===true?'Đã ôn xong '+G.of+' từ':rec?'Kỷ lục mới':'Hết lượt')+'</h2>'+X_BTN('close','Đóng trò chơi')+'</div>'+
    '<p class="gm-lead">'+LANGS[G.L].n+', kiểu chơi “'+DATA[G.L].modes[G.mode].n+'”.'+(bk&&!rec?' Kỷ lục của bạn: chuỗi '+bk.streak+', '+bk.score+' điểm.':'')+'</p>'+
    stats([[G.maxStreak,'chuỗi dài nhất'],[G.score,'điểm'],[G.ok,'từ đúng']])+
    '<div class="gm-end">'+(miss.length?'<button type="button" class="btn" data-a="review">Ôn lại '+miss.length+' từ sai</button>':'')+
      '<button type="button" class="btn'+(miss.length?' gh':'')+'" data-a="again">'+icon('refresh')+'Chơi lại</button><button type="button" class="btn gh" data-a="menu">Đổi kiểu chơi</button></div>'+
    (miss.length?'<h3>Từ cần ôn</h3><div class="gm-miss">'+miss.map(x=>'<div><button type="button" class="say" data-say="'+esc(x.say)+'" data-l="'+x.sayL+'" aria-label="Nghe '+esc(x.word)+'">'+icon('volume')+'</button><b class="'+(FONT[G.L]||'eng')+'">'+esc(x.word)+'</b>'+
      (x.read&&G.L==='zh'?'<span>'+esc(x.read)+'</span>':x.rom?'<span>'+esc(x.rom)+'</span>':'')+'<em>'+esc(x.vi)+'</em></div>').join('')+'</div>':'')+'</div>';
  G.missIds=miss.map(x=>x.id);ov.scrollTop=0;if(rec||cleared===true){sound('big');confetti()}}
/* mốc chuỗi: những ô giấy tập viết bay lên */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const box=document.createElement('div');box.className='gm-conf';
  for(let i=0;i<26;i++){const s=document.createElement('i');s.className='cell';s.dataset.l=G.L;s.style.left=(Math.random()*100)+'%';
    s.style.setProperty('--dx',(Math.random()*160-80)+'px');s.style.setProperty('--r',(Math.random()*720-360)+'deg');s.style.setProperty('--s',(12+Math.random()*12)+'px');s.style.animationDelay=(Math.random()*.25)+'s';box.appendChild(s)}
  ov.appendChild(box);setTimeout(()=>box.remove(),1900)}

function open(L){S.lang=L&&DATA[L]?L:document.body.dataset.lang||'en';save();if(G){clearInterval(G.t);G=null}if(!ov.open)ov.showModal();document.body.classList.add('gm-open');startScreen();ov.scrollTop=0}
ov.addEventListener('close',()=>{if(ov.open)return; /* đóng rồi mở lại ngay: giữ màn vừa mở */if(G)clearInterval(G.t);G=null;ov.innerHTML='';document.body.classList.remove('gm-open');try{speechSynthesis.cancel()}catch(e){}document.dispatchEvent(new CustomEvent('progress',{detail:{game:1}}))});
window.gameOpen=open;window.gameStat=L=>({seen:DATA[L].items().filter(x=>S.seen[x.id]).length,best:Math.max(0,...Object.keys(S.best).filter(k=>k.startsWith(L+':')).map(k=>S.best[k].streak))});
window.__gm=()=>G;window.__gmNext=()=>{if(G)next()};window.__gmT={DATA,task,check};
ov.addEventListener('click',e=>{
  const sb=e.target.closest('[data-say]');if(sb){const v=S.voice;S.voice=true;speak(sb.dataset.say,sb.dataset.l);S.voice=v;return}
  const b=e.target.closest('[data-a],[data-lang],[data-mode]');if(!b||b===ov||!ov.contains(b))return; /* body và khung cũng có data-lang: chỉ nhận nút trong khung trò chơi */
  if(b.dataset.lang){S.lang=b.dataset.lang;save();startScreen();$('[data-lang="'+S.lang+'"]',ov).focus();return}
  if(b.dataset.mode){S.mode[lang()]=b.dataset.mode;save();startScreen();$('[data-mode="'+b.dataset.mode+'"]',ov).focus();return}
  const a=b.dataset.a;
  if(a==='close')ov.close();else if(a==='start'||a==='again')start();else if(a==='menu'){if(G)clearInterval(G.t);G=null;startScreen()}
  else if(a==='wrong')start(wrongIds(lang(),DATA[lang()].items()));
  else if(a==='review')start(G.missIds);else if(a==='next')next();else if(a==='over')over();
  else if(a==='quit'){if(G&&G.ok+G.miss.length>0){G.lives=0;over()}else{if(G)clearInterval(G.t);G=null;startScreen()}}
  else if(a==='hear'){if(G&&G.cur){const v=S.voice;S.voice=true;speak(G.cur.say,G.cur.sayL);S.voice=v;const i=$('#gm-in',ov);if(i)i.focus({preventScroll:true})}}
  else if(a==='skip'){if(G&&G.state==='ask')fail('Bỏ qua.')}
  else if(a==='hint'){if(!G||G.state!=='ask')return;const h=G.task.hint;G.hintN++;const inp=$('#gm-in',ov);
    const show=h.slice(0,Math.min(h.length-1,G.hintN*Math.max(1,Math.ceil(h.length/5))));
    $('.gm-fb',ov).className='gm-fb hint';$('.gm-fb',ov).innerHTML='<p>Bắt đầu bằng <b class="'+(G.L==='en'?'eng':FONT[G.L])+'">'+esc(show)+'…</b> <span>Dùng gợi ý thì từ này được ít điểm hơn.</span></p>';inp.focus()}});
/* cảm ứng: chạm nút không cướp con trỏ của ô gõ, bàn phím đứng yên */
ov.addEventListener('mousedown',e=>{if(TOUCH&&e.target.closest('.gm-play button'))e.preventDefault()});
ov.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&G&&(G.state==='wrong'||G.state==='over'||G.state==='ok')&&e.target.id!=='gm-in'&&!e.target.closest('.gm-x')){e.preventDefault();G.state==='over'?over():next()}});
})();
