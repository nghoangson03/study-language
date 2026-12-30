/* ===== en.js · phần tiếng Anh: hiển thị bài học, phòng bài tập, thẻ nhớ, vở viết, máy ghi âm, đồng hồ, sổ điểm, sổ lỗi =====
   Dữ liệu ở js/en-data.js. Các khoá lưu trong máy (i7_…) giữ nguyên định dạng cũ. */

const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const changed=()=>document.dispatchEvent(new Event('progress')); /* báo trang chính và mục lục tính lại tiến độ */

/* ---------- quy đổi và máy tính band ---------- */
const toBand=(raw,tab)=>{for(const[r,b]of tab)if(raw>=r)return b;return 2};
const overall=a=>{const s=a.reduce((x,y)=>x+y,0)/4,f=s-Math.floor(s);return Math.floor(s)+(f<.25?0:f<.75?.5:1)};
function nextRaw(raw,tab){const cur=toBand(raw,tab);for(let i=tab.length-1;i>=0;i--)if(tab[i][1]>cur)return{n:tab[i][0]-raw,b:tab[i][1]};return null}
const bandTag=v=>'<span class="tag '+(v>=7?'g':v>=6.5?'w':'b')+'">'+v.toFixed(1)+'</span>';
function calcBox(ids,out){
  const [l,r,w,s]=ids.map(i=>+$(i).value||0),lb=toBand(l,L_TAB),rb=toBand(r,R_TAB),ov=overall([lb,rb,w,s]),sum=lb+rb+w+s;
  let t='Đạt mục tiêu 7.0. Vẫn nên giữ đệm: Writing hoặc Speaking tụt 0.5 là có thể mất band.';
  if(ov<7){const nl=nextRaw(l,L_TAB),nr=nextRaw(r,R_TAB);
    t='Tổng 4 điểm là <b>'+sum.toFixed(1)+'</b>, cần 27, còn thiếu <b>'+(27-sum).toFixed(1)+'</b>. Cách rẻ nhất thường là Listening và Reading: '+
      [nl&&'thêm <b>'+nl.n+' câu</b> Listening lên '+nl.b.toFixed(1),nr&&'thêm <b>'+nr.n+' câu</b> Reading lên '+nr.b.toFixed(1)].filter(Boolean).join(', ')+'.'}
  $(out).innerHTML='<div class="calc-out"><div class="calc-4">'+[['Listening',lb],['Reading',rb],['Writing',w],['Speaking',s]].map(x=>'<div><small>'+x[0]+'</small><b>'+x[1].toFixed(1)+'</b></div>').join('')+
    '</div><div class="calc-ov"><small>Overall</small><b>'+ov.toFixed(1)+'</b></div></div><p>'+t+'</p>'}
[[['#cL','#cR','#cW','#cS'],'#cOut'],[['#k1','#k2','#k3','#k4'],'#kOut']].forEach(([ids,out])=>{ids.forEach(i=>$(i).addEventListener('input',()=>calcBox(ids,out)));calcBox(ids,out)});

/* ---------- Writing Task 2: 5 dạng đề, 12 câu tự chấm ---------- */
$('#wt2types').innerHTML=WT2T.map(t=>'<details><summary>'+t.n+'</summary><p class="mini">Câu đề điển hình: <i class="eng">'+t.c+'</i></p><ol>'+
  t.s.map(x=>'<li>'+x+'</li>').join('')+'</ol><div class="note">'+t.w+'</div></details>').join('');
{const G=[...new Set(RUB.map(r=>r[0]))],box=$('#wt2Rubric');
 box.innerHTML='<p>Tự chấm sau mỗi bài. Dưới 9/12 thì bài đó chưa ở mức 7.0: sửa lại trước khi viết bài mới.</p>'+
  G.map(g=>'<h4>'+g+'</h4><div class="checks">'+RUB.filter(r=>r[0]===g).map(r=>'<label class="chk"><input type="checkbox" class="rb"><span>'+r[1]+'</span></label>').join('')+'</div>').join('')+
  '<div class="rub-out" aria-live="polite"><span id="rbOut"></span><button type="button" class="lk" id="rbClear">Bỏ chọn hết</button></div>';
 const upd=()=>{const n=$$('.rb',box).filter(x=>x.checked).length;
  $('#rbOut').innerHTML='<b>'+n+'/12</b> '+(!n?'Chọn các ý bài bạn đã đạt.':n>=11?'<span class="tag g">Rất tốt, bài này có thể quanh 7.0 trở lên</span>':n>=9?'<span class="tag w">Gần đạt, sửa '+(12-n)+' điểm còn thiếu</span>':'<span class="tag b">Còn ở mức 6.0–6.5, sửa chính bài này theo các ý chưa đạt</span>')};
 box.addEventListener('change',upd);$('#rbClear').onclick=()=>{$$('.rb',box).forEach(x=>x.checked=false);upd()};upd()}

