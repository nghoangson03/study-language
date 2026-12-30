/* VSTEP: máy tính điểm, vở viết, phòng nói, thi thử 4 kỹ năng. Nội dung nằm ở data/vstep-en.js (đề 1, bài tập) và data/vstep-de.js (đề 2-4).
   Nhớ trong máy: vst (bài đang làm, khoá '2-lis' là thi thử, '2-lis-on' là ôn), vsm (đề và kiểu đang chọn), vsh (kết quả đã thi), vsw (bài viết dở), vsd (bản nháp đã lưu) */
(()=>{
const pick=(a,old)=>{if(a.length<2)return a[0];let x;do x=a[Math.random()*a.length|0];while(x===old);return x};
const words=t=>(t.trim().match(/\S+/g)||[]).length;
const half=x=>Math.round(x*2)/2;
const num=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:NaN};
const fmt=x=>x.toFixed(1).replace('.',',');
const level=s=>s>=8.5?'Bậc 5 (C1)':s>=6?'Bậc 4 (B2)':s>=4?'Bậc 3 (B1)':'Chưa đạt bậc 3';
const inTest=()=>/^en\/vstest/.test(Nav.route);

/* ---------- máy tính điểm ---------- */
(()=>{
  const f=['#vcL','#vcR','#vcW','#vcS'].map(x=>$(x)),max=[35,40,10,10];
  const draw=()=>{
    const v=f.map((e,i)=>num(e.value)),bad=v.some((x,i)=>!(x>=0&&x<=max[i]));
    if(bad){$('#vcOut').innerHTML='<p class="mini">Nhập đủ 4 ô: Nghe 0–35 câu, Đọc 0–40 câu, Viết và Nói 0–10 điểm.</p>';return}
    const p=[half(v[0]/35*10),half(v[1]/40*10),v[2],v[3]],o=half(p.reduce((a,b)=>a+b)/4),next=[4,6,8.5].find(x=>x>o);
    $('#vcOut').innerHTML='<div class="calc-4">'+['Nghe','Đọc','Viết','Nói'].map((n,i)=>'<div><small>'+n+'</small><b>'+fmt(p[i])+'</b></div>').join('')+'</div><div class="calc-ov"><small>Điểm chung</small><b>'+fmt(o)+'</b><small>'+level(o)+'</small></div>'+
      '<p class="mini">'+(next?'Lên '+level(next)+' cần điểm chung '+fmt(next)+', tức là cộng thêm khoảng '+fmt(Math.max(.5,next*4-1-p.reduce((a,b)=>a+b)))+' điểm chia cho 4 kỹ năng.':'Đã ở bậc cao nhất của đề này.')+'</p>'};
  f.forEach(e=>e.oninput=draw);draw();
})();

/* ---------- vở viết ---------- */
(()=>{
  const T={1:{n:'Thư',m:20,w:120,b:VSW1},2:{n:'Bài luận',m:40,w:250,b:VSW2}};
  const S=LS.get('vsw',{k:'1',p:{},t:{}}),sel=$('#vwTask'),pad=$('#vwPad'),clock=$('#vwClock'),go=$('#vwStart');
  let left=0,end=0,t=0;
  const save=()=>LS.set('vsw',S),cfg=()=>T[S.k];
  const count=()=>{const n=words(pad.value);$('#vwCount').innerHTML='<b>'+n+'</b> / '+cfg().w+' từ';$('#vwCount').classList.toggle('ok',n>=cfg().w)};
  const topic=()=>{const p=cfg().b[S.p[S.k]||0];$('#vwTopic').innerHTML='<b>'+p[0]+'</b><p lang="en">'+p[1]+'</p>'};
  const stop=()=>{clearInterval(t);t=0;go.lastChild.textContent=left<cfg().m*60?'Chạy tiếp':'Bấm giờ'};
  const reset=()=>{left=cfg().m*60;stop();clock.textContent=mmss(left)};
  const load=()=>{sel.value=S.k;pad.value=S.t[S.k]||'';topic();count();reset()};
  sel.onchange=()=>{S.k=sel.value;save();load()};
  pad.oninput=()=>{S.t[S.k]=pad.value;save();count()};
  $('#vwPrompt').onclick=()=>{const b=cfg().b;S.p[S.k]=b.indexOf(pick(b,b[S.p[S.k]||0]));save();topic();reset()};
  go.onclick=()=>{
    if(t){stop();return}
    if(!left)left=cfg().m*60;end=Date.now()+left*1000;go.lastChild.textContent='Dừng';
    t=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));clock.textContent=mmss(left);if(!left){beep(3);stop();go.lastChild.textContent='Bấm giờ';toast('Hết giờ. Dừng viết và soát bài theo danh sách bên trên.')}},300)};
  $('#vwNew').onclick=async()=>{if(pad.value.trim()&&!await ask({title:'Mở trang mới?',text:'Bài đang viết sẽ bị xoá. Bấm Lưu bản nháp trước nếu muốn giữ.',yes:'Xoá và mở trang mới',danger:1}))return;pad.value='';S.t[S.k]='';save();count();reset()};
  const drafts=()=>{const a=LS.get('vsd',[]);$('#vwDrafts').innerHTML=a.length?'<h3>Bản nháp đã lưu</h3>'+a.map((d,i)=>'<details><summary>'+esc(T[d.k].n+' · '+d.d+' · '+words(d.t)+' từ')+'</summary><p lang="en">'+d.p+'</p><div class="psg draft" lang="en">'+esc(d.t)+'</div><p><button type="button" class="lk" data-del="'+i+'">Xoá bản này</button></p></details>').join(''):''};
  $('#vwSave').onclick=()=>{if(!pad.value.trim()){toast('Trang còn trống, chưa có gì để lưu.');return}
    const a=LS.get('vsd',[]);a.unshift({d:new Date().toLocaleDateString('vi-VN'),k:S.k,p:cfg().b[S.p[S.k]||0][1],t:pad.value});LS.set('vsd',a.slice(0,30));drafts();toast('Đã lưu bản nháp ở cuối trang.')};
  $('#vwDrafts').onclick=async e=>{const b=e.target.closest('[data-del]');if(!b||!await ask({title:'Xoá bản nháp này?',text:'Không lấy lại được.',yes:'Xoá',danger:1}))return;const a=LS.get('vsd',[]);a.splice(+b.dataset.del,1);LS.set('vsd',a);drafts()};
  load();drafts();
})();

