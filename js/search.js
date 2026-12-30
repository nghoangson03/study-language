/* ===== search.js · tìm bài học, tiêu đề trong bài, ngữ pháp, bộ bài tập, hội thoại và từ vựng của cả 4 thứ tiếng =====
   Mở bằng nút tìm, Ctrl+K hoặc phím / · gõ không dấu cũng được */
const Search=(()=>{
const box=$('#search');let idx=null,hits=[],sel=0;
const GROUP=['Mục','Bài ngữ pháp','Trong bài','Hội thoại','Bộ bài tập','Từ vựng'],MAX=[8,7,7,4,4,14];
const tight=s=>s.replace(/[\s'’\-.·]/g,'');

/* ---------- danh mục, dựng một lần khi mở tìm kiếm lần đầu ----------
   {g: nhóm, l: thứ tiếng, ic, t: tên (html), s: dòng phụ, n: chữ để so (không dấu), m: chữ phụ để so, go()} */
function build(){
  const a=[];const add=(g,l,ic,t,s,more,go,x)=>a.push({g,l,ic,t,s,n:norm(textOf(t)),m:norm(more||''),v:g===5?norm(textOf(s).split(' · ')[0]).replace(/\(.*?\)/g,' ').split(/[;,]/).map(y=>y.trim()):0,go,...x});
  /* mục chung của IELTS và VSTEP có 2 dòng (sh), chỉ hiện dòng của môn đang học */
  const both=v=>v!=='hub'&&['en','vstep'].every(t=>NAV[t].some(([,xs])=>xs.some(x=>x[0]===v)));
  Object.keys(SUBJ).forEach(j=>{const l=langOf(j);NAV[j].forEach(([grp,xs])=>xs.forEach(([v,ic,n,d])=>add(0,l,ic,v==='hub'?n+' '+SUBJ[j].n:n,SUBJ[j].n+(d?': '+d:''),LANGS[l].n+' '+SUBJ[j].n+' '+grp+' '+d,()=>v==='game'?gameOpen(l):Nav.open(v==='hub'?j:l+'/'+v),{sj:j,sh:isEn(j)&&both(v)})))});
  GA.forEach((t,i)=>add(1,'en','abc',esc(t.t),'Tiếng Anh: '+t.sum,Gram.idx[i],()=>gaOpen(t.id)));
  ['zh','jp','ko'].forEach(l=>{const X=window.__X[l],g=LANGS[l].n;
    X.grammar.forEach(([t,f,x],i)=>add(1,l,'abc',esc(t),g+(f?': '+textOf(f):''),(f||'')+' '+textOf(x||''),()=>Plans.go(l,'g:'+i)));
    X.dialogs.forEach(([t,s],i)=>add(3,l,'chat',esc(t),g+(s?': '+esc(s):''),s,()=>X.dialog(i)))});
  $$('main>section').filter(s=>!/^s-(hub|zh|jp|ko|ngp|plan|vsplan|drill|flash)$/.test(s.id)).forEach(s=>{const v=s.id.slice(2),p=Nav.item('en/'+v);
    $$('h2,h3',s).forEach(h=>{if(h.closest('.toc-in,.endnav'))return;add(2,'en',p[1],esc(h.textContent.trim()),'Trong '+p[2],'',()=>{Nav.open('en/'+v);reveal(h)})})});
  Object.entries(DRILLS).forEach(([k,d])=>add(4,'en','clipboard',d.n,d.items.length+' câu. '+textOf(d.d),d.g||'',()=>Drill.open(k)));
  VOC_ALL.forEach(x=>add(5,'en','',esc(x.w),esc(x.vi),x.vi+' '+x.t,()=>vocOpen(x.w),{say:x.w,f:'eng'}));
  window.__W.zh.forEach(x=>add(5,'zh','',esc(x.h)+' <span class="py">'+esc(x.p)+'</span>',esc(x.vi)+(x.hv?' · '+esc(x.hv):''),x.vi+' '+x.hv+' '+tight(norm(x.p)),()=>window.__X.zh.words('ALL',x.h),{say:x.h,f:'han'}));
  window.__W.jp.forEach(x=>{const r=window.__R.jp(x.r);add(5,'jp','',esc(x.w)+' <span class="ro">'+(x.r!==x.w?esc(x.r)+' ':'')+esc(r)+'</span>',esc(x.vi)+(x.hv&&x.hv!=='—'?' · '+esc(x.hv):''),x.vi+' '+x.hv+' '+tight(norm(r)),()=>window.__X.jp.words('ALL',x.w),{say:x.r,f:'ja'})});
  window.__W.ko.forEach(x=>{const r=window.__R.ko(x.w);add(5,'ko','',esc(x.w)+' <span class="ro">'+esc(r)+'</span>',esc(x.vi)+(x.hv&&x.hv!=='—'?' · '+esc(x.hv):''),x.vi+' '+(x.hv||'')+' '+(x.hj||'')+' '+tight(norm(r)),()=>window.__X.ko.words('ALL',x.w),{say:x.w,f:'ko'})});
  return a}

/* điểm khớp: trùng tên > đầu tên > đầu một từ trong tên > giữa tên > phần phụ · thứ tiếng đang học được ưu tiên,
   bài giảng ngữ pháp đứng trước bộ bài tập cùng tên */
function score(x,q,ws){
  let s=0;const at=x.n.indexOf(q);
  if(x.n===q)s=100;else if(x.v&&x.v.includes(q))s=90;else if(at===0)s=80;else if(at>0)s=/[\s(“"/]/.test(x.n[at-1])?66:46;
  else if(ws.every(w=>x.n.includes(w)))s=52;
  else{const m=x.m,k=m.indexOf(q);if(k>=0)s=k===0||m[k-1]===' '?34:18;else if(ws.length>1&&ws.every(w=>x.n.includes(w)||m.includes(w)))s=14;else return 0}
  return s+(x.l===Nav.lang?12:0)+(x.g===1&&s>=66?30:0)-Math.min(8,x.n.length/14)}
function find(raw){
  idx=idx||build();const q=norm(raw.trim());
  if(!q)return idx.filter(x=>x.g===0&&x.sj===Nav.home);
  const hide=x=>x.sh&&x.sj!==(Nav.lang==='en'?Nav.home:'en');
  const ws=q.split(/\s+/),by=GROUP.map(()=>[]);
  idx.forEach(x=>{if(hide(x))return;const s=score(x,q,ws);if(s)by[x.g].push([s,x])});
  /* bài ngữ pháp chỉ nhắc tới từ đó ở phần ví dụ: giữ nhiều nhất 2 bài */
  let weak=0;by[1]=by[1].sort((a,b)=>b[0]-a[0]).filter(y=>y[0]>=46||weak++<2);
  const gs=by.map((b,g)=>({g,b:b.sort((a,b)=>b[0]-a[0])})).filter(x=>x.b.length);
  /* nhóm nào có kết quả khớp nhất thì lên trước */
  gs.sort((a,b)=>b.b[0][0]-a.b[0][0]);return gs.flatMap(x=>x.b.slice(0,MAX[x.g]).map(y=>y[1]))}

function draw(){
  const q=$('input',box).value;hits=find(q);sel=0;let g=-1;
  $('#se-list').innerHTML=hits.length?hits.map((x,i)=>{const h=x.g!==g?'<div class="se-g" role="presentation">'+(q.trim()?GROUP[x.g]:'Các mục của '+SUBJ[Nav.home].n.replace(/^T/,'t'))+'</div>':'';g=x.g;
    return h+'<div class="se-i" role="option" id="se-'+i+'" data-i="'+i+'" aria-selected="'+(!i)+'">'+(x.ic?icon(x.ic):x.say?(x.l==='en'?sayBtn(x.say):sayCJK(x.l,x.say)):'')+
      '<div><b class="'+(x.f?x.f+' se-w':'')+'">'+x.t+'</b><small>'+x.s+'</small></div>'+(x.g&&x.l!==Nav.lang||x.g===5?'<span class="cell" data-l="'+x.l+'" title="'+LANGS[x.l].n+'">'+LANGS[x.l].g+'</span>':'')+'</div>'}).join(''):
    '<p class="se-e">Không thấy gì khớp với “'+esc(q)+'”. Thử từ ngắn hơn, gõ không dấu, hoặc gõ nghĩa tiếng Việt.</p>';
  $('#se-list').scrollTop=0;$('input',box).setAttribute('aria-activedescendant',hits.length?'se-0':'')}
function move(d){if(!hits.length)return;sel=(sel+d+hits.length)%hits.length;$$('.se-i',box).forEach((x,i)=>x.setAttribute('aria-selected',i===sel));
  into($('#se-list'),$('#se-'+sel));$('input',box).setAttribute('aria-activedescendant','se-'+sel)}
function pick(i){const x=hits[i];if(!x)return;box.close();document.body.classList.remove('navopen');x.go()}
function open(q=''){
  if(box.open)return;
  if(!box.firstChild){
    box.innerHTML='<div class="se-in">'+icon('search')+'<input type="search" role="combobox" aria-expanded="true" aria-controls="se-list" aria-autocomplete="list" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="Tìm bài, ngữ pháp, từ vựng" aria-label="Tìm bài, ngữ pháp, từ vựng"><button type="button" class="ib" aria-label="Đóng tìm kiếm">'+icon('x')+'</button></div><div id="se-list" role="listbox" aria-label="Kết quả"></div>';
    $('input',box).addEventListener('input',draw);$('#se-list').addEventListener('touchmove',()=>$('input',box).blur(),{passive:true}); /* kéo xem kết quả thì đóng bàn phím */
    $('.ib',box).onclick=()=>box.close();
    box.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();move(1)}else if(e.key==='ArrowUp'){e.preventDefault();move(-1)}
      else if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();pick(sel)}});
    box.addEventListener('click',e=>{if(e.target===box){box.close();return}const i=e.target.closest('.se-i');if(i&&!e.target.closest('.say'))pick(+i.dataset.i)});
    box.addEventListener('mousemove',e=>{const i=e.target.closest('.se-i');if(i&&+i.dataset.i!==sel){sel=+i.dataset.i;$$('.se-i',box).forEach((x,k)=>x.setAttribute('aria-selected',k===sel))}})}
  $('input',box).value=q;box.showModal();draw();$('input',box).focus()}
document.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey){e.preventDefault();if(!document.querySelector('dialog[open]'))open();return}
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select,dialog,[contenteditable]')){e.preventDefault();open()}});
return{open,find}})();
