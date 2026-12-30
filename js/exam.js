/* ===== exam.js · phòng thi thử =====
   Đề nằm ở data/de-<mã>.js, chỉ tải khi mở. Cách viết đề:
   EXD.en1 = {lis:[{n,d,s,t:[[người nói, câu]…],g:[nhóm câu]}], rea:[{n,h,p:[đoạn…],lab,g}], wri:[{n,p,fig,min,k,s,c}], spk:{p1,p2,p3}}
   Nhóm câu g:  {k:'gap', i, h:'chữ [[đáp án|cách viết khác::giải thích]]'} · {k:'bank', i, o, h:'chữ [[số thứ tự::giải thích]]'}
                {k:'mc', q:[[câu hỏi,[lựa chọn],đáp án,giải thích]]} · {k:'two', q, o, a:[..], e}
                {k:'pick', i, o hoặc n, rom, fig, q:[[mục, đáp án, giải thích]]} · {k:'tf', yn, q:[[câu, 0|1|2, giải thích]]} · y: tên dạng câu
   Giải thích mở đầu bằng “trích nguyên văn” thì có nút nghe lại hoặc xem lại đúng chỗ đó.
   Nhớ trong máy: ex (bài đang làm: 'en1-lis' là thi thử, 'en1-lis-on' là luyện), exm (kiểu đang chọn), exh (kết quả đã nộp) */