/* ---------- vở viết ---------- */
(()=>{
  const pad=$('#wtPad'),task=$('#wtTask'),clock=$('#wtClock'),msg=$('#wtMsg'),box=$('#wtDrafts');
  const words=t=>t.trim().split(/\s+/).filter(Boolean).length,mins=()=>task.value==='2'?40:20,need=()=>task.value==='2'?250:150;
  let timer=0;
  const count=()=>{const n=words(pad.value),m=need();$('#wtCount').innerHTML='<b>'+n+'</b>/'+m+' từ';$('#wtCount').classList.toggle('ok',n>=m)};
  const stop=()=>{clearInterval(timer);timer=0;$('#wtStart').lastChild.textContent='Bấm giờ';clock.classList.remove('low')};
  task.onchange=()=>{stop();clock.textContent=mmss(mins()*60);count()};
  $('#wtStart').onclick=()=>{stop();const end=Date.now()+mins()*60000;$('#wtStart').lastChild.textContent='Bấm lại từ đầu';msg.textContent='';
    timer=setInterval(()=>{const left=Math.max(0,Math.round((end-Date.now())/1000));clock.textContent=mmss(left);clock.classList.toggle('low',left<=300);
      if(!left){stop();beep(3);msg.textContent='Hết giờ. Đếm số từ và tự chấm bằng 12 câu hỏi phía trên.'}},500);pad.focus()};
  $('#wtStop').onclick=()=>{stop();msg.textContent='Đã dừng đồng hồ.'};
  pad.value=LS.get('pad','');pad.addEventListener('input',()=>{count();LS.set('pad',pad.value)});count();
  const save=()=>{const d=LS.get('drafts',[]);d.unshift({t:Date.now(),k:task.value,v:pad.value,p:$('#wtPromptBox').hidden?'':$('#wtPromptBox').dataset.p||''});LS.set('drafts',d.slice(0,30));list()};
  $('#wtSave').onclick=()=>{if(!pad.value.trim()){msg.textContent='Chưa có gì để lưu.';return}save();msg.textContent='Đã lưu bản nháp trên máy này.'};
  $('#wtNew').onclick=()=>{if(pad.value.trim()){const d=LS.get('drafts',[]);if(!d.some(x=>x.v===pad.value))save();msg.textContent='Bài cũ đã được cất vào “Bài đã lưu”.'}pad.value='';LS.set('pad','');count();pad.focus()};
  $('#wtPrompt').onclick=()=>{const a=task.value==='2'?PROMPTS:T1PROMPTS,b=$('#wtPromptBox');let t;do t=a[Math.random()*a.length|0];while(a.length>1&&t===b.dataset.p);
    b.dataset.p=t;b.hidden=false;b.innerHTML='<small>Đề bài</small><p class="eng" lang="en">'+esc(t)+'</p>'};
  function list(){
    const d=LS.get('drafts',[]);
    box.innerHTML=d.length?'<h3>Bài đã lưu</h3>'+d.map((x,i)=>'<details><summary><span>Task '+x.k+' · '+words(x.v||'')+' từ <small>'+new Date(x.t).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})+'</small></span></summary>'+
      (x.p?'<p class="mini">Đề: '+esc(x.p)+'</p>':'')+'<div class="psg draft" lang="en">'+esc(x.v||'')+'</div><div class="row"><button type="button" class="btn sm" data-o="'+i+'">Mở để viết tiếp</button><button type="button" class="btn gh sm" data-c="'+i+'">Chép ra</button><button type="button" class="btn gh sm" data-x="'+i+'">Xoá</button></div></details>').join(''):''}
  box.addEventListener('click',async e=>{
    const b=e.target.closest('[data-o],[data-c],[data-x]');if(!b)return;const d=LS.get('drafts',[]);
    if(b.dataset.c){try{await navigator.clipboard.writeText(d[+b.dataset.c].v);toast('Đã chép bài viết.')}catch(x){toast('Trình duyệt không cho chép. Hãy bôi đen rồi chép tay.')}}
    else if(b.dataset.x){if(await ask({title:'Xoá bài viết này?',text:'Bài đã xoá không lấy lại được.',yes:'Xoá bài',danger:1})){d.splice(+b.dataset.x,1);LS.set('drafts',d);list()}}
    else{const x=d[+b.dataset.o];if(pad.value.trim()&&pad.value!==x.v&&!d.some(y=>y.v===pad.value))save();
      task.value=x.k;task.onchange();pad.value=x.v;LS.set('pad',x.v);count();reveal($('#wt-pad'));pad.focus({preventScroll:true})}});
  list();
})();

/* ---------- bài tập ---------- */
function scoreAdd(bank,ok){const s=LS.get('scores',{});s[bank]=s[bank]||{c:0,t:0};s[bank].t++;if(ok)s[bank].c++;LS.set('scores',s);changed()}
const DRILLS={
 dist:{g:'Listening',n:'Bắt distractor',d:'Người nói đổi ý giữa chừng',items:DIST},
 spell:{g:'Listening',n:'Chính tả',d:'Nghe hoặc xem nghĩa, gõ lại cho đúng',items:SPELL},
 lisnum:{g:'Listening',n:'Số, ngày, word limit',d:'Ghi đúng số, tên, giờ, giá tiền',items:LISNUM},
 tfng:{g:'Reading',n:'True / False / Not Given',d:'So ý, không so từ',items:TFNG,p:TFNG_PSG},
 ynng:{g:'Reading',n:'Yes / No / Not Given',d:'Quan điểm của tác giả',items:YNNG},
 head:{g:'Reading',n:'Matching Headings',d:'Tìm ý chính của đoạn',items:HEADQ,p:HEAD_PSG},
 para:{g:'Reading',n:'Paraphrase',d:'Cùng ý, khác từ',items:PARA},
 t1:{g:'Writing',n:'Nâng cấp câu Task 1',d:'Chọn cách viết band 7',items:T1Q},
 link:{g:'Writing',n:'Liên kết & mạch lạc',d:'Nối ý cho Task 2',items:LINK},
 coll:{g:'Writing',n:'Collocation',d:'Từ nào đi với từ nào',items:COLL},
 wform:{g:'Writing',n:'Từ loại',d:'Danh, động, tính, trạng',items:WFORM},
 gram:{g:'Ngữ pháp',n:'Tìm lỗi sai',d:'4 lỗi hay mất điểm',items:GRAM},
 art:{g:'Ngữ pháp',n:'Mạo từ & danh từ đếm được',d:'a, an, the hay để trống',items:ART},
 tense:{g:'Ngữ pháp',n:'Thì & hoà hợp chủ vị',d:'Chia đúng động từ',items:TENSE},
 cond:{g:'Ngữ pháp',n:'Điều kiện & mệnh đề quan hệ',d:'If, who, which, that',items:COND},
 pass:{g:'Ngữ pháp',n:'Bị động, phân từ, câu phức',d:'Cấu trúc nên có ở band 7',items:PASS},
 viet:{g:'Ngữ pháp',n:'Lỗi kinh điển của người Việt',d:'Dịch từng chữ là sai',items:VIET}};
Object.assign(DRILLS,VSD);Object.assign(VOC,VSVOC); /* phần VSTEP: data/vstep-en.js */
/* nhóm bài tập theo môn đang học. Ngữ pháp dùng chung */
const DRILL_G={en:['Listening','Reading','Writing','Ngữ pháp'],vstep:['VSTEP','Ngữ pháp']};
const drillKeys=(l=Nav.home)=>Object.keys(DRILLS).filter(k=>(DRILL_G[l]||DRILL_G.en).includes(DRILLS[k].g));
const drillRun=(host,k,o)=>Quiz.run(host,{items:DRILLS[k].items,passage:DRILLS[k].p,bank:k,...o});
/* bài tập nằm ngay trong bài học */
[['#drillDist','dist'],['#drillSpell','spell'],['#drillTFNG','tfng'],['#drillHead','head'],['#drillT1','t1'],['#drillGram','gram']].forEach(([h,k])=>drillRun($(h),k));