/* ---------- phòng nói: đồng hồ chuẩn bị + nói, ghi âm ---------- */
const SPK={1:{n:'Phần 1: Tương tác xã hội',pre:0,talk:180},2:{n:'Phần 2: Thảo luận giải pháp',pre:60,talk:180},3:{n:'Phần 3: Phát triển chủ đề',pre:60,talk:240}};
const spkCard=(k,c)=>k===1?c.map(t=>'<p><b>'+t[0]+'</b></p><ol>'+t.slice(1).map(q=>'<li>'+q+' '+sayBtn(q)+'</li>').join('')+'</ol>').join(''):
  k===2?'<p><b>Situation</b></p><p>'+c+'</p>':
  '<p><b>'+c[0]+'</b></p><ul>'+c[1].map(m=>'<li>'+m+'</li>').join('')+'</ul><p><b>Follow-up questions</b></p><ol>'+c[2].map(q=>'<li>'+q+' '+sayBtn(q)+'</li>').join('')+'</ol>';
const talks=[];
function talkBox(host,next){
  let k=1,card=null,t=0,mr=null,st=null,n=0,gen=0;
  host.innerHTML='<div class="seg vs-seg" role="group" aria-label="Phần nói">'+[1,2,3].map(i=>'<button type="button" data-p="'+i+'">Phần '+i+'</button>').join('')+'</div>'+
    '<div class="cue"><div class="cue-c" lang="en"></div><div class="cue-s"><span class="timer"></span><p></p><div class="row"><button type="button" class="btn" data-a="go"></button>'+(next.one?'':'<button type="button" class="btn gh" data-a="new">'+icon('dice')+'Đề khác</button>')+'</div>'+
    '<label class="vs-rec"><input type="checkbox" checked> Ghi âm lúc nói</label></div></div><p class="mini">Bản ghi chỉ nằm trong trang này, không gửi đi đâu, tải lại trang là mất.</p><div class="vs-recs"></div>';
  const clock=$('.timer',host),msg=$('.cue-s p',host),go=$('[data-a="go"]',host);
  const idle=()=>{go.innerHTML=icon('play')+'Bắt đầu';clock.textContent=mmss(SPK[k].pre||SPK[k].talk)};
  const release=()=>{if(mr&&mr.state==='recording')mr.stop();else if(st){st.getTracks().forEach(x=>x.stop());Voice.mic(false)}mr=st=null};
  const halt=()=>{gen++;clearInterval(t);t=0;release();idle()};
  const intro=()=>{msg.textContent=(SPK[k].pre?'1 phút chuẩn bị, rồi nói ':'Trả lời lần lượt các câu trong ')+SPK[k].talk/60+' phút'};
  function show(i,nw){k=i;halt();$$('[data-p]',host).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===k));card=next(k,nw?card:null);$('.cue-c',host).innerHTML=spkCard(k,card);intro()}
  function rec(part){if(!st)return;const chunks=[],s=st,t0=Date.now();try{mr=new MediaRecorder(s)}catch(e){return}
    mr.ondataavailable=e=>chunks.push(e.data);
    mr.onstop=()=>{s.getTracks().forEach(x=>x.stop());Voice.mic(false);n++;const d=document.createElement('div');d.className='rec-i';
      d.innerHTML='<b>Bản ghi '+n+', phần '+part+'</b> <small>'+mmss(Math.round((Date.now()-t0)/1000))+'</small><audio controls src="'+URL.createObjectURL(new Blob(chunks,{type:(chunks[0]&&chunks[0].type)||'audio/webm'}))+'"></audio>';$('.vs-recs',host).prepend(d)};
    mr.start()}
  function run(sec,label,then){clearInterval(t);const end=Date.now()+sec*1000;msg.textContent=label;clock.textContent=mmss(sec);
    t=setInterval(()=>{const l=Math.max(0,Math.round((end-Date.now())/1000));clock.textContent=mmss(l);if(!l){clearInterval(t);t=0;then()}},300)}
  const talk=()=>{beep(1);rec(k);run(SPK[k].talk,'Nói. Đừng dừng sớm.',()=>{beep(3);halt();msg.textContent='Hết giờ. Nghe lại bản ghi và so với danh sách tự chấm.'})};
  host.addEventListener('click',async e=>{const b=e.target.closest('[data-p],[data-a]');if(!b)return;
    if(b.dataset.p){show(+b.dataset.p);return}
    if(b.dataset.a==='new'){show(k,true);return}
    if(t){halt();msg.textContent='Đã dừng.';return}
    Say.stop();const g=++gen;
    if($('.vs-rec input',host).checked&&!st)try{Voice.mic(true);const s=await navigator.mediaDevices.getUserMedia({audio:true});if(g!==gen){s.getTracks().forEach(x=>x.stop());return}st=s}catch(x){if(g!==gen)return;Voice.mic(false);toast('Không dùng được micro, đồng hồ vẫn chạy. Hãy cho phép micro ở thanh địa chỉ.')}
    go.innerHTML='Dừng';
    if(SPK[k].pre)run(SPK[k].pre,'Chuẩn bị: ghi từ khoá, đừng viết cả câu.',talk);else talk()});
  show(1);const api={halt:()=>{if(t){halt();intro()}},host};talks.push(api);return api}