window.EXD=window.EXD||{};
const Exam=(()=>{
  const ABC='ABCDEFGHIJKL',ROM='i ii iii iv v vi vii viii ix x xi'.split(' '),num=x=>x.toFixed(1).replace('.0','').replace('.',',');
  const PART={lis:{n:'Listening',i:'headphones',m:32,d:'4 phần, 40 câu'},rea:{n:'Reading',i:'book',m:60,d:'3 bài đọc, 40 câu'},wri:{n:'Writing',i:'pen',m:60,d:'2 bài viết'},spk:{n:'Speaking',i:'mic',m:14,d:'3 phần, ghi âm từng câu'}};
  const SETS=[['en1','Lớp học gốm · chợ Corn Exchange · nghề buôn băng · xe đạp · bóng cây đô thị · trí nhớ'],['en2','Thuê xe chuyển nhà · khu bảo tồn · giấc ngủ · rong biển · hải đăng · chim di cư · tâm lý xếp hàng'],
    ['en3','Mất hành lý · bảo tàng tàu thuyền · kỳ thực tập · nhà bằng tre · lịch sử giấy · nước ngọt từ biển · sự buồn chán'],['en4','Thuê nhà nghỉ · ngày đầu đi làm · chuyến thực địa · viết tay · thang máy · đất trồng · máy chấm hồ sơ']];
  /* dạng câu → chỗ luyện thêm */
  const MORE={'Điền từ':'en/drill/lisnum','Trắc nghiệm':'en/drill/dist','Bản đồ':'en/lis','True / False / Not Given':'en/drill/tfng','Yes / No / Not Given':'en/drill/ynng','Tiêu đề đoạn':'en/drill/head','Tìm đoạn':'en/drill/para','Nối thông tin':'en/drill/para'};
  const root=$('#examRoom'),words=t=>(t.trim().match(/\S+/g)||[]).length,wait=ms=>new Promise(r=>setTimeout(r,ms));
  let S=LS.get('ex',{}),pref={on:1,...LS.get('exm',{})},now='',ID='',K='',On=0,D=null,Q=[],B=[],v=0,t=0,playing=0,spk=null;
  /* chỉ ghi phần đang mở, để hai thẻ trình duyệt cùng mở không xoá bài của nhau */
  const save=()=>{const a=LS.get('ex',{});if(now){if(S[now])a[now]=S[now];else delete a[now]}LS.set('ex',a)},band=(k,c)=>toBand(c,k==='lis'?L_TAB:R_TAB);

  /* ---------- đọc đề: đánh số câu, tách đáp án khỏi chữ ---------- */
  const YN={gap:'Điền từ',bank:'Điền từ cho sẵn',mc:'Trắc nghiệm',two:'Chọn 2 đáp án',pick:'Nối thông tin'};
  function build(part){Q=[];
    B=part.map((b,bi)=>{const a=Q.length,G=(b.g||[]).map((g,gi)=>{const x={...g,id:bi+'.'+gi,a:Q.length},y=g.y||(g.k==='tf'?(g.yn?'Yes / No / Not Given':'True / False / Not Given'):YN[g.k]),add=o=>Q.push({...o,k:g.k,y,b:bi,g:gi});
        if(g.k==='gap'||g.k==='bank')x.H=g.h.replace(/\[\[(.+?)(?:::(.*?))?\]\]/g,(m,k,e)=>{add({a:g.k==='bank'?+k:k,e});return '{{'+(Q.length-1)+'}}'});
        else if(g.k==='two'){x.a2=g.a;add({a:g.a,e:g.e});Q.push({k:'-',b:bi,g:gi})}
        else g.q.forEach(q=>add(g.k==='mc'?{q:q[0],o:q[1],a:q[2],e:q[3]}:{q:q[0],a:q[1],e:q[2]}));
        x.z=Q.length;return x});return{...b,a,z:Q.length,G}})}

  /* ---------- chấm ---------- */
  const fix=x=>String(x).toLowerCase().replace(/[’‘`]/g,"'").replace(/&/g,' and ').replace(/[£$€%]/g,'').replace(/(\d)[, ](?=\d{3}\b)/g,'$1').replace(/(\d)\.(?=\d\d\b)/g,'$1:').replace(/[-–]/g,' ').replace(/[.,;:!?"“”]+(?=\s|$)/g,'').replace(/\s+/g,' ').trim().replace(/^(?:a|an|the) (?=\S)/,'');
  const hit=(k,x)=>k.split('|').some(y=>fix(y)===fix(x));
  const far=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const c=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=c}}return d[b.length]};
  const near=(k,x)=>{const a=fix(k.split('|')[0]),b=fix(x);return b.length>3&&far(a,b)<=(a.length>7?2:1)};
  const pt=(s,i)=>{const q=Q[i],a=s.a[i];if(q.k==='-'||a==null||a==='')return 0;return q.k==='gap'?+hit(q.a,a):q.k==='two'?a.filter(x=>q.a.includes(x)).length:+(a===q.a)};
  const has=(s,i)=>{const q=Q[i],a=s.a[i];return q.k==='-'?(s.a[i-1]||[]).length>1:q.k==='two'?!!(a&&a.length):a!=null&&a!==''};
  const cnt=(s,a=0,z=Q.length)=>{let n=0;for(let i=a;i<z;i++)n+=has(s,i);return n},sum=(s,a=0,z=Q.length)=>{let n=0;for(let i=a;i<z;i++)n+=pt(s,i);return n};
  const open=i=>S[now].done||(On&&!!(S[now].k||[])[i]);
  const letter=(g,j)=>g.rom?ROM[j]:ABC[j];
  const rightOf=(q,g)=>q.k==='gap'?q.a.split('|')[0]:q.k==='tf'?TF(g)[q.a]:q.k==='two'?q.a.map(j=>ABC[j]).join(', '):q.k==='mc'?ABC[q.a]:letter(g,q.a);
  const TF=g=>g.yn?['YES','NO','NOT GIVEN']:['TRUE','FALSE','NOT GIVEN'];

  /* ---------- giải thích và dẫn chứng ---------- */
  const cut=e=>{const m=/^“([^”]+)”\s*/.exec(e||'');return m?[m[1],e.slice(m[0].length)]:['',e||'']};
  const plain=h=>textOf(h).replace(/[’‘]/g,"'");
  function where(i){const [q]=cut(Q[i].e);if(!q)return -1;const n=plain(q),b=B[Q[i].b];return K==='lis'?b.t.findIndex(l=>plain(l[1]).includes(n)):b.p.findIndex(p=>plain(p).includes(n))}
  function exp(i,g,row){const q=Q[i],s=S[now],p=pt(s,i),full=q.k==='two'?2:1,ok=p===full,[qt,tx]=cut(q.e),a=s.a[i];
    const mine=q.k==='gap'&&!ok&&a?(near(q.a,a)?'Suýt đúng, sai chính tả: ':'Bạn viết: ')+'<s>'+esc(a)+'</s>. ':'';
    return '<div class="exp'+(ok?'':' no')+'"><p class="exp-h">'+icon(ok?'check':'x')+'<span>'+(row?'<i class="ex-no">'+(i+1)+'</i>':'')+(ok?(row?esc(rightOf(q,g)):'Đúng'):(a==null||a===''?'Bỏ trống. ':p?'Đúng 1 trong 2. ':'')+'Đáp án: '+esc(rightOf(q,g)))+'</span></p><div class="exp-t">'+
      (mine?'<p>'+mine+'</p>':'')+(qt?'<p class="ex-qt" lang="en">“'+qt+'” <button type="button" class="lk" data-ev="'+i+'">'+icon(K==='lis'?'volume':'book')+(K==='lis'?'Nghe lại câu này':'Xem trong bài')+'</button></p>':'')+(tx?'<p>'+tx+'</p>':'')+'</div></div>'}

  /* ---------- vẽ một nhóm câu ---------- */
  const DEF={mc:'Choose the correct letter, <b>A</b>, <b>B</b>, <b>C</b> or <b>D</b>.',two:'Choose <b>TWO</b> letters, <b>A–E</b>.'};
  const TFI=g=>g.yn?'Do the following statements agree with the views of the writer? <b>YES</b>, <b>NO</b> or <b>NOT GIVEN</b>.':'Do the following statements agree with the information in the passage? <b>TRUE</b>, <b>FALSE</b> or <b>NOT GIVEN</b>.';
  const pickBox=(i,g,n)=>{const a=S[now].a[i],d=open(i),q=Q[i];
    if(d)return '<span class="ex-mark '+(a===q.a?'ok':'no')+'">'+(a!=null&&a!==q.a?'<s>'+letter(g,a)+'</s> ':'')+letter(g,q.a)+'</span>';
    return '<span class="sel"><select data-q="'+i+'" aria-label="Câu '+(i+1)+'"><option value="">…</option>'+Array.from({length:n},(_,j)=>'<option value="'+j+'"'+(a===j?' selected':'')+'>'+letter(g,j)+(g.o&&g.k==='bank'?'. '+textOf(g.o[j]):'')+'</option>').join('')+'</select></span>'};
  const gap=i=>{const a=S[now].a[i],q=Q[i];return '<span class="ex-gap" id="q'+i+'"><i class="ex-no">'+(i+1)+'</i>'+(open(i)?'<span class="ex-mark '+(pt(S[now],i)?'ok':'no')+'">'+esc(q.a.split('|')[0])+'</span>':
    '<input data-q="'+i+'" value="'+esc(a||'')+'" aria-label="Câu '+(i+1)+'" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next">')+'</span>'};
  function grp(g){
    const s=S[now],n=g.z-g.a,list=Array.from({length:n},(_,j)=>g.a+j);
    let h='<div class="ex-g" data-grp="'+g.id+'"><p class="ex-i"><b>Câu '+(g.a+1)+(n>1?'–'+g.z:'')+'</b> <span lang="en">'+(g.i||(g.k==='tf'?TFI(g):DEF[g.k]||''))+'</span></p>'+(g.fig?'<div class="ex-fig">'+g.fig+'</div>':'');
    if(g.k==='gap'||g.k==='bank'){
      if(g.k==='bank')h+='<ul class="ex-bank" lang="en">'+g.o.map((o,j)=>'<li><b>'+ABC[j]+'</b>'+o+'</li>').join('')+'</ul>';
      h+='<div class="ex-f" lang="en">'+(g.t?'<h4>'+g.t+'</h4>':'')+g.H.replace(/\{\{(\d+)\}\}/g,(m,i)=>g.k==='gap'?gap(+i):'<span class="ex-gap" id="q'+i+'"><i class="ex-no">'+(+i+1)+'</i>'+pickBox(+i,g,g.o.length)+'</span>')+'</div>';
      const left=list.filter(i=>!open(i));
      if(On&&left.length&&g.k==='gap')h+='<p class="row ex-ck"><button type="button" class="btn sm" data-a="chk" data-g="'+g.id+'">Kiểm tra</button>'+(left.length<n||list.some(i=>has(s,i))?'<button type="button" class="lk" data-a="give" data-g="'+g.id+'">Hiện đáp án còn lại</button>':'')+'</p>';
      h+=list.filter(open).map(i=>exp(i,g,1)).join('')}
    else if(g.k==='two'){const i=g.a,a=s.a[i]||[],d=open(i);
      h+='<div class="q" id="q'+i+'"><div class="qs" lang="en">'+g.q+'</div><div class="opts" role="group">'+g.o.map((o,j)=>'<button type="button" class="opt'+(d?g.a2.includes(j)?' ok':a.includes(j)?' no':' off':a.includes(j)?' pick':'')+'" data-two="'+i+'" data-j="'+j+'"'+(d?' disabled':' aria-pressed="'+a.includes(j)+'"')+'><i>'+ABC[j]+'</i><span lang="en">'+o+'</span></button>').join('')+'</div>'+(d?exp(i,g):'')+'</div>'}
    else if(g.k==='mc')h+=list.map(i=>{const q=Q[i],a=s.a[i],d=open(i);
      return '<div class="q" id="q'+i+'"><div class="qs" lang="en"><i class="ex-no">'+(i+1)+'</i><span>'+q.q+'</span></div><div class="opts" role="group" aria-label="Câu '+(i+1)+'">'+q.o.map((o,j)=>'<button type="button" class="opt'+(d?j===q.a?' ok':j===a?' no':' off':j===a?' pick':'')+'" data-q="'+i+'" data-j="'+j+'"'+(d?' disabled':' aria-pressed="'+(j===a)+'"')+'><i>'+ABC[j]+'</i><span lang="en">'+o+'</span></button>').join('')+'</div>'+(d?exp(i,g):'')+'</div>'}).join('');
    else if(g.k==='tf')h+=list.map(i=>{const q=Q[i],a=s.a[i],d=open(i);
      return '<div class="q" id="q'+i+'"><div class="qs" lang="en"><i class="ex-no">'+(i+1)+'</i><span>'+q.q+'</span></div><div class="ex-3" role="group" aria-label="Câu '+(i+1)+'">'+TF(g).map((o,j)=>'<button type="button" class="opt'+(d?j===q.a?' ok':j===a?' no':' off':j===a?' pick':'')+'" data-q="'+i+'" data-j="'+j+'"'+(d?' disabled':' aria-pressed="'+(j===a)+'"')+'>'+o+'</button>').join('')+'</div>'+(d?exp(i,g):'')+'</div>'}).join('');
    else{
      if(g.o)h+=(g.oh?'<p class="ex-oh" lang="en">'+g.oh+'</p>':'')+'<ol class="ex-bank col" lang="en">'+g.o.map((o,j)=>'<li><b>'+letter(g,j)+'</b>'+o+'</li>').join('')+'</ol>';
      h+=list.map(i=>'<div class="ex-row" id="q'+i+'"><i class="ex-no">'+(i+1)+'</i><span lang="en">'+Q[i].q+'</span>'+pickBox(i,g,g.o?g.o.length:g.n)+(open(i)?exp(i,g):'')+'</div>').join('')}
    return h+'</div>'}
  const regrp=(id,keep)=>{const [b,g]=id.split('.');const el=$('[data-grp="'+id+'"]',root);if(!el)return;const y=el.getBoundingClientRect().top;el.outerHTML=grp(B[b].G[g]);
    if(keep){const d=$('[data-grp="'+id+'"]',root).getBoundingClientRect().top-y;if(Math.abs(d)>2)scrollBy(0,d)}};

  /* ---------- trang chọn đề ---------- */
  const st=(id,k,on)=>{const s=S[id+'-'+k+(on?'-on':'')];
    if(!s)return '';if(on){const n=s.n||0;return n?'<em class="'+(n>=40?'g':'w')+'">'+(k==='wri'?'đã viết '+n+' từ':n>=40?'đúng '+(s.c||0)+'/40':'đã làm '+n+'/40')+'</em>':''}
    return s.done?s.sc==null?'<em class="w">chờ tự chấm</em>':'<em class="g">Band '+num(s.sc)+'</em>':'<em class="w">đang làm, còn '+mmss(s.left)+'</em>'};
  const all4=id=>{const x=Object.keys(PART).map(k=>S[id+'-'+k]);return x.every(s=>s&&s.done&&s.sc!=null)?x.map(s=>s.sc):null};
  function home(){leave();now='';S=LS.get('ex',{});const on=pref.on,h=LS.get('exh',[]).filter(x=>/^en/.test(x.t));
    root.innerHTML='<div class="top"><h1>Đề thi IELTS</h1></div><p class="sub">4 đề Academic đủ 4 kỹ năng, có giọng đọc, đáp án kèm chỗ dẫn chứng và giải thích từng câu.</p>'+
      '<div class="seg ex-mode" role="group" aria-label="Kiểu làm bài"><button type="button" data-on="1" aria-pressed="'+!!on+'">Luyện từng phần</button><button type="button" data-on="0" aria-pressed="'+!on+'">Thi bấm giờ</button></div>'+
      '<p class="ex-why">'+(on?'Không tính giờ. Nghe lại tuỳ ý, trả lời xong thấy ngay giải thích.':'Giống thi thật: bài nghe phát một lần, có đồng hồ, nộp bài mới hiện đáp án. Rời trang thì đồng hồ dừng, quay lại làm tiếp.')+'</p>'+
      '<div class="ex-sets">'+SETS.map(([id,d],i)=>{const o=on?null:all4(id);return '<section class="ex-set"><header><h2>Đề '+(i+1)+'</h2>'+(o?'<b class="ex-ov">Overall '+num(overall(o))+'</b>':'')+'<p>'+d+'</p></header>'+
        Object.entries(PART).map(([k,p])=>'<button type="button" class="ex-part" data-part="'+id+'-'+k+(on?'-on':'')+'">'+icon(p.i)+'<span><b>'+p.n+'</b><small>'+(on||k==='spk'?p.d:p.d+', '+p.m+' phút')+'</small></span>'+st(id,k,on)+icon('right')+'</button>').join('')+'</section>'}).join('')+'</div>'+
      '<div class="note"><b>Nên làm đề nào trước:</b> luyện đề 1 và 2 trước cho quen, để dành đề 3 và 4 để thi bấm giờ. Đề đã luyện thì đã biết đáp án, thi lại điểm sẽ cao hơn thật.</div>'+
      '<div class="note"><b>Đọc điểm thế nào:</b> Listening và Reading đổi từ số câu đúng ra band theo bảng ở trang <button type="button" class="lk" data-route="en/home">Mục tiêu &amp; tính band</button>. Writing và Speaking bạn tự chấm theo 4 tiêu chí ngay trong bài. Đủ 4 phần thì điểm tự vào <button type="button" class="lk" data-route="en/track">sổ điểm</button>. Đề do trang này tự soạn theo đúng dạng IELTS Academic, không phải đề thật.</div>'+
      (h.length?'<h2>Các lần đã nộp</h2><ul class="vs-hist">'+h.slice(0,16).map(x=>'<li><span>'+esc(x.d)+'</span><b>Đề '+x.t.slice(2)+' · '+PART[x.p].n+'</b><span>'+(x.c!=null?x.c+'/40 câu · ':'')+'band '+num(x.s)+'</span></li>').join('')+'</ul>':'')}

  /* ---------- mở một phần ---------- */
  let ask0=0;
  async function show(sub){
    const m=/^(en\d)-(lis|rea|wri|spk)(-on)?$/.exec(sub||'');if(!m||!SETS.some(x=>x[0]===m[1])){home();return}
    if(t&&now===sub)return;leave();const my=++ask0;now=sub;[,ID,K]=m;On=m[3]?1:0;pref.on=On;LS.set('exm',pref);
    root.innerHTML=head()+'<p class="ex-load">Đang mở đề…</p>';
    try{await Promise.all([loadOnce('data/de-'+ID+'.js'),K==='lis'?Track.cues():0,K==='wri'||K==='spk'?loadOnce('data/rubric-en.js'):0,K==='wri'?loadOnce('js/fig.js'):0])}catch(e){}
    if(my!==ask0||now!==sub)return;
    D=EXD[ID];if(!D){root.innerHTML=head()+'<div class="note r">Chưa tải được đề này. Kiểm tra mạng rồi <button type="button" class="lk" data-a="retry">thử lại</button>.</div>';return}
    Q=[];B=[];v=0;if(K==='lis'||K==='rea')build(D[K]);if(K==='lis')Track.reg(TID(),{l:'en',n:PART.lis.n+', đề '+ID.slice(2),seg:D.lis.map(b=>b.t)});
    if(!On&&!S[now]){before();return}
    if(On&&!S[now])S[now]={a:[],k:[],w:['','']};
    v=S[now].v||0;draw();if(!On&&!S[now].done)tick();document.dispatchEvent(new Event('redraw'))}
  const TID=()=>ID+'-lis',nm=()=>'Đề '+ID.slice(2)+' · '+PART[K].n;
  const head=()=>'<div class="crumb"><button type="button" class="lk" data-a="home">'+icon('back')+'Đề thi IELTS</button></div><div class="top ex-top"><h1>'+nm()+'</h1><span class="tag">'+(On?'luyện':'thi bấm giờ')+'</span></div>';
  function before(){
    root.innerHTML=head()+'<p class="facts"><span>'+PART[K].m+' phút</span><span>'+PART[K].d+'</span></p><div class="note">'+({
      lis:'<b>Thử loa trước khi bắt đầu.</b> Bài nghe phát một mạch hết 4 phần, có khoảng lặng để đọc câu hỏi trước. Nghe xong còn 2 phút soát đáp án. '+sayBtn('This is a sound check. Listen carefully to the recording.','thử tiếng'),
      rea:'<b>Chia giờ:</b> khoảng 17 phút cho bài 1, 20 phút cho bài 2, 23 phút cho bài 3. Sai không bị trừ điểm, đừng để trống câu nào.',
      wri:'<b>Chia giờ:</b> 20 phút cho Task 1, 40 phút cho Task 2. Task 2 chiếm 2/3 số điểm.',
      spk:'<b>Cần micro</b> để nghe lại phần trả lời của mình. Giám khảo hỏi từng câu, bạn nói xong bấm “Câu tiếp”. Phần 2 có 1 phút chuẩn bị và 2 phút nói.'})[K]+'</div>'+
      '<p><button type="button" class="btn" data-a="start">'+icon('play')+'Bắt đầu '+PART[K].m+' phút</button></p>'}
  function begin(){S[now]={left:PART[K].m*60,a:[],w:['','']};save();draw();if(K!=='spk')tick();scrollTo(0,0);if(K==='lis')listen()}

  /* ---------- màn làm bài ---------- */
  const chips=()=>'<div class="seg ex-tabs" role="group" aria-label="Chọn phần">'+(K==='wri'?D.wri:B).map((b,i)=>'<button type="button" data-v="'+i+'" aria-pressed="'+(i===v)+'">'+(K==='rea'?'Bài '+(i+1):K==='wri'?'Task '+(i+1):'Part '+(i+1))+(S[now].done&&K!=='wri'?' <small>'+sum(S[now],b.a,b.z)+'/'+(b.z-b.a)+'</small>':'')+'</button>').join('')+'</div>';
  function draw(){const s=S[now];let h=head();s.v=v;
    if(K==='spk'){root.innerHTML=h;spk=Speak(root,D.spk);return}
    const tools=s.done?'':On?(Q.length?'<button type="button" class="btn gh sm ex-n" data-a="nav"></button>':''):'<span class="timer">'+mmss(s.left)+'</span>'+(Q.length?'<button type="button" class="btn gh sm ex-n" data-a="nav"></button>':'')+(K==='lis'?'<button type="button" class="btn gh sm" data-a="play"></button>':'')+'<button type="button" class="btn sm" data-a="submit">Nộp bài</button>';
    if(s.done)h+=K==='wri'?'':result();
    h+='<div class="vs-bar ex-bar">'+tools+chips()+'</div>';
    if(K==='wri')h+=write();
    else{const b=B[v];
      if(K==='lis')h+='<div class="ex-lis"><h2>'+b.n+'</h2><p class="mini">'+b.d+'</p>'+(On||s.done?Track.bar(TID(),v)+'<details class="ex-tx"><summary>Lời thoại'+(s.done?'':' (làm xong hãy mở)')+'</summary><p class="mini">Chạm vào câu nào nghe lại câu đó.</p><div class="psg eng" lang="en">'+Track.script(TID(),v,b.t)+'</div></details>':'')+b.G.map(grp).join('')+'</div>';
      else h+='<div class="ex-read" data-pane="'+(s.p||'p')+'"><article class="psg ex-psg" lang="en"'+(On||s.done?' data-look="1"':'')+'><h2>'+b.h+'</h2>'+b.p.map((x,i)=>'<p data-p="'+i+'">'+(b.lab?'<b class="ex-lab">'+ABC[i]+'</b> ':'')+x+'</p>').join('')+(On||s.done?'<p class="mini">Chạm vào từ nào để xem nghĩa từ đó.</p>':'')+'</article><div class="ex-qs">'+b.G.map(grp).join('')+'</div></div>'+
        '<div class="seg ex-pane" role="group" aria-label="Xem bài đọc hay câu hỏi"><button type="button" data-pane="p" aria-pressed="'+((s.p||'p')==='p')+'">Bài đọc</button><button type="button" data-pane="q" aria-pressed="'+(s.p==='q')+'">Câu hỏi '+(b.a+1)+'–'+b.z+'</button></div>';
      h+='<p class="row ex-next">'+(v?'<button type="button" class="btn gh" data-v="'+(v-1)+'">'+icon('back')+(K==='rea'?'Bài ':'Part ')+v+'</button>':'')+(v<B.length-1?'<button type="button" class="btn" data-v="'+(v+1)+'">'+(K==='rea'?'Sang bài ':'Sang Part ')+(v+2)+icon('next')+'</button>':!On&&!s.done?'<button type="button" class="btn" data-a="submit">Nộp bài</button>':'')+'</p>'}
    if(!s.done&&On)h+='<p><button type="button" class="lk" data-a="redo">'+icon('refresh')+'Làm lại phần này từ đầu</button></p>';
    root.innerHTML=h;stat();pbtn()}
  function result(){const s=S[now],T={};Q.forEach((q,i)=>{if(q.k==='-')return;const x=T[q.y]=T[q.y]||[0,0];x[0]+=pt(s,i);x[1]+=q.k==='two'?2:1});
    const nx=Object.keys(PART).find(k=>!(S[ID+'-'+k]||{}).done),b=band(K,s.c);
    return gradeBox(s.c,40,'Band '+num(b)+' '+PART[K].n,'Mở từng phần bên dưới để xem câu sai: câu nào cũng có chỗ dẫn chứng và giải thích.')+
      '<ul class="ex-ty">'+Object.entries(T).map(([n,[c,k]])=>'<li><span>'+n+'</span><span class="bar"><i style="width:'+c/k*100+'%"></i></span><b>'+c+'/'+k+'</b>'+(c/k<.75&&MORE[n]?'<button type="button" class="lk" data-route="'+MORE[n]+'">Luyện thêm</button>':'')+'</li>').join('')+'</ul>'+
      '<p class="row"><button type="button" class="btn gh" data-a="redo">'+icon('refresh')+'Làm lại</button>'+(nx?'<button type="button" class="btn" data-part="'+ID+'-'+nx+'">Sang phần '+PART[nx].n+icon('next')+'</button>':'<button type="button" class="btn" data-a="home">Xem overall</button>')+'</p>'}
  function stat(){const s=S[now],n=$('.ex-n',root);if(!s)return;if(On&&Q.length){s.n=cnt(s);s.c=sum(s)}
    if(n){const c=cnt(s);n.innerHTML=icon('grid')+c+'/'+Q.length+'<span class="ex-lb"> câu</span>';n.setAttribute('aria-label','Đã làm '+c+' trên '+Q.length+' câu. Bấm để chọn câu')}
    if(K==='wri'){if(On)s.n=words(s.w.join(' '));const o=$('.pad-count',root),w=D.wri[v];if(o){const c=words(s.w[v]||'');o.innerHTML='<b>'+c+'</b> / '+w.min+' từ';o.classList.toggle('ok',c>=w.min)}}}
  /* bảng số câu: xem câu nào chưa làm, bấm là tới */
  function navSheet(){const s=S[now],d=document.createElement('dialog');d.className='ask ex-nav';
    d.innerHTML='<h2>Đã làm '+cnt(s)+'/'+Q.length+' câu</h2>'+B.map((b,i)=>'<p>'+(K==='rea'?'Bài ':'Part ')+(i+1)+'</p><div>'+Array.from({length:b.z-b.a},(_,j)=>{const q=b.a+j;return '<button type="button" data-to="'+q+'" class="'+(open(q)?pt(s,q)?'ok':'no':has(s,q)?'has':'')+'">'+(q+1)+'</button>'}).join('')+'</div>').join('')+'<div class="row end"><button type="button" class="btn gh" data-to="">Đóng</button></div>';
    document.body.appendChild(d);d.onclose=()=>d.remove();d.onclick=e=>{const b=e.target.closest('[data-to]');if(b||e.target===d)d.close();if(b&&b.dataset.to)goQ(+b.dataset.to)};d.showModal()}
  function goQ(i){const b=Q[i].b;if(b!==v||S[now].p!=='q'){v=b;S[now].p='q';draw()}let k=i;while(k>=0&&!$('#q'+k,root))k--;const el=$('#q'+k,root);if(!el)return;el.scrollIntoView({block:'center'});const f=$('input,select,button',el);if(f&&!TOUCH)f.focus({preventScroll:true})}
  function turn(i,top=1){v=i;S[now].v=v;if(K==='rea'&&!S[now].done)S[now].p='p';Track.on&&On&&Track.stop();draw();save();if(top){const b=$('.ex-bar',root);if(b)scrollTo(0,b.getBoundingClientRect().top+scrollY-$('#topbar').offsetHeight-12)}}

  /* ---------- đồng hồ, bài nghe ---------- */
  function tick(){clearInterval(t);const k=now,end=Date.now()+S[k].left*1000;let last=S[k].left;
    t=setInterval(()=>{const s=S[k];s.left=Math.max(0,Math.round((end-Date.now())/1000));const c=$('.ex-bar .timer',root);if(c){c.textContent=mmss(s.left);c.classList.toggle('low',s.left<=300)}
      if(last-s.left>=5){last=s.left;save()}if(!s.left){beep(3);submit(true)}},300)}
  function leave(){clearInterval(t);t=0;if(now&&S[now]&&!S[now].done)save();hush();if(spk){spk.halt();spk=null}}
  function hush(){if(playing){playing=0;Track.stop();Voice.awake(false)}}
  const heard=s=>Track.has(TID())?(s.pos||0)>=CUES[TID()][0]-1:(s.seg||0)>=B.length;
  const pbtn=()=>{const b=$('[data-a="play"]',root);if(!b)return;const s=S[now],f=heard(s);b.disabled=f||!!playing;b.innerHTML=f?'Đã nghe hết':playing?icon('volume')+'<span class="ex-lb">Đang phát</span>':icon('play')+(s.pos||s.seg?'Nghe tiếp':'Phát')};
  async function listen(){const id=now,s=S[id],me=playing=Date.now(),live=()=>playing===me&&now===id&&!s.done;if(s.done||heard(s)){playing=0;return}Voice.awake(true);pbtn();
    if(Track.has(TID())){const C=CUES[TID()];let last=-1,ok=await Track.play(TID(),{from:s.pos||0,to:C[0],title:nm(),tick:c=>{s.pos=c;let k=0;C[1].forEach((g,i)=>{if(i&&c>g[3]-.3)k=i});if(k!==last){if(last>=0&&k!==v&&live()){turn(k);toast('Part '+(k+1)+' bắt đầu. Đọc câu hỏi trước.')}last=k}}});
      if(ok!==null){if(playing===me){playing=0;Voice.awake(false)}if(ok&&now===id&&!s.done){s.pos=C[0];toast('Hết phần nghe. Còn 2 phút soát đáp án rồi bấm Nộp bài.');if(s.left>120){s.left=120;tick()}}save();if(now===id)pbtn();return}}
    /* không có tệp thu sẵn: giọng máy đọc lần lượt từng phần */
    for(s.seg=s.seg||0;s.seg<B.length;s.seg++){if(s.seg!==v)turn(s.seg);await Say.lines([{t:'Part '+(s.seg+1)+'. Look at questions '+(B[s.seg].a+1)+' to '+B[s.seg].z+'.'}]);await wait(25000);if(!live())return;
      if(!await Track.tts(TID(),s.seg,0,false,()=>{})){if(playing===me){playing=0;Voice.awake(false);pbtn()}return}if(!live())return;save();await wait(20000);if(!live())return}
    if(playing===me){playing=0;Voice.awake(false);pbtn();toast('Hết phần nghe. Soát đáp án rồi bấm Nộp bài.')}}

  /* ---------- nộp bài, ghi điểm ---------- */
  const log=(p,s,c)=>{const h=LS.get('exh',[]);h.unshift({d:new Date().toLocaleDateString('vi-VN'),t:ID,p,s,c});LS.set('exh',h.slice(0,80));
    const o=all4(ID);if(o){const a=LS.get('mocks',[]),n='Đề '+ID.slice(2)+' (thi trong web)',r=k=>S[ID+'-'+k];a.unshift({d:today(),n,l:r('lis').c,r:r('rea').c,w:r('wri').sc,s:r('spk').sc});LS.set('mocks',a);mockRender();changed();toast('Đủ 4 phần: overall '+num(overall(o))+'. Đã ghi vào sổ điểm.')}};
  async function submit(auto){const id=now,s=S[id];if(!s||s.done||On)return;
    if(!auto){const miss=Q.length?Q.length-cnt(s):0;
      if(!await ask({title:'Nộp bài '+PART[K].n+'?',text:(miss?'Còn '+miss+' câu chưa làm. ':'')+(K==='lis'&&!heard(s)?'Bài nghe chưa phát hết. ':'')+'Nộp rồi thì hiện đáp án và không sửa được nữa.',yes:'Nộp bài'})||now!==id||s.done)return}
    clearInterval(t);t=0;hush();s.done=1;if(Q.length){s.c=sum(s);s.sc=band(K,s.c);log(K,s.sc,s.c)}v=0;s.p='q';save();draw();document.dispatchEvent(new Event('redraw'));scrollTo(0,0);if(auto)toast('Hết giờ, bài đã tự nộp.')}

  /* ---------- Writing ---------- */
  function write(){const s=S[now],w=D.wri[v],see=s.done||On;
    let h='<div class="ex-wri"><h2>'+w.n+'</h2><div class="vs-task" lang="en">'+w.p+'</div>'+Fig(w.fig);
    h+=s.done?'<h3>Bài của bạn ('+words(s.w[v]||'')+' từ)</h3><div class="psg draft" lang="en">'+(esc(s.w[v]||'')||'(bỏ trống)')+'</div>':
      '<div class="pad"><textarea lang="en" spellcheck="false" data-w="'+v+'" placeholder="Viết ở đây…" aria-label="Bài viết '+w.n+'">'+esc(s.w[v]||'')+'</textarea><div class="pad-foot"><span class="pad-count"></span></div></div>';
    if(see)h+='<div class="ex-soat"><button type="button" class="btn gh" data-a="soat">'+icon('spell')+'Soát lỗi bài viết</button><div class="ex-so"></div></div>'+
      '<h3>Tự soát ý</h3><ul class="vs-chk">'+w.k.map(x=>'<li><label><input type="checkbox"> <span>'+x+'</span></label></li>').join('')+'</ul>'+
      '<details><summary>Bài mẫu ('+words(textOf(w.s))+' từ)</summary><div class="psg" lang="en">'+w.s.split('\n').map(p=>'<p>'+p+'</p>').join('')+'</div>'+(w.c?'<div class="note"><b>Vì sao bài này được điểm cao:</b> '+w.c+'</div>':'')+'</details>';
    if(s.done)h+=Rubric(v?'w2':'w1',(s.g||[])[v],'data-rub="'+v+'"')+(s.sc!=null?'<p class="ex-sc"><b>Writing: band '+num(s.sc)+'</b> (Task 2 tính gấp đôi)</p>':'<p class="mini">Chấm đủ cả Task 1 và Task 2 thì ra band Writing.</p>');
    return h+'</div>'}
  /* khung tự chấm: chọn band từng tiêu chí, mô tả band hiện ngay bên dưới */
  function Rubric(k,g,at){g=g||[];return '<div class="calc ex-rub" '+at+'><h3>Tự chấm theo '+BANDS_TC[k].length+' tiêu chí</h3><p class="mini">Đọc mô tả, chọn band giống bài của bạn nhất. Phân vân giữa hai mức thì chọn mức thấp.</p>'+BANDS_TC[k].map(([n,d,x],i)=>'<div class="ex-cr"><p><b>'+n+'</b> <small>'+d+'</small></p><div class="seg" role="group" aria-label="'+n+'">'+x.map((_,j)=>'<button type="button" data-cr="'+i+'" data-b="'+(j+4)+'" aria-pressed="'+(g[i]===j+4)+'">'+(j+4)+'</button>').join('')+'</div>'+(g[i]?'<p class="ex-ds">'+x[g[i]-4]+'</p>':'')+'</div>').join('')+'</div>'}
  function grade(i,c,b){const s=S[now],first=s.sc==null;s.g=s.g||[];(s.g[i]=s.g[i]||[])[c]=b;const full=x=>x&&[0,1,2,3].every(j=>x[j]),av=x=>x.reduce((a,b)=>a+b)/4,half=x=>Math.floor(x*2)/2;
    if(K==='wri'?full(s.g[0])&&full(s.g[1]):full(s.g[0])){s.sc=half(K==='wri'?(av(s.g[0])+2*av(s.g[1]))/3:av(s.g[0]));if(first)log(K,s.sc);else{const h=LS.get('exh',[]),x=h.find(y=>y.p===K&&y.t===ID);if(x){x.s=s.sc;LS.set('exh',h)}}}save()}

  /* ---------- Speaking: hỏi từng câu, ghi âm từng câu ---------- */
  function Speak(host,X){
    const s=S[now],ST=[...X.p1.flatMap(([t,...q])=>q.map(x=>({p:1,t,q:x[0],s:x[1],m:30}))),{p:2,t:'Cue card',q:X.p2.t,b:X.p2.b,l:X.p2.l,s:X.p2.s,m:120,pre:60},...X.p3.flatMap(([t,...q])=>q.map(x=>({p:3,t,q:x[0],s:x[1],m:60})))];
    const box=document.createElement('div');host.append(box);let i=0,ck=0,stop=null,rec={},alive=0;
    const cue=x=>'<div class="vs-task" lang="en"><b>'+x.q+'</b><p>You should say:</p><ul>'+x.b.map(y=>'<li>'+y+'</li>').join('')+'</ul><p>'+x.l+'</p></div>';
    const list=()=>[1,2,3].map(p=>'<h2>Phần '+p+'</h2>'+(p===2?'<p class="mini">1 phút chuẩn bị, nói 2 phút. Ghi 4–5 từ khoá, đừng viết cả câu.</p>':'')+ST.map((x,j)=>x.p!==p?'':'<div class="ex-sq">'+(p===2?cue(x):'<p lang="en" class="ex-sqq">'+sayBtn(x.q)+'<b>'+x.q+'</b></p>')+(rec[j]?'<audio controls src="'+rec[j]+'"></audio>':s.done?'':Rec.btn)+'<details><summary>Câu trả lời mẫu</summary><div class="psg" lang="en">'+x.s.split('\n').map(y=>'<p>'+y+'</p>').join('')+'<p>'+sayBtn(textOf(x.s),'câu trả lời mẫu')+'</p></div></details></div>').join('')).join('');
    if(On){box.innerHTML='<p>Nghe câu hỏi, bấm Ghi âm rồi trả lời, nghe lại và so với câu mẫu. Bản ghi chỉ nằm trong trang này.</p>'+list();return{halt:Rec.stop}}
    if(s.done){fin();return{halt(){}}}
    box.innerHTML='<div class="cue ex-spk"><div class="cue-c" lang="en"></div><div class="cue-s"><span class="timer"></span><p></p><div class="row"><button type="button" class="btn" data-x="go">'+icon('play')+'Bắt đầu</button></div></div></div><p class="mini">Bản ghi chỉ nằm trong trang này, không gửi đi đâu, tải lại trang là mất.</p>';
    const C=$('.cue-c',box),clock=$('.timer',box),msg=$('.cue-s p',box),go=$('[data-x]',box);
    C.innerHTML='<p>Khoảng 12 phút: '+ST.filter(x=>x.p===1).length+' câu ngắn, 1 cue card, '+ST.filter(x=>x.p===3).length+' câu thảo luận.</p>';clock.textContent='';
    const count=(sec,then)=>{clearInterval(ck);const e=Date.now()+sec*1000;clock.textContent=mmss(sec);ck=setInterval(()=>{const l=Math.max(0,Math.round((e-Date.now())/1000));clock.textContent=mmss(l);if(!l){clearInterval(ck);ck=0;then()}},250)};
    async function next(){const me=alive,x=ST[i];if(!x){s.done=1;save();Rec.shut();Voice.awake(false);beep(2);const id=now;root.innerHTML=head();if(now===id)fin();document.dispatchEvent(new Event('redraw'));return}
      C.innerHTML='<p class="mini">Phần '+x.p+(x.p===2?'':' · '+x.t)+' · câu '+(i+1)+'/'+ST.length+'</p>'+(x.p===2?cue(x):'<p class="ex-ask"><b>'+x.q+'</b></p>');go.hidden=true;clock.textContent=mmss(x.pre||x.m);msg.textContent='Giám khảo đang hỏi…';
      await Say.say(x.p===2?'Now I am going to give you a topic. You have one minute to prepare. '+x.q:x.q);if(me!==alive)return;
      const talk=()=>{beep(1);stop=Rec.take();msg.textContent='Đang ghi âm. Trả lời đi, đừng dừng sớm.';go.hidden=false;go.innerHTML='Câu tiếp'+icon('next');count(x.m,done)};
      const done=async()=>{clearInterval(ck);const f=stop;stop=null;go.hidden=true;if(f)rec[i]=await f();if(me!==alive)return;i++;next()};go.onclick=()=>{if(stop||!x.pre)done();else talk()};
      if(x.pre){msg.textContent='Chuẩn bị: ghi từ khoá ra giấy.';go.hidden=false;go.innerHTML='Nói luôn';count(x.pre,talk)}else talk()}
    go.onclick=async()=>{go.disabled=true;await Rec.open();go.disabled=false;alive++;Voice.awake(true);next()};
    function fin(){box.remove();const d=document.createElement('div');d.innerHTML=Rubric('sp',(s.g||[])[0],'data-rub="0"')+(s.sc!=null?'<p class="ex-sc"><b>Speaking: band '+num(s.sc)+'</b></p>':'')+'<p class="row"><button type="button" class="btn gh" data-a="redo">'+icon('refresh')+'Thi lại phần này</button></p><p>Nghe lại từng câu của bạn, so với câu mẫu rồi mới chấm.</p>'+list();root.append(d)}
    return{halt(){alive++;clearInterval(ck);if(stop){stop();stop=null}Rec.shut();Say.stop()},rec:()=>rec}}

  /* đưa lời giải vừa hiện vào tầm nhìn, vẫn giữ câu hỏi trên màn */
  const peek=el=>{if(!el)return;const box=el.closest('.ex-qs'),own=box&&box.scrollHeight>box.clientHeight+4,r=el.getBoundingClientRect(),end=own?box.getBoundingClientRect().bottom-16:innerHeight-(K==='rea'&&innerWidth<1100?88:24),d=r.bottom-end;if(d>0)(own?box:window).scrollBy({top:d,behavior:calm.matches?'auto':'smooth'})};

  /* ---------- thao tác ---------- */
  root.addEventListener('input',e=>{const x=e.target,s=S[now];if(!s)return;
    if(x.dataset.w!=null){s.w[+x.dataset.w]=x.value;save();stat()}else if(x.matches('input[data-q]')){s.a[+x.dataset.q]=x.value;save();stat()}});
  root.addEventListener('change',e=>{const x=e.target,s=S[now];if(!s||!x.matches('select[data-q]'))return;const i=+x.dataset.q;s.a[i]=x.value===''?null:+x.value;if(On&&x.value!==''){(s.k=s.k||[])[i]=1;scoreAdd('ex',!!pt(s,i))}save();if(On)regrp(Q[i].b+'.'+Q[i].g);stat()});
  root.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||!e.target.matches('input[data-q]'))return;e.preventDefault();const a=$$('input[data-q]',root),n=a[a.indexOf(e.target)+1];if(n)n.focus();else{e.target.blur();const b=$('[data-a="chk"]',e.target.closest('.ex-g'));if(b)b.click()}});
  root.addEventListener('click',async e=>{
    const s=S[now],o=e.target.closest('.opt[data-q],.opt[data-two]');
    if(o){if(!s||s.done)return;const j=+o.dataset.j;
      if(o.dataset.two!=null){const i=+o.dataset.two;let a=s.a[i]||[];a=a.includes(j)?a.filter(x=>x!==j):a.length<2?[...a,j]:[a[1],j];s.a[i]=a;if(On&&a.length===2)(s.k=s.k||[])[i]=1;save();regrp(Q[i].b+'.'+Q[i].g);stat();return}
      const i=+o.dataset.q;if(On&&(s.k||[])[i])return;s.a[i]=j;if(On)(s.k=s.k||[])[i]=1;save();stat();
      if(On){regrp(Q[i].b+'.'+Q[i].g);peek($('#q'+i+' .exp',root))}else $$('.opt',o.parentNode).forEach(x=>{x.classList.toggle('pick',x===o);x.setAttribute('aria-pressed',x===o)});return}
    const m=e.target.closest('[data-on]');if(m){pref.on=+m.dataset.on;LS.set('exm',pref);home();$('[data-on="'+pref.on+'"]',root).focus({preventScroll:true});return}
    const p=e.target.closest('[data-part]');if(p){Nav.open('en/test/'+p.dataset.part);return}
    const w=e.target.closest('[data-v]');if(w){turn(+w.dataset.v);return}
    const pn=e.target.closest('button[data-pane]');if(pn){const r=$('.ex-read',root),k=pn.dataset.pane;if(s.p===k)return;(s.y=s.y||{})[s.p||'p']=scrollY;s.p=k;r.dataset.pane=k;$$('.ex-pane button',root).forEach(b=>b.setAttribute('aria-pressed',b===pn));const y=s.y[k];scrollTo(0,y!=null?y:$('.ex-bar',root).offsetTop-60);return}
    const ev=e.target.closest('[data-ev]');if(ev){evidence(+ev.dataset.ev);return}
    const cr=e.target.closest('[data-cr]');if(cr){grade(+cr.closest('[data-rub]').dataset.rub,+cr.dataset.cr,+cr.dataset.b);const y=scrollY;if(K==='spk'){const r=cr.closest('.ex-rub'),d=document.createElement('div');d.innerHTML=Rubric('sp',s.g[0],'data-rub="0"');r.replaceWith(d.firstChild);let x=$('.ex-sc',root);if(s.sc!=null){if(!x){x=document.createElement('p');x.className='ex-sc';$('.ex-rub',root).after(x)}x.innerHTML='<b>Speaking: band '+num(s.sc)+'</b>'}}else draw();scrollTo(0,y);return}
    const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='home')Nav.open('en/test');else if(a==='retry'){const x=now;now='';show(x)}
    else if(a==='start'){Say.stop();begin()}else if(a==='submit')submit();else if(a==='play')listen();else if(a==='nav')navSheet();
    else if(a==='chk'||a==='give'){const [x,y]=b.dataset.g.split('.'),g=B[x].G[y];let n=0;s.k=s.k||[];for(let i=g.a;i<g.z;i++)if(!s.k[i]&&(a==='give'||has(s,i))){s.k[i]=1;n++;scoreAdd('ex',!!pt(s,i))}if(!n){toast('Điền ít nhất một ô rồi bấm Kiểm tra.');return}save();regrp(g.id,1);stat()}
    else if(a==='soat'){const o=$('.ex-so',root);await loadOnce('js/soat.js');o.innerHTML=Soat.html(s.w[v]||'',{min:D.wri[v].min,task:v+1})}
    else if(a==='redo'&&await ask({title:'Làm lại '+nm()+'?',text:On?'Các câu đã luyện của phần này sẽ bị xoá. Bài thi bấm giờ vẫn giữ.':'Bài đã làm sẽ bị xoá. Điểm các lần đã nộp vẫn giữ.',yes:'Làm lại',danger:1})){const id=now;leave();delete S[id];save();now='';show(id);scrollTo(0,0)}});
  function evidence(i){const b=Q[i].b,k=where(i);if(k<0)return;
    if(K==='lis'){Track.line(TID(),b,k);return}
    const s=S[now];if(s.p!=='p'||v!==b){(s.y=s.y||{}).q=scrollY;s.p='p';if(v!==b){v=b;draw()}else{$('.ex-read',root).dataset.pane='p';$$('.ex-pane button',root).forEach(x=>x.setAttribute('aria-pressed',x.dataset.pane==='p'))}}
    const p=$('.ex-psg [data-p="'+k+'"]',root),q=cut(Q[i].e)[0];$$('.ex-psg mark.ev',root).forEach(x=>x.replaceWith(...x.childNodes));p.normalize();
    const w=document.createTreeWalker(p,4);let n,ok=0;while(n=w.nextNode()){const x=n.data.replace(/[’‘]/g,"'").indexOf(q.replace(/[’‘]/g,"'"));if(x>=0){const r=document.createRange();r.setStart(n,x);r.setEnd(n,x+q.length);const m=document.createElement('mark');m.className='ev';r.surroundContents(m);m.scrollIntoView({block:'center'});ok=1;break}}
    if(!ok)reveal(p)}
  Nav.subs.test=show;$('.nb[data-t="test"]').addEventListener('click',home);
  addEventListener('pagehide',()=>{if(now&&S[now]&&!S[now].done)save()});
  document.addEventListener('nav',()=>{if(now&&!/^en\/test\//.test(Nav.route)){leave();now=''}});
  home();
  return{stat:l=>l==='en'?{d:Object.keys(S).filter(k=>/^en\d-\w+$/.test(k)&&S[k].done).length,n:SETS.length*4}:null}})();
window.Exam=Exam;