const accTag=s=>!s||!s.t?'<em>chưa làm</em>':'<em class="'+(s.c/s.t>=.8?'g':s.c/s.t>=.6?'w':'b')+'">'+Math.round(s.c/s.t*100)+'% đúng</em>';
const deckBtn=(attr,b,small,left,right,pct)=>'<button type="button" class="deck" '+attr+'><b>'+b+'</b>'+(small?'<small>'+small+'</small>':'')+'<span class="deck-f"><span>'+left+'</span>'+right+'</span><span class="bar"><i style="width:'+pct+'%"></i></span></button>';
const crumb=(act,back,rest)=>'<div class="crumb"><button type="button" class="lk" data-a="'+act+'">'+icon('back')+back+'</button>'+(rest?'<span>'+rest+'</span>':'')+'</div>';

const Drill=(()=>{
  const root=$('#drillRoom');let now='';
  /* đang làm dở mà sang tra bài khác thì lúc quay lại vẫn còn nguyên */
  const live=()=>{const z=$('#drillHost .qz',root);return !!(z&&z.live())},away=()=>!/^en\/drill/.test(Nav.from);
  function home(){
    const s=LS.get('scores',{}),ks=drillKeys(),done=ks.filter(k=>s[k]&&s[k].t>=5),weak=done.sort((a,b)=>s[a].c/s[a].t-s[b].c/s[b].t)[0];
    root.innerHTML='<div class="top"><h1>Phòng bài tập</h1></div><p class="sub">'+ks.length+' bộ, '+ks.reduce((a,k)=>a+DRILLS[k].items.length,0)+' câu, câu nào cũng có giải thích ngay sau khi chọn.<span class="kb"> Dùng được bàn phím: <span class="nw"><kbd>1</kbd>–<kbd>4</kbd></span> chọn đáp án, <kbd>Enter</kbd> sang câu tiếp.</span></p>'+
      '<div class="row room-go"><button type="button" class="btn" data-a="mix">'+icon('shuffle')+'Trộn 10 câu bất kỳ</button>'+
      (weak&&s[weak].c/s[weak].t<.8?'<button type="button" class="btn gh" data-k="'+weak+'">Luyện bộ yếu nhất: '+DRILLS[weak].n+'</button>':'')+'</div>'+
      (DRILL_G[Nav.home]||DRILL_G.en).map(g=>'<h2>'+g+'</h2><div class="decks">'+Object.entries(DRILLS).filter(([,d])=>d.g===g).map(([k,d])=>
        deckBtn('data-k="'+k+'"',d.n,d.d,d.items.length+' câu',accTag(s[k]),s[k]&&s[k].t?s[k].c/s[k].t*100:0)).join('')+'</div>').join('')+
      (Object.keys(s).length?'<p class="room-end"><button type="button" class="lk" data-a="reset">Xoá thống kê bài tập</button></p>':'')}
  function open(k){
    const d=DRILLS[k];if(!d)return home();
    if(now===k&&live()&&away()){Nav.sub('drill',k);return}
    now=k;
    root.innerHTML=crumb('home','Phòng bài tập',d.g)+'<div class="top"><h1>'+d.n+'</h1></div><div id="drillHost"></div>';
    drillRun($('#drillHost'),k,{focus:1,keep:k});Nav.sub('drill',k);scrollTo(0,0)}
  function mix(back){
    if(back===true&&now==='mix'&&live()&&away())return;
    now='mix';const pool=drillKeys().filter(k=>k!=='spell').map(k=>[k,DRILLS[k]]).flatMap(([k,d])=>d.items.map(it=>({...it,bank:k,_p:d.p})));
    const items=shuffled(pool).slice(0,10).map(it=>it._p&&!/class=['"]psg/.test(it.q)?{...it,q:'<div class="psg">'+it._p+'</div>'+it.q}:it);
    root.innerHTML=crumb('home','Phòng bài tập')+'<div class="top"><h1>10 câu trộn</h1></div><div id="drillHost"></div>';
    Quiz.run($('#drillHost'),{items,focus:1,review:it=>'<p class="mini">Thuộc bộ: '+DRILLS[it.bank].n+'</p>'});Nav.sub('drill','mix');scrollTo(0,0)}
  root.addEventListener('click',async e=>{const b=e.target.closest('[data-k],.crumb [data-a],.room-go [data-a],.room-end [data-a]');if(!b)return;
    if(b.dataset.k)open(b.dataset.k);else if(b.dataset.a==='mix')mix();else if(b.dataset.a==='home')Nav.open('en/drill');
    else if(b.dataset.a==='reset'&&await ask({title:'Xoá thống kê bài tập?',text:'Tỉ lệ đúng của mọi bộ sẽ về trống. Lộ trình, thẻ nhớ và điểm thi thử không bị ảnh hưởng.',yes:'Xoá thống kê',danger:1})){LS.set('scores',{});home();changed()}});
  $('.nb[data-t="drill"]').addEventListener('click',()=>{if(!live()||!away())home()});home();
  Nav.subs.drill=k=>k==='mix'?mix(true):open(k);
  return{open:k=>{Nav.open('en/drill');open(k)},mix:()=>{Nav.open('en/drill');mix()},home,keys:drillKeys}})();

/* ---------- từ vựng ---------- */
const VOC_ALL=Object.entries(VOC).flatMap(([t,a])=>a.map(r=>({t,w:r[0],vi:r[1],ex:r[2]})));
/* từ người học tự lưu khi đọc: một bộ thẻ riêng, đứng đầu danh sách. i7_mine = [[từ, nghĩa, câu chứa từ], …] */
const Mine=(()=>{const name='Từ đã lưu';let a=LS.get('mine',[]);
  const sync=()=>{for(let i=VOC_ALL.length;i--;)if(VOC_ALL[i].t===name)VOC_ALL.splice(i,1);if(a.length){VOC[name]=a;a.forEach(r=>VOC_ALL.push({t:name,w:r[0],vi:r[1],ex:r[2]}))}else delete VOC[name]};
  const has=w=>{w=w.toLowerCase();return VOC_ALL.some(x=>x.w.toLowerCase()===w)};sync();
  return{name,has,add(w,vi,ex){if(has(w))return;a.unshift([w,vi,ex||w]);LS.set('mine',a);sync();changed()},drop(w){const i=a.findIndex(r=>r[0]===w);if(i<0)return;const [r]=a.splice(i,1);LS.set('mine',a);sync();changed();return()=>{a.splice(i,0,r);LS.set('mine',a);sync();changed()}}}})();
const vocKeys=()=>{const k=Object.keys(VOC);return VOC[Mine.name]?[Mine.name,...k.filter(x=>x!==Mine.name)]:k};
const known=()=>{const s=LS.get('fcs',{});return w=>(s[w]||0)>=2};
/* tô đậm cả cụm trong câu mẫu, kể cả khi đã chia thì, thêm s hoặc chen thêm vài từ; không thấy cả cụm thì tô từng từ */
const IRR={get:'got',go:'went|gone',rise:'rose|risen',grow:'grew|grown',overtake:'overtook'};
const wordRx=w=>{const e=w.toLowerCase().replace(/[^a-z’'-]/g,'');let s=e+"(?:e?s|e?d|ing|['’]s)?";
  if(/[ey]$/.test(e))s+='|'+e.slice(0,-1)+'(?:ing|ies|ied)';if(/[aeiou][^aeiouwxy]$/.test(e))s+='|'+e+e.slice(-1)+'(?:ing|ed)';if(IRR[e])s+='|'+IRR[e];return '(?:'+s+')'};
function markIn(ex,w){
  const ws=w.replace(/\(.*?\)/g,' ').replace(/^(?:be|not)\s/i,'').split(/\s+/).filter(x=>x&&!/^(?:an?|the|sth|sb|someone|someone['’]s|something|one['’]s|[.…]+)$/i.test(x));
  const m=ws.length&&ex.match(new RegExp('\\b'+ws.map(wordRx).join("\\s+(?:[\\w’'-]+\\s+){0,3}?")+'\\b','i'));
  if(m)return esc(ex.slice(0,m.index))+'<b>'+esc(m[0])+'</b>'+esc(ex.slice(m.index+m[0].length));
  const ps=ws.filter(x=>x.length>3);return ps.length?esc(ex).replace(new RegExp('\\b(?:'+ps.map(wordRx).join('|')+')\\b','gi'),'<b>$&</b>'):esc(ex)}
{const box=$('#vocTopics');
 box.insertAdjacentHTML('beforebegin','<div class="voc-q"><input type="search" id="vocQ" placeholder="Lọc theo cụm từ hoặc nghĩa tiếng Việt" aria-label="Lọc từ vựng"><span class="mini" id="vocN"></span></div>');
 const draw=()=>{const k=known(),q=norm($('#vocQ').value.trim());let n=0;
  box.innerHTML=vocKeys().map(t=>{const a=VOC[t],rows=a.filter(r=>!q||norm(r.join(' ')).includes(q));if(!rows.length)return'';n+=rows.length;const kn=a.filter(r=>k(r[0])).length;
   return '<details'+(q?' open':'')+'><summary><span>'+esc(t)+' <small>'+a.length+' cụm'+(kn?', thuộc '+kn:'')+'</small></span></summary><div class="tw"><table class="voc stk0"><tr><th></th><th>Cụm từ</th><th>Nghĩa</th><th>Câu mẫu</th></tr>'+
    rows.map(r=>'<tr data-w="'+esc(r[0])+'"><td>'+sayBtn(r[0])+'</td><td class="eng"><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td class="eng ex">'+esc(r[2])+(t===Mine.name?' <button type="button" class="ib" data-drop="'+esc(r[0])+'" aria-label="Bỏ '+esc(r[0])+' khỏi từ đã lưu">'+icon('trash')+'</button>':'')+'</td></tr>').join('')+
    '</table></div><button type="button" class="btn gh sm" data-deck="'+esc(t)+'">'+icon('layers')+'Học bằng thẻ nhớ</button></details>'}).join('')||'<p class="muted">Không có cụm nào khớp. Thử bỏ bớt chữ hoặc gõ nghĩa tiếng Việt.</p>';
  $('#vocN').textContent=q?n+' cụm khớp':VOC_ALL.length+' cụm, '+Object.keys(VOC).length+' chủ đề'};
 $('#vocQ').addEventListener('input',draw);draw();document.addEventListener('nav',e=>{if(e.detail.route==='en/voc'&&!$('#vocQ').value){const o=$$('details[open]',box).map(d=>$$('details',box).indexOf(d));draw();o.forEach(i=>{const d=$$('details',box)[i];if(d)d.open=true})}});
 box.addEventListener('click',e=>{const b=e.target.closest('[data-deck]'),d=e.target.closest('[data-drop]');if(b)Flash.open(b.dataset.deck);else if(d){const back=Mine.drop(d.dataset.drop),re=()=>{draw();const o=$('details',box);if(o&&VOC[Mine.name])o.open=true};re();toast('Đã bỏ “'+d.dataset.drop+'”.',()=>{back();re()})}})}
/* mở đúng một cụm (từ ô tìm kiếm) */
function vocOpen(w){Nav.open('en/voc');$('#vocQ').value='';$('#vocQ').dispatchEvent(new Event('input'));reveal($$('#vocTopics tr[data-w]').find(r=>r.dataset.w===w))}
$('#vocPara').innerHTML='<div class="tw"><table><tr><th>Từ thường (band 5–6)</th><th>Cách nói band 7 trở lên</th></tr>'+PARAPAIRS.map(p=>'<tr><td class="eng">'+p[0]+'</td><td class="eng"><b>'+p[1]+'</b></td></tr>').join('')+'</table></div>';
$('#vocPhrases').innerHTML='<div class="phr">'+PH.map(p=>'<div><h4>'+p[0]+'</h4><ul class="eng">'+p[1].split(' · ').map(x=>'<li>'+x+'</li>').join('')+'</ul></div>').join('')+'</div>';

/* ---------- thẻ nhớ ---------- */
const Flash=(()=>{
  const root=$('#flashRoom'),SIZE=20,MODES=[['ev','Anh sang Việt'],['ve','Việt sang Anh'],['au','Nghe rồi nhớ nghĩa']];
  let mode=LS.get('fcmode','ev'),topic='ALL',q=[],flip=false,total=0,ok=0,miss=new Set(),on=false;
  const list=t=>t==='ALL'?VOC_ALL:VOC_ALL.filter(x=>x.t===t),nm=t=>t==='ALL'?'Tất cả chủ đề':t;
  const seg=()=>'<div class="seg eq" role="group" aria-label="Kiểu thẻ">'+MODES.map(m=>'<button type="button" data-m="'+m[0]+'" aria-pressed="'+(m[0]===mode)+'">'+m[1]+'</button>').join('')+'</div>';
  function home(){
    on=false;const k=known(),last=LS.get('fcdeck','');
    root.innerHTML='<div class="top"><h1>Thẻ nhớ</h1></div><p class="sub">Chọn một chủ đề, mỗi lượt '+SIZE+' thẻ, thẻ chưa thuộc ra trước. Bấm “Nhớ rồi” hai lần ở hai lượt khác nhau thì thẻ được tính là đã thuộc.</p>'+
      '<div class="row room-go">'+(last&&(last==='ALL'||VOC[last])?'<button type="button" class="btn" data-k="'+esc(last)+'">Học tiếp: '+esc(nm(last))+'</button>':'')+seg()+'</div><h2>Chọn chủ đề</h2><div class="decks">'+
      ['ALL',...vocKeys().sort((a,b)=>a===Mine.name?-1:b===Mine.name?1:Nav.home==='vstep'?b.startsWith('VSTEP')-a.startsWith('VSTEP'):0)].map(t=>{const a=list(t),n=a.filter(x=>k(x.w)).length;return deckBtn('data-k="'+esc(t)+'"',esc(nm(t)),'',a.length+' thẻ','<em>thuộc '+n+'</em>',n/a.length*100)}).join('')+
      '</div><p class="room-end"><button type="button" class="lk" data-a="reset">Xoá tiến độ thẻ</button></p>'}
  function start(t,only){
    topic=t;LS.set('fcdeck',t);const s=LS.get('fcs',{});
    q=(only||shuffled(list(t)).sort((a,b)=>(s[a.w]||0)-(s[b.w]||0)).slice(0,SIZE)).slice();
    total=q.length;ok=0;miss=new Set();flip=false;on=true;draw();scrollTo(0,0)}
  function draw(){
    const c=q[0];
    if(!c){const kn=known(),a=list(topic),n=a.filter(x=>kn(x.w)).length,bad=[...miss];
      root.innerHTML=crumb('home','Chọn chủ đề khác',esc(nm(topic)))+'<div class="top"><h1>Xong lượt này</h1></div><div class="qz-r">'+gradeBox(total-bad.length,total,bad.length?'Quên '+bad.length+' thẻ.':'Nhớ hết cả lượt.',bad.length?'Ôn lại ngay những thẻ đó, để sang hôm sau là phải học lại từ đầu.':'Đã thuộc '+n+'/'+a.length+' thẻ của bộ này.')+
        '<div class="row">'+(bad.length?'<button type="button" class="btn" data-a="miss">Ôn '+bad.length+' thẻ vừa quên</button>':'')+'<button type="button" class="btn'+(bad.length?' gh':'')+'" data-a="more">'+Math.min(SIZE,a.length)+' thẻ tiếp</button></div>'+
        (bad.length?'<div class="tw"><table class="voc">'+bad.map(w=>{const x=VOC_ALL.find(y=>y.w===w);return '<tr><td>'+sayBtn(w)+'</td><td class="eng"><b>'+esc(w)+'</b></td><td>'+esc(x.vi)+'</td></tr>'}).join('')+'</table></div>':'')+'</div>';return}
    const say='<button type="button" class="say big" data-en="'+esc(c.w)+'" aria-label="Nghe lại">'+icon('volume')+'</button>';
    const front=mode==='ve'?'<p class="fl-vi">'+esc(c.vi)+'</p>':mode==='au'?say+'<p class="muted">Nghe rồi nhớ lại nghĩa</p>':'<p class="fl-w eng" lang="en">'+esc(c.w)+'</p>';
    const back='<p class="fl-w eng" lang="en">'+esc(c.w)+'</p><p class="fl-vi">'+esc(c.vi)+'</p><p class="fl-ex eng" lang="en">'+markIn(c.ex,c.w)+' '+sayBtn(c.ex,'câu mẫu')+'</p>';
    root.innerHTML=crumb('home','Chọn chủ đề khác',esc(nm(topic)))+
      '<div class="fl-top"><span>Còn '+q.length+' thẻ</span><span class="bar"><i style="width:'+(total-q.length)/total*100+'%"></i></span><span>nhớ '+ok+'/'+total+'</span></div>'+
      '<div class="flash'+(flip?' flip':'')+'" data-a="flip"><small>'+esc(c.t)+'</small><div>'+(flip?back:front)+'</div>'+(flip?swipeTip():'<span class="fl-tip">Bấm vào thẻ để xem nghĩa</span>')+'</div>'+
      '<div class="fl-btns">'+(flip?'<button type="button" class="btn gh no" data-a="no">Chưa nhớ <kbd>1</kbd></button><button type="button" class="btn yes" data-a="yes">Nhớ rồi <kbd>2</kbd></button>':
        '<button type="button" class="btn" data-a="flip">Lật thẻ <kbd>Space</kbd></button>')+'</div><div class="row center">'+seg()+'</div>';
    if((mode==='au'&&!flip)||(mode==='ve'&&flip))Say.say(c.w,$('.say.big',root))}
  function rate(good){
    const c=q.shift(),s=LS.get('fcs',{});if(good){ok++;if(!miss.has(c.w))s[c.w]=Math.min(3,(s[c.w]||0)+1)}else{s[c.w]=0;miss.add(c.w);q.splice(Math.min(4,q.length),0,c)}
    LS.set('fcs',s);flip=false;draw();if(!q.length)changed()}
  const doFlip=()=>{flip=!flip;draw()};
  swipeCard(root,'.flash.flip',rate);
  root.addEventListener('click',async e=>{
    if(e.target.closest('[data-en]'))return;const b=e.target.closest('[data-k],[data-m],[data-a]');if(!b)return;
    if(b.dataset.m){mode=b.dataset.m;LS.set('fcmode',mode);flip=false;on?draw():home();return}
    if(b.dataset.k){start(b.dataset.k);Nav.sub('flash',b.dataset.k);return}
    const a=b.dataset.a;
    if(a==='flip')doFlip();else if(a==='yes')rate(true);else if(a==='no')rate(false);else if(a==='home')Nav.open('en/flash');
    else if(a==='more')start(topic);else if(a==='miss')start(topic,VOC_ALL.filter(x=>miss.has(x.w)));
    else if(a==='reset'&&await ask({title:'Xoá tiến độ thẻ nhớ?',text:'Mọi thẻ sẽ về trạng thái chưa thuộc.',yes:'Xoá tiến độ thẻ',danger:1})){LS.set('fcs',{});home();changed()}});
  document.addEventListener('keydown',e=>{
    if(!on||!q.length||!$('#s-flash').classList.contains('on')||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,dialog,#game'))return;
    if(e.code==='Space'||e.key==='Enter'){e.preventDefault();doFlip()}
    else if(e.key==='r'||e.key==='R')Say.say(q[0].w);
    else if(flip&&(e.key==='2'||e.key==='ArrowRight'))rate(true);else if(flip&&(e.key==='1'||e.key==='ArrowLeft'))rate(false)});
  /* đang học dở mà sang mục khác thì lúc quay lại vẫn còn nguyên */
  const live=()=>on&&q.length>0&&q.length<total&&!/^en\/flash/.test(Nav.from);
  $('.nb[data-t="flash"]').addEventListener('click',()=>{if(live())draw();else home()});home();
  Nav.subs.flash=t=>{if((t==='ALL'||VOC[t])&&!(live()&&t===topic))start(t)};
  return{open:t=>{Nav.open('en/flash');start(t);Nav.sub('flash',t)},has:t=>t==='ALL'||!!VOC[t]}})();

/* ---------- Speaking ---------- */
const qBank=(a,note)=>a.map(t=>'<details><summary>'+t[0]+'</summary><ul class="qa">'+t.slice(1).map(q=>'<li>'+sayBtn(q)+'<span class="eng">'+q+'</span></li>').join('')+'</ul><p class="mini">'+note+'</p></details>').join('');
$('#p1bank').innerHTML=qBank(P1,'Mỗi câu trả lời <b>2–3 câu</b> theo công thức 3 lớp. Ghi âm cả chủ đề (khoảng 90 giây) rồi nghe lại và đếm số lần ngừng tìm từ.');
$('#p3bank').innerHTML=qBank(P3,'Mỗi câu trả lời <b>4–6 câu</b>, dùng 1 trong 4 mẫu lập luận. Bắt buộc có 1 lý do, 1 ví dụ, 1 câu nhượng bộ hoặc giả định.');
(()=>{
  const box=$('#p2box');let t=0,card='';
  box.innerHTML='<div class="cue"><div class="cue-c" id="p2card"></div><div class="cue-s"><span class="timer" id="p2clock">01:00</span><p id="p2phase">1 phút chuẩn bị, rồi 2 phút nói</p>'+
    '<div class="row"><button type="button" class="btn" id="p2go">'+icon('play')+'Bắt đầu</button><button type="button" class="btn gh" id="p2new">'+icon('dice')+'Thẻ khác</button></div></div></div>'+
    '<p class="mini">Khung nói: 0–15 giây giới thiệu · 15–45 bối cảnh · 45–90 phần chính · 90–120 cảm nghĩ. Bật máy ghi âm bên dưới rồi nghe lại, đây là bước quan trọng nhất.</p>';
  const pick=()=>{let c;do c=P2[Math.random()*P2.length|0];while(c===card);card=c;
    $('#p2card').innerHTML='<b>'+c+' '+sayBtn(c)+'</b><p>You should say:</p><ul><li>when or where it happened</li><li>who was involved</li><li>what exactly happened</li></ul><p>and explain how you felt about it.</p>'};
  const stop=()=>{clearInterval(t);t=0;$('#p2go').innerHTML=icon('play')+'Bắt đầu'};
  $('#p2new').onclick=()=>{stop();$('#p2clock').textContent='01:00';$('#p2phase').textContent='1 phút chuẩn bị, rồi 2 phút nói';pick()};
  $('#p2go').onclick=()=>{
    if(t){stop();$('#p2phase').textContent='Đã dừng.';return}
    let talk=false,end=Date.now()+60000;$('#p2go').innerHTML='Dừng';$('#p2phase').textContent='Chuẩn bị: viết từ khoá, đừng viết câu.';
    t=setInterval(()=>{const left=Math.max(0,Math.round((end-Date.now())/1000));$('#p2clock').textContent=mmss(left);if(left)return;
      if(!talk){talk=true;end=Date.now()+120000;beep(1);$('#p2phase').textContent='Nói: đủ 2 phút, đừng dừng sớm.'}
      else{stop();beep(3);$('#p2phase').textContent='Hết giờ. Nghe lại bản ghi âm và ghi 3 lỗi.'}},300)};
  pick();
})();
(()=>{
  const box=$('#recBox');
  box.innerHTML='<div class="rec"><button type="button" class="btn" id="rcGo">'+icon('rec')+'Ghi âm</button><span id="rcState" class="mini">Bản ghi chỉ nằm trong trang này, không lưu ra file và không gửi đi đâu. Tải lại trang là mất.</span></div><div id="rcList"></div>';
  let mr=null,n=0,t0=0,tick=0;const st=$('#rcState'),go=$('#rcGo');
  go.onclick=async()=>{
    if(mr&&mr.state==='recording'){mr.stop();return}
    try{
      Say.stop();Voice.mic(true);const s=await navigator.mediaDevices.getUserMedia({audio:true}),chunks=[];mr=new MediaRecorder(s);
      mr.ondataavailable=e=>chunks.push(e.data);
      mr.onstop=()=>{clearInterval(tick);s.getTracks().forEach(x=>x.stop());Voice.mic(false);go.innerHTML=icon('rec')+'Ghi âm';go.classList.remove('danger');n++;st.textContent='Nghe lại và ghi ra: chỗ ngừng lâu, từ lặp, âm cuối bị rơi, lỗi thì.';
        const d=document.createElement('div');d.className='rec-i';d.innerHTML='<b>Bản ghi '+n+'</b> <small>'+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+', '+mmss(Math.round((Date.now()-t0)/1000))+'</small><audio controls src="'+URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||'audio/webm'}))+'"></audio>';$('#rcList').prepend(d)};
      mr.start();t0=Date.now();go.innerHTML='Dừng ghi';go.classList.add('danger');tick=setInterval(()=>{st.innerHTML='<span class="tag b">Đang ghi '+mmss(Math.round((Date.now()-t0)/1000))+'</span>'},500);
    }catch(e){Voice.mic(false);st.innerHTML='Không dùng được micro. Hãy cho phép trang dùng micro trong thanh địa chỉ, rồi bấm Ghi âm lại.'}}
})();

