/* ===== quiz.js · bộ máy bài tập =====
   Quiz.run(khung, {items, bank, passage, onDone, review})
   Câu hỏi: {q, o:[…], a:số thứ tự, e} chọn một đáp án · {q, a:'chữ', e} gõ đáp án.
   Hiện từng câu một; bấm "Xem cả bài" để hiện hết. Câu có lời thoại thì nghe được và che lời được. */

/* khung Điểm | Lời phê như bài kiểm tra trên lớp */
const gradeBox=(score,n,head,text)=>'<div class="grade"><div><small>Điểm</small><span class="gs">'+score+'/'+n+'</span></div>'+
  '<div><small>Lời phê</small><p class="gr"><b>'+head+'</b>'+text+'</p></div></div>';
window.gradeBox=gradeBox;
/* lời phê theo số câu đúng */
function remark(ok,n){
  const k=n-ok,p=ok/n;
  if(!k)return['Đúng cả bài.','Không sai câu nào, chuyển sang phần khác được rồi.'];
  if(p>=.8)return['Tốt, còn '+k+' câu sai.','Đọc lại giải thích ở dưới rồi làm riêng '+(k>1?k+' câu':'câu')+' đó.'];
  if(p>=.5)return['Khá, sai '+k+' câu.','Xem kỹ giải thích từng câu, làm lại câu sai trước khi sang phần mới.'];
  return['Phần này chưa vững, sai '+k+' câu.','Nên đọc lại bài học một lượt rồi làm lại từ đầu.']}