talkBox($('#vsTalk'),(k,old)=>k===1?(()=>{const a=pick(VSS1,old&&old[0]);return[a,pick(VSS1,a)]})():pick(k===2?VSS2:VSS3,old));
$('#vsBank1').innerHTML=qBank(VSS1,'Mỗi câu trả lời <b>2–3 câu</b>: trả lời thẳng, nêu lý do, thêm một ví dụ của chính mình.');
$('#vsBank2').innerHTML='<ol class="vs-ol" lang="en">'+VSS2.map(s=>'<li>'+s+'</li>').join('')+'</ol>';
$('#vsBank3').innerHTML=VSS3.map(t=>'<details><summary>'+t[0]+'</summary><p><b>Ý gợi sẵn:</b> <span lang="en">'+t[1].join(' · ')+'</span></p><ul class="qa">'+t[2].map(q=>'<li>'+sayBtn(q)+'<span class="eng">'+q+'</span></li>').join('')+'</ul></details>').join('');

/* bài mẫu trong bài học lấy chung từ đề thi thử */
const sample=t=>'<div class="psg" lang="en">'+t.split(/\n\n+/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('')+'</div>';
VST.wri.forEach((w,i)=>{$('#vsSam'+(i+1)).innerHTML='<div class="vs-task" lang="en">'+w.p+'</div><details><summary>Bài mẫu ('+words(w.s)+' từ)</summary>'+sample(w.s)+'</details>'});
$('#vsSam3').innerHTML='<details><summary>Bài nói mẫu phần 2 '+'</summary><p lang="en">'+VST.spk.p2.s+'</p><div class="psg" lang="en"><p>'+VST.spk.p2.a+'</p></div></details><details><summary>Bài nói mẫu phần 3</summary><p lang="en"><b>'+VST.spk.p3.s+'</b></p><div class="psg" lang="en"><p>'+VST.spk.p3.a+'</p></div></details>';

/* ---------- thi thử ---------- */
const Test=(()=>{
  const root=$('#vsRoom'),PART={
    lis:{n:'Nghe',i:'headphones',m:40,d:'35 câu, 3 phần, máy đọc một lần',o:'35 câu, 3 phần, nghe lại tuỳ ý'},
    rea:{n:'Đọc',i:'book',m:60,d:'40 câu, 4 bài đọc',o:'40 câu, 4 bài đọc'},
    wri:{n:'Viết',i:'pen',m:60,d:'1 thư và 1 bài luận',o:'1 thư và 1 bài luận, có bài mẫu'},
    spk:{n:'Nói',i:'mic',m:12,d:'3 phần, có đồng hồ và ghi âm',o:'3 phần, ghi âm, có bài mẫu'}};
  const qsOf=(n,k)=>k==='lis'?VSTS[n-1].lis.flatMap(p=>p.s.flatMap(s=>s.qs)):k==='rea'?VSTS[n-1].rea.flatMap(p=>p.qs):null;
  const idOf=(n,k,on)=>n+'-'+k+(on?'-on':'');
  let S=LS.get('vst',{}),pref={de:1,on:0,...LS.get('vsm',{})},now='',t=0,end=0,playing=0,talk=null;
  /* đang mở: đề N, phần K, On = ôn từng câu; V nội dung đề, QS câu hỏi, SEG các đoạn nghe */
  let N=1,K='',On=0,V=VST,QS=null,SEG=[];
  Object.keys(PART).forEach(k=>{if(S[k]){S[idOf(1,k)]=S[k];delete S[k]}}); /* bản đầu chỉ có một đề */
  if(!VSTS[pref.de-1])pref.de=1;
  function use(id){const m=/^(?:(\d)-)?(lis|rea|wri|spk)(-on)?$/.exec(id||'');if(!m||!VSTS[(m[1]||1)-1])return false;
    N=+(m[1]||1);K=m[2];On=m[3]?1:0;V=VSTS[N-1];QS=qsOf(N,K);now=idOf(N,K,On);
    let q=0;SEG=V.lis.flatMap((p,pi)=>p.s.map((s,si)=>({...s,p:pi,first:!si,a:q,z:q+=s.qs.length})));
    setPref({de:N,on:On});return true}
  const setPref=o=>{Object.assign(pref,o);LS.set('vsm',pref)};
  const save=()=>LS.set('vst',S);
  /* bài dài cắt theo câu: có trình duyệt tự ngắt khi đọc một mạch quá 15 giây */
  const script=s=>{const who=[...new Set(s.t.map(l=>l[0]))];return s.t.flatMap(([w,x])=>x.replace(/([.!?]["”’]?)\s+(?=[A-Z“"])/g,'$1\n').split('\n').reduce((a,c)=>{const l=a.length-1;if(l>=0&&(a[l]+c).length<170)a[l]+=' '+c;else a.push(c);return a},[]).map(t=>({t,who:who.indexOf(w)%2})))};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const scoreOf=(n,k)=>{const s=S[idOf(n,k)];return s&&s.done&&s.sc!=null?s.sc:null};
  const overall=n=>{const sc=Object.keys(PART).map(k=>scoreOf(n,k));return sc.every(x=>x!=null)?half(sc.reduce((a,b)=>a+b)/4):null};
  const right=(s,qs)=>qs.filter((q,i)=>s.a[i]===q.a).length,picked=s=>s.a.filter(x=>x!=null).length;
  /* dòng trạng thái trên thẻ từng phần */
  function state(n,k,on){const s=S[idOf(n,k,on)];
    if(on){if(!s)return '<em>chưa ôn</em>';const qs=qsOf(n,k),c=qs?picked(s):k==='wri'?words(s.w.join(' ')):0;
      return !c?'<em>chưa ôn</em>':qs?'<em class="'+(c===qs.length?'g':'w')+'">'+(c===qs.length?'xong, ':'đã làm '+c+', ')+'đúng '+right(s,qs)+'</em>':'<em class="w">đã viết '+c+' từ</em>'}
    return !s?'<em>chưa làm</em>':!s.done?'<em class="w">đang làm, còn '+mmss(s.left)+'</em>':s.sc==null?'<em class="w">chờ tự chấm</em>':'<em class="g">'+fmt(s.sc)+' điểm</em>'}

  function home(){
    leave();now='';
    const n=pref.de,on=pref.on,o=on?null:overall(n),h=LS.get('vsh',[]),used=Object.keys(PART).some(k=>S[idOf(n,k,on)]);
    const seg=(l,a)=>'<div class="seg" role="group" aria-label="'+l+'">'+a.map(([d,v,t,p])=>'<button type="button" data-'+d+'="'+v+'" aria-pressed="'+!!p+'">'+t+'</button>').join('')+'</div>';
    root.innerHTML='<div class="top"><h1>Đề VSTEP</h1></div><p class="sub">'+VSTS.length+' đề đủ 4 kỹ năng, mỗi đề làm được hai kiểu: ôn từng câu hoặc thi thử bấm giờ. Hai kiểu lưu riêng, không lẫn điểm.</p>'+
      '<div class="vs-pick">'+seg('Kiểu làm bài',[['on',1,'Ôn từng câu',on],['on',0,'Thi thử',!on]])+seg('Chọn đề',VSTS.map((v,i)=>{const x=on?null:overall(i+1);return ['de',i+1,'Đề '+(i+1)+(x!=null?' · '+fmt(x):''),i+1===n]}))+'</div>'+
      '<p>'+(on?'Không bấm giờ. Chọn xong câu nào hiện ngay đáp án và giải thích câu đó, nghe lại bao nhiêu lần cũng được, Viết và Nói xem được bài mẫu.':'Bấm giờ như thật, bài nghe phát một lần, nộp bài mới hiện đáp án. Làm liền một mạch hoặc từng phần: rời trang thì đồng hồ dừng, quay lại làm tiếp.')+'</p>'+
      '<h2>Đề '+n+'</h2><p class="mini">Bài đọc: <span lang="en">'+VSTS[n-1].rea.map(p=>p.t).join(' · ')+'</span></p>'+
      '<div class="decks vs-parts">'+Object.entries(PART).map(([k,p])=>'<button type="button" class="deck" data-part="'+idOf(n,k,on)+'"><b>'+icon(p.i)+' '+p.n+'</b><small>'+(on?p.o:p.d)+'</small><span class="deck-f"><span>'+(on?'không bấm giờ':p.m+' phút')+'</span>'+state(n,k,on)+'</span></button>').join('')+'</div>'+
      (o!=null?'<div class="calc"><div class="calc-out vs-sum"><div class="calc-4">'+Object.entries(PART).map(([k,p])=>'<div><small>'+p.n+'</small><b>'+fmt(scoreOf(n,k))+'</b></div>').join('')+'</div><div class="calc-ov"><small>Điểm chung</small><b>'+fmt(o)+'</b><small>'+level(o)+'</small></div></div></div>':'')+
      (used?'<p><button type="button" class="btn gh" data-a="reset">'+icon('refresh')+(on?'Ôn lại đề ':'Thi lại đề ')+n+' từ đầu</button></p>':'')+
      '<div class="note"><b>Dùng đề thế nào:</b> đề đã ôn thì đã biết đáp án, thi thử lại điểm sẽ cao hơn thật. Nên ôn đề 1 và 2 trước, giữ đề 3 và 4 để thi thử khi gần ngày thi.</div>'+
      '<div class="note"><b>Đọc điểm này thế nào:</b> Nghe và Đọc quy từ số câu đúng ra thang 10 theo tỉ lệ thẳng, Viết và Nói do bạn tự chấm. Đây là số ước lượng để theo dõi tiến bộ, không phải bảng quy đổi chính thức. Các đề do trang này tự soạn theo định dạng VSTEP, không phải đề thật. Muốn làm thêm đề của trường: <a href="https://vstep.dthu.edu.vn/mainpage/page/27.pdf" target="_blank" rel="noopener">đề Đọc mẫu, Đại học Đồng Tháp (PDF)</a>.</div>'+
      (h.length?'<h2>Các lần đã nộp</h2><ul class="vs-hist">'+h.slice(0,16).map(x=>'<li><span>'+esc(x.d)+'</span><b>Đề '+(x.t||1)+' · '+PART[x.p].n+'</b><span>'+(x.c!=null?x.c+'/'+qsOf(x.t||1,x.p).length+' câu · ':'')+fmt(x.s)+' điểm</span></li>').join('')+'</ul>':'')}

  const bar=()=>'<div class="crumb"><button type="button" class="lk" data-a="home">'+icon('back')+'Đề VSTEP</button></div><div class="top"><h1>Đề '+N+' · '+PART[K].n+'</h1><span class="tag">'+(On?'ôn từng câu':'thi thử')+'</span></div>';
  const qHtml=(q,i,k)=>{const s=S[k],a=s.a[i],d=s.done||(On&&a!=null);
    return '<div class="q" id="vq'+i+'"><p class="qn">Câu '+(i+1)+(d&&a==null?' <span class="tag b">bỏ trống</span>':'')+'</p><div class="qs" lang="en">'+q.q+'</div><div class="opts" role="group" aria-label="Câu '+(i+1)+'">'+q.o.map((o,j)=>
      '<button type="button" class="opt'+(d?(j===q.a?' ok':j===a?' no':' off'):j===a?' pick':'')+'" data-q="'+i+'" data-j="'+j+'"'+(d?' disabled':' aria-pressed="'+(j===a)+'"')+'><i>'+'ABCD'[j]+'</i><span lang="en">'+o+'</span></button>').join('')+'</div>'+
      (d?'<div class="exp'+(a===q.a?'':' no')+'"><p class="exp-h">'+icon(a===q.a?'check':'x')+'<span>'+(a===q.a?'Đúng':'Đáp án '+'ABCD'[q.a])+'</span></p><div class="exp-t"><p>'+q.e+'</p></div></div>':'')+'</div>'};

  function open(id){
    if(t&&now===(/^\d/.test(id)?id:'1-'+id))return;
    leave();
    if(!use(id)){if(VSTS[id-1])setPref({de:+id});home();return}
    if(On&&!S[now])S[now]={a:[],w:['','']};
    if(!S[now]){start(K);return}
    draw();if(!On&&!S[now].done)tick()}
  function start(k){
    root.innerHTML=bar()+'<p class="facts"><span>'+PART[k].m+' phút</span><span>'+PART[k].d+'</span></p><div class="note b">'+({
      lis:'<b>Trước khi bắt đầu:</b> bật loa hoặc tai nghe và thử tiếng. Máy đọc hết 3 phần, mỗi đoạn một lần, có khoảng lặng để đọc câu hỏi trước. Giờ còn lại sau khi nghe xong dùng để soát đáp án. '+sayBtn('This is a sound check. Listen carefully to the recording.','thử tiếng'),
      rea:'<b>Chia giờ:</b> khoảng 13 phút một bài, chừa 5–8 phút cuối soát câu bỏ trống. Sai không bị trừ điểm, đừng để trống câu nào.',
      wri:'<b>Chia giờ:</b> 20 phút cho thư, 40 phút cho bài luận. Bài luận chiếm 2/3 số điểm phần Viết.',
      spk:'<b>Cần micro</b> nếu muốn nghe lại. Đi lần lượt phần 1, 2, 3; mỗi phần bấm Bắt đầu một lần. Mẹo: ghi âm xong nghe lại ngay rồi mới xem bài mẫu.'})[k]+'</div>'+
      '<p><button type="button" class="btn" data-a="start">'+icon('play')+'Bắt đầu '+PART[k].m+' phút</button></p>'}
  function begin(){S[now]={left:PART[K].m*60,a:[],w:['',''],seg:0};save();draw();tick();scrollTo(0,0);if(K==='lis')play()}

  function draw(){
    const k=K,s=S[now],P=PART[k];let h=bar();
    if(On){if(QS)h+='<div class="vs-bar"><span class="vs-n mini"></span><button type="button" class="btn gh sm" data-a="wrong" hidden>Làm lại câu sai</button><button type="button" class="btn gh sm" data-a="redo">Làm lại hết</button></div>'}
    else if(!s.done)h+='<div class="vs-bar"><span class="timer">'+mmss(s.left)+'</span><span class="vs-n mini"></span>'+(k==='lis'?'<button type="button" class="btn gh sm" data-a="play"></button>':'')+'<button type="button" class="btn sm" data-a="submit">Nộp bài</button></div>';
    if(QS){
      if(s.done)h+=gradeBox(s.c,QS.length,fmt(s.sc)+' điểm, tương đương '+level(s.sc),'Xem lại câu sai bên dưới, mỗi câu đều có giải thích. Ghi lỗi hay lặp vào sổ lỗi.')+again();
      let i=0;
      if(k==='lis'){if(!Voice.ok)h+='<div class="note">Trình duyệt này không đọc được tiếng, nên lời thoại hiện sẵn bên dưới. Dùng Chrome hoặc Edge để làm bài nghe đúng cách.</div>';
        let si=0;V.lis.forEach(p=>{h+='<h2>'+p.n+'</h2><p class="mini">'+p.d+'</p>';p.s.forEach(g=>{const z=si++;
          h+='<div class="vs-seg-b" data-seg="'+z+'">'+(g.n?'<h3>'+g.n+'</h3>':'')+(Voice.ok&&(s.done||On)?'<p><button type="button" class="btn gh sm" data-replay="'+z+'">'+icon('volume')+(On?'Nghe đoạn này':'Nghe lại')+'</button></p>':'')+(s.done||On||!Voice.ok?'<details'+(Voice.ok?'':' open')+'><summary>Lời thoại'+(On&&Voice.ok?' (nghe xong hãy mở)':'')+'</summary>'+'<div class="psg" lang="en">'+g.t.map(l=>'<p>'+(g.t.length>1&&new Set(g.t.map(x=>x[0])).size>1?'<b>'+l[0]+':</b> ':'')+l[1]+'</p>').join('')+'</div></details>':'')+g.qs.map(q=>qHtml(q,i++,now)).join('')+'</div>'})})}
      else V.rea.forEach(p=>{h+='<h2>'+p.n+': '+p.t+'</h2><div class="vs-read"><div class="psg" lang="en">'+p.p.map(x=>'<p>'+x+'</p>').join('')+'</div><div>'+p.qs.map(q=>qHtml(q,i++,now)).join('')+'</div></div>'})
      if(!On&&!s.done)h+='<p class="vs-end"><button type="button" class="btn" data-a="submit">Nộp bài '+P.n+'</button></p>'}
    else if(k==='wri'){
      if(s.done)h+=selfBox(k)+again();
      if(On)h+='<p>Viết theo danh sách tự soát, xong mới mở bài mẫu để so. Thư khoảng 20 phút, bài luận khoảng 40 phút.</p>';
      h+=V.wri.map((w,i)=>'<h2>'+w.n+'</h2><div class="vs-task" lang="en">'+w.p+'</div>'+(s.done?'<h3>Bài của bạn ('+words(s.w[i])+' từ)</h3><div class="psg draft" lang="en">'+(esc(s.w[i])||'(bỏ trống)')+'</div><h3>Tự soát</h3>'+checks(w.k)+'<details><summary>Bài mẫu</summary>'+sample(w.s)+'</details>':
        '<div class="pad"><textarea lang="en" spellcheck="false" data-w="'+i+'" aria-label="Bài viết '+w.n+'">'+esc(s.w[i])+'</textarea><div class="pad-foot"><span class="pad-count"></span></div></div>'+(On?'<h3>Tự soát</h3>'+checks(w.k)+'<details><summary>Bài mẫu ('+words(w.s)+' từ)</summary>'+sample(w.s)+'</details>':''))).join('')}
    else{
      if(On)h+='<p>Bấm Bắt đầu để nói theo giờ thật và ghi âm, nghe lại rồi mới mở bài mẫu bên dưới.</p><div id="vsTestTalk"></div>';
      if(s.done||On){const X=V.spk;h+=(On?'':selfBox(k)+again())+'<h2>Phần 1</h2><div lang="en">'+spkCard(1,X.p1)+'</div>'+checks(['Mỗi câu trả lời có 2–3 câu, không chỉ yes hoặc no','Trả lời trúng câu hỏi rồi mới giải thích','Nói liền, không dừng quá 3 giây'])+
        '<h2>Phần 2</h2><p lang="en">'+X.p2.s+'</p>'+checks(X.p2.k)+'<details><summary>Bài nói mẫu</summary><div class="psg" lang="en"><p>'+X.p2.a+'</p></div></details>'+
        '<h2>Phần 3</h2><p lang="en"><b>'+X.p3.s+'</b></p>'+checks(X.p3.k)+'<details><summary>Bài nói mẫu</summary><div class="psg" lang="en"><p>'+X.p3.a+'</p></div></details>'}
      else h+='<div id="vsTestTalk"></div>'}
    if(k==='spk'&&s.done&&talk){const r=$('.vs-recs',talk.host);root.innerHTML=h;if(r&&r.children.length){const d=document.createElement('div');d.innerHTML='<h2>Bản ghi của bạn</h2>';d.append(r);$('.grade,.vs-self',root).after(d)}}
    else root.innerHTML=h;
    if(k==='spk'&&!s.done){const X=V.spk,f=i=>i===1?X.p1:i===2?X.p2.s:[X.p3.s,X.p3.m,X.p3.f];f.one=1;if(talk)talks.splice(talks.indexOf(talk),1);talk=talkBox($('#vsTestTalk'),f)}
    stat();pbtn()}
  const again=()=>{const nx=Object.keys(PART).find(k=>!(S[idOf(N,k)]||{}).done);return '<p class="row"><button type="button" class="btn gh" data-a="redo">'+icon('refresh')+'Làm lại phần này</button>'+(nx?'<button type="button" class="btn" data-part="'+idOf(N,nx)+'">'+(S[idOf(N,nx)]?'Làm tiếp phần ':'Sang phần ')+PART[nx].n+'</button>':'<button type="button" class="btn" data-a="home">Xem điểm chung</button>')+'</p>'};
  const checks=a=>'<ul class="vs-chk">'+a.map(x=>'<li><label><input type="checkbox"> <span>'+x+'</span></label></li>').join('')+'</ul>';
  const selfBox=k=>{const s=S[now];return '<div class="calc vs-self"><p>Tự chấm theo danh sách và bài mẫu bên dưới, thang 10. Mốc tham khảo: 4–5,5 là B1, 6–8 là B2, từ 8,5 là C1.</p><div class="calc-in">'+(k==='wri'?['Task 1 (thư)','Task 2 (bài luận)']:['Điểm phần Nói']).map((n,i)=>'<label><span>'+n+'</span><input type="number" inputmode="decimal" min="0" max="10" step="0.5" data-self="'+i+'" value="'+(s.g&&s.g[i]!=null?s.g[i]:'')+'"></label>').join('')+'</div><p class="row"><button type="button" class="btn sm" data-a="self">Ghi điểm</button><span class="mini vs-sc">'+(s.sc!=null?'Đã ghi: '+fmt(s.sc)+' điểm.':'')+'</span></p></div>'};
  function stat(){const s=S[now];if(!s||s.done)return;const n=$('.vs-n',root);
    if(QS){const c=picked(s),r=right(s,QS);n.innerHTML=On?'<span>Đã làm </span>'+c+'/'+QS.length+(c?' · đúng '+r:''):'<span>Đã chọn </span>'+c+'/'+QS.length;if(On){$('[data-a="wrong"]',root).hidden=c===r;$('[data-a="redo"]',root).hidden=!c}}
    else if(K==='wri')$$('[data-w]',root).forEach(x=>{const i=+x.dataset.w,c=words(x.value),m=V.wri[i].min,o=$('.pad-count',x.parentNode);o.innerHTML='<b>'+c+'</b> / '+m+' từ';o.classList.toggle('ok',c>=m)})}

  function tick(){clearInterval(t);const k=now;end=Date.now()+S[k].left*1000;let last=S[k].left;
    t=setInterval(()=>{const s=S[k];s.left=Math.max(0,Math.round((end-Date.now())/1000));const c=$('.vs-bar .timer',root);if(c){c.textContent=mmss(s.left);c.classList.toggle('low',s.left<=300)}
      if(last-s.left>=5){last=s.left;save()}
      if(!s.left){beep(3);submit(true)}},300)}
  function leave(){clearInterval(t);t=0;if(now&&S[now]&&!S[now].done)save();hush();if(talk)talk.halt()}

  /* phát phần nghe: chạy từ đoạn đang dở, mỗi đoạn một lần */
  const pbtn=()=>{const b=$('[data-a="play"]',root);if(!b)return;const s=S[now],fin=s.seg>=SEG.length;b.hidden=!Voice.ok;b.disabled=fin;b.innerHTML=fin?'Đã nghe hết':playing?icon('volume')+'Đang phát':icon('play')+(s.seg?'Nghe tiếp':'Phát bài nghe');
    $$('.vs-seg-b',root).forEach(x=>x.classList.toggle('on',!!playing&&+x.dataset.seg===s.seg))};
  function hush(){if(playing){playing=0;Say.stop();Voice.awake(false)}}
  /* máy không phát được thì dừng lại ở đoạn này, không tính là đã nghe */
  const mute=()=>{playing=0;Voice.awake(false);pbtn()};
  async function play(){
    const id=now,s=S[id];if(!Voice.ok||playing||s.seg>=SEG.length)return;
    Voice.awake(true);const me=playing=Date.now(),on=()=>playing===me&&now===id&&S[id]===s&&!s.done;
    while(on()&&s.seg<SEG.length){const g=SEG[s.seg];pbtn();
      const el=$('[data-seg="'+s.seg+'"]',root);if(el)el.scrollIntoView({block:'start',behavior:'smooth'});
      const from=g.a+1,to=g.z;
      const ok=await Say.lines([{t:(g.first?'Part '+(g.p+1)+'. ':'')+(from===to?'Question '+from+'.':'Questions '+from+' to '+to+'.'),who:0}]);if(!on())return;if(!ok){mute();return}
      await wait(from===to?6000:20000);if(!on())return;
      const heard=await Say.lines(script(g));if(!on())return;if(!heard){mute();return}
      s.seg++;save();await wait(from===to?6000:15000)}
    if(playing===me){playing=0;Voice.awake(false);if(on2(id,s)){pbtn();toast('Hết phần nghe. Dùng giờ còn lại để soát đáp án rồi bấm Nộp bài.')}}}
  const on2=(id,s)=>now===id&&S[id]===s&&!s.done;

  const log=(p,s,c)=>{const h=LS.get('vsh',[]);h.unshift({d:new Date().toLocaleDateString('vi-VN'),t:N,p,s,c});LS.set('vsh',h.slice(0,60))};
  async function submit(auto){
    const id=now,k=K,s=S[id],P=PART[k];if(!s||s.done||On)return;
    if(!auto){const miss=QS?QS.length-picked(s):0,heard=k!=='lis'||!Voice.ok||s.seg>=SEG.length;
      if(!await ask({title:'Nộp bài '+P.n+'?',text:(miss?'Còn '+miss+' câu chưa chọn. ':'')+(heard?'':'Bài nghe chưa phát hết. ')+'Nộp rồi thì hiện đáp án và không sửa được nữa.',yes:'Nộp bài'}))return;
      if(now!==id||s.done)return}
    clearInterval(t);t=0;hush();if(talk)talk.halt();s.done=1;
    if(QS){s.c=right(s,QS);s.sc=half(s.c/QS.length*10);log(k,s.sc,s.c)}
    save();if(k==='spk')await wait(250);if(now!==id)return;draw();scrollTo(0,0);if(auto)toast('Hết giờ, bài đã tự nộp.')}
  function self(){const s=S[now],v=$$('[data-self]',root).map(x=>num(x.value));
    if(v.some(x=>!(x>=0&&x<=10))){toast('Nhập điểm từ 0 đến 10 cho mọi ô.');return}
    const first=s.sc==null;s.g=v;s.sc=half(K==='wri'?(v[0]+2*v[1])/3:v[0]);save();
    if(first)log(K,s.sc);else{const h=LS.get('vsh',[]),x=h.find(y=>y.p===K&&(y.t||1)===N);if(x){x.s=s.sc;LS.set('vsh',h)}}
    $('.vs-sc',root).textContent='Đã ghi: '+fmt(s.sc)+' điểm'+(K==='wri'?' (Task 2 tính gấp đôi).':'.')}

  root.addEventListener('input',e=>{const w=e.target.closest('[data-w]');if(w){S[now].w[+w.dataset.w]=w.value;save();stat()}});
  root.addEventListener('click',async e=>{
    const o=e.target.closest('.opt[data-q]');
    if(o){const s=S[now],i=+o.dataset.q;if(!s||s.done||(On&&s.a[i]!=null))return;s.a[i]=+o.dataset.j;save();
      if(On){$('#vq'+i,root).outerHTML=qHtml(QS[i],i,now);const x=$('#vq'+i,root);x.tabIndex=-1;x.focus({preventScroll:true});stat();if(picked(s)===QS.length)toast('Xong cả phần: đúng '+right(s,QS)+'/'+QS.length+' câu.');return}
      $$('.opt',o.parentNode).forEach(x=>{x.classList.toggle('pick',x===o);x.setAttribute('aria-pressed',x===o)});stat();return}
    const r=e.target.closest('[data-replay]');if(r){Say.lines(script(SEG[+r.dataset.replay]),r);return}
    const p=e.target.closest('[data-part]');if(p){const k=p.dataset.part;Say.stop();open(k);Nav.sub('vstest',k);scrollTo(0,0);return}
    const c=e.target.closest('[data-on],[data-de]');if(c){const d=c.dataset,at=d.on!=null?'on':'de';setPref({[at]:+d[at]});home();$('[data-'+at+'="'+d[at]+'"]',root).focus({preventScroll:true});return}
    const b=e.target.closest('[data-a]');if(!b||b.closest('#vsTestTalk'))return;const a=b.dataset.a;
    if(a==='home')Nav.open('en/vstest');
    else if(a==='start'){Say.stop();begin()}
    else if(a==='submit')submit();
    else if(a==='play')play();
    else if(a==='self')self();
    else if(a==='wrong'){const s=S[now],f=QS.findIndex((q,i)=>s.a[i]!=null&&s.a[i]!==q.a);QS.forEach((q,i)=>{if(s.a[i]!=null&&s.a[i]!==q.a)s.a[i]=null});save();draw();$('#vq'+f,root).scrollIntoView()}
    else if(a==='redo'){if(await ask({title:'Làm lại phần '+PART[K].n+', đề '+N+'?',text:On?'Các câu đã ôn của phần này sẽ bị xoá. Bài thi thử vẫn giữ.':'Bài đã làm của phần này sẽ bị xoá. Điểm các lần đã nộp vẫn giữ.',yes:'Làm lại',danger:1})){Say.stop();const id=now;delete S[id];save();now='';open(id);scrollTo(0,0)}}
    else if(a==='reset'&&await ask({title:(pref.on?'Ôn lại':'Thi lại')+' đề '+pref.de+' từ đầu?',text:pref.on?'Các câu đã ôn của cả 4 phần trong đề này sẽ bị xoá. Bài thi thử vẫn giữ.':'Bài thi thử cả 4 phần của đề này sẽ bị xoá. Điểm các lần đã nộp vẫn giữ.',yes:'Làm lại',danger:1})){Object.keys(PART).forEach(k=>delete S[idOf(pref.de,k,pref.on)]);save();home()}});
  $('.nb[data-t="vstest"]').addEventListener('click',home);
  Nav.subs.vstest=open;
  addEventListener('pagehide',()=>{if(now&&S[now]&&!S[now].done)save()});
  home();
  return{leave:()=>{if(now){leave();now=''}}}})();

/* sang mục khác: dừng đồng hồ thi thử, micro và tiếng đọc đang chạy */
document.addEventListener('nav',()=>{if(!inTest())Test.leave();if(!/^en\/vsspk/.test(Nav.route))talks[0].halt()});
})();