/* ---------- đồng hồ thi: chạy tiếp khi sang mục khác, giờ còn lại hiện ở mục lục ---------- */
const Clock=(()=>{
  let total=0,left=0,end=0,t=0,name='';const big=$('#bigClock'),msg=$('#tMsg'),go=$('#tStart');
  const nav=document.createElement('em');$('.nb[data-t="tools"]').appendChild(nav);
  const draw=()=>{big.textContent=mmss(Math.max(0,left));$('#clockBar').style.width=(total?left/total*100:0)+'%';big.classList.toggle('low',!!t&&left<=60);nav.textContent=t?mmss(left):''};
  const pause=()=>{clearInterval(t);t=0;go.lastChild.textContent=left&&left<total?'Chạy tiếp':'Chạy';draw()};
  function set(m,label){pause();total=left=m*60;name=label;$$('#clockBox .tmr').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));go.lastChild.textContent='Chạy';msg.textContent=label+': đã đặt '+m+' phút. Bấm Chạy.';draw()}
  $$('#clockBox .tmr').forEach(b=>b.onclick=()=>set(+b.dataset.m,$('b',b).textContent));
  go.onclick=()=>{if(!left){msg.textContent='Chọn một mốc thời gian trước đã.';return}if(t)return;end=Date.now()+left*1000;msg.textContent=name+' đang chạy. Sang mục khác đồng hồ vẫn chạy.';
    t=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));draw();if(!left){pause();beep(4);msg.textContent='Hết giờ '+name+'.';toast('Hết giờ '+name+'.')}},300);draw()};
  $('#tPause').onclick=()=>{if(t){pause();msg.textContent='Đang tạm dừng.'}};
  $('#tReset').onclick=()=>{if(total)set(total/60,name)};draw();
  return{set:m=>{const b=$('#clockBox .tmr[data-m="'+m+'"]');if(b)b.click()}}})();