const Quiz=(()=>{
  const ABC='ABCDEFGH';let active=null;
  /* bài đang làm dở của lần tải trang trước (o.keep là tên bộ): trang bị tải lại thì làm tiếp từ câu đó */
  const KEEP='i7_quiz';let left=null;try{left=JSON.parse(sessionStorage.getItem(KEEP))}catch(e){}
  /* tách đoạn văn riêng của câu và lời thoại ra khỏi câu hỏi */
  function prep(it,shared){
    const x={...it};let q=it.q;
    const m=q.match(/^\s*<div class=['"]psg['"][^>]*>([\s\S]*?)<\/div>/);
    if(m){x.p=m[1];q=q.slice(m[0].length)}else if(shared)x.p=shared;
    const seg=q.split(/<br\s*\/?>/),talk=seg.filter(s=>/^\s*<b>[^<]{1,24}:<\/b>/.test(s)),au=q.match(/Audio:\s*[“"]([^”"]+)[”"]/);
    if(talk.length&&talk.length<seg.length){
      const who=[];x.audio=talk.map(s=>{const [,n,t]=s.match(/<b>([^<]+):<\/b>([\s\S]*)/);if(!who.includes(n))who.push(n);return{n,t:textOf(t),h:t.trim(),who:who.indexOf(n)%2}});
      q=seg.filter(s=>!talk.includes(s)).join('<br>')}
    else if(au){x.audio=[{n:'',t:au[1],h:au[1],who:0}];q=q.replace(au[0],'').replace(/^\s*<br\s*\/?>/,'')}
    x.q=q.replace(/^\s*→\s*/,'').replace(/<br\s*\/?>\s*→\s*/,'<br>').trim();
    return x}

  function run(host,o){
    if(!host)return;
    const items=o.items.map(it=>prep(it,o.passage));
    const st={i:0,ans:items.map(()=>null),all:!!LS.get('quizall',false),done:false,shown:null};
    if(o.keep&&left&&left.k===o.keep&&left.a.length===items.length){st.ans=left.a;st.i=left.i}
    if(o.keep)left=null;
    const save=on=>{if(o.keep)try{on?sessionStorage.setItem(KEEP,JSON.stringify({k:o.keep,i:st.i,a:st.ans})):sessionStorage.removeItem(KEEP)}catch(e){}};
    const hide=()=>!!LS.get('hidetx',false);
    host.innerHTML='<div class="qz"><div class="qz-h"></div><div class="qz-b"><div class="qz-p psg" hidden></div><div class="qz-q"></div></div></div>';
    const root=host.firstChild,H=$('.qz-h',root),P=$('.qz-p',root),Q=$('.qz-q',root);
    const me={root,key};
    const nOk=()=>st.ans.filter(a=>a&&a.ok).length,nDone=()=>st.ans.filter(Boolean).length;

    function header(){
      H.innerHTML='<p class="qz-n"><b>'+(st.all?nDone()+'/'+items.length+' câu đã làm':'Câu '+(st.i+1)+'<span>/'+items.length+'</span>')+'</b><span>đúng '+nOk()+'</span></p>'+
        '<div class="qz-t">'+items.map((it,i)=>{const a=st.ans[i];return '<button type="button" data-i="'+i+'" class="'+(a?a.ok?'ok':'no':'')+(!st.all&&i===st.i?' cur':'')+'" aria-label="Câu '+(i+1)+(a?a.ok?', đúng':', sai':', chưa làm')+'"></button>'}).join('')+'</div>'+
        '<button type="button" class="lk" data-a="mode">'+icon(st.all?'card':'list')+(st.all?'Từng câu một':'Xem cả bài')+'</button>'}

    const audioHTML=it=>!it.audio?'':'<div class="tx'+(hide()?' off':'')+'">'+
      '<div class="tx-b">'+(Say.ok?'<button type="button" class="btn sm" data-a="play">'+icon('play')+'Nghe</button>':'')+
      '<button type="button" class="lk" data-a="hidetx">'+(hide()?'Hiện lời':'Che lời để luyện nghe')+'</button></div>'+
      '<div class="tx-t eng">'+it.audio.map(l=>'<p>'+(l.n?'<b>'+l.n+':</b> ':'“')+l.h+(l.n?'':'”')+'</p>').join('')+'</div></div>';

    function fb(it,a){
      if(!a)return'';
      const right=it.o?ABC[it.a]+'. '+it.o[it.a]:'<span class="eng">'+esc(it.a)+'</span>';
      return '<div class="exp '+(a.ok?'ok':'no')+'"><p class="exp-h">'+icon(a.ok?'check':'x')+(a.ok?'Đúng rồi.':'Chưa đúng. Đáp án: <b>'+right+'</b>')+'</p>'+
        '<div class="exp-t">'+(it.e||'')+(o.review?o.review(it):'')+'</div></div>'}

    function qHTML(i){
      const it=items[i],a=st.ans[i];
      let h='<div class="q" data-i="'+i+'">'+(st.all?'<p class="qn">Câu '+(i+1)+'</p>':'')+audioHTML(it)+'<div class="qs">'+it.q+'</div>';
      if(it.o)h+='<div class="opts">'+it.o.map((t,j)=>'<button type="button" class="opt'+(a?j===it.a?' ok':j===a.j?' no':' off':'')+'" data-j="'+j+'"'+(a?' disabled':'')+'><i>'+ABC[j]+'</i><span>'+t+'</span></button>').join('')+'</div>';
      else h+='<form class="ti">'+(it.say!==false&&Say.ok?'<button type="button" class="say" data-en="'+esc(it.a)+'" aria-label="Nghe từ cần gõ">'+icon('volume')+'</button>':'')+
        '<input lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="Gõ đáp án" aria-label="Đáp án câu '+(i+1)+'"'+(a?' disabled value="'+esc(a.v)+'"':'')+'>'+
        (a?'':'<button class="btn">Kiểm tra</button>')+'</form>';
      return h+(st.all?fb(it,a):'')+'</div>'}

    function draw(focus){
      header();root.classList.toggle('all',st.all);
      if(st.all){
        P.hidden=true;let last=null;
        Q.innerHTML=items.map((it,i)=>{const p=it.p&&it.p!==last?'<div class="psg">'+it.p+'</div>':'';last=it.p||null;return p+qHTML(i)}).join('')+(nDone()===items.length?result():'')}
      else if(st.done){P.hidden=true;st.shown=null;Q.innerHTML=result()}
      else{
        const it=items[st.i],a=st.ans[st.i];
        if(it.p!==st.shown){P.innerHTML=it.p||'';P.hidden=!it.p;st.shown=it.p}
        const left=items.length-nDone();
        /* điện thoại: khung .qz-s dính ở đáy màn */
        Q.innerHTML=qHTML(st.i)+'<div class="qz-s'+(a?' on '+(a.ok?'ok':'no'):'')+'">'+fb(it,a)+'<div class="qz-f">'+(a?'<button type="button" class="btn" data-a="next">'+(left?'Câu tiếp':'Xem kết quả')+icon('next')+'</button>'
          :left>1?'<button type="button" class="lk" data-a="skip">Để câu này lại sau</button>':'')+'</div></div>'}
      root.classList.toggle('has-p',!P.hidden);
      if(focus){const f=$('.qz-f [data-a="next"]',Q)||$('.ti input:not(:disabled)',Q);if(f)f.focus({preventScroll:true})}}

    function result(){
      const ok=nOk(),n=items.length,bad=items.map((it,i)=>i).filter(i=>!st.ans[i].ok),[h,t]=remark(ok,n);
      return '<div class="qz-r">'+gradeBox(ok,n,h,t)+'<div class="row">'+
        (bad.length?'<button type="button" class="btn" data-a="wrong">'+icon('refresh')+'Làm lại '+bad.length+' câu sai</button>':'')+
        '<button type="button" class="btn'+(bad.length?' gh':'')+'" data-a="redo">Làm lại từ đầu</button></div>'+
        (bad.length&&!st.all?'<h3>Câu sai</h3><div class="miss">'+bad.map(i=>{const it=items[i],a=st.ans[i];
          return '<details><summary><span>'+(i+1)+'. '+textOf(it.q).slice(0,150)+'</span></summary>'+(it.audio?'<p class="eng">'+it.audio.map(l=>(l.n?l.n+': ':'')+esc(l.t)).join('<br>')+'</p>':'')+
            '<p>Bạn chọn: <span class="tag b">'+(it.o?it.o[a.j]:esc(a.v||'(trống)'))+'</span> Đáp án: <span class="tag g">'+(it.o?it.o[it.a]:esc(it.a))+'</span></p><p class="mini">'+(it.e||'')+(o.review?o.review(it):'')+'</p></details>'}).join('')+'</div>':'')+'</div>'}

    function answer(i,v){
      if(st.ans[i])return;const it=items[i];
      const ok=it.o?v===it.a:norm(v).trim()===norm(it.a).trim();
      st.ans[i]=it.o?{j:v,ok}:{v,ok};
      const bank=it.bank||o.bank;if(bank)scoreAdd(bank,ok);save(nDone()<items.length);
      if(st.all){ /* chỉ vẽ lại câu vừa làm để không nhảy trang */
        const el=$('.q[data-i="'+i+'"]',Q);el.outerHTML=qHTML(i);header();
        if(nDone()===items.length){Q.insertAdjacentHTML('beforeend',result());finish()}}
      else{draw(true);if(PHONE.matches)settle($('.opts,.ti',Q),$('.qz-s',Q))}}
    function finish(){if(o.onDone)o.onDone(nOk(),items.length,items.filter((it,i)=>!st.ans[i].ok))}
    function next(){
      Say.stop();
      let k=-1;for(let d=1;d<=items.length;d++){const j=(st.i+d)%items.length;if(!st.ans[j]){k=j;break}}
      if(k<0){st.done=true;finish()}else{st.i=k;save(true)}
      draw(true);const y=root.getBoundingClientRect().top,bar=$('#topbar').getBoundingClientRect().bottom;jump(scrollY+(y<bar-2||y>innerHeight*.7?y-bar-(document.body.classList.contains('focus')?0:16):0))}

    root.addEventListener('click',e=>{
      active=me;
      const t=e.target.closest('.qz-t button');if(t){const i=+t.dataset.i;if(st.all){const q=$('.q[data-i="'+i+'"]',Q);if(q)q.scrollIntoView({block:'center'})}else{st.i=i;st.done=false;draw(true)}return}
      const op=e.target.closest('.opt');if(op){answer(+op.closest('.q').dataset.i,+op.dataset.j);return}
      const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
      if(a==='next')next();
      else if(a==='skip'){const w=st.i;let k=w;for(let d=1;d<items.length;d++){const j=(w+d)%items.length;if(!st.ans[j]){k=j;break}}st.i=k;draw(true)}
      else if(a==='mode'){st.all=!st.all;LS.set('quizall',st.all);if(!st.all){const k=st.ans.findIndex(x=>!x);st.done=k<0;if(k>=0)st.i=k;st.shown=null}draw()}
      else if(a==='play'){const i=+b.closest('.q').dataset.i;Say.lines(items[i].audio.map(l=>({t:l.t,who:l.who})),b)}
      else if(a==='hidetx'){LS.set('hidetx',!hide());draw()}
      else if(a==='redo')run(host,o);
      else if(a==='wrong'){const w=o.items.filter((it,i)=>!st.ans[i].ok);run(host,{...o,items:w,onDone:null})}});
    root.addEventListener('submit',e=>{e.preventDefault();const f=e.target.closest('.ti'),v=f.querySelector('input').value;if(v.trim())answer(+f.closest('.q').dataset.i,v)});
    root.addEventListener('focusin',()=>{active=me});
    /* phím tắt: 1–9 hoặc A–H chọn đáp án, Enter sang câu tiếp */
    function key(e){
      if(st.all||st.done)return false;const it=items[st.i],a=st.ans[st.i];
      if(e.key==='Enter'&&a){next();return true}
      if(!it.o||a)return false;
      const j=/^[1-9]$/.test(e.key)?+e.key-1:/^[a-h]$/i.test(e.key)?ABC.indexOf(e.key.toUpperCase()):-1;
      if(j<0||j>=it.o.length)return false;answer(st.i,j);return true}
    /* còn dở: đã làm vài câu mà chưa hết */
    root.live=()=>!st.done&&nDone()>0&&nDone()<items.length;
    draw();return me}

  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,dialog,summary,#game'))return;
    if(e.key==='Enter'&&e.target.closest('button,a'))return;
    let q=active&&active.root.isConnected&&active.root.offsetParent?active:null;if(!q)return;
    if(q.key(e))e.preventDefault()});
  /* bài vừa mở nhận phím ngay, không cần bấm chuột trước */
  return{run:(h,o)=>{const m=run(h,o);if(o.focus)active=m;return m}}})();