/* ---------- việc cần nhớ ngày thi ---------- */
$('#examChk').innerHTML=EXAM.map((t,i)=>{const d=LS.get('exam',{});return '<label class="chk'+(d[i]?' done':'')+'"><input type="checkbox" data-i="'+i+'"'+(d[i]?' checked':'')+'><span>'+t+'</span></label>'}).join('');
$('#examChk').addEventListener('change',e=>{const d=LS.get('exam',{});d[e.target.dataset.i]=e.target.checked;LS.set('exam',d);e.target.closest('.chk').classList.toggle('done',e.target.checked)});

/* ---------- sổ điểm thi thử ---------- */
const SMALL=matchMedia('(max-width:599px)');SMALL.addEventListener('change',()=>mockRender());
function mockRender(){
  const a=LS.get('mocks',[]),t=$('#mTable'),box=$('#mChart');
  t.innerHTML=a.length?'<tr><th>Ngày</th><th>Đề</th><th>L</th><th>R</th><th>W</th><th>S</th><th>Overall</th><th></th></tr>'+a.map((m,i)=>{const lb=toBand(m.l,L_TAB),rb=toBand(m.r,R_TAB);
    return '<tr><td class="tnum">'+esc(m.d)+'</td><td>'+esc(m.n)+'</td><td>'+lb.toFixed(1)+' <small>('+m.l+')</small></td><td>'+rb.toFixed(1)+' <small>('+m.r+')</small></td><td>'+(+m.w).toFixed(1)+'</td><td>'+(+m.s).toFixed(1)+'</td><td>'+bandTag(overall([lb,rb,m.w,m.s]))+'</td><td><button type="button" class="ib md" data-i="'+i+'" aria-label="Xoá bài '+esc(m.n)+'">'+icon('trash')+'</button></td></tr>'}).join('')
    :'<tr><td class="empty">Chưa có bài thi thử nào. Làm 1 full test rồi ghi điểm vào đây: có đo mới biết mình đang tiến hay đứng.</td></tr>';
  $$('.md',t).forEach(b=>b.onclick=()=>{const i=+b.dataset.i,x=LS.get('mocks',[]),[m]=x.splice(i,1);LS.set('mocks',x);mockRender();
    toast('Đã xoá “'+m.n+'” khỏi sổ điểm.',()=>{const y=LS.get('mocks',[]);y.splice(i,0,m);LS.set('mocks',y);mockRender()})});
  t.classList.remove('stk');stackTables(t.parentNode);
  if(a.length<2){box.innerHTML=a.length?'<p class="mini">Ghi thêm 1 bài nữa để thấy đường tiến bộ.</p>':'';return}
  /* đường band overall theo từng lần thi; vạch đứt là mục tiêu 7.0 */
  const P=a.slice().reverse().map(m=>({m,v:overall([toBand(m.l,L_TAB),toBand(m.r,R_TAB),m.w,m.s])}));
  const sm=SMALL.matches,W=sm?360:720,H=sm?214:230,L=sm?26:38,R=sm?40:92,T=18,B=30,lo=Math.min(5,Math.floor(Math.min(...P.map(p=>p.v)))),hi=9,x=i=>L+i*(W-L-R)/(P.length-1),y=v=>H-B-(v-lo)/(hi-lo)*(H-T-B);
  let g='';for(let v=lo;v<=hi;v++)g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'" class="cg"/><text x="'+(L-10)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>';
  const last=P[P.length-1],ly=y(last.v),ty=y(7),near=Math.abs(ly-ty)<16;
  box.innerHTML='<figure class="mchart"><figcaption>Band overall qua '+P.length+' lần thi thử</figcaption><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Band overall lần đầu '+P[0].v.toFixed(1)+', lần gần nhất '+last.v.toFixed(1)+'">'+g+
    '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+ty+'" y2="'+ty+'" class="ct"/>'+(sm?'<text x="'+(L+4)+'" y="'+(ty-6)+'">Mục tiêu 7.0</text>':near?'':'<text x="'+(W-R+10)+'" y="'+(ty+4)+'">Mục tiêu 7.0</text>')+
    '<path d="'+P.map((p,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(p.v).toFixed(1)).join('')+'" class="cl"/>'+P.map((p,i)=>'<circle cx="'+x(i)+'" cy="'+y(p.v)+'" r="4.5" class="cd"/>').join('')+
    '<text x="'+(W-R+12)+'" y="'+(ly+5)+'" class="ce">'+last.v.toFixed(1)+'</text><text x="'+L+'" y="'+(H-6)+'">'+esc(P[0].m.d)+'</text><text x="'+(W-R)+'" y="'+(H-6)+'" text-anchor="end">'+esc(last.m.d)+'</text>'+
    '<line class="cx" y1="'+T+'" y2="'+(H-B)+'" visibility="hidden"/>'+P.map((p,i)=>'<rect x="'+(x(i)-(W-L-R)/(P.length-1)/2)+'" y="0" width="'+(W-L-R)/(P.length-1)+'" height="'+(H-B)+'" fill="transparent" tabindex="0" data-i="'+i+'" aria-label="'+esc(p.m.d+' '+p.m.n)+': overall '+p.v.toFixed(1)+'"/>').join('')+'</svg><div class="ctip" hidden></div></figure>';
  const tip=$('.ctip',box),cx=$('.cx',box),show=e=>{const r=e.target.closest('rect[data-i]');if(!r)return;const p=P[+r.dataset.i],i=+r.dataset.i;cx.setAttribute('x1',x(i));cx.setAttribute('x2',x(i));cx.setAttribute('visibility','visible');
    tip.hidden=false;tip.innerHTML='<b>'+p.v.toFixed(1)+'</b><span></span><small>L '+toBand(p.m.l,L_TAB)+' · R '+toBand(p.m.r,R_TAB)+' · W '+(+p.m.w)+' · S '+(+p.m.s)+'</small>';$('span',tip).textContent=p.m.n+', '+p.m.d;
    const fw=tip.parentNode.clientWidth,h=tip.offsetWidth/2;tip.style.left=Math.max(h,Math.min(fw-h,x(i)/W*fw))+'px'},hideT=()=>{tip.hidden=true;cx.setAttribute('visibility','hidden')};
  const sv=$('svg',box);sv.addEventListener('pointermove',show);sv.addEventListener('focusin',show);sv.addEventListener('pointerleave',hideT);sv.addEventListener('focusout',hideT)}
$('#mForm').onsubmit=e=>{e.preventDefault();
  const v=i=>+$(i).value||0,f=['#mL','#mR','#mW','#mS'];if(f.every(i=>!$(i).value)){toast('Nhập điểm trước khi thêm.');$('#mL').focus();return}
  const a=LS.get('mocks',[]);a.unshift({d:$('#mDate').value||today(),n:$('#mName').value.trim()||'Bài thi thử',l:v('#mL'),r:v('#mR'),w:v('#mW'),s:v('#mS')});a.sort((x,y)=>String(y.d).localeCompare(String(x.d)));
  LS.set('mocks',a);$('#mName').value='';f.forEach(i=>$(i).value='');mockRender();changed();toast('Đã ghi vào sổ điểm.')};
$('#mDate').value=today();mockRender();

/* ---------- sổ lỗi ---------- */
function errRender(){
  const a=LS.get('errs',[]),t=$('#eTable'),st=$('#eStats');
  if(!a.length){t.innerHTML='<tr><td class="empty">Chưa ghi lỗi nào. Mỗi ngày ghi 3 lỗi, sau 3 tuần sẽ thấy rõ loại lỗi nào đang lấy điểm của mình.</td></tr>';st.innerHTML='';return}
  t.innerHTML='<tr><th>Ngày</th><th>Kỹ năng</th><th>Loại lỗi</th><th>Chi tiết</th><th></th></tr>'+a.map((e,i)=>'<tr><td class="tnum">'+esc(e.d)+'</td><td>'+esc(e.s)+'</td><td>'+esc(e.t)+'</td><td>'+esc(e.n)+'</td><td><button type="button" class="ib ed" data-i="'+i+'" aria-label="Xoá lỗi này">'+icon('trash')+'</button></td></tr>').join('');
  $$('.ed',t).forEach(b=>b.onclick=()=>{const i=+b.dataset.i,x=LS.get('errs',[]),[m]=x.splice(i,1);LS.set('errs',x);errRender();
    toast('Đã xoá lỗi “'+m.n+'”.',()=>{const y=LS.get('errs',[]);y.splice(i,0,m);LS.set('errs',y);errRender()})});
  t.classList.remove('stk');stackTables(t.parentNode);
  const c={};a.forEach(e=>c[e.t]=(c[e.t]||0)+1);const top=Object.entries(c).sort((x,y)=>y[1]-x[1]),max=top[0][1];
  st.innerHTML='<h3>'+a.length+' lỗi đã ghi, xếp theo loại</h3><div class="ebars">'+top.map(([k,v])=>'<div><span>'+esc(k)+'</span><i><s style="width:'+v/max*100+'%"></s></i><b>'+v+'</b></div>').join('')+'</div>'+
    (a.length>=6?'<div class="note"><b>Việc tuần này:</b> đánh vào “'+esc(top[0][0])+'”, loại lỗi đang nhiều nhất. Làm 30 câu riêng cho nó thay vì làm thêm 1 full test.</div>':'')}
$('#eForm').onsubmit=e=>{e.preventDefault();const n=$('#eNote').value.trim();if(!n){toast('Ghi cụ thể lỗi đó là gì đã nhé.');$('#eNote').focus();return}
  const a=LS.get('errs',[]);a.unshift({d:today().slice(5),s:$('#eSkill').value,t:$('#eType').value,n});LS.set('errs',a);$('#eNote').value='';errRender();changed();toast('Đã ghi vào sổ lỗi.')};
errRender();

/* bảng nhiều cột trong bài học: điện thoại xếp thành khối */
$$('main>section:not(#s-zh,#s-jp,#s-ko)').forEach(stackTables);

/* ---------- bảng tiêu chí chấm (data/rubric-en.js) và nút Soát lỗi ở các vở viết ---------- */
document.addEventListener('nav',async()=>{const L=$$('main>section.on [data-tc]').filter(x=>!x.firstChild);if(!L.length)return;
  try{await loadOnce('data/rubric-en.js')}catch(e){L.forEach(x=>x.innerHTML='<p class="mini">Chưa tải được bảng tiêu chí. Kiểm tra mạng rồi mở lại trang này.</p>');return}
  L.forEach(x=>{if(!x.firstChild)x.innerHTML=BANDS_TC[x.dataset.tc].map(([n,d,b])=>'<details><summary><span>'+n+' <small>'+d+'</small></span></summary><ol class="tc-l">'+b.map((t,i)=>'<li'+(i===2||i===3?' class="on"':'')+'><b>'+(i+4)+'</b><span>'+t+'</span></li>').join('')+'</ol></details>').join('')})});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-soat]');if(!b)return;const pad=$('#'+b.dataset.soat),k=$('#'+b.dataset.task).value,vs=b.dataset.soat==='vwPad',box=b.closest('.pad');
  let o=box.nextElementSibling;if(!o||!o.matches('.soat-o')){o=document.createElement('div');o.className='soat-o';o.setAttribute('aria-live','polite');box.after(o)}
  try{await loadOnce('js/soat.js')}catch(x){toast('Chưa tải được phần soát lỗi.');return}
  o.innerHTML=Soat.html(pad.value,vs?(k==='1'?{min:120,task:'thu'}:{min:250,task:2}):{min:k==='1'?150:250,task:+k});o.scrollIntoView({block:'nearest'})});
